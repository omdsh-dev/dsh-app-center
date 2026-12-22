(()=>{var tv=Object.create;var id=Object.defineProperty;var nv=Object.getOwnPropertyDescriptor;var av=Object.getOwnPropertyNames;var iv=Object.getPrototypeOf,lv=Object.prototype.hasOwnProperty;var en=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var rv=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of av(t))!lv.call(e,i)&&i!==n&&id(e,i,{get:()=>t[i],enumerable:!(a=nv(t,i))||a.enumerable});return e};var Le=(e,t,n)=>(n=e!=null?tv(iv(e)):{},rv(t||!e||!e.__esModule?id(n,"default",{value:e,enumerable:!0}):n,e));var vd=en(G=>{"use strict";var Fo=Symbol.for("react.transitional.element"),ov=Symbol.for("react.portal"),sv=Symbol.for("react.fragment"),uv=Symbol.for("react.strict_mode"),cv=Symbol.for("react.profiler"),dv=Symbol.for("react.consumer"),pv=Symbol.for("react.context"),fv=Symbol.for("react.forward_ref"),hv=Symbol.for("react.suspense"),gv=Symbol.for("react.memo"),ud=Symbol.for("react.lazy"),mv=Symbol.for("react.activity"),vv=Symbol.for("react.view_transition"),ld=Symbol.iterator;function bv(e){return e===null||typeof e!="object"?null:(e=ld&&e[ld]||e["@@iterator"],typeof e=="function"?e:null)}var cd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dd=Object.assign,pd={};function Ga(e,t,n){this.props=e,this.context=t,this.refs=pd,this.updater=n||cd}Ga.prototype.isReactComponent={};Ga.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ga.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function fd(){}fd.prototype=Ga.prototype;function Jo(e,t,n){this.props=e,this.context=t,this.refs=pd,this.updater=n||cd}var Po=Jo.prototype=new fd;Po.constructor=Jo;dd(Po,Ga.prototype);Po.isPureReactComponent=!0;var rd=Array.isArray;function Ko(){}var we={H:null,A:null,T:null,S:null},hd=Object.prototype.hasOwnProperty;function Io(e,t,n){var a=n.ref;return{$$typeof:Fo,type:e,key:t,ref:a!==void 0?a:null,props:n}}function yv(e,t){return Io(e.type,t,e.props)}function Wo(e){return typeof e=="object"&&e!==null&&e.$$typeof===Fo}function xv(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var od=/\/+/g;function Zo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?xv(""+e.key):t.toString(36)}function Sv(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ko,Ko):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ya(e,t,n,a,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Fo:case ov:r=!0;break;case ud:return r=e._init,Ya(r(e._payload),t,n,a,i)}}if(r)return i=i(e),r=a===""?"."+Zo(e,0):a,rd(i)?(n="",r!=null&&(n=r.replace(od,"$&/")+"/"),Ya(i,t,n,"",function(u){return u})):i!=null&&(Wo(i)&&(i=yv(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(od,"$&/")+"/")+r)),t.push(i)),1;r=0;var o=a===""?".":a+":";if(rd(e))for(var s=0;s<e.length;s++)a=e[s],l=o+Zo(a,s),r+=Ya(a,t,n,l,i);else if(s=bv(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,l=o+Zo(a,s++),r+=Ya(a,t,n,l,i);else if(l==="object"){if(typeof e.then=="function")return Ya(Sv(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Wl(e,t,n){if(e==null)return e;var a=[],i=0;return Ya(e,a,"","",function(l){return t.call(n,l,i++)}),a}function wv(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var sd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function gd(e){var t=we.T,n={};n.types=t!==null?t.types:null,we.T=n;try{var a=e(),i=we.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Ko,sd)}catch(l){sd(l)}finally{t!==null&&n.types!==null&&(t.types=n.types),we.T=t}}function md(e){var t=we.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else gd(md.bind(null,e))}var Av={map:Wl,forEach:function(e,t,n){Wl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Wl(e,function(){t++}),t},toArray:function(e){return Wl(e,function(t){return t})||[]},only:function(e){if(!Wo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};G.Activity=mv;G.Children=Av;G.Component=Ga;G.Fragment=sv;G.Profiler=cv;G.PureComponent=Jo;G.StrictMode=uv;G.Suspense=hv;G.ViewTransition=vv;G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=we;G.__COMPILER_RUNTIME={__proto__:null,c:function(e){return we.H.useMemoCache(e)}};G.addTransitionType=md;G.cache=function(e){return function(){return e.apply(null,arguments)}};G.cacheSignal=function(){return null};G.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=dd({},e.props),i=e.key;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)!hd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(a[l]=t[l]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var r=Array(l),o=0;o<l;o++)r[o]=arguments[o+2];a.children=r}return Io(e.type,i,a)};G.createContext=function(e){return e={$$typeof:pv,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:dv,_context:e},e};G.createElement=function(e,t,n){var a,i={},l=null;if(t!=null)for(a in t.key!==void 0&&(l=""+t.key),t)hd.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),s=0;s<r;s++)o[s]=arguments[s+2];i.children=o}if(e&&e.defaultProps)for(a in r=e.defaultProps,r)i[a]===void 0&&(i[a]=r[a]);return Io(e,l,i)};G.createRef=function(){return{current:null}};G.forwardRef=function(e){return{$$typeof:fv,render:e}};G.isValidElement=Wo;G.lazy=function(e){return{$$typeof:ud,_payload:{_status:-1,_result:e},_init:wv}};G.memo=function(e,t){return{$$typeof:gv,type:e,compare:t===void 0?null:t}};G.startTransition=gd;G.unstable_useCacheRefresh=function(){return we.H.useCacheRefresh()};G.use=function(e){return we.H.use(e)};G.useActionState=function(e,t,n){return we.H.useActionState(e,t,n)};G.useCallback=function(e,t){return we.H.useCallback(e,t)};G.useContext=function(e){return we.H.useContext(e)};G.useDebugValue=function(){};G.useDeferredValue=function(e,t){return we.H.useDeferredValue(e,t)};G.useEffect=function(e,t){return we.H.useEffect(e,t)};G.useEffectEvent=function(e){return we.H.useEffectEvent(e)};G.useId=function(){return we.H.useId()};G.useImperativeHandle=function(e,t,n){return we.H.useImperativeHandle(e,t,n)};G.useInsertionEffect=function(e,t){return we.H.useInsertionEffect(e,t)};G.useLayoutEffect=function(e,t){return we.H.useLayoutEffect(e,t)};G.useMemo=function(e,t){return we.H.useMemo(e,t)};G.useOptimistic=function(e,t){return we.H.useOptimistic(e,t)};G.useReducer=function(e,t,n){return we.H.useReducer(e,t,n)};G.useRef=function(e){return we.H.useRef(e)};G.useState=function(e){return we.H.useState(e)};G.useSyncExternalStore=function(e,t,n){return we.H.useSyncExternalStore(e,t,n)};G.useTransition=function(){return we.H.useTransition()};G.version="19.3.1"});var bn=en((dy,bd)=>{"use strict";bd.exports=vd()});var Nd=en(Oe=>{"use strict";function ns(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<$l(i,t))e[a]=t,e[n]=i,n=a;else break e}}function tn(e){return e.length===0?null:e[0]}function tr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,l=i>>>1;a<l;){var r=2*(a+1)-1,o=e[r],s=r+1,u=e[s];if(0>$l(o,n))s<i&&0>$l(u,o)?(e[a]=u,e[s]=n,a=s):(e[a]=o,e[r]=n,a=r);else if(s<i&&0>$l(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function $l(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Oe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(yd=performance,Oe.unstable_now=function(){return yd.now()}):($o=Date,xd=$o.now(),Oe.unstable_now=function(){return $o.now()-xd});var yd,$o,xd,yn=[],Un=[],Tv=1,Ht=null,rt=3,as=!1,ji=!1,Yi=!1,is=!1,Ad=typeof setTimeout=="function"?setTimeout:null,Td=typeof clearTimeout=="function"?clearTimeout:null,Sd=typeof setImmediate<"u"?setImmediate:null;function er(e){for(var t=tn(Un);t!==null;){if(t.callback===null)tr(Un);else if(t.startTime<=e)tr(Un),t.sortIndex=t.expirationTime,ns(yn,t);else break;t=tn(Un)}}function ls(e){if(Yi=!1,er(e),!ji)if(tn(yn)!==null)ji=!0,Xa||(Xa=!0,Qa());else{var t=tn(Un);t!==null&&rs(ls,t.startTime-e)}}var Xa=!1,Gi=-1,kd=5,Ed=-1;function Cd(){return is?!0:!(Oe.unstable_now()-Ed<kd)}function es(){if(is=!1,Xa){var e=Oe.unstable_now();Ed=e;var t=!0;try{e:{ji=!1,Yi&&(Yi=!1,Td(Gi),Gi=-1),as=!0;var n=rt;try{t:{for(er(e),Ht=tn(yn);Ht!==null&&!(Ht.expirationTime>e&&Cd());){var a=Ht.callback;if(typeof a=="function"){Ht.callback=null,rt=Ht.priorityLevel;var i=a(Ht.expirationTime<=e);if(e=Oe.unstable_now(),typeof i=="function"){Ht.callback=i,er(e),t=!0;break t}Ht===tn(yn)&&tr(yn),er(e)}else tr(yn);Ht=tn(yn)}if(Ht!==null)t=!0;else{var l=tn(Un);l!==null&&rs(ls,l.startTime-e),t=!1}}break e}finally{Ht=null,rt=n,as=!1}t=void 0}}finally{t?Qa():Xa=!1}}}var Qa;typeof Sd=="function"?Qa=function(){Sd(es)}:typeof MessageChannel<"u"?(ts=new MessageChannel,wd=ts.port2,ts.port1.onmessage=es,Qa=function(){wd.postMessage(null)}):Qa=function(){Ad(es,0)};var ts,wd;function rs(e,t){Gi=Ad(function(){e(Oe.unstable_now())},t)}Oe.unstable_IdlePriority=5;Oe.unstable_ImmediatePriority=1;Oe.unstable_LowPriority=4;Oe.unstable_NormalPriority=3;Oe.unstable_Profiling=null;Oe.unstable_UserBlockingPriority=2;Oe.unstable_cancelCallback=function(e){e.callback=null};Oe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):kd=0<e?Math.floor(1e3/e):5};Oe.unstable_getCurrentPriorityLevel=function(){return rt};Oe.unstable_next=function(e){switch(rt){case 1:case 2:case 3:var t=3;break;default:t=rt}var n=rt;rt=t;try{return e()}finally{rt=n}};Oe.unstable_requestPaint=function(){is=!0};Oe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=rt;rt=e;try{return t()}finally{rt=n}};Oe.unstable_scheduleCallback=function(e,t,n){var a=Oe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:Tv++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,ns(Un,e),tn(yn)===null&&e===tn(Un)&&(Yi?(Td(Gi),Gi=-1):Yi=!0,rs(ls,n-a))):(e.sortIndex=i,ns(yn,e),ji||as||(ji=!0,Xa||(Xa=!0,Qa()))),e};Oe.unstable_shouldYield=Cd;Oe.unstable_wrapCallback=function(e){var t=rt;return function(){var n=rt;rt=t;try{return e.apply(this,arguments)}finally{rt=n}}}});var Md=en((fy,zd)=>{"use strict";zd.exports=Nd()});var Dd=en(ot=>{"use strict";var kv=bn();function Od(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Hn(){}var ut={d:{f:Hn,r:function(){throw Error(Od(522))},D:Hn,C:Hn,L:Hn,m:Hn,X:Hn,S:Hn,M:Hn},p:0,findDOMNode:null},Ev=Symbol.for("react.portal"),Cv=Symbol.for("react.recoverable"),Rd=Symbol.for("react.optimistic_key");function Nv(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ev,key:a==null?null:a===Rd?Rd:""+a,children:e,containerInfo:t,implementation:n}}var Qi=kv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function nr(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ut;ot.browser=function(e){return{$$typeof:Cv,_reason:e}};ot.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Od(299));return Nv(e,t,null,n)};ot.flushSync=function(e){var t=Qi.T,n=ut.p;try{if(Qi.T=null,ut.p=2,e)return e()}finally{Qi.T=t,ut.p=n,ut.d.f()}};ot.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,ut.d.C(e,t))};ot.prefetchDNS=function(e){typeof e=="string"&&ut.d.D(e)};ot.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=nr(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?ut.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:l}):n==="script"&&ut.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};ot.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=nr(t.as,t.crossOrigin);ut.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&ut.d.M(e)};ot.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=nr(n,t.crossOrigin);ut.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};ot.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=nr(t.as,t.crossOrigin);ut.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else ut.d.m(e)};ot.requestFormReset=function(e){ut.d.r(e)};ot.unstable_batchedUpdates=function(e,t){return e(t)};ot.useFormState=function(e,t,n){return Qi.H.useFormState(e,t,n)};ot.useFormStatus=function(){return Qi.H.useHostTransitionStatus()};ot.version="19.3.1"});var Ud=en((gy,Bd)=>{"use strict";function _d(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_d)}catch(e){console.error(e)}}_d(),Bd.exports=Dd()});var Am=en(Lo=>{"use strict";var Ke=Md(),wf=bn(),zv=Ud();function S(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Af(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Rl(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Tf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function kf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Hd(e){if(Rl(e)!==e)throw Error(S(188))}function Mv(e){var t=e.alternate;if(!t){if(t=Rl(e),t===null)throw Error(S(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return Hd(i),e;if(l===a)return Hd(i),t;l=l.sibling}throw Error(S(188))}if(n.return!==a.return)n=i,a=l;else{for(var r=!1,o=i.child;o;){if(o===n){r=!0,n=i,a=l;break}if(o===a){r=!0,a=i,n=l;break}o=o.sibling}if(!r){for(o=l.child;o;){if(o===n){r=!0,n=l,a=i;break}if(o===a){r=!0,a=l,n=i;break}o=o.sibling}if(!r)throw Error(S(189))}}if(n.alternate!==a)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?e:t}function Ef(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Ef(e),t!==null)return t;e=e.sibling}return null}function St(e,t,n,a,i,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,l)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&St(e.child,t,n,a,i,l))return!0;e=e.sibling}return!1}function Da(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ld(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Cf(e){var t=[null,null],n=Da(e);return n===null||Nf(t,e,n.child,{foundSelf:!1}),t}function Nf(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Nf(e,t,n.child,a))return!0;n=n.sibling}return!1}function Ze(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(S(559))}}var Wa=null,Ls=null;function Rv(e,t,n){return e===n?!0:e===t?(Wa=e,!0):!1}function Ov(e,t,n){return e===n?(Ls=e,!1):e===t?(Ls!==null&&(Wa=e),!0):!1}function Vd(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Vs(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var l=t;l;l=n(l))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var xe=Object.assign,Dv=Symbol.for("react.element"),ar=Symbol.for("react.transitional.element"),Ii=Symbol.for("react.portal"),$a=Symbol.for("react.fragment"),zf=Symbol.for("react.strict_mode"),qs=Symbol.for("react.profiler"),Mf=Symbol.for("react.consumer"),sn=Symbol.for("react.context"),Ju=Symbol.for("react.forward_ref"),js=Symbol.for("react.suspense"),Ys=Symbol.for("react.suspense_list"),Pu=Symbol.for("react.memo"),jn=Symbol.for("react.lazy");Symbol.for("react.scope");var Gs=Symbol.for("react.activity"),_v=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var Bv=Symbol.for("react.memo_cache_sentinel"),Qs=Symbol.for("react.view_transition"),Uv=Symbol.for("react.recoverable"),qd=Symbol.iterator;function Xi(e){return e===null||typeof e!="object"?null:(e=qd&&e[qd]||e["@@iterator"],typeof e=="function"?e:null)}var Hv=Symbol.for("react.client.reference");function Xs(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Hv?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $a:return"Fragment";case qs:return"Profiler";case zf:return"StrictMode";case js:return"Suspense";case Ys:return"SuspenseList";case Gs:return"Activity";case Qs:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ii:return"Portal";case sn:return e.displayName||"Context";case Mf:return(e._context.displayName||"Context")+".Consumer";case Ju:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pu:return t=e.displayName||null,t!==null?t:Xs(e.type)||"Memo";case jn:t=e._payload,e=e._init;try{return Xs(e(t))}catch{}}return null}var Wi=Array.isArray,L=wf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le=zv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xa={pending:!1,data:null,method:null,action:null},Zs=[],ei=-1;function gn(e){return{current:e}}function nt(e){0>ei||(e.current=Zs[ei],Zs[ei]=null,ei--)}function ke(e,t){ei++,Zs[ei]=e.current,e.current=t}var pn=gn(null),gl=gn(null),Pn=gn(null),Gr=gn(null);function Qr(e,t){switch(ke(Pn,t),ke(gl,e),ke(pn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ef(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ef(t),e=Wg(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}nt(pn),ke(pn,e)}function xi(){nt(pn),nt(gl),nt(Pn)}function Ks(e){var t=e.memoizedState;t!==null&&(Mi._currentValue=t.memoizedState,ke(Gr,e)),t=pn.current;var n=Wg(t,e.type);t!==n&&(ke(gl,e),ke(pn,n))}function Xr(e){gl.current===e&&(nt(pn),nt(gl)),Gr.current===e&&(nt(Gr),Mi._currentValue=xa)}var os,jd;function Vn(e){if(os===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);os=t&&t[1]||"",jd=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+os+e+jd}var ss=!1;function us(e,t){if(!e||ss)return"";ss=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var m=function(){throw Error()};if(Object.defineProperty(m.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(m,[])}catch(w){var d=w}Reflect.construct(e,[],m)}else{try{m.call()}catch(w){d=w}m=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),m=!0,new e}finally{m&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(w){d=w}(m=e())&&typeof m.catch=="function"&&m.catch(function(){})}}catch(w){if(w&&d&&typeof w.stack=="string")return[w.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),r=l[0],o=l[1];if(r&&o){var s=r.split(`
`),u=o.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===u.length)for(a=s.length-1,i=u.length-1;1<=a&&0<=i&&s[a]!==u[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==u[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==u[i]){var g=`
`+s[a].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=a&&0<=i);break}}}finally{ss=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Vn(n):""}function Lv(e,t){switch(e.tag){case 26:case 27:case 5:return Vn(e.type);case 16:return Vn("Lazy");case 13:return e.child!==t&&t!==null?Vn("Suspense Fallback"):Vn("Suspense");case 19:return Vn("SuspenseList");case 0:case 15:return us(e.type,!1);case 11:return us(e.type.render,!1);case 1:return us(e.type,!0);case 31:return Vn("Activity");case 30:return Vn("ViewTransition");default:return""}}function Yd(e){try{var t="",n=null;do t+=Lv(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Fs=Object.prototype.hasOwnProperty,Iu=Ke.unstable_scheduleCallback,cs=Ke.unstable_cancelCallback,Vv=Ke.unstable_shouldYield,qv=Ke.unstable_requestPaint,Mt=Ke.unstable_now,jv=Ke.unstable_getCurrentPriorityLevel,Rf=Ke.unstable_ImmediatePriority,Of=Ke.unstable_UserBlockingPriority,Zr=Ke.unstable_NormalPriority,Yv=Ke.unstable_LowPriority,Df=Ke.unstable_IdlePriority,Gv=Ke.log,Qv=Ke.unstable_setDisableYieldValue,Ol=null,Rt=null;function Qn(e){if(typeof Gv=="function"&&Qv(e),Rt&&typeof Rt.setStrictMode=="function")try{Rt.setStrictMode(Ol,e)}catch{}}var Ot=Math.clz32?Math.clz32:Kv,Xv=Math.log,Zv=Math.LN2;function Kv(e){return e>>>=0,e===0?32:31-(Xv(e)/Zv|0)|0}var ir=256,lr=262144,rr=4194304;function ga(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function yo(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~l,a!==0?i=ga(a):(r&=o,r!==0?i=ga(r):n||(n=o&~e,n!==0&&(i=ga(n))))):(o=a&~l,o!==0?i=ga(o):r!==0?i=ga(r):n||(n=a&~e,n!==0&&(i=ga(n)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,n=t&-t,l>=n||l===32&&(n&4194048)!==0)?t:i}function Dl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _f(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Ot(n),i=1<<a;t|=e[a],n&=~i}return t}function Fv(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bf(){var e=rr;return rr<<=1,(rr&62914560)===0&&(rr=4194304),e}function ds(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _l(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Jv(e,t,n,a,i,l){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=r&~n;0<n;){var g=31-Ot(n),m=1<<g;o[g]=0,s[g]=-1;var d=u[g];if(d!==null)for(u[g]=null,g=0;g<d.length;g++){var h=d[g];h!==null&&(h.lane&=-536870913)}n&=~m}a!==0&&Uf(e,a,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function Uf(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Ot(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Hf(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Ot(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function Lf(e,t){var n=t&-t;return n=(n&42)!==0?1:Wu(n),(n&(e.suspendedLanes|t))!==0?0:n}function Wu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $u(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vf(){var e=le.p;return e!==0?e:(e=window.event,e===void 0?32:xm(e.type))}function Gd(e,t){var n=le.p;try{return le.p=e,t()}finally{le.p=n}}var On=Math.random().toString(36).slice(2),et="__reactFiber$"+On,wt="__reactProps$"+On,Di="__reactContainer$"+On,Qd="__reactEvents$"+On,Pv="__reactListeners$"+On,Iv="__reactHandles$"+On,Xd="__reactResources$"+On,Bl="__reactMarker$"+On,Kr="__reactLoad$"+On;function xo(e){delete e[et],delete e[wt],delete e[Pv],delete e[Iv]}function ba(e){var t;if(t=e[et])return t;for(var n=e.parentNode;n;){if(t=n[Di]||n[et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=uf(e);e!==null;){if(n=e[et])return n;e=uf(e)}return t}e=n,n=e.parentNode}return null}function _i(e){if(e=e[et]||e[Di]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function $i(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(S(33))}function ci(e){var t=e[Xd];return t||(t=e[Xd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ie(e){e[Bl]=!0}function qf(e){e[Kr]=void 0}var jf=new Set,Yf={};function _a(e,t){Si(e,t),Si(e+"Capture",t)}function Si(e,t){for(Yf[e]=t,e=0;e<t.length;e++)jf.add(t[e])}var Wv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zd={},Kd={};function $v(e){return Fs.call(Kd,e)?!0:Fs.call(Zd,e)?!1:Wv.test(e)?Kd[e]=!0:(Zd[e]=!0,!1)}var te=!1;function Fd(){var e=te;return te=!1,e}function Tr(e,t,n){if($v(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function or(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function xn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Et(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Gf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function e0(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){n=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Js(e){if(!e._valueTracker){var t=Gf(e)?"checked":"value";e._valueTracker=e0(e,t,""+e[t])}}function Qf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Gf(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var t0=/[\n"\\]/g;function Yt(e){return e.replace(t0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ps(e,t,n,a,i,l,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Et(t)):e.value!==""+Et(t)&&(e.value=""+Et(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?ps(e,Et(e.value)):ps(e,Et(t)):n!=null?ps(e,Et(n)):a!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Et(o):e.removeAttribute("name")}function Xf(e,t,n,a,i,l,r,o){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||n!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){Js(e);return}n=n!=null?""+Et(n):"",t=t!=null?""+Et(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Js(e)}function ps(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function di(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Et(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Zf(e,t,n){if(t!=null&&(t=""+Et(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Et(n):""}function Kf(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(S(92));if(Wi(a)){if(1<a.length)throw Error(S(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Et(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Js(e)}function wi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var n0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jd(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||n0.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ff(e,t,n){if(t!=null&&typeof t!="object")throw Error(S(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",te=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Jd(e,i,a),te=!0)}else for(var l in t)t.hasOwnProperty(l)&&Jd(e,l,t[l])}function ec(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var a0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),i0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kr(e){return i0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function un(){}var Is=null;function tc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ti=null,pi=null;function Pd(e){var t=_i(e);if(t&&(e=t.stateNode)){var n=e[wt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ps(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Yt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[wt]||null;if(!i)throw Error(S(90));Ps(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Qf(a)}break e;case"textarea":Zf(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&di(e,!!n.multiple,t,!1)}}}var fs=!1;function Jf(e,t,n){if(fs)return e(t,n);fs=!0;try{var a=e(t);return a}finally{if(fs=!1,(ti!==null||pi!==null)&&(_o(),ti&&(t=ti,e=pi,pi=ti=null,Pd(t),e)))for(t=0;t<e.length;t++)Pd(e[t])}}function ml(e,t){var n=e.stateNode;if(n===null)return null;var a=n[wt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(S(231,t,typeof n));return n}var En=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ws=!1;if(En)try{Za={},Object.defineProperty(Za,"passive",{get:function(){Ws=!0}}),window.addEventListener("test",Za,Za),window.removeEventListener("test",Za,Za)}catch{Ws=!1}var Za,Xn=null,nc=null,Er=null;function Pf(){if(Er)return Er;var e,t=nc,n=t.length,a,i="value"in Xn?Xn.value:Xn.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===i[l-a];a++);return Er=i.slice(e,1<a?1-a:void 0)}function Cr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function sr(){return!0}function Id(){return!1}function ft(e){function t(n,a,i,l,r){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?sr:Id,this.isPropagationStopped=Id,this}return xe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=sr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=sr)},persist:function(){},isPersistent:sr}),t}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},So=ft(da),Ul=xe({},da,{view:0,detail:0}),l0=ft(Ul),hs,gs,Zi,wo=xe({},Ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ac,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zi&&(Zi&&e.type==="mousemove"?(hs=e.screenX-Zi.screenX,gs=e.screenY-Zi.screenY):gs=hs=0,Zi=e),hs)},movementY:function(e){return"movementY"in e?e.movementY:gs}}),Wd=ft(wo),r0=xe({},wo,{dataTransfer:0}),o0=ft(r0),s0=xe({},Ul,{relatedTarget:0}),ms=ft(s0),u0=xe({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),c0=ft(u0),d0=xe({},da,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),p0=ft(d0),f0=xe({},da,{data:0}),$d=ft(f0),h0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},g0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},m0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function v0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=m0[e])?!!t[e]:!1}function ac(){return v0}var b0=xe({},Ul,{key:function(e){if(e.key){var t=h0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Cr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?g0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ac,charCode:function(e){return e.type==="keypress"?Cr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),y0=ft(b0),x0=xe({},wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ep=ft(x0),S0=xe({},da,{submitter:0}),w0=ft(S0),A0=xe({},Ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ac}),T0=ft(A0),k0=xe({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),E0=ft(k0),C0=xe({},wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),N0=ft(C0),z0=xe({},da,{newState:0,oldState:0,source:0}),M0=ft(z0),R0=[9,13,27,32],ic=En&&"CompositionEvent"in window,nl=null;En&&"documentMode"in document&&(nl=document.documentMode);var O0=En&&"TextEvent"in window&&!nl,If=En&&(!ic||nl&&8<nl&&11>=nl),tp=" ",np=!1;function Wf(e,t){switch(e){case"keyup":return R0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $f(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ni=!1;function D0(e,t){switch(e){case"compositionend":return $f(t);case"keypress":return t.which!==32?null:(np=!0,tp);case"textInput":return e=t.data,e===tp&&np?null:e;default:return null}}function _0(e,t){if(ni)return e==="compositionend"||!ic&&Wf(e,t)?(e=Pf(),Er=nc=Xn=null,ni=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return If&&t.locale!=="ko"?null:t.data;default:return null}}var B0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ap(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!B0[e.type]:t==="textarea"}function eh(e,t,n,a){ti?pi?pi.push(a):pi=[a]:ti=a,t=mo(t,"onChange"),0<t.length&&(n=new So("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var al=null,vl=null;function U0(e){Jg(e,0)}function Ao(e){var t=$i(e);if(Qf(t))return e}function ip(e,t){if(e==="change")return t}var th=!1;En&&(En?(cr="oninput"in document,cr||(vs=document.createElement("div"),vs.setAttribute("oninput","return;"),cr=typeof vs.oninput=="function"),ur=cr):ur=!1,th=ur&&(!document.documentMode||9<document.documentMode));var ur,cr,vs;function lp(){al&&(al.detachEvent("onpropertychange",nh),vl=al=null)}function nh(e){if(e.propertyName==="value"&&Ao(vl)){var t=[];eh(t,vl,e,tc(e)),Jf(U0,t)}}function H0(e,t,n){e==="focusin"?(lp(),al=t,vl=n,al.attachEvent("onpropertychange",nh)):e==="focusout"&&lp()}function L0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ao(vl)}function V0(e,t){if(e==="click")return Ao(t)}function q0(e,t){if(e==="input"||e==="change")return Ao(t)}function j0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var _t=typeof Object.is=="function"?Object.is:j0;function bl(e,t){if(_t(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Fs.call(t,i)||!_t(e[i],t[i]))return!1}return!0}function $s(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function rp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function op(e,t){var n=rp(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=rp(n)}}function ah(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ah(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ih(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$s(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=$s(e.document)}return t}function lc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Y0=En&&"documentMode"in document&&11>=document.documentMode,ai=null,eu=null,il=null,tu=!1;function sp(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;tu||ai==null||ai!==$s(a)||(a=ai,"selectionStart"in a&&lc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),il&&bl(il,a)||(il=a,a=mo(eu,"onSelect"),0<a.length&&(t=new So("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=ai)))}function fa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ii={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionrun:fa("Transition","TransitionRun"),transitionstart:fa("Transition","TransitionStart"),transitioncancel:fa("Transition","TransitionCancel"),transitionend:fa("Transition","TransitionEnd")},bs={},lh={};En&&(lh=document.createElement("div").style,"AnimationEvent"in window||(delete ii.animationend.animation,delete ii.animationiteration.animation,delete ii.animationstart.animation),"TransitionEvent"in window||delete ii.transitionend.transition);function Ba(e){if(bs[e])return bs[e];if(!ii[e])return e;var t=ii[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in lh)return bs[e]=t[n];return e}var rh=Ba("animationend"),oh=Ba("animationiteration"),sh=Ba("animationstart"),G0=Ba("transitionrun"),Q0=Ba("transitionstart"),X0=Ba("transitioncancel"),uh=Ba("transitionend"),ch=new Map,nu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nu.push("scrollEnd");function $t(e,t){ch.set(e,t),_a(t,[e])}var Z0=0;function Cn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Wt.identifierPrefix;var n=Z0++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function up(e){if(e==null||typeof e=="string")return e;var t=null,n=yi;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function Dn(e,t){return e=up(e),t=up(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Fr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Vt=[],li=0,rc=0;function To(){for(var e=li,t=rc=li=0;t<e;){var n=Vt[t];Vt[t++]=null;var a=Vt[t];Vt[t++]=null;var i=Vt[t];Vt[t++]=null;var l=Vt[t];if(Vt[t++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}l!==0&&dh(n,i,l)}}function ko(e,t,n,a){Vt[li++]=e,Vt[li++]=t,Vt[li++]=n,Vt[li++]=a,rc|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function oc(e,t,n,a){return ko(e,t,n,a),Jr(e)}function Ua(e,t){return ko(e,null,null,t),Jr(e)}function dh(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,l=e.return;l!==null;)l.childLanes|=n,a=l.alternate,a!==null&&(a.childLanes|=n),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Ot(n),e=l.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),l):null}function Jr(e){if(50<hl)throw hl=0,Hr=null,Error(S(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ri={};function K0(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,t,n,a){return new K0(e,t,n,a)}function sc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Tn(e,t){var n=e.alternate;return n===null?(n=yt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ph(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Nr(e,t,n,a,i,l){var r=0;if(a=e,typeof a=="function")sc(a)&&(r=1);else if(typeof a=="string")r=y1(e,n,pn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Gs:return e=yt(31,n,t,i),e.elementType=Gs,e.lanes=l,e;case $a:return Sa(n.children,i,l,t);case zf:r=8,i|=24;break;case qs:return e=yt(12,n,t,i|2),e.elementType=qs,e.lanes=l,e;case js:return e=yt(13,n,t,i),e.elementType=js,e.lanes=l,e;case Ys:return e=yt(19,n,t,i),e.elementType=Ys,e.lanes=l,e;case _v:case Qs:return e=i|32,e=yt(30,n,t,e),e.elementType=Qs,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case sn:r=10;break e;case Mf:r=9;break e;case Ju:r=11;break e;case Pu:r=14;break e;case jn:r=16,a=null;break e}r=29,n=Error(S(130,e===null?"null":typeof e,"")),a=null}return t=yt(r,n,t,i),t.elementType=e,t.type=a,t.lanes=l,t}function Sa(e,t,n,a){return e=yt(7,e,a,t),e.lanes=n,e}function ys(e,t,n){return e=yt(6,e,null,t),e.lanes=n,e}function fh(e){var t=yt(18,null,null,0);return t.stateNode=e,t}function xs(e,t,n){return t=yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cp=new WeakMap;function Gt(e,t){if(typeof e=="object"&&e!==null){var n=cp.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Yd(t)},cp.set(e,t),t)}return{value:e,source:t,stack:Yd(t)}}var oi=[],si=0,Pr=null,yl=0,qt=[],jt=0,ra=null,cn=1,dn="";function wn(e,t){oi[si++]=yl,oi[si++]=Pr,Pr=e,yl=t}function hh(e,t,n){qt[jt++]=cn,qt[jt++]=dn,qt[jt++]=ra,ra=e;var a=cn;e=dn;var i=32-Ot(a)-1;a&=~(1<<i),n+=1;var l=32-Ot(t)+i;if(30<l){var r=i-i%5;l=(a&(1<<r)-1).toString(32),a>>=r,i-=r,cn=1<<32-Ot(t)+i|n<<i|a,dn=l+e}else cn=1<<l|n<<i|a,dn=e}function Eo(e){e.return!==null&&(wn(e,1),hh(e,1,0))}function uc(e){for(;e===Pr;)Pr=oi[--si],oi[si]=null,yl=oi[--si],oi[si]=null;for(;e===ra;)ra=qt[--jt],qt[jt]=null,dn=qt[--jt],qt[jt]=null,cn=qt[--jt],qt[jt]=null}function gh(e,t){qt[jt++]=cn,qt[jt++]=dn,qt[jt++]=ra,cn=t.id,dn=t.overflow,ra=e}var We=null,Te=null,J=!1,In=null,Qt=!1,au=Error(S(519));function oa(e){var t=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xl(Gt(t,e)),au}function dp(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[et]=e,t[wt]=a,n){case"dialog":P("cancel",t),P("close",t);break;case"iframe":case"object":case"embed":P("load",t);break;case"video":case"audio":for(n=0;n<Tl.length;n++)P(Tl[n],t);break;case"source":P("error",t);break;case"img":case"image":case"link":P("error",t),P("load",t);break;case"details":P("toggle",t);break;case"input":P("invalid",t),Xf(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":P("invalid",t);break;case"textarea":P("invalid",t),Kf(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Ig(t.textContent,n)?(a.popover!=null&&(P("beforetoggle",t),P("toggle",t)),a.onScroll!=null&&P("scroll",t),a.onScrollEnd!=null&&P("scrollend",t),a.onClick!=null&&(t.onclick=un),t=!0):t=!1,t||oa(e,!0)}function Ir(e){for(We=e.return;We;)switch(We.tag){case 5:case 31:case 13:Qt=!1;return;case 27:case 3:Qt=!0;return;default:We=We.return}}function Ka(e){if(e!==We)return!1;if(!J)return Ir(e),J=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||ju(e.type,e.memoizedProps)),n=!n),n&&Te&&oa(e),Ir(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));Te=sf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));Te=sf(e)}else t===27?(t=Te,pa(e.type)?(e=Xu,Xu=null,Te=e):Te=t):Te=We?Xt(e.stateNode.nextSibling):null;return!0}function ka(){Te=We=null,J=!1}function Ss(){var e=In;return e!==null&&(vt===null?vt=e:vt.push.apply(vt,e),In=null),e}function xl(e){In===null?In=[e]:In.push(e)}var iu=gn(null),Ha=null,An=null;function Zn(e,t,n){ke(iu,t._currentValue),t._currentValue=n}function kn(e){e._currentValue=iu.current,nt(iu)}function zr(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function lu(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var r=i.child;l=l.firstContext;e:for(;l!==null;){var o=l;l=i;for(var s=0;s<t.length;s++)if(o.context===t[s]){l.lanes|=n,o=l.alternate,o!==null&&(o.lanes|=n),zr(l.return,n,e),a||(r=null);break e}l=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(S(341));r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),zr(r,n,e),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,r=i.alternate,r!==null&&(r.lanes|=n),zr(i.return,n,e),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Ea(e,t,n,a){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(S(387));if(r=r.memoizedProps,r!==null){var o=i.type;_t(i.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(i===Gr.current){if(r=i.alternate,r===null)throw Error(S(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Mi):e=[Mi])}i=i.return}return e!==null&&lu(t,e,n,a),t.flags|=262144,e!==null}function Wr(e){for(e=e.firstContext;e!==null;){if(!_t(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ca(e){Ha=e,An=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function tt(e){return mh(Ha,e)}function dr(e,t){return Ha===null&&Ca(e),mh(e,t)}function mh(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},An===null){if(e===null)throw Error(S(308));An=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else An=An.next=t;return n}var F0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},J0=Ke.unstable_scheduleCallback,P0=Ke.unstable_NormalPriority,Ye={$$typeof:sn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cc(){return{controller:new F0,data:new Map,refCount:0}}function Hl(e){e.refCount--,e.refCount===0&&J0(P0,function(){e.controller.abort()})}function pp(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var el=null;function I0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ll=null,ru=0,Na=0,fi=null;function W0(e,t){if(ll===null){var n=ll=[];ru=0,Na=Lc(),fi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return ru++,t.then(fp,fp),t}function fp(){if(--ru===0&&(el=null,ll!==null)){fi!==null&&(fi.status="fulfilled");var e=ll;ll=null,Na=0,fi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function $0(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var hp=L.S;L.S=function(e,t){if(_g=Mt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&W0(e,t),el!==null)for(var n=Ci;n!==null;)pp(n,el),n=n.next;if(n=e.types,n!==null){for(var a=Ci;a!==null;)pp(a,n),a=a.next;if(Na!==0){a=el,a===null&&(a=el=[]);for(var i=0;i<n.length;i++){var l=n[i];a.indexOf(l)===-1&&a.push(l)}}}hp!==null&&hp(e,t)};var wa=gn(null);function dc(){var e=wa.current;return e!==null?e:ye.pooledCache}function Mr(e,t){t===null?ke(wa,wa.current):ke(wa,t.pool)}function vh(){var e=dc();return e===null?null:{parent:Ye._currentValue,pool:e}}var Bi=Error(S(460)),pc=Error(S(474)),Co=Error(S(542)),$r={then:function(){}};function gp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function bh(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(un,un),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,vp(e),e===void 0&&!("reason"in t)?Error(S(600)):e;default:if(typeof t.status=="string")t.then(un,un);else{if(e=ye,e!==null&&100<e.shellSuspendCounter)throw Error(S(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,vp(e),e}throw Aa=t,Bi}}function ma(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Aa=n,Bi):n}}var Aa=null;function mp(){if(Aa===null)throw Error(S(459));var e=Aa;return Aa=null,e}function vp(e){if(e===Bi||e===Co)throw Error(S(483))}var hi=null,Sl=0;function pr(e){var t=Sl;return Sl+=1,hi===null&&(hi=[]),bh(hi,e,t)}function Ln(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function fr(e,t){throw t.$$typeof===Dv?Error(S(525)):(e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function yh(e){function t(f,p){if(e){var c=f.deletions;c===null?(f.deletions=[p],f.flags|=16):c.push(p)}}function n(f,p){if(!e)return null;for(;p!==null;)t(f,p),p=p.sibling;return null}function a(f){for(var p=new Map;f!==null;)f.key===null?p.set(f.index,f):p.set(f.key,f),f=f.sibling;return p}function i(f,p){return f=Tn(f,p),f.index=0,f.sibling=null,f}function l(f,p,c){return f.index=c,e?(c=f.alternate,c!==null?(c=c.index,c<p?(f.flags|=2,p):c):(f.flags|=134217730,p)):(f.flags|=1048576,p)}function r(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function o(f,p,c,v){return p===null||p.tag!==6?(p=ys(c,f.mode,v),p.return=f,p):(p=i(p,c),p.return=f,p)}function s(f,p,c,v){var b=c.type;return b===$a?(f=g(f,p,c.props.children,v,c.key),Ln(f,c),f):p!==null&&(p.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===jn&&ma(b)===p.type)?(p=i(p,c.props),Ln(p,c),p.return=f,p):(p=Nr(c.type,c.key,c.props,null,f.mode,v),Ln(p,c),p.return=f,p)}function u(f,p,c,v){return p===null||p.tag!==4||p.stateNode.containerInfo!==c.containerInfo||p.stateNode.implementation!==c.implementation?(p=xs(c,f.mode,v),p.return=f,p):(p=i(p,c.children||[]),p.return=f,p)}function g(f,p,c,v,b){return p===null||p.tag!==7?(p=Sa(c,f.mode,v,b),p.return=f,p):(p=i(p,c),p.return=f,p)}function m(f,p,c){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=ys(""+p,f.mode,c),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ar:return c=Nr(p.type,p.key,p.props,null,f.mode,c),Ln(c,p),c.return=f,c;case Ii:return p=xs(p,f.mode,c),p.return=f,p;case jn:return p=ma(p),m(f,p,c)}if(Wi(p)||Xi(p))return p=Sa(p,f.mode,c,null),p.return=f,p;if(typeof p.then=="function")return m(f,pr(p),c);if(p.$$typeof===sn)return m(f,dr(f,p),c);fr(f,p)}return null}function d(f,p,c,v){var b=p!==null?p.key:null;if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return b!==null?null:o(f,p,""+c,v);if(typeof c=="object"&&c!==null){switch(c.$$typeof){case ar:return c.key===b?s(f,p,c,v):null;case Ii:return c.key===b?u(f,p,c,v):null;case jn:return c=ma(c),d(f,p,c,v)}if(Wi(c)||Xi(c))return b!==null?null:g(f,p,c,v,null);if(typeof c.then=="function")return d(f,p,pr(c),v);if(c.$$typeof===sn)return d(f,p,dr(f,c),v);fr(f,c)}return null}function h(f,p,c,v,b){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return f=f.get(c)||null,o(p,f,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ar:return f=f.get(v.key===null?c:v.key)||null,s(p,f,v,b);case Ii:return f=f.get(v.key===null?c:v.key)||null,u(p,f,v,b);case jn:return v=ma(v),h(f,p,c,v,b)}if(Wi(v)||Xi(v))return f=f.get(c)||null,g(p,f,v,b,null);if(typeof v.then=="function")return h(f,p,c,pr(v),b);if(v.$$typeof===sn)return h(f,p,c,dr(p,v),b);fr(p,v)}return null}function w(f,p,c,v){for(var b=null,E=null,k=p,C=p=0,Q=null;k!==null&&C<c.length;C++){k.index>C?(Q=k,k=null):Q=k.sibling;var A=d(f,k,c[C],v);if(A===null){k===null&&(k=Q);break}e&&k&&A.alternate===null&&t(f,k),p=l(A,p,C),E===null?b=A:E.sibling=A,E=A,k=Q}if(C===c.length)return n(f,k),J&&wn(f,C),b;if(k===null){for(;C<c.length;C++)k=m(f,c[C],v),k!==null&&(p=l(k,p,C),E===null?b=k:E.sibling=k,E=k);return J&&wn(f,C),b}for(k=a(k);C<c.length;C++)Q=h(k,f,C,c[C],v),Q!==null&&(e&&(A=Q.alternate,A!==null&&k.delete(A.key===null?C:A.key)),p=l(Q,p,C),E===null?b=Q:E.sibling=Q,E=Q);return e&&k.forEach(function(K){return t(f,K)}),J&&wn(f,C),b}function T(f,p,c,v){if(c==null)throw Error(S(151));for(var b=null,E=null,k=p,C=p=0,Q=null,A=c.next();k!==null&&!A.done;C++,A=c.next()){k.index>C?(Q=k,k=null):Q=k.sibling;var K=d(f,k,A.value,v);if(K===null){k===null&&(k=Q);break}e&&k&&K.alternate===null&&t(f,k),p=l(K,p,C),E===null?b=K:E.sibling=K,E=K,k=Q}if(A.done)return n(f,k),J&&wn(f,C),b;if(k===null){for(;!A.done;C++,A=c.next())A=m(f,A.value,v),A!==null&&(p=l(A,p,C),E===null?b=A:E.sibling=A,E=A);return J&&wn(f,C),b}for(k=a(k);!A.done;C++,A=c.next())A=h(k,f,C,A.value,v),A!==null&&(e&&(Q=A.alternate,Q!==null&&k.delete(Q.key===null?C:Q.key)),p=l(A,p,C),E===null?b=A:E.sibling=A,E=A);return e&&k.forEach(function(V){return t(f,V)}),J&&wn(f,C),b}function N(f,p,c,v){if(typeof c=="object"&&c!==null&&c.type===$a&&c.key===null&&c.props.ref===void 0&&(c=c.props.children),typeof c=="object"&&c!==null){switch(c.$$typeof){case ar:e:{for(var b=c.key;p!==null;){if(p.key===b){if(b=c.type,b===$a){if(p.tag===7){n(f,p.sibling),v=i(p,c.props.children),Ln(v,c),v.return=f,f=v;break e}}else if(p.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===jn&&ma(b)===p.type){n(f,p.sibling),v=i(p,c.props),Ln(v,c),v.return=f,f=v;break e}n(f,p);break}else t(f,p);p=p.sibling}c.type===$a?(v=Sa(c.props.children,f.mode,v,c.key),Ln(v,c),v.return=f,f=v):(v=Nr(c.type,c.key,c.props,null,f.mode,v),Ln(v,c),v.return=f,f=v)}return r(f);case Ii:e:{for(b=c.key;p!==null;){if(p.key===b)if(p.tag===4&&p.stateNode.containerInfo===c.containerInfo&&p.stateNode.implementation===c.implementation){n(f,p.sibling),v=i(p,c.children||[]),v.return=f,f=v;break e}else{n(f,p);break}else t(f,p);p=p.sibling}v=xs(c,f.mode,v),v.return=f,f=v}return r(f);case jn:return c=ma(c),N(f,p,c,v)}if(Wi(c))return w(f,p,c,v);if(Xi(c)){if(b=Xi(c),typeof b!="function")throw Error(S(150));return c=b.call(c),T(f,p,c,v)}if(typeof c.then=="function")return N(f,p,pr(c),v);if(c.$$typeof===sn)return N(f,p,dr(f,c),v);fr(f,c)}return typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint"?(c=""+c,p!==null&&p.tag===6?(n(f,p.sibling),v=i(p,c),v.return=f,f=v):(n(f,p),v=ys(c,f.mode,v),v.return=f,f=v),r(f)):n(f,p)}return function(f,p,c,v){try{Sl=0;var b=N(f,p,c,v);return hi=null,b}catch(k){if(k===Bi||k===Co)throw k;var E=yt(29,k,null,f.mode);return E.lanes=v,E.return=f,E}finally{}}}var za=yh(!0),xh=yh(!1),Yn=!1;function fc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ou(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Wn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $n(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ie&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Jr(e),dh(e,null,n),t}return ko(e,a,t,n),Jr(e)}function rl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Hf(e,n)}}function ws(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};l===null?i=l=r:l=l.next=r,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var su=!1;function ol(){if(su){var e=fi;if(e!==null)throw e}}function sl(e,t,n,a){su=!1;var i=e.updateQueue;Yn=!1;var l=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,u=s.next;s.next=null,r===null?l=u:r.next=u,r=s;var g=e.alternate;g!==null&&(g=g.updateQueue,o=g.lastBaseUpdate,o!==r&&(o===null?g.firstBaseUpdate=u:o.next=u,g.lastBaseUpdate=s))}if(l!==null){var m=i.baseState;r=0,g=u=s=null,o=l;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(W&d)===d:(a&d)===d){d!==0&&d===Na&&(su=!0),g!==null&&(g=g.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var w=e,T=o;d=t;var N=n;switch(T.tag){case 1:if(w=T.payload,typeof w=="function"){m=w.call(N,m,d);break e}m=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=T.payload,d=typeof w=="function"?w.call(N,m,d):w,d==null)break e;m=xe({},m,d);break e;case 2:Yn=!0}}d=o.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=i.callbacks,h===null?i.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},g===null?(u=g=h,s=m):g=g.next=h,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);g===null&&(s=m),i.baseState=s,i.firstBaseUpdate=u,i.lastBaseUpdate=g,l===null&&(i.shared.lanes=0),ca|=r,e.lanes=r,e.memoizedState=m}}function Sh(e,t){if(typeof e!="function")throw Error(S(191,e));e.call(t)}function wh(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Sh(n[e],t)}var sa=gn(null),eo=gn(0);function bp(e,t){e=Rn,ke(eo,e),ke(sa,t),Rn=e|t.baseLanes}function uu(){ke(eo,Rn),ke(sa,sa.current)}function hc(){Rn=eo.current,nt(sa),nt(eo)}var lt=gn(null),st=null;function ea(e){var t=e.alternate;ke(at,at.current&1),ke(lt,e),st===null&&(t===null||sa.current!==null||t.memoizedState!==null)&&(st=e)}function cu(e){ke(at,at.current),ke(lt,e),st===null&&(st=e)}function Ah(e){e.tag===22?(ke(at,at.current),ke(lt,e),st===null&&(st=e)):ta()}function ta(){ke(at,at.current),ke(lt,lt.current)}function Ct(e){nt(lt),st===e&&(st=null),nt(at)}var at=gn(0);function wl(e,t){ke(lt,lt.current),ke(at,t)}function gc(e){nt(at),nt(lt),st===e&&(st=null)}function to(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Qu(n)||Yc(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Nn=0,X=null,me=null,je=null,no=!1,gi=!1,Ma=!1,ao=0,Al=0,mi=null,eb=0;function Ue(){throw Error(S(321))}function mc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_t(e[n],t[n]))return!1;return!0}function vc(e,t,n,a,i,l){return Nn=l,X=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,L.H=e===null||e.memoizedState===null?eg:tg,Ma=!1,l=n(a,i),Ma=!1,gi&&(l=kh(t,n,a,i)),Th(e),l}function Th(e){L.H=io;var t=me!==null&&me.next!==null;if(Nn=0,je=me=X=null,no=!1,Al=0,mi=null,t)throw Error(S(300));e===null||Ge||(e=e.dependencies,e!==null&&Wr(e)&&(Ge=!0))}function kh(e,t,n,a){X=e;var i=0;do{if(gi&&(mi=null),Al=0,gi=!1,25<=i)throw Error(S(301));if(i+=1,je=me=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}L.H=sb,l=t(n,a)}while(gi);return l}function tb(){var e=L.H,t=e.useState()[0];return t=typeof t.then=="function"?Ll(t):t,e=e.useState()[0],(me!==null?me.memoizedState:null)!==e&&(X.flags|=1024),t}function bc(){var e=ao!==0;return ao=0,e}function yc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function xc(e){if(no){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}no=!1}Nn=0,je=me=X=null,gi=!1,Al=ao=0,mi=null}function pt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return je===null?X.memoizedState=je=e:je=je.next=e,je}function Ve(){if(me===null){var e=X.alternate;e=e!==null?e.memoizedState:null}else e=me.next;var t=je===null?X.memoizedState:je.next;if(t!==null)je=t,me=e;else{if(e===null)throw X.alternate===null?Error(S(467)):Error(S(310));me=e,e={memoizedState:me.memoizedState,baseState:me.baseState,baseQueue:me.baseQueue,queue:me.queue,next:null},je===null?X.memoizedState=je=e:je=je.next=e}return je}function No(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ll(e){var t=Al;return Al+=1,mi===null&&(mi=[]),e=bh(mi,e,t),t=X,(je===null?t.memoizedState:je.next)===null&&(t=t.alternate,L.H=t===null||t.memoizedState===null?eg:tg),e}function zo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ll(e);if(e.$$typeof===Uv)return;if(e.$$typeof===sn)return tt(e)}throw Error(S(438,String(e)))}function Sc(e){var t=null,n=X.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=X.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=No(),X.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Bv;return t.index++,n}function zn(e,t){return typeof t=="function"?t(e):t}function Rr(e){var t=Ve();return wc(t,me,e)}function wc(e,t,n){var a=e.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=n;var i=e.baseQueue,l=a.pending;if(l!==null){if(i!==null){var r=i.next;i.next=l.next,l.next=r}t.baseQueue=i=l,a.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var o=r=null,s=null,u=t,g=!1;do{var m=u.lane&-536870913;if(m!==u.lane?(W&m)===m:(Nn&m)===m){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),m===Na&&(g=!0);else if((Nn&d)===d){u=u.next,d===Na&&(g=!0);continue}else m={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=m,r=l):s=s.next=m,X.lanes|=d,ca|=d;m=u.action,Ma&&n(l,m),l=u.hasEagerState?u.eagerState:n(l,m)}else d={lane:m,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=d,r=l):s=s.next=d,X.lanes|=m,ca|=m;u=u.next}while(u!==null&&u!==t);if(s===null?r=l:s.next=o,!_t(l,e.memoizedState)&&(Ge=!0,g&&(n=fi,n!==null)))throw n;e.memoizedState=l,e.baseState=r,e.baseQueue=s,a.lastRenderedState=l}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function As(e){var t=Ve(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var r=i=i.next;do l=e(l,r.action),r=r.next;while(r!==i);_t(l,t.memoizedState)||(Ge=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,a]}function Eh(e,t,n){var a=X,i=Ve(),l=J;if(l){if(n===void 0)throw Error(S(407));n=n()}else n=t();var r=!_t((me||i).memoizedState,n);if(r&&(i.memoizedState=n,Ge=!0),i=i.queue,Ac(zh.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||r||je!==null&&(je.memoizedState.tag&1)!==0,Ai(e?9:8,{destroy:void 0},Nh.bind(null,a,i,n,t),null),e){if(a.flags|=2048,ye===null)throw Error(S(349));l||(Nn&127)!==0||Ch(a,t,n)}return n}function Ch(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=X.updateQueue,t===null?(t=No(),X.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Nh(e,t,n,a){t.value=n,t.getSnapshot=a,Mh(t)&&Rh(e)}function zh(e,t,n){return n(function(){Mh(t)&&Rh(e)})}function Mh(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_t(e,n)}catch{return!0}}function Rh(e){var t=Ua(e,2);t!==null&&xt(t,e,2)}function du(e){var t=pt();if(typeof e=="function"){var n=e;if(e=n(),Ma){Qn(!0);try{n()}finally{Qn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:e},t}function Oh(e,t,n,a){return e.baseState=n,wc(e,me,typeof a=="function"?a:zn)}function nb(e,t,n,a,i){if(Ro(e))throw Error(S(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};L.T!==null?n(!0):l.isTransition=!1,a(l),n=t.pending,n===null?(l.next=t.pending=l,Dh(t,l)):(l.next=n.next,t.pending=n.next=l)}}function Dh(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var l=L.T,r={};r.types=l!==null?l.types:null,L.T=r;try{var o=n(i,a),s=L.S;s!==null&&s(r,o),yp(e,t,o)}catch(u){pu(e,t,u)}finally{l!==null&&r.types!==null&&(l.types=r.types),L.T=l}}else try{l=n(i,a),yp(e,t,l)}catch(u){pu(e,t,u)}}function yp(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){xp(e,t,a)},function(a){return pu(e,t,a)}):xp(e,t,n)}function xp(e,t,n){t.status="fulfilled",t.value=n,_h(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Dh(e,n)))}function pu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,_h(t),t=t.next;while(t!==a)}e.action=null}function _h(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Bh(e,t){return t}function Sp(e,t){if(J){var n=ye.formState;if(n!==null){e:{var a=X;if(J){if(Te){t:{for(var i=Te,l=Qt;i.nodeType!==8;){if(!l){i=null;break t}if(i=Xt(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){Te=Xt(i.nextSibling),a=i.data==="F!";break e}}oa(a)}a=!1}a&&(t=n[0])}}return n=pt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bh,lastRenderedState:t},n.queue=a,n=Ih.bind(null,X,a),a.dispatch=n,a=du(!1),l=Cc.bind(null,X,!1,a.queue),a=pt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=nb.bind(null,X,i,l,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function wp(e){var t=Ve();return Uh(t,me,e)}function Uh(e,t,n){if(t=wc(e,t,Bh)[0],e=Rr(zn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ll(t)}catch(r){throw r===Bi?Co:r}else a=t;t=Ve();var i=t.queue,l=i.dispatch;return n!==t.memoizedState&&(X.flags|=2048,Ai(9,{destroy:void 0},ab.bind(null,i,n),null)),[a,l,e]}function ab(e,t){e.action=t}function Ap(e){var t=Ve(),n=me;if(n!==null)return Uh(t,n,e);Ve(),t=t.memoizedState,n=Ve();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Ai(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=X.updateQueue,t===null&&(t=No(),X.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Hh(){return Ve().memoizedState}function Or(e,t,n,a){var i=pt();X.flags|=e,i.memoizedState=Ai(1|t,{destroy:void 0},n,a===void 0?null:a)}function Mo(e,t,n,a){var i=Ve();a=a===void 0?null:a;var l=i.memoizedState.inst;me!==null&&a!==null&&mc(a,me.memoizedState.deps)?i.memoizedState=Ai(t,l,n,a):(X.flags|=e,i.memoizedState=Ai(1|t,l,n,a))}function Tp(e,t){Or(8390656,8,e,t)}function Ac(e,t){Mo(2048,8,e,t)}function ib(e){X.flags|=4;var t=X.updateQueue;if(t===null)t=No(),X.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Lh(e){var t=Ve().memoizedState;return ib({ref:t,nextImpl:e}),function(){if((ie&2)!==0)throw Error(S(440));return t.impl.apply(void 0,arguments)}}function Vh(e,t){return Mo(4,2,e,t)}function qh(e,t){return Mo(4,4,e,t)}function jh(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Yh(e,t,n){n=n!=null?n.concat([e]):null,Mo(4,4,jh.bind(null,t,e),n)}function Tc(){}function Gh(e,t){var n=Ve();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&mc(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Qh(e,t){var n=Ve();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&mc(t,a[1]))return a[0];if(a=e(),Ma){Qn(!0);try{e()}finally{Qn(!1)}}return n.memoizedState=[a,t],a}function kc(e,t,n){return n===void 0||(Nn&1073741824)!==0&&(W&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Ug(),X.lanes|=e,ca|=e,n)}function Xh(e,t,n,a){return _t(n,t)?n:sa.current!==null?(e=kc(e,n,a),_t(e,t)||(Ge=!0),e):(Nn&106)===0||(Nn&1073741824)!==0&&(W&261930)===0?(Ge=!0,e.memoizedState=n):(e=Ug(),X.lanes|=e,ca|=e,t)}function Zh(e,t,n,a,i){var l=le.p;le.p=l!==0&&8>l?l:8;var r=L.T,o={};o.types=r!==null?r.types:null,L.T=o,Cc(e,!1,t,n);try{var s=i(),u=L.S;if(u!==null&&u(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=$0(s,a);ul(e,t,g,Dt(e))}else ul(e,t,a,Dt(e))}catch(m){ul(e,t,{then:function(){},status:"rejected",reason:m},Dt())}finally{le.p=l,r!==null&&o.types!==null&&(r.types=o.types),L.T=r}}function lb(){}function fu(e,t,n,a){if(e.tag!==5)throw Error(S(476));var i=Kh(e).queue;Zh(e,i,t,xa,n===null?lb:function(){return Fh(e),n(a)})}function Kh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:xa,baseState:xa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:xa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Fh(e){var t=Kh(e);t.next===null&&(t=e.alternate.memoizedState),ul(e,t.next.queue,{},Dt())}function Ec(){return tt(Mi)}function Jh(){return Ve().memoizedState}function Ph(){return Ve().memoizedState}function rb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Dt();e=Wn(n);var a=$n(t,e,n);a!==null&&(xt(a,t,n),rl(a,t,n)),t={cache:cc()},e.payload=t;return}t=t.return}}function ob(e,t,n){var a=Dt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ro(e)?Wh(t,n):(n=oc(e,t,n,a),n!==null&&(xt(n,e,a),$h(n,t,a)))}function Ih(e,t,n){var a=Dt();ul(e,t,n,a)}function ul(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ro(e))Wh(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,o=l(r,n);if(i.hasEagerState=!0,i.eagerState=o,_t(o,r))return ko(e,t,i,0),ye===null&&To(),!1}catch{}finally{}if(n=oc(e,t,i,a),n!==null)return xt(n,e,a),$h(n,t,a),!0}return!1}function Cc(e,t,n,a){if(a={lane:2,revertLane:Lc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ro(e)){if(t)throw Error(S(479))}else t=oc(e,n,a,2),t!==null&&xt(t,e,2)}function Ro(e){var t=e.alternate;return e===X||t!==null&&t===X}function Wh(e,t){gi=no=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function $h(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Hf(e,n)}}var io={readContext:tt,use:zo,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useLayoutEffect:Ue,useInsertionEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useSyncExternalStore:Ue,useId:Ue,useHostTransitionStatus:Ue,useFormState:Ue,useActionState:Ue,useOptimistic:Ue,useMemoCache:Ue,useCacheRefresh:Ue,useEffectEvent:Ue},eg={readContext:tt,use:zo,useCallback:function(e,t){return pt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:Tp,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Or(4194308,4,jh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Or(4194308,4,e,t)},useInsertionEffect:function(e,t){Or(4,2,e,t)},useMemo:function(e,t){var n=pt();t=t===void 0?null:t;var a=e();if(Ma){Qn(!0);try{e()}finally{Qn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=pt();if(n!==void 0){var i=n(t);if(Ma){Qn(!0);try{n(t)}finally{Qn(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=ob.bind(null,X,e),[a.memoizedState,e]},useRef:function(e){var t=pt();return e={current:e},t.memoizedState=e},useState:function(e){e=du(e);var t=e.queue,n=Ih.bind(null,X,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Tc,useDeferredValue:function(e,t){var n=pt();return kc(n,e,t)},useTransition:function(){var e=du(!1);return e=Zh.bind(null,X,e.queue,!0,!1),pt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=X,i=pt();if(J){if(n===void 0)throw Error(S(407));n=n()}else{if(n=t(),ye===null)throw Error(S(349));(W&127)!==0||Ch(a,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,Tp(zh.bind(null,a,l,e),[e]),a.flags|=2048,Ai(9,{destroy:void 0},Nh.bind(null,a,l,n,t),null),n},useId:function(){var e=pt(),t=ye.identifierPrefix;if(J){var n=dn,a=cn;n=(a&~(1<<32-Ot(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ao++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=eb++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ec,useFormState:Sp,useActionState:Sp,useOptimistic:function(e){var t=pt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cc.bind(null,X,!0,n),n.dispatch=t,[e,t]},useMemoCache:Sc,useCacheRefresh:function(){return pt().memoizedState=rb.bind(null,X)},useEffectEvent:function(e){var t=pt(),n={impl:e};return t.memoizedState=n,function(){if((ie&2)!==0)throw Error(S(440));return n.impl.apply(void 0,arguments)}}},tg={readContext:tt,use:zo,useCallback:Gh,useContext:tt,useEffect:Ac,useImperativeHandle:Yh,useInsertionEffect:Vh,useLayoutEffect:qh,useMemo:Qh,useReducer:Rr,useRef:Hh,useState:function(){return Rr(zn)},useDebugValue:Tc,useDeferredValue:function(e,t){var n=Ve();return Xh(n,me.memoizedState,e,t)},useTransition:function(){var e=Rr(zn)[0],t=Ve().memoizedState;return[typeof e=="boolean"?e:Ll(e),t]},useSyncExternalStore:Eh,useId:Jh,useHostTransitionStatus:Ec,useFormState:wp,useActionState:wp,useOptimistic:function(e,t){var n=Ve();return Oh(n,me,e,t)},useMemoCache:Sc,useCacheRefresh:Ph,useEffectEvent:Lh},sb={readContext:tt,use:zo,useCallback:Gh,useContext:tt,useEffect:Ac,useImperativeHandle:Yh,useInsertionEffect:Vh,useLayoutEffect:qh,useMemo:Qh,useReducer:As,useRef:Hh,useState:function(){return As(zn)},useDebugValue:Tc,useDeferredValue:function(e,t){var n=Ve();return me===null?kc(n,e,t):Xh(n,me.memoizedState,e,t)},useTransition:function(){var e=As(zn)[0],t=Ve().memoizedState;return[typeof e=="boolean"?e:Ll(e),t]},useSyncExternalStore:Eh,useId:Jh,useHostTransitionStatus:Ec,useFormState:Ap,useActionState:Ap,useOptimistic:function(e,t){var n=Ve();return me!==null?Oh(n,me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Sc,useCacheRefresh:Ph,useEffectEvent:Lh};function Ts(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:xe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Dt(),i=Wn(a);i.payload=t,n!=null&&(i.callback=n),t=$n(e,i,a),t!==null&&(xt(t,e,a),rl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Dt(),i=Wn(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=$n(e,i,a),t!==null&&(xt(t,e,a),rl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Dt(),a=Wn(n);a.tag=2,t!=null&&(a.callback=t),t=$n(e,a,n),t!==null&&(xt(t,e,n),rl(t,e,n))}};function kp(e,t,n,a,i,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,l,r):t.prototype&&t.prototype.isPureReactComponent?!bl(n,a)||!bl(i,l):!0}function Ep(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&hu.enqueueReplaceState(t,t.state,null)}function Ra(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=xe({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function ng(e){Fr(e)}function ag(e){console.error(e)}function ig(e){Fr(e)}function lo(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Cp(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function gu(e,t,n){return n=Wn(n),n.tag=3,n.payload={element:null},n.callback=function(){lo(e,t)},n}function lg(e){return e=Wn(e),e.tag=3,e}function rg(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var l=a.value;e.payload=function(){return i(l)},e.callback=function(){Cp(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Cp(t,n,a),typeof i!="function"&&(na===null?na=new Set([this]):na.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function ub(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ea(t,n,i,!0),n=lt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return st===null?ho():n.alternate===null&&He===0&&(He=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===$r?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Rs(e,a,i)),!1;case 22:return n.flags|=65536,a===$r?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Rs(e,a,i)),!1}throw Error(S(435,n.tag))}return Rs(e,a,i),ho(),!1}if(J)return t=lt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==au&&(e=Error(S(422),{cause:a}),xl(Gt(e,n)))):(a!==au&&(t=Error(S(423),{cause:a}),xl(Gt(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=Gt(a,n),i=gu(e.stateNode,a,i),ws(e,i),He!==4&&(He=2)),!1;var l=Error(S(520),{cause:a});if(l=Gt(l,n),fl===null?fl=[l]:fl.push(l),He!==4&&(He=2),t===null)return!0;a=Gt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=gu(n.stateNode,a,e),ws(n,e),!1;case 1:if(t=n.type,l=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(na===null||!na.has(l))))return n.flags|=65536,i&=-i,n.lanes|=i,i=lg(i),rg(i,e,n,a),ws(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Nc=Error(S(461)),Ge=!1;function Xe(e,t,n,a){t.child=e===null?xh(t,null,n,a):za(t,e.child,n,a)}function Np(e,t,n,a,i){n=n.render;var l=t.ref;if("ref"in a){var r={};for(var o in a)o!=="ref"&&(r[o]=a[o])}else r=a;return Ca(t),a=vc(e,t,n,r,l,i),o=bc(),e!==null&&!Ge?(yc(e,t,i),Mn(e,t,i)):(J&&o&&Eo(t),t.flags|=1,Xe(e,t,a,i),t.child)}function zp(e,t,n,a,i){if(e===null){var l=n.type;return typeof l=="function"&&!sc(l)&&l.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=l,og(e,t,l,a,i)):(e=Nr(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Mc(e,i)){var r=l.memoizedProps;if(n=n.compare,n=n!==null?n:bl,n(r,a)&&e.ref===t.ref)return Mn(e,t,i)}return t.flags|=1,e=Tn(l,a),e.ref=t.ref,e.return=t,t.child=e}function og(e,t,n,a,i){if(e!==null){var l=e.memoizedProps;if(bl(l,a)&&e.ref===t.ref)if(Ge=!1,t.pendingProps=a=l,Mc(e,i))(e.flags&131072)!==0&&(Ge=!0);else return t.lanes=e.lanes,Mn(e,t,i)}return mu(e,t,n,a,i)}function sg(e,t,n,a){var i=a.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~l}else a=0,t.child=null;return Mp(e,t,l,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Mr(t,l!==null?l.cachePool:null),l!==null?bp(t,l):uu(),Ah(t);else return a=t.lanes=536870912,Mp(e,t,l!==null?l.baseLanes|n:n,n,a)}else l!==null?(Mr(t,l.cachePool),bp(t,l),ta(),t.memoizedState=null):(e!==null&&Mr(t,null),uu(),ta());return Xe(e,t,i,n),t.child}function cl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mp(e,t,n,a,i){var l=dc();return l=l===null?null:{parent:Ye._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&Mr(t,null),uu(),Ah(t),e!==null&&Ea(e,t,a,!0),t.childLanes=i,null}function Dr(e,t){return t=Oo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Rp(e,t,n){return za(t,e.child,null,n),e=Dr(t,t.pendingProps),e.flags|=2,Ct(t),t.memoizedState=null,e}function cb(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(J){if(a.mode==="hidden")return e=Dr(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},cl(null,e);if(cu(t),(e=Te)?(e=sm(e,Qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra!==null?{id:cn,overflow:dn}:null,retryLane:536870912,hydrationErrors:null},n=fh(e),n.return=t,t.child=n,We=t,Te=null)):e=null,e===null)throw oa(t);return t.lanes=536870912,null}return Dr(t,a)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(cu(t),i)if(t.flags&256)t.flags&=-257,t=Rp(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(S(558));else if(Ge||Ea(e,t,n,!1),i=(n&e.childLanes)!==0,Ge||i){if(sa.current===null){if(a=ye,a!==null&&(r=Lf(a,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,Ua(e,r),xt(a,e,r),Nc;ho()}t=Rp(e,t,n)}else e=l.treeContext,Te=Xt(r.nextSibling),We=t,J=!0,In=null,Qt=!1,e!==null&&gh(t,e),t=Dr(t,a),t.flags|=134221824;return t}return e=Tn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ja(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(S(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function mu(e,t,n,a,i){return Ca(t),n=vc(e,t,n,a,void 0,i),a=bc(),e!==null&&!Ge?(yc(e,t,i),Mn(e,t,i)):(J&&a&&Eo(t),t.flags|=1,Xe(e,t,n,i),t.child)}function Op(e,t,n,a,i,l){return Ca(t),t.updateQueue=null,n=kh(t,a,n,i),Th(e),a=bc(),e!==null&&!Ge?(yc(e,t,l),Mn(e,t,l)):(J&&a&&Eo(t),t.flags|=1,Xe(e,t,n,l),t.child)}function Dp(e,t,n,a,i){if(Ca(t),t.stateNode===null){var l=ri,r=n.contextType;typeof r=="object"&&r!==null&&(l=tt(r)),l=new n(a,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=hu,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=a,l.state=t.memoizedState,l.refs={},fc(t),r=n.contextType,l.context=typeof r=="object"&&r!==null?tt(r):ri,l.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Ts(t,n,r,a),l.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&hu.enqueueReplaceState(l,l.state,null),sl(t,a,l,i),ol(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){l=t.stateNode;var o=t.memoizedProps,s=Ra(n,o);l.props=s;var u=l.context,g=n.contextType;r=ri,typeof g=="object"&&g!==null&&(r=tt(g));var m=n.getDerivedStateFromProps;g=typeof m=="function"||typeof l.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,g||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o||u!==r)&&Ep(t,l,a,r),Yn=!1;var d=t.memoizedState;l.state=d,sl(t,a,l,i),ol(),u=t.memoizedState,o||d!==u||Yn?(typeof m=="function"&&(Ts(t,n,m,a),u=t.memoizedState),(s=Yn||kp(t,n,s,a,d,u,r))?(g||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),l.props=a,l.state=u,l.context=r,a=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{l=t.stateNode,ou(e,t),r=t.memoizedProps,g=Ra(n,r),l.props=g,m=t.pendingProps,d=l.context,u=n.contextType,s=ri,typeof u=="object"&&u!==null&&(s=tt(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==m||d!==s)&&Ep(t,l,a,s),Yn=!1,d=t.memoizedState,l.state=d,sl(t,a,l,i),ol();var h=t.memoizedState;r!==m||d!==h||Yn||e!==null&&e.dependencies!==null&&Wr(e.dependencies)?(typeof o=="function"&&(Ts(t,n,o,a),h=t.memoizedState),(g=Yn||kp(t,n,g,a,d,h,s)||e!==null&&e.dependencies!==null&&Wr(e.dependencies))?(u||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(a,h,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(a,h,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),l.props=a,l.state=h,l.context=s,a=g):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return l=a,Ja(e,t),a=(t.flags&128)!==0,l||a?(l=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&a?(t.child=za(t,e.child,null,i),t.child=za(t,null,n,i)):Xe(e,t,n,i),t.memoizedState=l.state,e=t.child):e=Mn(e,t,i),e}function _p(e,t,n,a){return ka(),t.flags|=256,Xe(e,t,n,a),t.child}var vu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bu(e){return{baseLanes:e,cachePool:vh()}}function yu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=zt),e}function ug(e,t,n){var a=t.pendingProps,i=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(at.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(J){if(i?ea(t):ta(),(e=Te)?(e=sm(e,Qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra!==null?{id:cn,overflow:dn}:null,retryLane:536870912,hydrationErrors:null},n=fh(e),n.return=t,t.child=n,We=t,Te=null)):e=null,e===null)throw oa(t);return Yc(e)?t.lanes=32:t.lanes=536870912,null}return l=a.children,a=a.fallback,i?(ta(),i=t.mode,l=Oo({mode:"hidden",children:l},i),a=Sa(a,i,n,null),l.return=t,a.return=t,l.sibling=a,t.child=l,a=t.child,a.memoizedState=bu(n),a.childLanes=yu(e,r,n),t.memoizedState=vu,cl(null,a)):(ea(t),zc(t,l))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return db(e,t,l,r,a,s,o,n)}return i?(ta(),i=a.fallback,l=t.mode,o=e.child,s=o.sibling,a=Tn(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,s!==null?i=Tn(s,i):(i=Sa(i,l,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,cl(null,a),a=t.child,i=e.child.memoizedState,i===null?i=bu(n):(l=i.cachePool,l!==null?(o=Ye._currentValue,l=l.parent!==o?{parent:o,pool:o}:l):l=vh(),i={baseLanes:i.baseLanes|n,cachePool:l}),a.memoizedState=i,a.childLanes=yu(e,r,n),t.memoizedState=vu,cl(e.child,a)):(ea(t),n=e.child,e=n.sibling,n=Tn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function zc(e,t){return t=Oo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Oo(e,t){return e=yt(22,e,null,t),e.lanes=0,e}function hr(e,t,n){return za(t,e.child,null,n),e=zc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function db(e,t,n,a,i,l,r,o){if(n)return t.flags&256?(ea(t),t.flags&=-257,hr(e,t,o)):t.memoizedState!==null?(ta(),t.child=e.child,t.flags|=128,null):(ta(),l=i.fallback,r=t.mode,i=Oo({mode:"visible",children:i.children},r),l=Sa(l,r,o,null),l.flags|=2,i.return=t,l.return=t,i.sibling=l,t.child=i,za(t,e.child,null,o),i=t.child,i.memoizedState=bu(o),i.childLanes=yu(e,a,o),t.memoizedState=vu,cl(null,i));if(ea(t),Yc(l)){if(a=l.nextSibling&&l.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(S(419)),i.stack="",i.digest=a,xl({value:i,source:null,stack:null})),hr(e,t,o)}if(Ge||Ea(e,t,o,!1),a=(o&e.childLanes)!==0,Ge||a){if(sa.current!==null)return hr(e,t,o);if(a=ye,a!==null&&(i=Lf(a,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,Ua(e,i),xt(a,e,i),Nc;return Qu(l)||ho(),hr(e,t,o)}return Qu(l)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Te=Xt(l.nextSibling),We=t,J=!0,In=null,Qt=!1,e!==null&&gh(t,e),t=zc(t,i.children),t.flags|=134221824,t)}function Bp(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),zr(e.return,t,n)}function Up(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&to(n)===null&&(t=e),e=e.sibling}return t}function gr(e,t,n,a,i,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=i,r.treeForkCount=l)}function ks(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function xu(e,t,n){var a=t.pendingProps,i=a.revealOrder,l=a.tail;a=a.children;var r=at.current;if(t.flags&128)return wl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,wl(t,r),i==="backwards"&&e!==null?(ks(e),Xe(e,t,a,n),ks(e)):Xe(e,t,a,n),a=J?yl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bp(e,n,t);else if(e.tag===19)Bp(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=Up(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ks(t)),gr(t,!0,i,null,l,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&to(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}gr(t,!0,n,null,l,a);break;case"together":gr(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Up(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),gr(t,!1,i,n,l,a)}return t.child}function Hp(e,t,n){var a=t.pendingProps;return Zn(t,t.type,a.value),Xe(e,t,a.children,n),t.child}function Mn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ca|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ea(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,n=Tn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Tn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Wr(e)))}function pb(e,t,n){switch(t.tag){case 3:Qr(t,t.stateNode.containerInfo),Zn(t,Ye,e.memoizedState.cache),ka();break;case 27:case 5:Ks(t);break;case 4:Qr(t,t.stateNode.containerInfo);break;case 10:Zn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,cu(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ea(t),t.flags|=128,null;a=Ea(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?ug(e,t,n):(ea(t),e=Mn(e,t,n),e!==null?e.sibling:null)}ea(t);break;case 19:if(t.flags&128)return xu(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Ea(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return xu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),wl(t,at.current),a)break;return null;case 22:return t.lanes=0,sg(e,t,n,t.pendingProps);case 24:Zn(t,Ye,e.memoizedState.cache)}return Mn(e,t,n)}function cg(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ge=!0;else{if(!Mc(e,n)&&(t.flags&128)===0)return Ge=!1,pb(e,t,n);Ge=(e.flags&131072)!==0}else Ge=!1,J&&(t.flags&1048576)!==0&&hh(t,yl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=ma(t.elementType),t.type=e,typeof e=="function")sc(e)?(a=Ra(e,a),t.tag=1,t=Dp(null,t,e,a,n)):(t.tag=0,t=mu(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Ju){t.tag=11,t=Np(null,t,e,a,n);break e}else if(i===Pu){t.tag=14,t=zp(null,t,e,a,n);break e}else if(i===sn){t.tag=10,t.type=e,t=Hp(null,t,n);break e}}throw t=Xs(e)||e,Error(S(306,t,""))}}return t;case 0:return mu(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=Ra(a,t.pendingProps),Dp(e,t,a,i,n);case 3:e:{if(Qr(t,t.stateNode.containerInfo),e===null)throw Error(S(387));a=t.pendingProps;var l=t.memoizedState;i=l.element,ou(e,t),sl(t,a,null,n);var r=t.memoizedState;if(a=r.cache,Zn(t,Ye,a),a!==l.cache&&lu(t,[Ye],n,!0),ol(),a=r.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=_p(e,t,a,n);break e}else if(a!==i){i=Gt(Error(S(424)),t),xl(i),t=_p(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Te=Xt(e.firstChild),We=t,J=!0,In=null,Qt=!0,n=xh(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ka(),a===i){t=Mn(e,t,n);break e}Xe(e,t,a,n)}t=t.child}return t;case 26:return Ja(e,t),e===null?(n=df(t.type,null,t.pendingProps,null))?t.memoizedState=n:J||(t.stateNode=$g(t.type,t.pendingProps,Pn.current,t)):t.memoizedState=df(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ks(t),e===null&&J&&(a=t.stateNode=um(t.type,t.pendingProps,Pn.current),We=t,Qt=!0,i=Te,pa(t.type)?(Xu=i,Te=Xt(a.firstChild)):Te=i),Xe(e,t,t.pendingProps.children,n),Ja(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&J&&((i=a=Te)&&(a=i1(a,t.type,t.pendingProps,Qt),a!==null?(t.stateNode=a,We=t,Te=Xt(a.firstChild),Qt=!1,i=!0):i=!1),i||oa(t)),Ks(t),i=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,a=l.children,ju(i,l)?a=null:r!==null&&ju(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=vc(e,t,tb,null,null,n),Mi._currentValue=i),Ja(e,t),Xe(e,t,a,n),t.child;case 6:return e===null&&J&&((e=n=Te)&&(n=l1(n,t.pendingProps,Qt),n!==null?(t.stateNode=n,We=t,Te=null,e=!0):e=!1),e||oa(t)),null;case 13:return ug(e,t,n);case 4:return Qr(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=za(t,null,a,n):Xe(e,t,a,n),t.child;case 11:return Np(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Ja(e,t),Xe(e,t,a,n),t.child;case 8:return Xe(e,t,t.pendingProps.children,n),t.child;case 12:return Xe(e,t,t.pendingProps.children,n),t.child;case 10:return Hp(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,Ca(t),i=tt(i),a=a(i),t.flags|=1,Xe(e,t,a,n),t.child;case 14:return zp(e,t,t.type,t.pendingProps,n);case 15:return og(e,t,t.type,t.pendingProps,n);case 19:return xu(e,t,n);case 31:return cb(e,t,n);case 22:return sg(e,t,n,t.pendingProps);case 24:return Ca(t),a=tt(Ye),e===null?(i=dc(),i===null&&(i=ye,l=cc(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=n),i=l),t.memoizedState={parent:a,cache:i},fc(t),Zn(t,Ye,i)):((e.lanes&n)!==0&&(ou(e,t),sl(t,null,null,n),ol()),i=e.memoizedState,l=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Zn(t,Ye,a)):(a=l.cache,Zn(t,Ye,a),a!==i.cache&&lu(t,[Ye],n,!0))),Xe(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:J&&Eo(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Ja(e,t),Xe(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(S(156,t.tag))}function Sn(e){e.flags|=4}function Es(e,t,n,a,i){var l;if((l=(e.mode&32)!==0)&&(l=n===null?hf(t,a):hf(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),l){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Vg())e.flags|=8192;else throw Aa=$r,pc}else e.flags&=-16777217}function Lp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!fm(t))if(Vg())e.flags|=8192;else throw Aa=$r,pc}function mr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Bf():536870912,e.lanes|=t,Ti|=t)}function Ki(e,t){if(!J)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function fb(e,t,n){var a=t.pendingProps;switch(uc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ae(t),null;case 1:return Ae(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),kn(Ye),xi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ka(t)?Sn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ss())),Ae(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(Sn(t),l!==null?(Ae(t),Lp(t,l)):(Ae(t),Es(t,i,null,a,n))):l?l!==e.memoizedState?(Sn(t),Ae(t),Lp(t,l)):(Ae(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Sn(t),Ae(t),Es(t,i,e,a,n)),null;case 27:if(Xr(t),n=Pn.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Sn(t);else{if(!a){if(t.stateNode===null)throw Error(S(166));return Ae(t),t.subtreeFlags&=-33554433,null}e=pn.current,Ka(t)?dp(t,e):(e=um(i,a,n),t.stateNode=e,Sn(t))}return Ae(t),t.subtreeFlags&=-33554433,null;case 5:if(Xr(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Sn(t);else{if(!a){if(t.stateNode===null)throw Error(S(166));return Ae(t),t.subtreeFlags&=-33554433,null}if(l=pn.current,Ka(t))dp(t,l);else{var r=El(Pn.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}l[et]=t,l[wt]=a;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(it(l,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Sn(t)}}return Ae(t),t.subtreeFlags&=-33554433,Es(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Sn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(S(166));if(e=Pn.current,Ka(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=We,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[et]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Ig(e.nodeValue,n)),e||oa(t,!0)}else e=El(e).createTextNode(a),e[et]=t,t.stateNode=e}return Ae(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ka(t),n!==null){if(e===null){if(!a)throw Error(S(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(557));e[et]=t}else ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ae(t),e=!1}else n=Ss(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ct(t),t):(Ct(t),null);if((t.flags&128)!==0)throw Error(S(558))}return Ae(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ka(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(S(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(S(317));i[et]=t}else ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ae(t),i=!1}else i=Ss(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Ct(t),t):(Ct(t),null)}return Ct(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),mr(t,t.updateQueue),Ae(t),null);case 4:return xi(),e===null&&Vc(t.stateNode.containerInfo),t.flags|=67108864,Ae(t),null;case 10:return kn(t.type),Ae(t),null;case 19:if(gc(t),a=t.memoizedState,a===null)return Ae(t),null;if(i=(t.flags&128)!==0,l=a.rendering,l===null)if(i)Ki(a,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=to(e),l!==null){for(t.flags|=128,Ki(a,!1),e=l.updateQueue,t.updateQueue=e,mr(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ph(n,e),n=n.sibling;return wl(t,at.current&1|2),J&&wn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Mt()>po&&(t.flags|=128,i=!0,Ki(a,!1),t.lanes=4194304)}else{if(!i)if(e=to(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,mr(t,e),Ki(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!l.alternate&&!J)return Ae(t),null}else 2*Mt()-a.renderingStartTime>po&&n!==536870912&&(t.flags|=128,i=!0,Ki(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(e=a.last,e!==null?e.sibling=l:t.child=l,a.last=l)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Mt(),e.sibling=null,l=at.current,l=i?l&1|2:l&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||J?wl(t,l):(n=l,ke(lt,t),ke(at,n),st===null&&(st=t)),J&&wn(t,a.treeForkCount),e}return Ae(t),null;case 22:case 23:return Ct(t),hc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ae(t),t.subtreeFlags&6&&(t.flags|=8192)):Ae(t),n=t.updateQueue,n!==null&&mr(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&nt(wa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),kn(Ye),Ae(t),null;case 25:return null;case 30:return t.flags|=33554432,Ae(t),null}throw Error(S(156,t.tag))}function hb(e,t){switch(uc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return kn(Ye),xi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xr(t),null;case 31:if(t.memoizedState!==null){if(Ct(t),t.alternate===null)throw Error(S(340));ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ct(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return xi(),null;case 10:return kn(t.type),null;case 22:case 23:return Ct(t),hc(),e!==null&&nt(wa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return kn(Ye),null;case 25:return null;default:return null}}function dg(e,t){switch(uc(t),t.tag){case 3:kn(Ye),xi();break;case 26:case 27:case 5:Xr(t);break;case 4:xi();break;case 31:t.memoizedState!==null&&Ct(t);break;case 13:Ct(t);break;case 19:gc(t);break;case 10:kn(t.type);break;case 22:case 23:Ct(t),hc(),e!==null&&nt(wa);break;case 24:kn(Ye)}}function Vl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var l=n.create,r=n.inst;a=l(),r.destroy=a}n=n.next}while(n!==i)}}catch(o){fe(t,t.return,o)}}function ua(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var l=i.next;a=l;do{if((a.tag&e)===e){var r=a.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=t;var s=n,u=o;try{u()}catch(g){fe(i,s,g)}}}a=a.next}while(a!==l)}}catch(g){fe(t,t.return,g)}}function pg(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{wh(t,n)}catch(a){fe(e,e.return,a)}}}function fg(e,t,n){n.props=Ra(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){fe(e,t,a)}}function rn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,l=Cn(e.memoizedProps,i);(i.ref===null||i.ref.name!==l)&&(i.ref=am(l)),a=i.ref;break;case 7:if(e.stateNode===null){var r=new Bt(e);St(e.child,!1,n1,r,void 0,void 0),e.stateNode=r}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(o){fe(e,t,o)}}function $e(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){fe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){fe(e,t,i)}else n.current=null}function ro(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)om(e.stateNode,t[n])}function Vp(e){for(var t=e.return;t!==null&&(Oc(t)&&om(e.stateNode,t.stateNode),!Rc(t));)t=t.return}function dl(e){for(var t=e.return;t!==null&&(Oc(t)&&a1(e.stateNode,t.stateNode),!Rc(t));)t=t.return}function Rc(e){return e.tag===5||e.tag===3||e.tag===27}function Oc(e){return e&&e.tag===7&&e.stateNode!==null}function Su(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){fe(e,e.return,i)}}function Cs(e,t,n){try{var a=e.stateNode;Lb(a,e.type,n,t),a[wt]=t}catch(i){fe(e,e.return,i)}}function hg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pa(e.type)||e.tag===4}function Ns(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||hg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wu(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=un)),ro(e,a),te=!0;else if(i!==4&&(i===27&&(ro(e,a),a=null,pa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(wu(e,t,n,a),e=e.sibling;e!==null;)wu(e,t,n,a),e=e.sibling}function oo(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),ro(e,a),te=!0;else if(i!==4&&(i===27&&(ro(e,a),a=null,pa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(oo(e,t,n,a),e=e.sibling;e!==null;)oo(e,t,n,a),e=e.sibling}function gg(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);it(t,a,n),t[et]=e,t[wt]=n}catch(l){fe(e,e.return,l)}}var so=!1,Nt=null;function qp(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(so=!0)}var on=null;function jp(){var e=on;return on=null,e}var bt=0;function Ui(e,t,n,a,i){return bt=0,mg(e.child,t,n,a,i)}function mg(e,t,n,a,i){for(var l=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(a!==null){var o=Yu(r);a.push(o),o.view&&(l=!0)}else l||Yu(r).view&&(l=!0);so=!0,em(r,bt===0?t:t+"_"+bt,n),bt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||mg(e.child,t,n,a,i)&&(l=!0));e=e.sibling}return l}function hn(e,t){for(;e!==null;)e.tag===5?tm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||hn(e.child,t)),e=e.sibling}function _r(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(_r(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(S(544));var n=t.name;t=Dn(t.default,t.share),t!=="none"&&(Ui(e,n,t,null,!1)||hn(e.child,!1))}e=e.sibling}}function Au(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Cn(a,n),l=Dn(a.default,n.paired?a.share:a.enter);l!=="none"?Ui(e,i,l,null,!1)?(_r(e),n.paired||t||ki(e,a.onEnter)):hn(e.child,!1):_r(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Au(e,t),e=e.sibling;else _r(e)}function Tu(e){if(Nt!==null&&Nt.size!==0){var t=Nt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var l=Dn(n.default,n.share);if(l!=="none"&&(Ui(e,a,l,null,!1)?(l=e.stateNode,i.paired=l,l.paired=i,ki(e,n.onShare)):hn(e.child,!1)),t.delete(a),t.size===0)break}}}Tu(e)}e=e.sibling}}}function ku(e){if(e.tag===30){var t=e.memoizedProps,n=Cn(t,e.stateNode),a=Nt!==null?Nt.get(n):void 0,i=Dn(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(Ui(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Nt.delete(n),ki(e,t.onShare)):ki(e,t.onExit):hn(e.child,!1)),Nt!==null&&Tu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ku(e),e=e.sibling;else Nt!==null&&Tu(e)}function vg(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Cn(t,e.stateNode);t=Dn(t.default,t.update),e.flags&=-5,t!=="none"&&Ui(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&vg(e);e=e.sibling}}function Eu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,hn(e.child,!1))}Eu(e)}e=e.sibling}}function Br(e){if(e.tag===30)e.stateNode.paired=null,hn(e.child,!1),Eu(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Br(e),e=e.sibling;else Eu(e)}function bg(e){for(e=e.child;e!==null;)e.tag===30?hn(e.child,!1):(e.subtreeFlags&33554432)!==0&&bg(e),e=e.sibling}function Dc(e,t,n,a,i,l,r){for(var o=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(l!==null&&bt<l.length){var u=l[bt],g=Yu(s);(u.view||g.view)&&(o=!0);var m;if(m=(e.flags&4)===0)if(g.clip)m=!0;else{m=u.rect;var d=g.rect;m=m.y!==d.y||m.x!==d.x||m.height!==d.height||m.width!==d.width}m&&(e.flags|=4),g.abs?g=!u.abs:(u=u.rect,g=g.rect,g=u.height!==g.height||u.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&em(s,bt===0?n:n+"_"+bt,i),o&&(e.flags&4)!==0||(on===null&&(on=[]),on.push(s,bt===0?a:a+"_"+bt,t.memoizedProps)),bt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Dc(e,t.child,n,a,i,l,r)&&(o=!0));t=t.sibling}return o}function yg(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Cn(n,a),l=Dn(n.default,n.update);if(t){a=a.clones;var r=a===null?null:a.map(Qb)}else r=e.memoizedState,e.memoizedState=null;a=e;var o=e.child;bt=0,i=Dc(a,o,i,i,l,r,!1),(e.flags&4)!==0&&i&&(t||ki(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&yg(e,t);e=e.sibling}}var Je=!1,ue=!1,nn=!1,zs=!1,Yp=typeof WeakSet=="function"?WeakSet:Set,Pe=null,an=!1,tl=!1,uo=!1,Cu=!1;function gb(e,t,n){if(e=e.containerInfo,Vu=Ri,e=ih(e),lc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var l=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var o=0,s=-1,u=-1,g=0,m=0,d=e,h=null;t:for(;;){for(var w;d!==a||l!==0&&d.nodeType!==3||(s=o+l),d!==r||i!==0&&d.nodeType!==3||(u=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(w=d.firstChild)!==null;)h=d,d=w;for(;;){if(d===e)break t;if(h===a&&++g===l&&(s=o),h===r&&++m===i&&(u=o),(w=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=w}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(qu={focusedElem:e,selectionRange:a},Ri=!1,n=(n&335544064)===n,Pe=t,t=n?9270:1024;Pe!==null;){if(e=Pe,n&&(a=e.deletions,a!==null))for(l=0;l<a.length;l++)n&&ku(a[l]);if(e.alternate===null&&(e.flags&2)!==0)n&&qp(e),vr(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&ku(a),vr(n);continue}else if(a!==null&&a.memoizedState!==null){n&&qp(e),vr(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Pe=a):(n&&vg(e),vr(n))}}Nt=null}function vr(e){for(;Pe!==null;){var t=Pe,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var l=t.stateNode;try{var r=Ra(t.type,i);n=l.getSnapshotBeforeUpdate(r,a),l.__reactInternalSnapshotBeforeUpdate=n}catch(o){fe(t,t.return,o)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Gu(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Gu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Cn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=Dn(i.default,i.update),i!=="none"&&Ui(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(S(163))}if(a=t.sibling,a!==null){a.return=t.return,Pe=a;break}Pe=t.return}}function xg(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:ln(e,n),a&4&&Vl(5,n);break;case 1:if(ln(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){fe(n,n.return,r)}else{var i=Ra(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){fe(n,n.return,r)}}a&64&&pg(n),a&512&&rn(n,n.return);break;case 3:if(ln(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{wh(e,t)}catch(r){fe(n,n.return,r)}}break;case 27:t===null&&a&4&&gg(n);case 26:case 5:ln(e,n),t===null&&a&4&&Su(n),a&512&&rn(n,n.return);break;case 12:ln(e,n);break;case 31:ln(e,n),a&4&&Tg(e,n);break;case 13:ln(e,n),a&4&&kg(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Cb.bind(null,n),r1(e,n))));break;case 22:if(a=n.memoizedState!==null||Je,!a){var l=t!==null&&t.memoizedState!==null||ue;t=Je,i=ue,Je=a,(ue=l)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Jt(e,n,a)):ln(e,n),Je=t,ue=i}break;case 30:ln(e,n),a&512&&rn(n,n.return);break;case 7:a&512&&rn(n,n.return);default:ln(e,n)}}function Nu(e,t){for(e=e.child;e!==null;)Sg(e,t),e=e.sibling}function Sg(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,l=e.memoizedProps.style,r=l!=null&&l.hasOwnProperty("display")?l.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(s){fe(e,e.return,s)}zu(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,te=!0}catch(s){fe(e,e.return,s)}break;case 18:try{var o=e.stateNode;t?lf(o,!0):lf(e.stateNode,!1)}catch(s){fe(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Nu(e,t);break;default:Nu(e,t)}}function zu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:Sg(n,a);break e;case 22:n.memoizedState===null&&zu(n,a);break e;default:zu(n,a)}}e=e.sibling}}function wg(e){var t=e.alternate;t!==null&&(e.alternate=null,wg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var De=null,mt=!1;function Ft(e,t,n){for(n=n.child;n!==null;)Ag(e,t,n),n=n.sibling}function Ag(e,t,n){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(Ol,n)}catch{}switch(n.tag){case 26:ue||$e(n,t),Ft(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ue&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ue||$e(n,t),dl(n);var a=De,i=mt;pa(n.type)&&(De=n.stateNode,mt=!1),Ft(e,t,n),cm(n.stateNode,n.type,n.memoizedProps),De=a,mt=i;break;case 5:ue||$e(n,t),dl(n);case 6:if(n.tag===6&&dl(n),a=De,i=mt,De=null,Ft(e,t,n),De=a,mt=i,De!==null)if(mt)try{(De.nodeType===9?De.body:De.nodeName==="HTML"?De.ownerDocument.body:De).removeChild(n.stateNode),te=!0}catch(l){fe(n,t,l)}else try{De.removeChild(n.stateNode),te=!0}catch(l){fe(n,t,l)}break;case 18:De!==null&&(mt?(e=De,af(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Oi(e)):af(De,n.stateNode));break;case 4:a=De,i=mt,De=n.stateNode.containerInfo,mt=!0,Ft(e,t,n),De=a,mt=i;break;case 0:case 11:case 14:case 15:ua(2,n,t),ue||ua(4,n,t),Ft(e,t,n);break;case 1:ue||($e(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&fg(n,t,a)),Ft(e,t,n);break;case 21:Ft(e,t,n);break;case 22:ue=(a=ue)||n.memoizedState!==null,Ft(e,t,n),ue=a;break;case 30:$e(n,t),Ft(e,t,n);break;case 7:ue||$e(n,t),Ft(e,t,n);break;default:Ft(e,t,n)}}function Tg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Oi(e)}catch(n){fe(t,t.return,n)}}}function kg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Oi(e)}catch(n){fe(t,t.return,n)}}function mb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Yp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Yp),t;default:throw Error(S(435,e.tag))}}function br(e,t){var n=mb(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=Nb.bind(null,e,a);a.then(i,i)}})}function ct(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var l=a[i],r=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(pa(s.type)){De=s.stateNode,mt=!1;break e}break;case 5:De=s.stateNode,mt=!1;break e;case 3:case 4:De=s.stateNode.containerInfo,mt=!0;break e}s=s.return}if(De===null)throw Error(S(160));Ag(r,o,l),De=null,mt=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Eg(t,e,n),t=t.sibling}var Pt=null;function Eg(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var l=0;l<a.length;l++){var r=a[l];r.ref.impl=r.nextImpl}ct(t,e,n),dt(e),i&4&&(ua(3,e,e.return),Vl(3,e),ua(5,e,e.return));break;case 1:ct(t,e,n),dt(e),i&512&&(ue||a===null||$e(a,a.return)),i&64&&Je&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(l=Pt,ct(t,e,n),dt(e),i&512&&(ue||a===null||$e(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Je)e.stateNode=$g(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=l.ownerDocument||l;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[Bl]||a[et]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),it(a,t,n),a[et]=e,Ie(a),t=a;break e;case"link":if(l=ff("link","href",i).get(t+(n.href||""))){for(r=0;r<l.length;r++)if(a=l[r],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){l.splice(r,1);break t}}a=i.createElement(t),it(a,t,n),i.head.appendChild(a);break;case"meta":if(l=ff("meta","content",i).get(t+(n.content||""))){for(r=0;r<l.length;r++)if(a=l[r],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){l.splice(r,1);break t}}a=i.createElement(t),it(a,t,n),i.head.appendChild(a);break;default:throw Error(S(468,t))}a[et]=e,Ie(a),t=a}e.stateNode=t}else Je||Zu(l,e.type,e.stateNode);else e.stateNode=pf(l,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||ue||t.parentNode.removeChild(t)):i.count--,n===null?Je||Zu(l,e.type,e.stateNode):pf(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Cs(e,e.memoizedProps,a.memoizedProps);break;case 27:ct(t,e,n),dt(e),i&512&&(ue||a===null||$e(a,a.return)),a!==null&&i&4&&Cs(e,e.memoizedProps,a.memoizedProps);break;case 5:if(l=nn,nn=!1,ct(t,e,n),nn=l,dt(e),i&512&&(ue||a===null||$e(a,a.return)),e.flags&32){t=e.stateNode;try{wi(t,""),te=!0}catch(g){fe(e,e.return,g)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Cs(e,t,a!==null?a.memoizedProps:t)),i&1024&&(zs=!0);break;case 6:if(ct(t,e,n),dt(e),i&4){if(e.stateNode===null)throw Error(S(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,te=!0}catch(g){fe(e,e.return,g)}}break;case 3:if(te=!1,Vr=null,l=Pt,Pt=Cl(t.containerInfo),ct(t,e,n),Pt=l,dt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{Oi(t.containerInfo)}catch(g){fe(e,e.return,g)}zs&&(zs=!1,Cg(e)),te=!1;break;case 4:i=nn,nn=Je,a=Fd(),l=Pt,Pt=Cl(e.stateNode.containerInfo),ct(t,e,n),dt(e),Pt=l,te&&tl&&(uo=!0),te=a,nn=i;break;case 12:ct(t,e,n),dt(e);break;case 31:ct(t,e,n),dt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,br(e,t)));break;case 13:ct(t,e,n),dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Do=Mt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,br(e,t)));break;case 22:l=e.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var o=Je,s=ue,u=nn;Je=o||l,nn=u||l,ue=s||r,ct(t,e,n),ue=s,nn=u,Je=o,dt(e),i&8192&&(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,!l||a===null||r||Je||ue||(t=r||ue,n=Je,a=ue,Je=l||Je,ue=t,qn(e,2),Je=n,ue=a),!l&&nn||Nu(e,l)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,br(e,n))));break;case 19:ct(t,e,n),dt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,br(e,t)));break;case 30:i&512&&(ue||a===null||$e(a,a.return)),i=Fd(),l=tl,r=(n&335544064)===n,o=e.memoizedProps,tl=r&&Dn(o.default,o.update)!=="none",ct(t,e,n),dt(e),r&&a!==null&&te&&(e.flags|=4),tl=l,te=i;break;case 21:break;case 7:i&512&&(ue||a===null||$e(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:ct(t,e,n),dt(e)}}function dt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(hg(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(Oc(i)){var l=i.stateNode;a===null?a=[l]:a.push(l)}if(Rc(i))break;i=i.return}var r=a;if(n==null)throw Error(S(160));switch(n.tag){case 27:var o=n.stateNode,s=Ns(e);oo(e,s,o,r);break;case 5:var u=n.stateNode;n.flags&32&&(wi(u,""),n.flags&=-33);var g=Ns(e);oo(e,g,u,r);break;case 3:case 4:var m=n.stateNode.containerInfo,d=Ns(e);wu(e,d,m,r);break;default:throw Error(S(161))}}catch(h){fe(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Cg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Cg(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ri=!0,t.reset(),Ri=!1),e=e.sibling}}function Fa(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Ng(t,e),t=t.sibling;else yg(t,!1)}function Ng(e,t){var n=e.alternate;if(n===null)Au(e,!1);else switch(e.tag){case 3:if(Cu=an=!1,jp(),Fa(t,e),!an&&!uo){if(e=on,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];tm(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Cu=!0}on=null;break;case 5:Fa(t,e);break;case 4:a=an,an=!1,Fa(t,e),an&&(uo=!0),an=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Au(e,!1):Fa(t,e));break;case 30:a=an,i=jp(),an=!1,Fa(t,e),an&&(e.flags|=4);var l=e.memoizedProps,r=e.stateNode;t=Cn(l,r),r=Cn(n.memoizedProps,r);var o=Dn(l.default,l.update);o==="none"?t=!1:(l=n.memoizedState,n.memoizedState=null,n=e.child,bt=0,t=Dc(e,n,t,r,o,l,!0),bt!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ki(e,e.memoizedProps.onUpdate),on=i):i!==null&&(i.push.apply(i,on),on=i),an=(e.flags&32)!==0?!0:a;break;default:Fa(t,e)}}function ln(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)xg(e,t.alternate,t),t=t.sibling}function qn(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:ua(4,n,n.return),qn(n,a);break;case 1:$e(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&fg(n,n.return,i),qn(n,a);break;case 27:(a&2)!==0&&cm(n.stateNode,n.type,n.memoizedProps);case 5:$e(n,n.return),n.tag!==5&&n.tag!==27||dl(n),qn(n,a);break;case 6:dl(n);break;case 26:$e(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||ue||i.parentNode.removeChild(i),qn(n,a);break;case 22:n.memoizedState===null&&qn(n,a);break;case 30:$e(n,n.return),qn(n,a);break;case 7:$e(n,n.return);default:qn(n,a)}e=e.sibling}}function Jt(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,l=t,r=l.flags,o=(n&1)!==0;switch(l.tag){case 0:case 11:case 15:Jt(i,l,n),Vl(4,l);break;case 1:if(Jt(i,l,n),a=l,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(g){fe(a,a.return,g)}if(a=l,i=a.updateQueue,i!==null){var s=a.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)Sh(u[i],s)}catch(g){fe(a,a.return,g)}}o&&r&64&&pg(l),rn(l,l.return);break;case 27:(n&2)!==0&&gg(l);case 5:l.tag!==5&&l.tag!==27||Vp(l),Jt(i,l,n),o&&a===null&&r&4&&Su(l),rn(l,l.return);break;case 6:Vp(l);break;case 26:s=l.stateNode,l.memoizedState!==null||s===null||Je||Zu(Cl(s.ownerDocument),l.type,s),Jt(i,l,n),o&&a===null&&r&4&&Su(l),rn(l,l.return);break;case 12:Jt(i,l,n);break;case 31:Jt(i,l,n),o&&r&4&&Tg(i,l);break;case 13:Jt(i,l,n),o&&r&4&&kg(i,l);break;case 22:l.memoizedState===null&&Jt(i,l,n),rn(l,l.return);break;case 30:Jt(i,l,n),rn(l,l.return);break;case 7:rn(l,l.return);default:Jt(i,l,n)}t=t.sibling}}function _c(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Hl(n))}function Bc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hl(e))}function Lt(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)zg(e,t,n,a),t=t.sibling;else i&&bg(t)}function zg(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Br(t);var l=t.flags;switch(t.tag){case 0:case 11:case 15:Lt(e,t,n,a),l&2048&&Vl(9,t);break;case 1:Lt(e,t,n,a);break;case 3:Lt(e,t,n,a),i&&Cu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Hl(l)));break;case 12:if(l&2048){Lt(e,t,n,a),l=t.stateNode;try{var r=t.memoizedProps,o=r.id,s=r.onPostCommit;typeof s=="function"&&s(o,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(u){fe(t,t.return,u)}}else Lt(e,t,n,a);break;case 31:Lt(e,t,n,a);break;case 13:Lt(e,t,n,a);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&Br(o),r._visibility&2?Lt(e,t,n,a):pl(e,t)):(i&&o!==null&&o.memoizedState!==null&&Br(t),r._visibility&2?Lt(e,t,n,a):(r._visibility|=2,Pa(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),l&2048&&_c(o,t);break;case 24:Lt(e,t,n,a),l&2048&&Bc(t.alternate,t);break;case 30:i&&(l=t.alternate,l!==null&&(hn(l.child,!0),hn(t.child,!0))),Lt(e,t,n,a);break;default:Lt(e,t,n,a)}}function Pa(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,o=n,s=a,u=r.flags;switch(r.tag){case 0:case 11:case 15:Pa(l,r,o,s,i),Vl(8,r);break;case 23:break;case 22:var g=r.stateNode;r.memoizedState!==null?g._visibility&2?Pa(l,r,o,s,i):pl(l,r):(g._visibility|=2,Pa(l,r,o,s,i)),i&&u&2048&&_c(r.alternate,r);break;case 24:Pa(l,r,o,s,i),i&&u&2048&&Bc(r.alternate,r);break;default:Pa(l,r,o,s,i)}t=t.sibling}}function pl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:pl(n,a),i&2048&&_c(a.alternate,a);break;case 24:pl(n,a),i&2048&&Bc(a.alternate,a);break;default:pl(n,a)}t=t.sibling}}var va=8192;function ha(e,t,n){if(e.subtreeFlags&va)for(e=e.child;e!==null;)Mg(e,t,n),e=e.sibling}function Mg(e,t,n){switch(e.tag){case 26:ha(e,t,n),e.flags&va&&(e.memoizedState!==null?x1(n,Pt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&gf(n,e)));break;case 5:ha(e,t,n),e.flags&va&&(e=e.stateNode,(t&335544128)===t&&gf(n,e));break;case 3:case 4:var a=Pt;Pt=Cl(e.stateNode.containerInfo),ha(e,t,n),Pt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=va,va=16777216,ha(e,t,n),va=a):ha(e,t,n));break;case 30:if((e.flags&va)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Nt===null&&(Nt=new Map),Nt.set(a,i)}ha(e,t,n);break;default:ha(e,t,n)}}function Rg(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Pe=a,Dg(a,e)}Rg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Og(e),e=e.sibling}function Og(e){switch(e.tag){case 0:case 11:case 15:Fi(e),e.flags&2048&&ua(9,e,e.return);break;case 3:Fi(e);break;case 12:Fi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ur(e)):Fi(e);break;default:Fi(e)}}function Ur(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Pe=a,Dg(a,e)}Rg(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ua(8,t,t.return),Ur(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ur(t));break;default:Ur(t)}e=e.sibling}}function Dg(e,t){for(;Pe!==null;){var n=Pe;switch(n.tag){case 0:case 11:case 15:ua(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Hl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Pe=a;else e:for(n=e;Pe!==null;){a=Pe;var i=a.sibling,l=a.return;if(wg(a),a===n){Pe=null;break e}if(i!==null){i.return=l,Pe=i;break e}Pe=l}}}var vb={getCacheForType:function(e){var t=tt(Ye),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return tt(Ye).controller.signal}},bb=typeof WeakMap=="function"?WeakMap:Map,ie=0,ye=null,I=null,W=0,de=0,kt=null,Kn=!1,Hi=!1,Uc=!1,Rn=0,He=0,ca=0,Ta=0,co=0,zt=0,Ti=0,fl=null,vt=null,Mu=!1,Do=0,_g=0,po=1/0,fo=null,na=null,Be=0,Wt=null,Oa=null,fn=0,Ru=0,Ou=null,Bg=null,vi=null,bi=null,yi=null,hl=0,Hr=null;function Dt(){return(ie&2)!==0&&W!==0?W&-W:L.T!==null?Lc():Vf()}function Ug(){if(zt===0)if((W&536870912)===0||J){var e=lr;lr<<=1,(lr&3932160)===0&&(lr=262144),zt=e}else zt=536870912;return e=lt.current,e!==null&&(e.flags|=32),zt}function ki(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=am(Cn(e.memoizedProps,n))),bi===null&&(bi=[]),bi.push(t.bind(null,a))}}function xt(e,t,n){(e===ye&&(de===2||de===9)||e.cancelPendingCommit!==null)&&(Ei(e,0),Fn(e,W,zt,!1)),_l(e,n),((ie&2)===0||e!==ye)&&(e===ye&&((ie&2)===0&&(Ta|=n),He===4&&Fn(e,W,zt,!1)),mn(e))}function Hg(e,t,n){if((ie&6)!==0)throw Error(S(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Dl(e,t),i=a?Sb(e,t):Ms(e,t,!0),l=a;do{if(i===0){Hi&&!a&&Fn(e,t,0,!1);break}else{if(n=e.current.alternate,l&&!yb(n)){i=Ms(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var o=e;i=fl;var s=o.current.memoizedState.isDehydrated;if(s&&(Ei(o,r).flags|=256),r=Ms(o,r,!1),r!==2&&r!==6){if(Uc&&!s){o.errorRecoveryDisabledLanes|=l,Ta|=l,i=4;break e}l=vt,vt=i,l!==null&&(vt===null?vt=l:vt.push.apply(vt,l))}i=r}if(l=!1,i!==2)continue}}if(i===1){Ei(e,0),Fn(e,t,0,!0);break}e:{switch(a=e,l=i,l){case 0:case 1:throw Error(S(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Fn(a,t,zt,!Kn);break e;case 2:vt=null;break;case 3:case 5:break;default:throw Error(S(329))}if((t&62914560)===t&&(i=Do+300-Mt(),10<i)){if(Fn(a,t,zt,!Kn),yo(a,0,!0)!==0)break e;fn=t,a.timeoutHandle=qc(Gp.bind(null,a,n,vt,fo,Mu,t,zt,Ta,Ti,Kn,l,"Throttled",-0,0),i);break e}Gp(a,n,vt,fo,Mu,t,zt,Ta,Ti,Kn,l,null,-0,0)}}break}while(!0);mn(e)}function Gp(e,t,n,a,i,l,r,o,s,u,g,m,d,h){e.timeoutHandle=-1;var w=t.subtreeFlags,T=(l&335544064)===l;if(m=null,(T||w&8192||(w&16785408)===16785408)&&(m={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:un},Nt=null,Mg(t,l,m),T&&(w=m,T=e.containerInfo,T=(T.nodeType===9?T:T.ownerDocument).__reactViewTransition,T!=null&&(w.count++,w.waitingForViewTransition=!0,w=Nl.bind(w),T.finished.then(w,w))),w=(l&62914560)===l?Do-Mt():(l&4194048)===l?_g-Mt():0,w=S1(m,w),w!==null)){fn=l,e.cancelPendingCommit=w(Xp.bind(null,e,t,l,n,a,i,r,o,s,u,g,m,null,d,h)),Fn(e,l,r,!u);return}Xp(e,t,l,n,a,i,r,o,s,u,g,m)}function yb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],l=i.getSnapshot;i=i.value;try{if(!_t(l(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Fn(e,t,n,a){t=_f(e,t),t&=~co,t&=~Ta,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var l=31-Ot(i),r=1<<l;a[l]=-1,i&=~r}n!==0&&Uf(e,n,t)}function _o(){return(ie&6)===0?(ql(0,!1),!1):!0}function Hc(){if(I!==null){if(de===0)var e=I.return;else e=I,An=Ha=null,xc(e),hi=null,Sl=0,e=I;for(;e!==null;)dg(e.alternate,e),e=e.return;I=null}}function Ei(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,jb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),fn=0,Hc(),ye=e,I=n=Tn(e.current,null),W=t,de=0,kt=null,Kn=!1,Hi=Dl(e,t),Uc=!1,Ti=zt=co=Ta=ca=He=0,vt=fl=null,Mu=!1,Rn=_f(e,t),To(),n}function Lg(e,t){X=null,L.H=io,t===Bi||t===Co?(t=mp(),de=3):t===pc?(t=mp(),de=4):de=t===Nc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,kt=t,I===null&&(He=1,lo(e,Gt(t,e.current)))}function Vg(){var e=lt.current;return e===null?!0:(W&4194048)===W?st===null:(W&62914560)===W||(W&536870912)!==0?e===st:!1}function qg(){var e=L.H;return L.H=io,e===null?io:e}function jg(){var e=L.A;return L.A=vb,e}function ho(){He=4,Kn||(W&4194048)!==W&&lt.current!==null||(Hi=!0),(ca&134217727)===0&&(Ta&134217727)===0||ye===null||Fn(ye,W,zt,!1)}function Ms(e,t,n){var a=ie;ie|=2;var i=qg(),l=jg();(ye!==e||W!==t)&&(fo=null,Ei(e,t)),t=!1;var r=He;e:do try{if(de!==0&&I!==null){var o=I,s=kt;switch(de){case 8:Hc(),r=6;break e;case 3:case 2:case 9:case 6:lt.current===null&&(t=!0);var u=de;if(de=0,kt=null,ui(e,o,s,u),n&&Hi){r=0;break e}break;default:u=de,de=0,kt=null,ui(e,o,s,u)}}xb(),r=He;break}catch(g){Lg(e,g)}while(!0);return t&&e.shellSuspendCounter++,An=Ha=null,ie=a,L.H=i,L.A=l,I===null&&(ye=null,W=0,To()),r}function xb(){for(;I!==null;)Yg(I)}function Sb(e,t){var n=ie;ie|=2;var a=qg(),i=jg();ye!==e||W!==t?(fo=null,po=Mt()+500,Ei(e,t)):Hi=Dl(e,t);e:do try{if(de!==0&&I!==null){t=I;var l=kt;t:switch(de){case 1:de=0,kt=null,ui(e,t,l,1);break;case 2:case 9:if(gp(l)){de=0,kt=null,Qp(t);break}t=function(){de!==2&&de!==9||ye!==e||(de=7),mn(e)},l.then(t,t);break e;case 3:de=7;break e;case 4:de=5;break e;case 7:gp(l)?(de=0,kt=null,Qp(t)):(de=0,kt=null,ui(e,t,l,7));break;case 5:var r=null;switch(I.tag){case 26:r=I.memoizedState;case 5:case 27:var o=I;if(r?fm(r):o.stateNode.complete){de=0,kt=null;var s=o.sibling;if(s!==null)I=s;else{var u=o.return;u!==null?(I=u,Bo(u)):I=null}break t}}de=0,kt=null,ui(e,t,l,5);break;case 6:de=0,kt=null,ui(e,t,l,6);break;case 8:Hc(),He=6;break e;default:throw Error(S(462))}}wb();break}catch(g){Lg(e,g)}while(!0);return An=Ha=null,L.H=a,L.A=i,ie=n,I!==null?0:(ye=null,W=0,To(),He)}function wb(){for(;I!==null&&!Vv();)Yg(I)}function Yg(e){var t=cg(e.alternate,e,Rn);e.memoizedProps=e.pendingProps,t===null?Bo(e):I=t}function Qp(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Op(n,t,t.pendingProps,t.type,void 0,W);break;case 11:t=Op(n,t,t.pendingProps,t.type.render,t.ref,W);break;case 5:xc(t);var a=t;a===We&&(J?(Ir(a),a.tag===5&&a.stateNode!=null&&(Te=a.stateNode)):(Ir(a),J=!0));default:dg(n,t),t=I=ph(t,Rn),t=cg(n,t,Rn)}e.memoizedProps=e.pendingProps,t===null?Bo(e):I=t}function ui(e,t,n,a){An=Ha=null,xc(t),hi=null,Sl=0;var i=t.return;try{if(ub(e,i,t,n,W)){He=1,lo(e,Gt(n,e.current)),I=null;return}}catch(l){if(i!==null)throw I=i,l;He=1,lo(e,Gt(n,e.current)),I=null;return}t.flags&32768?(J||a===1?e=!0:Hi||(W&536870912)!==0?e=!1:(Kn=e=!0,(a===2||a===9||a===3||a===6)&&(a=lt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Gg(t,e)):Bo(t)}function Bo(e){var t=e;do{if((t.flags&32768)!==0){Gg(t,Kn);return}e=t.return;var n=fb(t.alternate,t,Rn);if(n!==null){I=n;return}if(t=t.sibling,t!==null){I=t;return}I=t=e}while(t!==null);He===0&&(He=5)}function Gg(e,t){do{var n=hb(e.alternate,e);if(n!==null){n.flags&=32767,I=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){I=e;return}I=e=n}while(e!==null);He=6,I=null}function Xp(e,t,n,a,i,l,r,o,s,u,g,m){e.cancelPendingCommit=null;do Uo();while(Be!==0);if((ie&6)!==0)throw Error(S(327));if(t!==null){if(t===e.current)throw Error(S(177));e===ye&&(I=ye=null,W=0),Oa=t,Wt=e,fn=n,Ou=i,Bg=a,Ab(e,t,n,r,o,s,m)}}function Ab(e,t,n,a,i,l,r){var o=t.lanes|t.childLanes;if(Ru=o,o|=rc,Jv(e,n,o,a,i,l),bi=null,(n&335544064)===n?(yi=I0(e),a=10262):(yi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,zb(Zr,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),so=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,i=le.p,le.p=2,l=ie,ie|=4;try{gb(e,t,n)}finally{ie=l,le.p=i,L.T=a}}Be=1,so?vi=Kb(r,e.containerInfo,yi,Du,_u,kb,Bu,Uu,Tb,null,null):(Du(),_u(),Bu())}function Tb(e){if(Be!==0){var t=Wt.onRecoverableError;t(e,{componentStack:null})}}function kb(){Be===3&&(Be=0,Ng(Oa,Wt),Be=4)}function Du(){if(Be===1){Be=0;var e=Wt,t=Oa,n=fn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=L.T,L.T=null;var i=le.p;le.p=2;var l=ie;ie|=4;try{tl=uo=!1,Eg(t,e,n),n=qu;var r=ih(e.containerInfo),o=n.focusedElem,s=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&ah(o.ownerDocument.documentElement,o)){if(s!==null&&lc(o)){var u=s.start,g=s.end;if(g===void 0&&(g=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(g,o.value.length);else{var m=o.ownerDocument||document,d=m&&m.defaultView||window;if(d.getSelection){var h=d.getSelection(),w=o.textContent.length,T=Math.min(s.start,w),N=s.end===void 0?T:Math.min(s.end,w);!h.extend&&T>N&&(r=N,N=T,T=r);var f=op(o,T),p=op(o,N);if(f&&p&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==p.node||h.focusOffset!==p.offset)){var c=m.createRange();c.setStart(f.node,f.offset),h.removeAllRanges(),T>N?(h.addRange(c),h.extend(p.node,p.offset)):(c.setEnd(p.node,p.offset),h.addRange(c))}}}}for(m=[],h=o;h=h.parentNode;)h.nodeType===1&&m.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<m.length;o++){var v=m[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Ri=!!Vu,qu=Vu=null}finally{ie=l,le.p=i,L.T=a}}e.current=t,Be=2}}function _u(){if(Be===2){Be=0;var e=Wt,t=Oa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=L.T,L.T=null;var a=le.p;le.p=2;var i=ie;ie|=4;try{xg(e,t.alternate,t)}finally{ie=i,le.p=a,L.T=n}}Be=3}}function Bu(){if(Be===4||Be===3){Be=0;var e=vi;vi=null,qv();var t=Wt,n=Oa,a=fn,i=Bg,l=(a&335544064)===a?10262:10256;if((n.subtreeFlags&l)!==0||(n.flags&l)!==0?Be=5:(Be=0,Oa=Wt=null,Qg(t,t.pendingLanes)),l=t.pendingLanes,l===0&&(na=null),$u(a),n=n.stateNode,Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(Ol,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=L.T,l=le.p,le.p=2,L.T=null;try{for(var r=t.onRecoverableError,o=0;o<i.length;o++){var s=i[o];r(s.value,{componentStack:s.stack})}}finally{L.T=n,le.p=l}}if(i=bi,r=yi,yi=null,i!==null&&(bi=null,r===null&&(r=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(r),n!==void 0&&e.finished.finally(n);(fn&3)!==0&&Uo(),mn(t),l=t.pendingLanes,(a&261930)!==0&&(l&42)!==0?t===Hr?hl++:(hl=0,Hr=t):(hl=0,Hr=null),ql(0,!1)}}function Qg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hl(t)))}function Uo(){return vi!==null&&(vi.skipTransition(),vi=null),Du(),_u(),Bu(),Uu()}function Uu(){if(Be!==5)return!1;var e=Wt,t=Ru;Ru=0;var n=$u(fn),a=L.T,i=le.p;try{le.p=32>n?32:n,L.T=null,n=Ou,Ou=null;var l=Wt,r=fn;if(Be=0,Oa=Wt=null,fn=0,(ie&6)!==0)throw Error(S(331));var o=ie;if(ie|=4,Og(l.current),zg(l,l.current,r,n),ie=o,ql(0,!1),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(Ol,l)}catch{}return!0}finally{le.p=i,L.T=a,Qg(e,t)}}function Zp(e,t,n){t=Gt(n,t),t=gu(e.stateNode,t,2),e=$n(e,t,2),e!==null&&(_l(e,2),mn(e))}function fe(e,t,n){if(e.tag===3)Zp(e,e,n);else for(;t!==null;){if(t.tag===3){Zp(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(na===null||!na.has(a))){e=Gt(n,e),n=lg(2),a=$n(t,n,2),a!==null&&(rg(n,a,t,e),_l(a,2),mn(a));break}}t=t.return}}function Rs(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new bb;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Uc=!0,i.add(n),e=Eb.bind(null,e,t,n),t.then(e,e))}function Eb(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ye===e&&(W&n)===n&&((He===4||He===3&&(W&62914560)===W&&300>Mt()-Do)&&(ie&2)===0?Ei(e,0):co|=n,Ti===W&&(Ti=0)),mn(e)}function Xg(e,t){t===0&&(t=Bf()),e=Ua(e,t),e!==null&&(_l(e,t),mn(e))}function Cb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Xg(e,n)}function Nb(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(S(314))}a!==null&&a.delete(t),Xg(e,n)}function zb(e,t){return Iu(e,t)}var Ci=null,Ia=null,Hu=!1,go=!1,Os=!1,Jn=0;function mn(e){e!==Ia&&e.next===null&&(Ia===null?Ci=Ia=e:Ia=Ia.next=e),go=!0,Hu||(Hu=!0,Rb())}function ql(e,t){if(!Os&&go){Os=!0;do for(var n=!1,a=Ci;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var l=0;else{var r=a.suspendedLanes,o=a.pingedLanes;l=(1<<31-Ot(42|e)+1)-1,l&=i&~(r&~o),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(n=!0,Kp(a,l))}else l=W,l=yo(a,a===ye?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(l&3)===0||Dl(a,l)||(n=!0,Kp(a,l));a=a.next}while(n);Os=!1}}function Mb(){Zg()}function Zg(){go=Hu=!1;var e=0;Jn!==0&&qb()&&(e=Jn);for(var t=Mt(),n=null,a=Ci;a!==null;){var i=a.next,l=Kg(a,t);l===0?(a.next=null,n===null?Ci=i:n.next=i,i===null&&(Ia=n)):(n=a,(e!==0||(l&3)!==0)&&(go=!0)),a=i}Be!==0&&Be!==5||ql(e,!1),Jn!==0&&(Jn=0)}function Kg(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Ot(l),o=1<<r,s=i[r];s===-1?((o&n)===0||(o&a)!==0)&&(i[r]=Fv(o,t)):s<=t&&(e.expiredLanes|=o),l&=~o}if(t=ye,n=W,n=yo(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(de===2||de===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&cs(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Dl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&cs(a),$u(n)){case 2:case 8:n=Of;break;case 32:n=Zr;break;case 268435456:n=Df;break;default:n=Zr}return a=Fg.bind(null,e),n=Iu(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&cs(a),e.callbackPriority=2,e.callbackNode=null,2}function Fg(e,t){if(Be!==0&&Be!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Uo()&&e.callbackNode!==n)return null;var a=W;return a=yo(e,e===ye?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Hg(e,a,t),Kg(e,Mt()),e.callbackNode!=null&&e.callbackNode===n?Fg.bind(null,e):null)}function Kp(e,t){if(Uo())return null;Hg(e,t,!0)}function Rb(){Yb(function(){(ie&6)!==0?Iu(Rf,Mb):Zg()})}function Lc(){if(Jn===0){var e=Na;e===0&&(e=ir,ir<<=1,(ir&261888)===0&&(ir=256)),Jn=e}return Jn}function Fp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:kr(e)}function Ob(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var l=Fp((i[wt]||null).action),r=a.submitter;r&&(t=(t=r[wt]||null)?Fp(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var o=new So("action","action",null,a,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Jn!==0){var s=new FormData(i,r);fu(n,{pending:!0,data:s,method:i.method,action:l},null,s)}}else typeof l=="function"&&(o.preventDefault(),s=new FormData(i,r),fu(n,{pending:!0,data:s,method:i.method,action:l},l,s))},currentTarget:i}]})}}for(yr=0;yr<nu.length;yr++)xr=nu[yr],Jp=xr.toLowerCase(),Pp=xr[0].toUpperCase()+xr.slice(1),$t(Jp,"on"+Pp);var xr,Jp,Pp,yr;$t(rh,"onAnimationEnd");$t(oh,"onAnimationIteration");$t(sh,"onAnimationStart");$t("dblclick","onDoubleClick");$t("focusin","onFocus");$t("focusout","onBlur");$t(G0,"onTransitionRun");$t(Q0,"onTransitionStart");$t(X0,"onTransitionCancel");$t(uh,"onTransitionEnd");Si("onMouseEnter",["mouseout","mouseover"]);Si("onMouseLeave",["mouseout","mouseover"]);Si("onPointerEnter",["pointerout","pointerover"]);Si("onPointerLeave",["pointerout","pointerover"]);_a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_a("onBeforeInput",["compositionend","keypress","textInput","paste"]);_a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Db=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Tl));function Jg(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var l=void 0;if(t)for(var r=a.length-1;0<=r;r--){var o=a[r],s=o.instance,u=o.currentTarget;if(o=o.listener,s!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=u;try{l(i)}catch(g){Fr(g)}i.currentTarget=null,l=s}else for(r=0;r<a.length;r++){if(o=a[r],s=o.instance,u=o.currentTarget,o=o.listener,s!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=u;try{l(i)}catch(g){Fr(g)}i.currentTarget=null,l=s}}}}function P(e,t){var n=t[Qd];n===void 0&&(n=t[Qd]=new Set);var a=e+"__bubble";n.has(a)||(Pg(t,e,2,!1),n.add(a))}function Ds(e,t,n){var a=0;t&&(a|=4),Pg(n,e,a,t)}var Sr="_reactListening"+Math.random().toString(36).slice(2);function Vc(e){if(!e[Sr]){e[Sr]=!0,jf.forEach(function(n){n!=="selectionchange"&&(Db.has(n)||Ds(n,!1,e),Ds(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Sr]||(t[Sr]=!0,Ds("selectionchange",!1,t))}}function Pg(e,t,n,a){switch(xm(t)){case 2:var i=k1;break;case 8:i=E1;break;default:i=Zc}n=i.bind(null,t,n,e),i=void 0,!Ws||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function _s(e,t,n,a,i){var l=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var o=a.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=a.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=ba(o),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){a=l=r;continue e}o=o.parentNode}}a=a.return}Jf(function(){var u=l,g=tc(n),m=[];e:{var d=ch.get(e);if(d!==void 0){var h=So,w=e;switch(e){case"keypress":if(Cr(n)===0)break e;case"keydown":case"keyup":h=y0;break;case"focusin":w="focus",h=ms;break;case"focusout":w="blur",h=ms;break;case"beforeblur":case"afterblur":h=ms;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Wd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=o0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=T0;break;case rh:case oh:case sh:h=c0;break;case uh:h=E0;break;case"scroll":case"scrollend":h=l0;break;case"wheel":h=N0;break;case"copy":case"cut":case"paste":h=p0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=ep;break;case"submit":h=w0;break;case"toggle":case"beforetoggle":h=M0}var T=(t&4)!==0,N=!T&&(e==="scroll"||e==="scrollend"),f=T?d!==null?d+"Capture":null:d;T=[];for(var p=u,c;p!==null;){var v=p;if(c=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||c===null||f===null||(v=ml(p,f),v!=null&&T.push(kl(p,v,c))),N)break;p=p.return}0<T.length&&(d=new h(d,w,null,n,g),m.push({event:d,listeners:T}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==Is&&(w=n.relatedTarget||n.fromElement)&&(ba(w)||w[Di]))break e;(d||h)&&(w=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=u,h=h?ba(h):null,h!==null&&(N=Rl(h),T=h.tag,h!==N||T!==5&&T!==27&&T!==6)&&(h=null)):(d=null,h=u),d!==h&&(T=Wd,v="onMouseLeave",f="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(T=ep,v="onPointerLeave",f="onPointerEnter",p="pointer"),N=d==null?w:$i(d),c=h==null?w:$i(h),w=new T(v,p+"leave",d,n,g),w.target=N,w.relatedTarget=c,v=null,ba(g)===u&&(T=new T(f,p+"enter",h,n,g),T.target=c,T.relatedTarget=N,v=T),N=v,T=d&&h?Vs(d,h,_b):null,d!==null&&Ip(m,w,d,T,!1),h!==null&&N!==null&&Ip(m,N,h,T,!0)))}e:{if(d=u?$i(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var b=ip;else if(ap(d))if(th)b=q0;else{b=L0;var E=H0}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&ec(u.elementType)&&(b=ip):b=V0;if(b&&(b=b(e,u))){eh(m,b,n,g);break e}E&&E(e,d,u)}switch(E=u?$i(u):window,e){case"focusin":(ap(E)||E.contentEditable==="true")&&(ai=E,eu=u,il=null);break;case"focusout":il=eu=ai=null;break;case"mousedown":tu=!0;break;case"contextmenu":case"mouseup":case"dragend":tu=!1,sp(m,n,g);break;case"selectionchange":if(Y0)break;case"keydown":case"keyup":sp(m,n,g)}var k;if(ic)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else ni?Wf(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(If&&n.locale!=="ko"&&(ni||C!=="onCompositionStart"?C==="onCompositionEnd"&&ni&&(k=Pf()):(Xn=g,nc="value"in Xn?Xn.value:Xn.textContent,ni=!0)),E=mo(u,C),0<E.length&&(C=new $d(C,e,null,n,g),m.push({event:C,listeners:E}),k?C.data=k:(k=$f(n),k!==null&&(C.data=k)))),(k=O0?D0(e,n):_0(e,n))&&(C=mo(u,"onBeforeInput"),0<C.length&&(E=new $d("onBeforeInput","beforeinput",null,n,g),m.push({event:E,listeners:C}),E.data=k)),Ob(m,e,u,n,g)}Jg(m,t)})}function kl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function mo(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=ml(e,n),i!=null&&a.unshift(kl(e,i,l)),i=ml(e,t),i!=null&&a.push(kl(e,i,l))),e.tag===3)return a;e=e.return}return[]}function _b(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ip(e,t,n,a,i){for(var l=t._reactName,r=[];n!==null&&n!==a;){var o=n,s=o.alternate,u=o.stateNode;if(o=o.tag,s!==null&&s===a)break;o!==5&&o!==26&&o!==27||u===null||(s=u,i?(u=ml(n,l),u!=null&&r.unshift(kl(n,u,s))):i||(u=ml(n,l),u!=null&&r.push(kl(n,u,s)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Bb=/\r\n?/g,Ub=/\u0000|\uFFFD/g;function Wp(e){return(typeof e=="string"?e:""+e).replace(Bb,`
`).replace(Ub,"")}function Ig(e,t){return t=Wp(t),Wp(e)===t}function pe(e,t,n,a,i,l){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||wi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&wi(e,""+a);else return;break;case"className":or(e,"class",a);break;case"tabIndex":or(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":or(e,n,a);break;case"style":Ff(e,a,l);return;case"data":if(t!=="object"){or(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=kr(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(n==="formAction"?(t!=="input"&&pe(e,t,"name",i.name,i,null),pe(e,t,"formEncType",i.formEncType,i,null),pe(e,t,"formMethod",i.formMethod,i,null),pe(e,t,"formTarget",i.formTarget,i,null)):(pe(e,t,"encType",i.encType,i,null),pe(e,t,"method",i.method,i,null),pe(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=kr(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=un);return;case"onScroll":a!=null&&P("scroll",e);return;case"onScrollEnd":a!=null&&P("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(S(60));l?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=kr(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":P("beforetoggle",e),P("toggle",e),Tr(e,"popover",a);break;case"xlinkActuate":xn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":xn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":xn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":xn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":xn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":xn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":xn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":xn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":xn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Tr(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=a0.get(n)||n,Tr(e,n,a);else return}te=!0}function Lu(e,t,n,a,i,l){switch(n){case"style":Ff(e,a,l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(S(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(S(60));l?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")wi(e,a);else if(typeof a=="number"||typeof a=="bigint")wi(e,""+a);else return;break;case"onScroll":a!=null&&P("scroll",e);return;case"onScrollEnd":a!=null&&P("scrollend",e);return;case"onClick":a!=null&&(e.onclick=un);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yf.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),l=n.slice(2,i?n.length-7:void 0),t=e[wt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(l,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(l,a,i);break e}te=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Tr(e,n,a)}return}te=!0}function it(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":P("error",e),P("load",e);var a=!1,i=!1,l;for(l in n)if(n.hasOwnProperty(l)){var r=n[l];if(r!=null)switch(l){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,t));default:pe(e,t,l,r,n,null)}}i&&pe(e,t,"srcSet",n.srcSet,n,null),a&&pe(e,t,"src",n.src,n,null);return;case"input":P("invalid",e);var o=l=r=i=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var g=n[a];if(g!=null)switch(a){case"name":i=g;break;case"type":r=g;break;case"checked":s=g;break;case"defaultChecked":u=g;break;case"value":l=g;break;case"defaultValue":o=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(S(137,t));break;default:pe(e,t,a,g,n,null)}}Xf(e,l,o,s,u,r,i,!1);return;case"select":P("invalid",e),a=r=l=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":l=o;break;case"defaultValue":r=o;break;case"multiple":a=o;default:pe(e,t,i,o,n,null)}t=l,n=r,e.multiple=!!a,t!=null?di(e,!!a,t,!1):n!=null&&di(e,!!a,n,!0);return;case"textarea":P("invalid",e),l=i=a=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":a=o;break;case"defaultValue":i=o;break;case"children":l=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(S(91));break;default:pe(e,t,r,o,n,null)}Kf(e,a,i,l);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:pe(e,t,s,a,n,null)}return;case"dialog":P("beforetoggle",e),P("toggle",e),P("cancel",e),P("close",e);break;case"iframe":case"object":P("load",e);break;case"video":case"audio":for(a=0;a<Tl.length;a++)P(Tl[a],e);break;case"image":P("error",e),P("load",e);break;case"details":P("toggle",e);break;case"embed":case"source":case"link":P("error",e),P("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,t));default:pe(e,t,u,a,n,null)}return;default:if(ec(t)){for(g in n)n.hasOwnProperty(g)&&(a=n[g],a!==void 0&&Lu(e,t,g,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&pe(e,t,o,a,n,null))}var Hb={};function Lb(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,r=null,o=null,s=null,u=null,g=null;for(h in n){var m=n[h];if(n.hasOwnProperty(h)&&m!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=m;default:a.hasOwnProperty(h)||pe(e,t,h,null,a,m)}}for(var d in a){var h=a[d];if(m=n[d],a.hasOwnProperty(d)&&(h!=null||m!=null))switch(d){case"type":h!==m&&(te=!0),l=h;break;case"name":h!==m&&(te=!0),i=h;break;case"checked":h!==m&&(te=!0),u=h;break;case"defaultChecked":h!==m&&(te=!0),g=h;break;case"value":h!==m&&(te=!0),r=h;break;case"defaultValue":h!==m&&(te=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(S(137,t));break;default:h!==m&&pe(e,t,d,h,a,m)}}Ps(e,r,o,s,u,g,l,i);return;case"select":h=r=o=d=null;for(l in n)if(s=n[l],n.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(l)||pe(e,t,l,null,a,s)}for(i in a)if(l=a[i],s=n[i],a.hasOwnProperty(i)&&(l!=null||s!=null))switch(i){case"value":l!==s&&(te=!0),d=l;break;case"defaultValue":l!==s&&(te=!0),o=l;break;case"multiple":l!==s&&(te=!0),r=l;default:l!==s&&pe(e,t,i,l,a,s)}t=o,n=r,a=h,d!=null?di(e,!!n,d,!1):!!a!=!!n&&(t!=null?di(e,!!n,t,!0):di(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(o in n)if(i=n[o],n.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:pe(e,t,o,null,a,i)}for(r in a)if(i=a[r],l=n[r],a.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":i!==l&&(te=!0),d=i;break;case"defaultValue":i!==l&&(te=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(S(91));break;default:i!==l&&pe(e,t,r,i,a,l)}Zf(e,d,h);return;case"option":for(var w in n)if(d=n[w],n.hasOwnProperty(w)&&d!=null&&!a.hasOwnProperty(w))switch(w){case"selected":e.selected=!1;break;default:pe(e,t,w,null,a,d)}for(s in a)if(d=a[s],h=n[s],a.hasOwnProperty(s)&&d!==h&&(d!=null||h!=null))switch(s){case"selected":d!==h&&(te=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:pe(e,t,s,d,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in n)d=n[T],n.hasOwnProperty(T)&&d!=null&&!a.hasOwnProperty(T)&&pe(e,t,T,null,a,d);for(u in a)if(d=a[u],h=n[u],a.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(S(137,t));break;default:pe(e,t,u,d,a,h)}return;default:if(ec(t)){for(var N in n)d=n[N],n.hasOwnProperty(N)&&d!==void 0&&!a.hasOwnProperty(N)&&Lu(e,t,N,void 0,a,d);for(g in a)d=a[g],h=n[g],!a.hasOwnProperty(g)||d===h||d===void 0&&h===void 0||Lu(e,t,g,d,a,h);return}}for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&pe(e,t,f,null,a,d);for(m in a)d=a[m],h=n[m],!a.hasOwnProperty(m)||d===h||d==null&&h==null||pe(e,t,m,d,a,h)}function $p(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Vb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],l=i.transferSize,r=i.initiatorType,o=i.duration;if(l&&o&&$p(r)){for(r=0,o=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>o)break;var g=s.transferSize,m=s.initiatorType;g&&$p(m)&&(s=s.responseEnd,r+=g*(s<o?1:(o-u)/(s-u)))}if(--a,t+=8*(l+r)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vu=null,qu=null;function El(e){return e.nodeType===9?e:e.ownerDocument}function ef(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wg(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function $g(e,t,n,a){return n=El(n).createElement(e),n[et]=a,n[wt]=t,it(n,e,t),Ie(n),n}function ju(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bs=null;function qb(){var e=window.event;return e&&e.type==="popstate"?e===Bs?!1:(Bs=e,!0):(Bs=null,!1)}var qc=typeof setTimeout=="function"?setTimeout:void 0,jb=typeof clearTimeout=="function"?clearTimeout:void 0,tf=typeof Promise=="function"?Promise:void 0,nf=typeof requestAnimationFrame=="function"?requestAnimationFrame:qc,Yb=typeof queueMicrotask=="function"?queueMicrotask:typeof tf<"u"?function(e){return tf.resolve(null).then(e).catch(Gb)}:qc;function Gb(e){setTimeout(function(){throw e})}function pa(e){return e==="head"}function af(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),Oi(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Hs(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Hs(n);for(var l=n.firstChild;l;){var r=l.nextSibling,o=l.nodeName;l[Bl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=r}}else n==="body"&&Hs(e.ownerDocument.body);n=i}while(n);Oi(t)}function lf(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function em(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var l=t[i];0<l.width&&0<l.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function tm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function nm(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Yu(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return nm(t,n,e)}function Qb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return nm(t,n,e)}function Xb(e){return e.documentElement.clientHeight}function Zb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Kb(e,t,n,a,i,l,r,o,s){var u=t.nodeType===9?t:t.ownerDocument;try{var g=u.startViewTransition({update:function(){var d=u.defaultView,h=d.navigation&&d.navigation.transition,w=u.fonts.status;a();var T=[];if(w==="loaded"&&(Xb(u),u.fonts.status==="loading"&&T.push(u.fonts.ready)),w=T.length,e!==null)for(var N=e.suspenseyImages,f=0,p=0;p<N.length;p++){var c=N[p];if(!c.complete){var v=c.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<d.innerHeight&&v.left<d.innerWidth){if(f+=hm(c),f>qr){T.length=w;break}c=new Promise(Zb.bind(c)),T.push(c)}}}if(0<T.length)return d=Promise.race([Promise.all(T),new Promise(function(b){return setTimeout(b,500)})]).then(i,i),(h?Promise.allSettled([h.finished,d]):d).then(l,l);if(i(),h)return h.finished.then(l,l);l()},types:n});u.__reactViewTransition=g;var m=[];return g.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var w=d[h],T=w.effect,N=T.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){m.push(w),w=T.getKeyframes();for(var f=N=void 0,p=!0,c=0;c<w.length;c++){var v=w[c],b=v.width;if(N===void 0)N=b;else if(N!==b){p=!1;break}if(b=v.height,f===void 0)f=b;else if(f!==b){p=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}p&&N!==void 0&&f!==void 0&&(T.setKeyframes(w),p=getComputedStyle(T.target,T.pseudoElement),p.width!==N||p.height!==f)&&(p=w[0],p.width=N,p.height=f,p=w[w.length-1],p.width=N,p.height=f,T.setKeyframes(w))}}r()},function(d){u.__reactViewTransition===g&&(u.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&s(d)}finally{a(),i(),r()}}),g.finished.finally(function(){for(var d=0;d<m.length;d++)m[d].cancel();u.__reactViewTransition===g&&(u.__reactViewTransition=null),o()}),g}catch{return a(),i(),r(),null}}function ya(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}ya.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:xe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};ya.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var l=n[i].effect;l!==null&&l.target===e&&l.pseudoElement===t&&a.push(n[i])}return a};ya.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function am(e){return{name:e,group:new ya("group",e),imagePair:new ya("image-pair",e),old:new ya("old",e),new:new ya("new",e)}}function Bt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Bt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(im(l,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(s){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=r.removeEventListener.bind(r,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=Ni(n),l.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:i}),St(this._fragmentFiber.child,!1,Fb,e,o,a)}this._eventListeners=l}};function Fb(e,t,n,a){return Ze(e).addEventListener(t,n,a),!1}Bt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=im(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var l=i.cleanup;i=Ni(i.optionsOrUseCapture),St(this._fragmentFiber.child,!1,Jb,e,n,i),a.splice(t,1),l!==null&&l()}};function Jb(e,t,n,a){return Ze(e).removeEventListener(t,n,a),!1}function Ni(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function rf(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function im(e,t,n,a){if(e.length===0)return-1;a=rf(a);for(var i=0;i<e.length;i++){var l=e[i];if(l.type===t&&l.listener===n&&rf(l.optionsOrUseCapture)===a)return i}return-1}Bt.prototype.dispatchEvent=function(e){var t=Da(this._fragmentFiber);if(t===null)return!0;t=Ze(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var l=n[i];a.addEventListener(l.type,l.attachedListener,Ni(l.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)l=n[i],a.removeEventListener(l.type,l.attachedListener,Ni(l.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Bt.prototype.focus=function(e){St(this._fragmentFiber.child,!0,lm,e,void 0,void 0)};function lm(e,t){return e.tag===6?!1:(e=Ze(e),o1(e,t))}Bt.prototype.focusLast=function(e){var t=[];St(this._fragmentFiber.child,!0,jc,t,void 0,void 0);for(var n=t.length-1;0<=n&&!lm(t[n],e);n--);};function jc(e,t){return t.push(e),!1}Bt.prototype.blur=function(){var e=Da(this._fragmentFiber);e!==null&&(e=Ze(e),e=El(e).activeElement,e!==null&&St(this._fragmentFiber.child,!1,Pb,e,void 0,void 0))};function Pb(e,t){return e.tag===6?!1:(e=Ze(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Bt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),St(this._fragmentFiber.child,!1,Ib,e,void 0,void 0)};function Ib(e,t){return e.tag===6||(e=Ze(e),t.observe(e)),!1}Bt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),St(this._fragmentFiber.child,!1,Wb,e,void 0,void 0);for(var n=t=0;n<It.length;n++){var a=It[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):It[t++]=a}It.length=t}};function Wb(e,t){return e.tag===6||(e=Ze(e),t.unobserve(e)),!1}var It=[],Us=!1;function $b(e,t,n){It.push({fragmentInstance:e,observer:t,instance:n}),Us||(Us=!0,s1(function(){Us=!1;var a=It;It=[];for(var i=0;i<a.length;i++){var l=a[i];l.observer.unobserve(l.instance)}}))}Bt.prototype.getClientRects=function(){var e=[];return St(this._fragmentFiber.child,!1,e1,e,void 0,void 0),e};function e1(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Ze(e),t.push.apply(t,e.getClientRects());return!1}Bt.prototype.getRootNode=function(e){var t=Da(this._fragmentFiber);return t===null?this:Ze(t).getRootNode(e)};Bt.prototype.compareDocumentPosition=function(e){var t=Da(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];St(this._fragmentFiber.child,!1,jc,n,void 0,void 0);var a=Ze(t);if(n.length===0){if(n=a,Ld(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Cf(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=Ze(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Ze(n[0]),i=Ze(n[n.length-1]);var l=Ld(this._fragmentFiber)?t.parentElement:a;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=l.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=i.compareDocumentPosition(e),s=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&l&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||l&&i===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!l&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||t1(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function t1(e,t,n,a,i){var l=ba(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===t||l.alternate===t)){n=!0;break e}l=l.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=i.ownerDocument,i===l||i===l.documentElement||i===l.body;e:{for(l=t,t=Da(t);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==t&&l.alternate!==t)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!l)&&!(t=l===n)&&(t=Vs(n,l,Vd),t===null?t=!1:(St(t,!0,Rv,l,n),l=Wa,Wa=null,t=l!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!l)&&!(t=l===a)&&(t=Vs(a,l,Vd),t===null?t=!1:(St(t,!0,Ov,l,a),l=Wa,Ls=Wa=null,t=l!==null)),t):!1}function of(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Bt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(S(566));var t=[];St(this._fragmentFiber.child,!1,jc,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Cf(this._fragmentFiber);if(a=n?a[1]||a[0]||Da(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Ze(a),of(e,n);return}if(a=Ze(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=Ze(i),of(i,n)):Ze(i).scrollIntoView(e),a+=n?-1:1}};function n1(e,t){return e=Ze(e),rm(e,t),!1}function rm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function om(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,Ni(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(l){for(var r=0,o=0;o<It.length;o++){var s=It[o];(s.fragmentInstance!==t||s.observer!==l||s.instance!==e)&&(It[r++]=s)}It.length=r,l.observe(e)}),rm(e,t))}function a1(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,Ni(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(l){typeof l.rootMargin=="string"?$b(t,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Gu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Gu(n),xo(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function i1(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Bl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function l1(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Xt(e.nextSibling),e===null))return null;return e}function sm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function Qu(e){return e.data==="$?"||e.data==="$~"}function Yc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function r1(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Xu=null;function sf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Xt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function uf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function o1(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function s1(e){nf(function(){nf(function(t){return e(t)})})}function um(e,t,n){switch(t=El(n),e){case"html":if(e=t.documentElement,!e)throw Error(S(452));return e;case"head":if(e=t.head,!e)throw Error(S(453));return e;case"body":if(e=t.body,!e)throw Error(S(454));return e;default:throw Error(S(451))}}function cm(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&pe(e,t,a,null,Hb,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===un&&(e.onclick=null),xo(e)}function Hs(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xo(e)}var Zt=new Map,cf=new Set;function Cl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var _n=le.d;le.d={f:u1,r:c1,D:d1,C:p1,L:f1,m:h1,X:m1,S:g1,M:v1};function u1(){var e=_n.f(),t=_o();return e||t}function c1(e){var t=_i(e);t!==null&&t.tag===5&&t.type==="form"?Fh(t):_n.r(e)}var Li=typeof document>"u"?null:document;function dm(e,t,n){var a=Li;if(a&&typeof t=="string"&&t){var i=Yt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),cf.has(i)||(cf.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),it(t,"link",e),Ie(t),a.head.appendChild(t)))}}function d1(e){_n.D(e),dm("dns-prefetch",e,null)}function p1(e,t){_n.C(e,t),dm("preconnect",e,t)}function f1(e,t,n){_n.L(e,t,n);var a=Li;if(a&&e&&t){var i='link[rel="preload"][as="'+Yt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Yt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Yt(n.imageSizes)+'"]')):i+='[href="'+Yt(e)+'"]';var l=i;switch(t){case"style":l=zi(e);break;case"script":l=Vi(e)}if(!(Zt.has(l)||(e=xe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Zt.set(l,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(jl(l))||t==="script"&&a.querySelector(Yl(l))))){var r=a.createElement("link");it(r,"link",e),t==="style"&&(r[Kr]=!0,r.onload=r.onerror=function(){qf(r)}),Ie(r),a.head.appendChild(r)}}}function h1(e,t){_n.m(e,t);var n=Li;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Yt(a)+'"][href="'+Yt(e)+'"]',l=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Vi(e)}if(!Zt.has(l)&&(e=xe({rel:"modulepreload",href:e},t),Zt.set(l,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Yl(l)))return}a=n.createElement("link"),it(a,"link",e),Ie(a),n.head.appendChild(a)}}}function g1(e,t,n){_n.S(e,t,n);var a=Li;if(a&&e){var i=ci(a).hoistableStyles,l=zi(e);t=t||"default";var r=i.get(l);if(!r){var o={loading:0,preload:null};if(r=a.querySelector(jl(l)))o.loading=5;else{e=xe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Zt.get(l))&&Gc(e,n);var s=r=a.createElement("link");Ie(s),it(s,"link",e),s._p=new Promise(function(u,g){s.onload=u,s.onerror=g}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Lr(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(l,r)}}}function m1(e,t){_n.X(e,t);var n=Li;if(n&&e){var a=ci(n).hoistableScripts,i=Vi(e),l=a.get(i);l||(l=n.querySelector(Yl(i)),l||(e=xe({src:e,async:!0},t),(t=Zt.get(i))&&Qc(e,t),l=n.createElement("script"),Ie(l),it(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function v1(e,t){_n.M(e,t);var n=Li;if(n&&e){var a=ci(n).hoistableScripts,i=Vi(e),l=a.get(i);l||(l=n.querySelector(Yl(i)),l||(e=xe({src:e,async:!0,type:"module"},t),(t=Zt.get(i))&&Qc(e,t),l=n.createElement("script"),Ie(l),it(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function df(e,t,n,a){var i=(i=Pn.current)?Cl(i):null;if(!i)throw Error(S(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=zi(n.href),t=ci(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=zi(n.href);var l=ci(i).hoistableStyles,r=l.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=i.querySelector(jl(e)))?l._p||(r.instance=l,r.state.loading=5):(l=Zt.get(e),l||(l={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Zt.set(e,l)),b1(i,e,l,r.state))),t&&a===null)throw Error(S(528,""));return r}if(t&&a!==null)throw Error(S(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Vi(n),t=ci(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,e))}}function zi(e){return'href="'+Yt(e)+'"'}function jl(e){return'link[rel="stylesheet"]['+e+"]"}function pm(e){return xe({},e,{"data-precedence":e.precedence,precedence:null})}function b1(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Kr]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Kr]=!0,t.onload=t.onerror=qf.bind(null,t),it(t,"link",n),Ie(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Vi(e){return'[src="'+Yt(e)+'"]'}function Yl(e){return"script[async]"+e}function pf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Yt(n.href)+'"]');if(a)return t.instance=a,Ie(a),a;var i=xe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ie(a),it(a,"style",i),Lr(a,n.precedence,e),t.instance=a;case"stylesheet":i=zi(n.href);var l=e.querySelector(jl(i));if(l)return t.state.loading|=4,t.instance=l,Ie(l),l;a=pm(n),(i=Zt.get(i))&&Gc(a,i),l=(e.ownerDocument||e).createElement("link"),Ie(l);var r=l;return r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),it(l,"link",a),t.state.loading|=4,Lr(l,n.precedence,e),t.instance=l;case"script":return l=Vi(n.src),(i=e.querySelector(Yl(l)))?(t.instance=i,Ie(i),i):(a=n,(i=Zt.get(l))&&(a=xe({},n),Qc(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),Ie(i),it(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(S(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Lr(a,n.precedence,e));return t.instance}function Lr(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,l=i,r=0;r<a.length;r++){var o=a[r];if(o.dataset.precedence===t)l=o;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Gc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Qc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Vr=null;function ff(e,t,n){if(Vr===null){var a=new Map,i=Vr=new Map;i.set(n,a)}else i=Vr,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var l=n[i];if(!(l[Bl]||l[et]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var o=a.get(r);o?o.push(l):a.set(r,[l])}}return a}function Zu(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function y1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function hf(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function fm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function hm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gf(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=hm(t),e.suspenseyImages.push(t)),e=w1.bind(e),t.decode().then(e,e))}function x1(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=zi(a.href),l=t.querySelector(jl(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Nl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=l,Ie(l);return}l=t.ownerDocument||t,a=pm(a),(i=Zt.get(i))&&Gc(a,i),l=l.createElement("link"),Ie(l);var r=l;r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),it(l,"link",a),n.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Nl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var qr=0;function S1(e,t){return e.stylesheets&&e.count===0&&jr(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&jr(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&qr===0&&(qr=62500*Vb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&jr(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>qr?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function gm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)jr(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Nl(){this.count--,gm(this)}function w1(){this.imgCount--,gm(this)}var vo=null;function jr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,vo=new Map,t.forEach(A1,e),vo=null,Nl.call(e))}function A1(e,t){if(!(t.state.loading&4)){var n=vo.get(e);if(n)var a=n.get(null);else{n=new Map,vo.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var r=i[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}i=t.instance,r=i.getAttribute("data-precedence"),l=n.get(r)||a,l===a&&n.set(null,i),n.set(r,i),this.count++,a=Nl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Mi={$$typeof:sn,Provider:null,Consumer:null,_currentValue:xa,_currentValue2:xa,_threadCount:0};function T1(e,t,n,a,i,l,r,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ds(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.hiddenUpdates=ds(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function mm(e,t,n,a,i,l,r,o,s,u,g,m){return e=new T1(e,t,n,r,s,u,g,m,o),t=1,l===!0&&(t|=24),l=yt(3,null,null,t),e.current=l,l.stateNode=e,t=cc(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:a,isDehydrated:n,cache:t},fc(l),e}function vm(e){return e?(e=ri,e):ri}function bm(e,t,n,a,i,l){i=vm(i),a.context===null?a.context=i:a.pendingContext=i,a=Wn(t),a.payload={element:n},l=l===void 0?null:l,l!==null&&(a.callback=l),n=$n(e,a,t),n!==null&&(xt(n,e,t),rl(n,e,t))}function mf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Xc(e,t){mf(e,t),(e=e.alternate)&&mf(e,t)}function ym(e){if(e.tag===13||e.tag===31){var t=Ua(e,67108864);t!==null&&xt(t,e,67108864),Xc(e,67108864)}}function vf(e){if(e.tag===13||e.tag===31){var t=Dt();t=Wu(t);var n=Ua(e,t);n!==null&&xt(n,e,t),Xc(e,t)}}var Ri=!0;function k1(e,t,n,a){var i=L.T;L.T=null;var l=le.p;try{le.p=2,Zc(e,t,n,a)}finally{le.p=l,L.T=i}}function E1(e,t,n,a){var i=L.T;L.T=null;var l=le.p;try{le.p=8,Zc(e,t,n,a)}finally{le.p=l,L.T=i}}function Zc(e,t,n,a){if(Ri){var i=Ku(a);if(i===null)_s(e,t,a,bo,n),bf(e,a);else if(N1(i,e,t,n,a))a.stopPropagation();else if(bf(e,a),t&4&&-1<C1.indexOf(e)){for(;i!==null;){var l=_i(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=ga(l.pendingLanes);if(r!==0){var o=l;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var s=1<<31-Ot(r);o.entanglements[1]|=s,r&=~s}mn(l),(ie&6)===0&&(po=Mt()+500,ql(0,!1))}}break;case 31:case 13:o=Ua(l,2),o!==null&&xt(o,l,2),_o(),Xc(l,2)}if(l=Ku(a),l===null&&_s(e,t,a,bo,n),l===i)break;i=l}i!==null&&a.stopPropagation()}else _s(e,t,a,null,n)}}function Ku(e){return e=tc(e),Kc(e)}var bo=null;function Kc(e){if(bo=null,e=ba(e),e!==null){var t=Rl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Tf(t),e!==null)return e;e=null}else if(n===31){if(e=kf(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return bo=e,null}function xm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(jv()){case Rf:return 2;case Of:return 8;case Zr:case Yv:return 32;case Df:return 268435456;default:return 32}default:return 32}}var Fu=!1,aa=null,ia=null,la=null,zl=new Map,Ml=new Map,Gn=[],C1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bf(e,t){switch(e){case"focusin":case"focusout":aa=null;break;case"dragenter":case"dragleave":ia=null;break;case"mouseover":case"mouseout":la=null;break;case"pointerover":case"pointerout":zl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(t.pointerId)}}function Ji(e,t,n,a,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:l,targetContainers:[i]},t!==null&&(t=_i(t),t!==null&&ym(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function N1(e,t,n,a,i){switch(t){case"focusin":return aa=Ji(aa,e,t,n,a,i),!0;case"dragenter":return ia=Ji(ia,e,t,n,a,i),!0;case"mouseover":return la=Ji(la,e,t,n,a,i),!0;case"pointerover":var l=i.pointerId;return zl.set(l,Ji(zl.get(l)||null,e,t,n,a,i)),!0;case"gotpointercapture":return l=i.pointerId,Ml.set(l,Ji(Ml.get(l)||null,e,t,n,a,i)),!0}return!1}function Sm(e){var t=ba(e.target);if(t!==null){var n=Rl(t);if(n!==null){if(t=n.tag,t===13){if(t=Tf(n),t!==null){e.blockedOn=t,Gd(e.priority,function(){vf(n)});return}}else if(t===31){if(t=kf(n),t!==null){e.blockedOn=t,Gd(e.priority,function(){vf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ku(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Is=a,n.target.dispatchEvent(a),Is=null}else return t=_i(n),t!==null&&ym(t),e.blockedOn=n,!1;t.shift()}return!0}function yf(e,t,n){Yr(e)&&n.delete(t)}function z1(){Fu=!1,aa!==null&&Yr(aa)&&(aa=null),ia!==null&&Yr(ia)&&(ia=null),la!==null&&Yr(la)&&(la=null),zl.forEach(yf),Ml.forEach(yf)}function wr(e,t){e.blockedOn===t&&(e.blockedOn=null,Fu||(Fu=!0,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,z1)))}var Ar=null;function xf(e){Ar!==e&&(Ar=e,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,function(){Ar===e&&(Ar=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Kc(a||n)===null)continue;break}var l=_i(n);l!==null&&(e.splice(t,3),t-=3,fu(l,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Oi(e){function t(s){return wr(s,e)}aa!==null&&wr(aa,e),ia!==null&&wr(ia,e),la!==null&&wr(la,e),zl.forEach(t),Ml.forEach(t);for(var n=0;n<Gn.length;n++){var a=Gn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Gn.length&&(n=Gn[0],n.blockedOn===null);)Sm(n),n.blockedOn===null&&Gn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],l=n[a+1],r=i[wt]||null;if(typeof l=="function")r||xf(n);else if(r){var o=null;if(l&&l.hasAttribute("formAction")){if(i=l,r=l[wt]||null)o=r.formAction;else if(Kc(i)!==null)continue}else o=r.action;typeof o=="function"?n[a+1]=o:(n.splice(a,3),a-=3),xf(n)}}}function wm(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Fc(e){this._internalRoot=e}Ho.prototype.render=Fc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));var n=t.current,a=Dt();bm(n,a,e,t,null,null)};Ho.prototype.unmount=Fc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bm(e.current,2,null,e,null,null),_o(),t[Di]=null}};function Ho(e){this._internalRoot=e}Ho.prototype.unstable_scheduleHydration=function(e){if(e){var t=Vf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gn.length&&t!==0&&t<Gn[n].priority;n++);Gn.splice(n,0,e),n===0&&Sm(e)}};var Sf=wf.version;if(Sf!=="19.3.1")throw Error(S(527,Sf,"19.3.1"));le.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=Mv(t),e=e!==null?Ef(e):null,e=e===null?null:e.stateNode,e};var M1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Pi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Pi.isDisabled&&Pi.supportsFiber))try{Ol=Pi.inject(M1),Rt=Pi}catch{}var Pi;Lo.createRoot=function(e,t){if(!Af(e))throw Error(S(299));var n=!1,a="",i=ng,l=ag,r=ig;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=mm(e,1,!1,null,null,n,a,null,i,l,r,wm),e[Di]=t.current,Vc(e),new Fc(t)};Lo.hydrateRoot=function(e,t,n){if(!Af(e))throw Error(S(299));var a=!1,i="",l=ng,r=ag,o=ig,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=mm(e,1,!0,t,n??null,a,i,s,l,r,o,wm),t.context=vm(null),n=t.current,a=Dt(),a=Wu(a),i=Wn(a),i.callback=null,$n(n,i,a),n=a,t.current.lanes=n,_l(t,n),mn(t),e[Di]=t.current,Vc(e),new Ho(t)};Lo.version="19.3.1"});var Em=en((vy,km)=>{"use strict";function Tm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tm)}catch(e){console.error(e)}}Tm(),km.exports=Am()});var Nm=en(Vo=>{"use strict";var R1=Symbol.for("react.transitional.element"),O1=Symbol.for("react.fragment");function Cm(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:R1,type:e,key:a,ref:t!==void 0?t:null,props:n}}Vo.Fragment=O1;Vo.jsx=Cm;Vo.jsxs=Cm});var ht=en((yy,zm)=>{"use strict";zm.exports=Nm()});var $=Le(bn(),1),ev=Le(Em(),1);var Bn=Le(bn(),1);var ve=Le(ht(),1);function qo({size:e=16,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Mm({size:e=14,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M5 3.6v8.8L12.4 8 5 3.6z",fill:"currentColor"})})}function Gl({size:e=14,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function Rm({size:e=15,className:t}){return(0,ve.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,ve.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,ve.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Om({size:e=13,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function At({size:e=12,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ql({size:e=12,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Jc({size:e=11,className:t}){return(0,ve.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,ve.jsx)("circle",{cx:4.5,cy:4,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,ve.jsx)("circle",{cx:4.5,cy:12,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,ve.jsx)("circle",{cx:11.5,cy:8,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,ve.jsx)("path",{d:"M4.5 5.5v5M4.5 8h5.5",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function Xl({size:e=13,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Tt({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,ve.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function Dm({size:e=14,className:t}){return(0,ve.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ve.jsx)("path",{d:"M8 12.75V3.5M4 7.25L8 3.25l4 4",stroke:"currentColor",strokeWidth:1.65,strokeLinecap:"round",strokeLinejoin:"round"})})}var _m={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u9009\u62E9\u534F\u4F5C\u65B9\u5F0F",onboardingSubtitle:"\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u5207\u6362\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5F00\u542F\uFF1A\u6784\u5EFA\u5B8C\u6210\u540E\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD\uFF1B\u5173\u95ED\u540E\u8DF3\u8FC7\u8017\u65F6\u6821\u9A8C\uFF0C\u76F4\u63A5\u6253\u5305\u4EA4\u7ED9\u4F60\u4F53\u9A8C",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002"};function Ce(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,l)=>n[l]!==void 0?String(n[l]):`{${l}}`):a}var Z=Le(bn(),1);var Bm="/app-center";function vn(e,t){if(typeof e.get=="function")try{return e.get(t)}catch{return}return e[t]}var D1=new WeakMap,Um=new WeakMap;function jo(e,t){if(!e)return()=>{};let n=Um.get(e);return n||(n=new Set,Um.set(e,n)),n.add(t),()=>{n?.delete(t)}}function Zl(e,t){let n=String(t),a=D1.get(e)?.get(n);if(a!==void 0)return a;let i=vn(e,`remote.${n}`);if(i!==void 0)return i;let l=vn(e,"remote");if(l)try{return l[t]}catch{return}}function _1(e){return vn(e,"connection")}function Pc(e){if(typeof e=="string"&&e.trim().length>0)return e;if(e&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message.trim().length>0)return t.message;if(typeof t.error=="string"&&t.error.trim().length>0)return t.error}return"RPC request failed"}async function Kl(e,t,n,a){let i=_1(e);if(!i?.rpc?.call)throw new Error("DSH connection RPC is unavailable");let l=await i.rpc.call(Bm,t,n??{},a);if(!l||typeof l!="object")throw new Error(`Invalid RPC response for ${t}`);let r=l;if(r.ok===!1)throw new Error(Pc(r.error));let o="value"in r?r.value:"data"in r?r.data:r;if(o&&typeof o=="object"){let s=o;if(s.ok===!1)throw new Error(Pc(s.error));if(s.ok===!0&&"data"in s)return s.data;if(s.ok===!0&&"value"in s)return s.value}return o}function Hm(e){return typeof Zl(e,"speech")?.transcribe=="function"}async function Lm(e,t,n){let a=Zl(e,"speech");if(typeof a?.transcribe!="function")throw new Error("SPEECH_UNAVAILABLE");let i=await a.transcribe({audioBase64:t},n??new AbortController().signal);if(!i||typeof i!="object")return"";let l=i;if(l.ok===!1)throw new Error(Pc(l.error));if(l.ok===!0&&l.value&&typeof l.value=="object"){let r=l.value;return typeof r.text=="string"?r.text.trim():""}return typeof l.text=="string"?l.text.trim():""}var U=Le(ht(),1),Yo={default:null,routableProviders:[],groups:[],failures:[]},B1=()=>()=>{};function U1(e){if(e&&typeof e=="object"&&"ok"in e){let t=e;if(t.ok===!0&&"value"in t)return t.value}return e}function H1(e){let t=U1(e);if(!t||typeof t!="object")return Yo;let n=t,a=n.default&&typeof n.default=="object"?n.default:null,i=a&&typeof a.provider=="string"&&typeof a.model=="string"?{provider:a.provider,model:a.model,...typeof a.reasoningEffort=="string"?{reasoningEffort:a.reasoningEffort}:{}}:null,l=Array.isArray(n.groups)?n.groups.filter(o=>!!(o&&typeof o=="object")).map(o=>({id:String(o.id??""),name:String(o.name??o.id??""),models:Array.isArray(o.models)?o.models.filter(s=>!!(s&&typeof s=="object")).map(s=>{let u=s.reasoning&&typeof s.reasoning=="object"?s.reasoning:null,g=u&&Array.isArray(u.efforts)?u.efforts.filter(m=>!!(m&&typeof m=="object")).map(m=>({id:String(m.id??""),name:String(m.name??m.id??""),...typeof m.description=="string"?{description:m.description}:{}})).filter(m=>m.id.length>0):[];return{id:String(s.id??""),name:String(s.name??s.id??""),...typeof s.description=="string"?{description:s.description}:{},...g.length>0?{reasoning:{efforts:g,...typeof u?.defaultEffort=="string"?{defaultEffort:u.defaultEffort}:{}}}:{}}}).filter(s=>s.id.length>0):[]})).filter(o=>o.id.length>0&&o.models.length>0):[],r=Array.isArray(n.failures)?n.failures.filter(o=>!!(o&&typeof o=="object")).map(o=>({id:String(o.id??""),name:String(o.name??o.id??""),message:String(o.message??"")})).filter(o=>o.id.length>0):[];return{default:i,routableProviders:Array.isArray(n.routableProviders)?n.routableProviders.filter(o=>typeof o=="string"):l.map(o=>o.id),groups:l,failures:r}}async function qm(e,t){if(t)return t();if(!e)return Yo;let n=Yo,a=null,i=Zl(e,"session");if(typeof i?.modelCatalog=="function")try{let l=await i.modelCatalog();if(l&&typeof l=="object"&&l.ok===!1){let r=l.error;a=new Error(r?.message||r?.code||"modelCatalog failed")}else n=H1(l)}catch(l){a=l}if(n.groups.length===0)try{let l=await Kl(e,"getModelCatalog",void 0);(l.groups.length>0||l.failures.length>0||!a)&&(n=l)}catch(l){a||(a=l)}if(n.groups.length===0&&n.failures.length===0&&a)throw a;return n}async function jm(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}if(!t.sessionId||!t.ctx)return;let n=Zl(t.ctx,"session"),a=!1;if(typeof n?.selectModel=="function")try{let i=await n.selectModel({sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}});(!i||i.ok!==!1)&&(a=!0)}catch{}a||await Kl(t.ctx,"selectSessionModel",{sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}})}function Ym(e,t){if(!e)return[];let n=vn(e,"slots");if(!n)return[];try{if(typeof n.entriesOfSlot=="function"){let a=n.entriesOfSlot(t);if(Array.isArray(a)&&a.length>0)return a}if(typeof n.entries=="function"){let a=n.entries(t);if(Array.isArray(a)&&a.length>0)return a}}catch{}return[]}function L1(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function Vm(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function V1({ctx:e,entry:t,sessionId:n,value:a,disabled:i,onChange:l}){let r=(0,Z.useRef)(l);r.current=l;let o=(0,Z.useRef)(a);o.current=a;let u=vn(e,"sessions")?.list,g=(0,Z.useSyncExternalStore)((0,Z.useCallback)(c=>u?u.subscribe(c):B1(),[u]),(0,Z.useCallback)(()=>u?u.getSnapshot():void 0,[u])),m=(0,Z.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;g?.byId?.[n];try{let c=t.inject(n);if(c&&typeof c.available=="boolean"&&c.directory&&typeof c.directory.getSnapshot=="function"&&typeof c.directory.subscribe=="function"&&typeof c.load=="function"&&typeof c.select=="function")return c}catch{}return null},[t,n,g]),d=(0,Z.useMemo)(()=>L1({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,Z.useEffect)(()=>{if(m)return;let c=d.getSnapshot();if(a&&!Vm(c.current,a)){let v=c.groups.length>0?c.groups.some(b=>b.id===a.provider&&b.models.some(E=>E.id===a.model)):c.routable;d.patch({current:a,routable:v})}},[m,a,d]);let h=(0,Z.useCallback)(()=>{d.getSnapshot().status!=="loading"&&(d.patch({status:"loading",error:null}),qm(e).then(v=>{let b=o.current??d.getSnapshot().current??v.default,E=b?v.groups.some(k=>k.id===b.provider&&k.models.some(C=>C.id===b.model)):null;d.set({current:b,routable:E,groups:v.groups,failures:v.failures,status:"ready",pending:null,error:null}),!o.current&&v.default&&r.current(v.default)}).catch(v=>{d.patch({status:"error",error:v instanceof Error?v.message:String(v)})}))},[e,d]);(0,Z.useEffect)(()=>{if(m){m.load();return}return h(),jo(e,()=>{d.getSnapshot().groups.length===0&&h()})},[e,m,h,d]),(0,Z.useEffect)(()=>{if(!m)return;let c=()=>{let v=m.directory.getSnapshot()?.current;v&&!Vm(v,o.current)&&r.current(v)};return c(),m.directory.subscribe(c)},[m]);let w=(0,Z.useCallback)(async c=>{let b=d.getSnapshot().groups.find(k=>k.id===c.provider)?.models.find(k=>k.id===c.model),E={provider:c.provider,model:c.model,...c.reasoningEffort!==void 0?{reasoningEffort:c.reasoningEffort}:b?.reasoning?.defaultEffort!==void 0?{reasoningEffort:b.reasoning.defaultEffort}:{}};d.patch({status:"selecting",pending:E,error:null});try{return n&&await jm(E,{ctx:e,sessionId:n}),await r.current(E),d.patch({current:E,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(k){let C=k instanceof Error?k.message:String(k);return d.patch({status:"error",pending:null,error:C}),{ok:!1,error:{code:"app-center/select-failed",message:C}}}},[e,n,d]),T=(0,Z.useMemo)(()=>{let c=vn(e,"locale");if(typeof c?.bind=="function")try{return c.bind(t.locale||"model")}catch{}return v=>v},[e,t.locale]),N=(0,Z.useCallback)((c,v,b)=>{let k=Ym(e,c)[0];if(k&&typeof k.component=="function"){let Q=k.component,A=vn(e,"locale"),K=k.locale&&typeof A?.bind=="function"?A.bind(k.locale):T;return Z.default.createElement(Q,{...v,t:K})}return b&&"fallback"in b?b.fallback:v.model?.name??null},[e,T]),f=t.component,p=m??{available:!0,directory:d,load:h,select:w};return Z.default.createElement(f,{locked:i,available:p.available,directory:p.directory,load:p.load,select:p.select,t:T,renderSlot:N})}var Ic=class extends Z.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function q1({ctx:e,t,sessionId:n,value:a,disabled:i=!1,compact:l=!1,onChange:r,loadCatalogOverride:o,selectModelOverride:s}){let[u,g]=(0,Z.useState)(Yo),[m,d]=(0,Z.useState)(!1),[h,w]=(0,Z.useState)(!1),[T,N]=(0,Z.useState)(!1),[f,p]=(0,Z.useState)("root"),[c,v]=(0,Z.useState)(""),[b,E]=(0,Z.useState)(null),k=(0,Z.useRef)(null),C=(0,Z.useRef)(null),Q=(0,Z.useCallback)(async()=>{d(!0),E(null);try{let D=await qm(e,o);g(D),!a&&D.default&&r(D.default)}catch(D){E(D instanceof Error?D.message:String(D))}finally{d(!1)}},[e,o,a,r]);(0,Z.useEffect)(()=>{Q()},[e,o]),(0,Z.useEffect)(()=>{if(!T)return;let D=F=>{k.current&&!k.current.contains(F.target)&&(N(!1),p("root"))},O=F=>{F.key==="Escape"&&(F.preventDefault(),f!=="root"?p("root"):N(!1))};return document.addEventListener("mousedown",D),document.addEventListener("keydown",O),()=>{document.removeEventListener("mousedown",D),document.removeEventListener("keydown",O)}},[T,f]),(0,Z.useEffect)(()=>{T&&f==="model"&&C.current?.focus()},[T,f]);let A=a??u.default,K=(0,Z.useMemo)(()=>u.groups.flatMap(D=>D.models.map(O=>({group:D,model:O}))),[u.groups]),V=(0,Z.useMemo)(()=>{if(A)return K.find(D=>D.group.id===A.provider&&D.model.id===A.model)},[K,A]),R=V?.model.reasoning,q=A?.reasoningEffort??R?.defaultEffort,he=(0,Z.useMemo)(()=>{if(!(!R||!q))return R.efforts.find(D=>D.id===q)?.name??q},[R,q]),B=(0,Z.useMemo)(()=>{let D=c.trim().toLowerCase();return D?u.groups.map(O=>({...O,models:O.models.filter(F=>F.name.toLowerCase().includes(D)||F.id.toLowerCase().includes(D)||O.name.toLowerCase().includes(D))})).filter(O=>O.models.length>0):u.groups},[u.groups,c]),ae=async D=>{E(null),w(!0);try{await jm(D,{ctx:e,sessionId:n,selectModelOverride:s}),await r(D),N(!1),p("root")}catch(O){E(O instanceof Error?O.message:String(O))}finally{w(!1)}},Ee=V?.model.name??A?.model??t(m?"modelLoading":"modelDefault"),qe=K.length>4;return(0,U.jsxs)("div",{ref:k,className:l?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,U.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||h,"aria-haspopup":"menu","aria-expanded":T,title:he?`${Ee} \xB7 ${he}`:Ee,onClick:()=>{T?(N(!1),p("root")):(v(""),p(R?"root":"model"),N(!0),Q())},children:[(0,U.jsx)("span",{className:"dsh-app-center-model-name",children:Ee}),he&&(0,U.jsx)("span",{className:"dsh-app-center-model-effort",children:he}),h?(0,U.jsx)(Tt,{size:11}):(0,U.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":T?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,U.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),T&&(0,U.jsxs)("div",{className:"dsh-app-center-model-menu",role:"menu","aria-label":t("modelMenuAria"),children:[f==="root"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>p("model"),children:[(0,U.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,U.jsx)("span",{className:"dsh-app-center-model-row-val",children:Ee}),(0,U.jsx)(Ql,{size:12})]}),R&&(0,U.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>p("effort"),children:[(0,U.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,U.jsx)("span",{className:"dsh-app-center-model-row-val",children:he??t("modelEffortDefault")}),(0,U.jsx)(Ql,{size:12})]})]}),f==="model"&&(0,U.jsxs)(U.Fragment,{children:[R&&(0,U.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,U.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>p("root"),children:["\u2039 ",t("modelLabel")]})}),qe&&(0,U.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,U.jsx)("input",{ref:C,type:"text",className:"dsh-app-center-model-search",value:c,placeholder:t("modelSearchPlaceholder"),onChange:D=>v(D.target.value)})}),m&&u.groups.length===0&&(0,U.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),b&&(0,U.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,U.jsx)("span",{children:b}),(0,U.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void Q(),children:t("retryAction")})]}),(0,U.jsxs)("div",{className:"dsh-app-center-model-groups",children:[B.map(D=>(0,U.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,U.jsx)("div",{className:"dsh-app-center-model-group-title",children:D.name}),D.models.map(O=>{let F=A?.provider===D.id&&A?.model===O.id;return(0,U.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":F,className:"dsh-app-center-model-opt","data-selected":F?"true":void 0,disabled:h,onClick:()=>{let Ne=F?A?.reasoningEffort??O.reasoning?.defaultEffort:O.reasoning?.defaultEffort;ae({provider:D.id,model:O.id,...Ne?{reasoningEffort:Ne}:{}})},children:[(0,U.jsx)("span",{className:"dsh-app-center-model-opt-name",title:O.name,children:O.name}),F&&(0,U.jsx)("span",{className:"dsh-app-center-model-check",children:(0,U.jsx)(At,{size:13})})]},`${D.id}/${O.id}`)})]},D.id)),!m&&B.length===0&&(0,U.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),f==="effort"&&R&&A&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,U.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>p("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,U.jsx)("div",{className:"dsh-app-center-model-groups",children:R.efforts.map(D=>{let O=q===D.id;return(0,U.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":O,className:"dsh-app-center-model-opt","data-selected":O?"true":void 0,disabled:h,onClick:()=>{ae({provider:A.provider,model:A.model,reasoningEffort:D.id})},children:[(0,U.jsx)("span",{className:"dsh-app-center-model-opt-name",children:D.name}),O&&(0,U.jsx)("span",{className:"dsh-app-center-model-check",children:(0,U.jsx)(At,{size:13})})]},D.id)})})]})]})]})}function Gm(e){let{ctx:t,sessionId:n,value:a,disabled:i=!1,onChange:l,loadCatalogOverride:r,selectModelOverride:o}=e,s=(0,Z.useMemo)(()=>{if(!t||r||o)return null;let m=Ym(t,"conversation.input.model")[0];return m&&typeof m.component=="function"?m:null},[t,r,o]),u=(0,U.jsx)(q1,{...e});return t&&s?(0,U.jsx)(Ic,{fallback:u,children:(0,U.jsx)(V1,{ctx:t,entry:s,sessionId:n,value:a,disabled:i,onChange:l})}):u}var Fe=Le(bn(),1);var H=Le(ht(),1),j1=new Set(["pending","active","paused","blocked","done","retired"]),Xm=["done","active","pending","blocked"];function Wc(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Y1(e){return typeof e=="string"&&j1.has(e)?e:"pending"}function G1(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function Q1(e){if(!Wc(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!Wc(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!Wc(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:Y1(i.status),done:G1(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function Qm(e){return e==="active"||e==="blocked"?e:"pending"}function X1(e){let t=new Map;for(let l of e){if(l.status==="retired")continue;let r=t.get(l.parent);r?r.push(l):t.set(l.parent,[l])}let n=new Map,a=new Set,i=(l,r)=>{if(a.has(l))return;a.add(l);let o=t.get(l);if(!o||o.length===0)return;let s=o.map(c=>{let v=c.done??[0,1],b=i(c.id,c.mode??"serial");if(b)return n.set(c.id,b),{task:c,measure:b};let E=c.status==="done"?1:Math.min(1,v[0]/v[1]),k={done:E,active:0,pending:0,blocked:0};k[Qm(c.status)]=1-E;let C={progress:E,status:c.status,remaining:c.status==="done"?0:c.remaining??null,parts:k};return n.set(c.id,C),{task:c,measure:C}}),u=Math.max(...o.map(c=>c.timeShare??1)),g=s.reduce((c,{task:v})=>c+(v.timeShare??1)/u,0),m=s.map(({measure:c})=>c.status),d=m.every(c=>c==="done")?"done":m.includes("active")?"active":m.includes("blocked")?"blocked":m.includes("paused")?"paused":"pending",h=d==="done"?1:Math.min(.9999,s.reduce((c,{task:v,measure:b})=>c+(v.timeShare??1)/u*b.progress,0)/Math.max(1e-4,g)),w=s.map(({measure:c})=>c.remaining??0),T=s.some(({measure:c})=>c.remaining===null)?null:r==="parallel"?Math.max(...w):w.reduce((c,v)=>c+v,0),N={done:h,active:0,pending:0,blocked:0};for(let{task:c,measure:v}of s){let b=(c.timeShare??1)/u/Math.max(1e-4,g);for(let E of Xm)N[E]+=b*v.parts[E]}N.done=h;let f=N.active+N.pending+N.blocked;if(f>0)for(let c of["active","pending","blocked"])N[c]=N[c]/f*(1-h);else N[Qm(d)]=1-h;let p={progress:h,status:d,remaining:T,parts:N};return n.set(l,p),p};return i(null,"serial"),n}function Z1(e){switch(e){case"active":return"timelineStatusActive";case"done":return"timelineStatusDone";case"blocked":return"timelineStatusBlocked";case"paused":return"timelineStatusPaused";case"retired":return"timelineStatusRetired";default:return"timelineStatusPending"}}var K1=()=>()=>{},F1=()=>{};function J1(e,t,n){let a=vn(e,"sessions"),i=a?.list,l=(0,Fe.useSyncExternalStore)((0,Fe.useCallback)(d=>i?i.subscribe(d):()=>{},[i]),(0,Fe.useCallback)(()=>i?i.getSnapshot():void 0,[i])),r=(0,Fe.useMemo)(()=>{try{return a?.binding?.(t)?.session.projections.faceOf("timeline")}catch{return}},[a,t,l]),o=(0,Fe.useSyncExternalStore)((0,Fe.useCallback)(d=>r?r.subscribe(d):K1(),[r]),(0,Fe.useCallback)(()=>r?r.getSnapshot():F1(),[r])),s=l?.projectionsBySession?.[t]?.values?.timeline,u=l?.byId?.[t]?.running,g=o??s??n;return{view:(0,Fe.useMemo)(()=>Q1(g),[g]),liveRunning:u}}function $c({ctx:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:l=!1}){let{view:r,liveRunning:o}=J1(e,n,i),[s,u]=(0,Fe.useState)(()=>new Set),g=o??a,m=(0,Fe.useMemo)(()=>{if(!r||r.trees.length===0)return null;if(r.activeTreeId){let A=r.trees.find(K=>K.id===r.activeTreeId);if(A)return A}return r.trees[r.trees.length-1]??null},[r]),d=(0,Fe.useMemo)(()=>m?m.tasks.filter(A=>A.status!=="retired"):[],[m]),h=(0,Fe.useMemo)(()=>X1(d),[d]),w=(0,Fe.useMemo)(()=>{let A=new Map;for(let K of d){let V=A.get(K.parent);V?V.push(K):A.set(K.parent,[K])}return A},[d]),T=(0,Fe.useMemo)(()=>{let A=new Map,K=q=>{let he=A.get(q);if(he)return he;let B=w.get(q)??[];if(B.length===0){let O={done:d.find(F=>F.id===q)?.status==="done"?1:0,total:1};return A.set(q,O),O}let ae=0,Ee=0;for(let D of B){let O=K(D.id);ae+=O.done,Ee+=O.total}let qe={done:ae,total:Ee};return A.set(q,qe),qe},V=0,R=0;for(let q of d)(w.get(q.id)??[]).length===0&&(R+=1,q.status==="done"&&(V+=1)),K(q.id);return{cache:A,allDone:V,allTotal:R}},[d,w]),N=(0,Fe.useCallback)(A=>{u(K=>{let V=new Set(K);return V.has(A)?V.delete(A):V.add(A),V})},[]);if(!m||d.length===0)return g?l?null:(0,H.jsxs)("div",{className:"dsh-app-center-inline-working",role:"status","aria-live":"polite",children:[(0,H.jsx)(Tt,{size:13}),(0,H.jsx)("span",{children:t("studioWorkingInline")})]}):(0,H.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")});let f=h.get(null)??{progress:0,status:g?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},p=Math.round(f.progress*100),c=Math.min(1,f.parts.done+f.parts.active),v=w.get(null)??[],b=v.length===1?v[0]:void 0,k=b!==void 0&&(w.get(b.id)?.length??0)>0&&m.title!==void 0&&b.title.trim()===m.title.trim()?w.get(b.id)??[]:v,C=A=>A==="done"?(0,H.jsx)("span",{className:"dsh-app-center-step-icon","data-status":"done","aria-hidden":"true",children:(0,H.jsx)(At,{size:11})}):A==="active"?(0,H.jsx)("span",{className:"dsh-app-center-step-icon","data-status":"active","aria-hidden":"true",children:(0,H.jsx)(Tt,{size:13})}):A==="blocked"||A==="paused"?(0,H.jsx)("span",{className:"dsh-app-center-step-icon","data-status":A,"aria-hidden":"true",children:(0,H.jsx)("span",{className:"dsh-app-center-dot","data-state":A==="blocked"?"error":"warn"})}):(0,H.jsx)("span",{className:"dsh-app-center-step-icon","data-status":"pending","aria-hidden":"true"}),Q=(A,K,V=!1)=>{let R=w.get(A.id)??[],q=R.length>0,B=(h.get(A.id)??{progress:A.status==="done"?1:0,status:A.status,remaining:A.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ae=q&&s.has(A.id),Ee=T.cache.get(A.id),qe=q&&A.mode==="parallel"&&R.length>1,D=!q&&!!A.note&&(B==="active"||B==="blocked"||B==="paused"),O=(0,H.jsxs)(H.Fragment,{children:[C(B),(0,H.jsxs)("div",{className:"dsh-app-center-step-content",children:[(0,H.jsxs)("div",{className:"dsh-app-center-step-primary",children:[(0,H.jsx)("span",{className:q||B==="active"?"dsh-app-center-step-title dsh-app-center-step-title-strong":"dsh-app-center-step-title",title:A.title,children:A.title}),q&&A.mode==="parallel"&&(0,H.jsxs)("span",{className:"dsh-app-center-pill","data-tone":"business",children:[(0,H.jsx)(Jc,{size:10}),(0,H.jsx)("span",{children:t("timelineParallelTag")})]}),(0,H.jsxs)("span",{className:"dsh-app-center-step-meta",children:[!q&&(B==="blocked"||B==="paused")&&(0,H.jsx)("span",{className:"dsh-app-center-pill","data-tone":B==="blocked"?"error":"warn",children:t(Z1(B))}),q&&Ee&&(0,H.jsxs)("span",{children:[Ee.done,"/",Ee.total]}),q&&(0,H.jsx)("span",{className:"dsh-app-center-step-caret","data-open":ae?void 0:"true","aria-hidden":"true",children:(0,H.jsx)(Ql,{size:12})})]})]}),D&&(0,H.jsx)("span",{className:"dsh-app-center-step-note",title:A.note,children:A.note})]})]}),F=q?(0,H.jsx)("button",{type:"button",className:"dsh-app-center-step-row dsh-app-center-step-row-btn","data-status":B==="active"&&K>0?"active":B==="blocked"?"blocked":void 0,"aria-expanded":!ae,"aria-label":`${A.title} (${t(ae?"timelineExpand":"timelineCollapse")})`,onClick:()=>N(A.id),children:O}):(0,H.jsx)("div",{className:"dsh-app-center-step-row","data-status":B,children:O}),Ne=R.length>0?(0,H.jsx)("div",{className:"dsh-app-center-collapse","data-open":ae?void 0:"true",children:(0,H.jsx)("div",{className:"dsh-app-center-collapse-body",children:qe?(0,H.jsx)("div",{className:"dsh-app-center-step-parallel-grid",children:R.map((ze,ge)=>(0,H.jsxs)("div",{className:"dsh-app-center-step-lane",children:[(0,H.jsxs)("div",{className:"dsh-app-center-step-lane-caption",children:[(0,H.jsx)(Jc,{size:10}),(0,H.jsx)("span",{children:Ce(t,"timelineParallelBranch",{index:ge+1})})]}),Q(ze,K+1,!0)]},ze.id))}):(0,H.jsx)("div",{className:"dsh-app-center-step-children",children:R.map(ze=>Q(ze,K+1,!1))})})}):null;return V?(0,H.jsxs)("div",{children:[F,Ne]},A.id):(0,H.jsxs)("div",{className:"dsh-app-center-step-group",children:[F,Ne]},A.id)};return(0,H.jsxs)("div",{className:"dsh-app-center-step-wrap",role:"region","aria-label":t("timelineTitle"),children:[(0,H.jsxs)("div",{className:"dsh-app-center-step-overview",children:[(0,H.jsxs)("div",{className:"dsh-app-center-step-overview-top",children:[(0,H.jsx)("span",{className:"dsh-app-center-step-plan-title",title:m.title||t("timelineTitle"),children:m.title||t("timelineTitle")}),(0,H.jsxs)("span",{className:"dsh-app-center-num",children:[Ce(t,"timelineProgressSteps",{done:T.allDone,total:T.allTotal})," \xB7 ",p,"%"]})]}),(0,H.jsxs)("div",{className:"dsh-app-center-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p,"aria-label":m.title||t("timelineTitle"),children:[Xm.map(A=>(0,H.jsx)("span",{className:"dsh-app-center-progress-seg","data-part":A,style:{width:`${Math.max(0,Math.min(1,f.parts[A]))*100}%`}},A)),(f.status==="active"||g)&&c>0&&(0,H.jsx)("span",{className:"dsh-app-center-progress-shimmer",style:{width:`${c*100}%`}})]})]}),(0,H.jsx)("div",{className:"dsh-app-center-step-list",role:"tree","aria-label":t("timelineTitle"),children:k.map(A=>Q(A,0,!1))})]})}var re=Le(bn(),1);function P1(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),l=new Float32Array(i);for(let r=0;r<i;r+=1){let o=r*a,s=Math.floor(o),u=Math.min(s+1,e.length-1),g=o-s;l[r]=e[s]*(1-g)+e[u]*g}return l}function I1(e,t=16e3){let l=e.length*2,r=new ArrayBuffer(44+l),o=new DataView(r),s=(g,m)=>{for(let d=0;d<m.length;d+=1)o.setUint8(g+d,m.charCodeAt(d))};s(0,"RIFF"),o.setUint32(4,36+l,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,l,!0);let u=44;for(let g=0;g<e.length;g+=1){let m=Math.max(-1,Math.min(1,e[g])),d=m<0?Math.round(m*32768):Math.round(m*32767);o.setInt16(u,d,!0),u+=2}return new Uint8Array(r)}function W1(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),l="";for(let r=0;r<i.length;r+=1)l+=String.fromCharCode(i[r]);n.push(l)}return btoa(n.join(""))}function $1(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Zm(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let g of t.getTracks())g.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),l=a.createScriptProcessor(4096,1,1),r=a.createGain();r.gain.value=0;let o=[],s=!0;l.onaudioprocess=g=>{if(!s)return;let m=g.inputBuffer.getChannelData(0),d=new Float32Array(m.length);if(d.set(m),o.push(d),e){let h=0;for(let T=0;T<m.length;T+=1)h+=m[T]*m[T];let w=Math.sqrt(h/Math.max(1,m.length));e(Math.min(1,w*5))}},i.connect(l),l.connect(r),r.connect(a.destination);let u=()=>{s=!1;try{l.disconnect()}catch{}try{i.disconnect()}catch{}try{r.disconnect()}catch{}for(let g of t.getTracks())try{g.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let g=a.sampleRate||48e3;u();let m=$1(o),d=P1(m,g,16e3),h=d.length/16e3;if(h<.25)throw new Error("RECORDING_TOO_SHORT");let w=I1(d,16e3);return{audioBase64:W1(w),durationSeconds:h,byteLength:w.byteLength}}}}var ce=Le(ht(),1),Km=320,ey=2800;function Fl({ctx:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:l="hybrid",transcribeAudioOverride:r,onTranscript:o}){let[s,u]=(0,re.useState)("idle"),[g,m]=(0,re.useState)("hold"),[d,h]=(0,re.useState)(0),[w,T]=(0,re.useState)(0),[N,f]=(0,re.useState)(null),[p,c]=(0,re.useState)(0),v=(0,re.useRef)(null),b=(0,re.useRef)("idle"),E=(0,re.useRef)("hold"),k=(0,re.useRef)(0),C=(0,re.useRef)("none"),Q=(0,re.useRef)(null),A=(0,re.useRef)(null),K=(0,re.useRef)(0);b.current=s,E.current=g,(0,re.useEffect)(()=>{if(e)return jo(e,()=>c(Y=>Y+1))},[e]);let V=n&&(!!r||(e?Hm(e):!1)),R=(0,re.useCallback)(()=>{Q.current!==null&&(window.clearInterval(Q.current),Q.current=null)},[]),q=(0,re.useCallback)(()=>{A.current!==null&&(window.clearTimeout(A.current),A.current=null)},[]),he=(0,re.useCallback)((Y,ee)=>{q(),f({short:Y,detail:ee||Y}),u("error"),A.current=window.setTimeout(()=>{f(null),u(oe=>oe==="error"?"idle":oe)},ey)},[q]);(0,re.useEffect)(()=>()=>{R(),q(),v.current?.cancel(),v.current=null},[R,q]);let B=(0,re.useCallback)(async()=>{R();let Y=v.current;if(v.current=null,!Y){u("idle"),T(0),h(0);return}u("transcribing"),h(0);try{let ee=await Y.stop(),oe=r?await r(ee.audioBase64):e?await Lm(e,ee.audioBase64):"";oe?(f(null),u("idle"),o(oe)):he(t("voiceEmptyResult"))}catch(ee){let oe=ee instanceof Error?ee.message:String(ee);oe==="RECORDING_TOO_SHORT"?he(t("voiceTooShort")):oe==="SPEECH_UNAVAILABLE"?he(t("voiceUnavailable")):he(t("voiceErrorShort"),Ce(t,"voiceError",{error:oe}))}finally{T(0)}},[R,e,o,he,t,r]),ae=(0,re.useCallback)(()=>{R(),q(),b.current==="starting"&&(C.current="cancel"),v.current?.cancel(),v.current=null,f(null),u("idle"),h(0),T(0)},[q,R]),Ee=(0,re.useCallback)(async Y=>{if(!(a||!V)&&!(b.current!=="idle"&&b.current!=="error")){q(),f(null),h(0),T(0),m(Y),E.current=Y,C.current="none",k.current=Date.now(),u("starting");try{let ee=await Zm(Va=>{h(Va)}),oe=C.current;if(C.current="none",oe==="cancel"){ee.cancel(),u("idle");return}if(v.current=ee,K.current=Date.now(),oe==="finish"){await B();return}oe==="lock"&&(m("locked"),E.current="locked"),u("recording"),R(),Q.current=window.setInterval(()=>{T((Date.now()-K.current)/1e3)},100)}catch(ee){C.current="none";let oe=ee instanceof Error?ee.message:String(ee);/Permission|NotAllowed|denied/i.test(oe)?he(t("voicePermissionDenied"),oe):he(t("voiceErrorShort"),Ce(t,"voiceError",{error:oe}))}}},[V,q,R,a,B,he,t]);(0,re.useEffect)(()=>{if(s!=="recording"||g!=="locked")return;let Y=ee=>{ee.key==="Escape"&&(ee.preventDefault(),ae())};return window.addEventListener("keydown",Y),()=>window.removeEventListener("keydown",Y)},[s,g,ae]);let qe=(0,re.useCallback)(Y=>{if(!(Y.button!==0&&Y.pointerType==="mouse")&&(Y.preventDefault(),!(a||!V||b.current==="transcribing"))){if(b.current==="recording"&&E.current==="locked"){B();return}if(b.current==="starting"&&E.current==="locked"){ae();return}if(l==="toggle"){Ee("locked");return}try{Y.currentTarget.setPointerCapture(Y.pointerId)}catch{}Ee("hold")}},[Ee,ae,V,a,B,l]),D=(0,re.useCallback)(Y=>{try{Y.currentTarget.hasPointerCapture(Y.pointerId)&&Y.currentTarget.releasePointerCapture(Y.pointerId)}catch{}if(l==="toggle"||E.current==="locked")return;let ee=Date.now()-k.current;if(b.current==="starting"){l==="hybrid"&&ee<Km?(C.current="lock",m("locked"),E.current="locked"):C.current="cancel";return}b.current==="recording"&&(l==="hybrid"&&ee<Km?(m("locked"),E.current="locked"):B())},[B,l]),O=(0,re.useCallback)(Y=>{if(Y.key==="Escape"&&(b.current==="recording"||b.current==="starting")){Y.preventDefault(),ae();return}(Y.key===" "||Y.key==="Enter")&&!Y.repeat&&(Y.preventDefault(),b.current==="recording"?B():(b.current==="idle"||b.current==="error")&&Ee(l==="hold"?"hold":"locked"))},[Ee,ae,B,l]),F=(0,re.useCallback)(Y=>{l==="hold"&&(Y.key===" "||Y.key==="Enter")&&(Y.preventDefault(),b.current==="recording"&&B())},[B,l]),Ne=t(l==="hold"?"voiceHoldOnlyLabel":l==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),ze=s==="recording"&&g==="locked",ge=s==="recording"&&g==="hold",be=V?s==="recording"?ze?"recording-locked":"recording":s:"unavailable",Qe=V?s==="error"&&N?N.detail:ze?t("voiceTapStopLabel"):ge?t("voiceReleaseLabel"):l==="hybrid"?t("voiceHybridHint"):Ne:t("voiceUnavailable");return(0,ce.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":be,title:Qe,children:[(0,ce.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!V||s==="transcribing","aria-label":Qe,"aria-pressed":s==="recording",onPointerDown:qe,onPointerUp:D,onPointerCancel:()=>{E.current!=="locked"&&ae()},onKeyDown:O,onKeyUp:F,children:s==="starting"||s==="transcribing"?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsx)(Tt,{size:13}),(0,ce.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,ce.jsxs)(ce.Fragment,{children:[ze?(0,ce.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,ce.jsx)(Gl,{size:9})}):(0,ce.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,ce.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((Y,ee)=>{let oe=Math.round(4+Math.min(1,d*Y+.14)*10);return(0,ce.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${oe}px`}},ee)})}),(0,ce.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[w.toFixed(1),"s"]}),(0,ce.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(ze?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&N?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ce.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,ce.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,ce.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:N.short})]}):(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsx)(Rm,{size:14}),(0,ce.jsx)("span",{className:"dsh-app-center-voice-text",children:V?Ne:t("voiceUnavailable")})]})}),ze&&(0,ce.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:Y=>{Y.stopPropagation(),ae()},children:(0,ce.jsx)(qo,{size:11})})]})}var M=Le(ht(),1);function ty(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function ny(e,t){if(!e)return{primary:t("activityThinking"),showSubagentPill:!1};let n=Math.max(0,Number(e.activeSubagents)||0),a=e.detail?.trim()||"";if(e.phase==="tool"&&e.toolName){let i=e.toolName.trim(),l=i.toLowerCase(),r;if(l.includes("write")||l.includes("edit")||l.includes("patch")||l.includes("create"))r=a?Ce(t,"activityWriteFile",{detail:a}):t("activityWriteFallback");else if(l.includes("read")||l.includes("glob")||l.includes("grep")||l.includes("find")||l.includes("list")||l.includes("ls"))r=a?Ce(t,"activityReadFile",{detail:a}):t("activityReadFallback");else if(l.includes("bash")||l.includes("shell")||l.includes("exec"))r=a?Ce(t,"activityRunBash",{detail:a}):t("activityRunBashFallback");else if(l.includes("web")||l.includes("fetch")||l.includes("search"))r=a?Ce(t,"activityWebSearchDetail",{detail:a}):t("activityWebSearch");else if(l.includes("run_code")||l.includes("ptc"))r=a?Ce(t,"activityRunCodeDetail",{detail:a}):t("activityRunCode");else{if(l.includes("subagent"))return r=n>0?Ce(t,"activitySubagentsRunning",{count:n}):t("activitySubagent"),{primary:r,showSubagentPill:!1};r=a?Ce(t,"activityToolGenericDetail",{tool:i,detail:a}):Ce(t,"activityToolGeneric",{tool:i})}return{primary:r,showSubagentPill:n>0}}return e.phase==="subagent"||n>0?{primary:n>0?Ce(t,"activitySubagentsRunning",{count:n}):t("activitySubagent"),showSubagentPill:!1}:{primary:t("activityThinking"),showSubagentPill:!1}}function Go(e){let t=[],n=/(`[^`]+`|\*\*[^*]+\*\*)/g,a=0,i,l=0;for(;(i=n.exec(e))!==null;){i.index>a&&t.push(e.slice(a,i.index));let r=i[0];r.startsWith("`")&&r.endsWith("`")?t.push((0,M.jsx)("code",{className:"dsh-app-center-md-code",children:r.slice(1,-1)},`ic-${l++}`)):r.startsWith("**")&&r.endsWith("**")&&t.push((0,M.jsx)("strong",{children:r.slice(2,-2)},`b-${l++}`)),a=i.index+r.length}return a<e.length&&t.push(e.slice(a)),t}function ay({text:e}){let t=(0,Bn.useMemo)(()=>{let n=e.replace(/\r\n/g,`
`).split(`
`),a=[],i=0,l=0;for(;i<n.length;){let r=n[i]??"";if(r.trim().startsWith("```")){let u=[];for(i+=1;i<n.length&&!(n[i]??"").trim().startsWith("```");)u.push(n[i]??""),i+=1;i+=1,a.push((0,M.jsx)("pre",{className:"dsh-app-center-md-pre",children:(0,M.jsx)("code",{children:u.join(`
`)})},`pre-${l++}`));continue}if(!r.trim()){i+=1;continue}let o=/^(#{1,3})\s+(.+)$/.exec(r);if(o){a.push((0,M.jsx)("p",{className:"dsh-app-center-md-heading",children:Go(o[2])},`h-${l++}`)),i+=1;continue}if(/^\s*[-*•]\s+/.test(r)){let u=[];for(;i<n.length&&/^\s*[-*•]\s+/.test(n[i]??"");)u.push((n[i]??"").replace(/^\s*[-*•]\s+/,"")),i+=1;a.push((0,M.jsx)("ul",{className:"dsh-app-center-md-list",children:u.map((g,m)=>(0,M.jsx)("li",{children:Go(g)},m))},`ul-${l++}`));continue}if(/^\s*\d+[.)]\s+/.test(r)){let u=[];for(;i<n.length&&/^\s*\d+[.)]\s+/.test(n[i]??"");)u.push((n[i]??"").replace(/^\s*\d+[.)]\s+/,"")),i+=1;a.push((0,M.jsx)("ol",{className:"dsh-app-center-md-list",children:u.map((g,m)=>(0,M.jsx)("li",{children:Go(g)},m))},`ol-${l++}`));continue}let s=[r];for(i+=1;i<n.length&&(n[i]??"").trim()!==""&&!(n[i]??"").trim().startsWith("```")&&!/^(#{1,3})\s+/.test(n[i]??"")&&!/^\s*[-*•]\s+/.test(n[i]??"")&&!/^\s*\d+[.)]\s+/.test(n[i]??"");)s.push(n[i]??""),i+=1;a.push((0,M.jsx)("p",{className:"dsh-app-center-md-p",children:Go(s.join(`
`))},`p-${l++}`))}return a},[e]);return(0,M.jsx)("div",{className:"dsh-app-center-md",children:t})}var iy=36,ly=140;function Fm({ctx:e,t,sessionId:n,appName:a,initialPrompt:i,isRunning:l,isCompleted:r,elapsedSec:o,lastError:s,notice:u,lastAssistantText:g,fallbackNarrative:m,liveActivity:d,fallbackTimeline:h,approvalNode:w,askNode:T,compactMode:N=!1,steerText:f,sendingSteer:p,stopping:c,speechAvailable:v=!1,transcribeAudioOverride:b,onSteerChange:E,onSendSteer:k,onStop:C,selectedModel:Q,onModelChange:A,loadCatalogOverride:K,selectModelOverride:V,launching:R=!1,onLaunchBuiltApp:q,onOpenAppDetail:he}){let B=(0,Bn.useRef)(null),ae=(0,Bn.useRef)(null),Ee=(0,Bn.useRef)(!1);(0,Bn.useEffect)(()=>{let be=!!T;if(be&&!Ee.current){let Qe=ae.current;Qe&&window.requestAnimationFrame(()=>{Qe.scrollTop=Qe.scrollHeight})}Ee.current=be},[T]),(0,Bn.useEffect)(()=>{let be=B.current;if(!be)return;be.style.height="auto";let Qe=Math.min(ly,Math.max(iy,be.scrollHeight));be.style.height=`${Qe}px`},[f]);let qe=l&&!T&&!w,D=ny(d,t),O=d?.recentActions&&d.recentActions.length>0?d.recentActions[d.recentActions.length-1]:void 0,F=Math.max(0,Number(d?.activeSubagents)||0),Ne=!p&&f.trim().length>0,ze=(g??"").trim(),ge=be=>{let Qe=f.trim();E(Qe?`${Qe} ${be}`:be),B.current?.focus()};return(0,M.jsxs)("div",{className:N?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:[(0,M.jsx)("div",{ref:ae,className:"dsh-app-center-stream-scroll",children:(0,M.jsxs)("div",{className:"dsh-app-center-stream",children:[s&&(0,M.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:s}),u&&(0,M.jsx)("p",{className:"dsh-app-center-notice","data-kind":u.kind,role:u.kind==="error"?"alert":"status",children:u.text}),i&&(0,M.jsx)("div",{className:"dsh-app-center-user-row",children:(0,M.jsx)("div",{className:"dsh-app-center-user-bubble",children:i})}),(0,M.jsxs)("div",{className:"dsh-app-center-ai-block",children:[ze?(0,M.jsx)("div",{className:"dsh-app-center-latest-text",role:"region","aria-label":t("studioLatestReplyLabel"),children:(0,M.jsx)(ay,{text:ze})}):(0,M.jsx)("p",{className:"dsh-app-center-ai-prose",children:m}),w,T||(0,M.jsxs)(M.Fragment,{children:[e?(0,M.jsx)($c,{ctx:e,t,sessionId:n,running:l,fallbackTimeline:h,suppressEmptyWorkingPill:qe||!!ze}):h!=null&&(0,M.jsx)($c,{ctx:{},t,sessionId:n,running:l,fallbackTimeline:h,suppressEmptyWorkingPill:!0}),qe&&(0,M.jsxs)("div",{className:"dsh-app-center-running-strip",role:"status","aria-live":"polite",children:[(0,M.jsx)("div",{className:"dsh-app-center-running-divider","aria-hidden":"true"}),(0,M.jsxs)("div",{className:"dsh-app-center-running-row",children:[(0,M.jsxs)("div",{className:"dsh-app-center-running-left",children:[(0,M.jsx)(Tt,{size:13,className:"dsh-app-center-activity-spinner"}),(0,M.jsx)("span",{className:"dsh-app-center-running-label",title:D.primary,children:D.primary}),D.showSubagentPill&&F>0&&(0,M.jsx)("span",{className:"dsh-app-center-pill","data-tone":"business",children:Ce(t,"activitySubagentsPill",{count:F})})]}),(0,M.jsx)("span",{className:"dsh-app-center-activity-timer dsh-app-center-num",children:ty(o)})]}),O&&(0,M.jsx)("div",{className:"dsh-app-center-activity-recent",title:O,children:Ce(t,"activityRecentLabel",{action:O})})]}),r&&q&&(0,M.jsx)("div",{className:"dsh-app-center-tray",children:(0,M.jsxs)("div",{className:"dsh-app-center-tray-inner dsh-app-center-completion-inner",children:[(0,M.jsxs)("div",{className:"dsh-app-center-completion-left",children:[(0,M.jsx)("span",{className:"dsh-app-center-completion-icon","aria-hidden":"true",children:(0,M.jsx)(At,{size:16})}),(0,M.jsxs)("div",{children:[(0,M.jsx)("h2",{className:"dsh-app-center-completion-title",children:a||t("studioCompletionTitle")}),(0,M.jsx)("p",{className:"dsh-app-center-completion-desc",children:t("studioCompletionDesc")})]})]}),(0,M.jsxs)("div",{className:"dsh-app-center-detail-actions",children:[(0,M.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:R,onClick:q,children:[(0,M.jsx)(Mm,{size:12}),(0,M.jsx)("span",{children:t(R?"openingApp":"studioLaunchNow")})]}),he&&(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:he,children:t("studioViewDetail")})]})]})})]})]})]})}),(0,M.jsx)("div",{className:"dsh-app-center-steer-dock",children:(0,M.jsxs)("form",{className:"dsh-app-center-composer dsh-app-center-composer-docked","data-composer-card":"",onSubmit:be=>{be.preventDefault(),Ne&&k(be)},children:[(0,M.jsx)("div",{className:"dsh-app-center-composer-scroll",children:(0,M.jsx)("textarea",{ref:B,rows:1,className:"dsh-app-center-textarea dsh-app-center-textarea-docked",value:f,placeholder:t("studioSteerPlaceholder"),disabled:p,onChange:be=>E(be.target.value),onKeyDown:be=>{be.nativeEvent.isComposing||be.key==="Enter"&&!be.shiftKey&&(be.preventDefault(),Ne&&k())}})}),(0,M.jsxs)("div",{className:"dsh-app-center-composer-row",children:[(0,M.jsx)("div",{className:"dsh-app-center-composer-tools"}),(0,M.jsxs)("div",{className:"dsh-app-center-composer-trailing",children:[(0,M.jsx)(Gm,{ctx:e,t,sessionId:n,value:Q,compact:!0,disabled:p,onChange:A,loadCatalogOverride:K,selectModelOverride:V}),(e||b)&&(0,M.jsx)(Fl,{ctx:e,t,speechAvailable:v,variant:"pill",compact:!0,disabled:p,transcribeAudioOverride:b,onTranscript:ge}),l&&Ne&&(0,M.jsx)("button",{type:"button",className:"dsh-app-center-composer-stop-secondary",disabled:c,"aria-label":t(c?"studioStopping":"studioStopRun"),title:t(c?"studioStopping":"studioStopRun"),onClick:C,children:c?(0,M.jsx)(Tt,{size:12}):(0,M.jsx)(Gl,{size:11})}),l&&!Ne?(0,M.jsx)("button",{type:"button",className:"dsh-app-center-composer-send dsh-app-center-composer-send-stop",disabled:c,"aria-label":t(c?"studioStopping":"studioStopRun"),title:t(c?"studioStopping":"studioStopRun"),onClick:C,children:c?(0,M.jsx)(Tt,{size:14}):(0,M.jsx)(Gl,{size:12})}):(0,M.jsx)("button",{type:"submit",className:"dsh-app-center-composer-send",disabled:!Ne,"aria-busy":p||void 0,"aria-label":t(p?"studioSteerSending":"studioSteerSend"),title:t(p?"studioSteerSending":"studioSteerSend"),children:p?(0,M.jsx)(Tt,{size:14}):(0,M.jsx)(Dm,{size:16})})]})]})]})})]})}var Jm=`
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

  /* ---- Ambient Shadow Rings (Borderless Editorial Depth) ---- */
  --ui-shadow-xs: 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
  --ui-shadow-card: 0 0 0 1px var(--ui-line-1), 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card-hover: 0 0 0 1px var(--ui-line-2), 0 8px 22px -8px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  --ui-shadow-composer: 0 4px 18px -6px color-mix(in srgb, var(--ui-ink-1) 8%, transparent), 0 1px 3px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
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
  gap: 6px;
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
  font-size: 20px;
  line-height: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-ink-1);
}

.dsh-app-center-detail-desc {
  margin: 6px 0 0;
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
  padding: 20px 24px 22px;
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

@media (max-width: 760px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-starter-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid {
    grid-template-columns: 1fr;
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
`;var Se=Le(bn(),1);var y=Le(ht(),1),ed=900;function td(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function nd(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function Pm({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,Se.useRef)(null),[l,r]=(0,Se.useState)({width:0,height:0});(0,Se.useEffect)(()=>{let m=i.current;if(!m)return;let d=()=>{let h=m.getBoundingClientRect();r(w=>Math.abs(w.width-h.width)<1&&Math.abs(w.height-h.height)<1?w:{width:h.width,height:h.height})};if(d(),typeof ResizeObserver=="function"){let h=new ResizeObserver(d);return h.observe(m),()=>h.disconnect()}return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]);let o=a==="fit"&&l.width>0&&l.width<ed,s=o?l.width/ed:1,u=o?{width:`${ed}px`,height:`${Math.max(240,Math.ceil((l.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},g=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,y.jsx)("div",{ref:i,className:g,"data-mode":a,children:(0,y.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:u,sandbox:"allow-scripts",srcDoc:e,title:t})})}function Qo({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,y.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:l=>l.stopPropagation(),children:[(0,y.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,y.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,y.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:l=>{l.stopPropagation(),i(t,n.html)},children:[(0,y.jsx)(Xl,{size:12}),(0,y.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,y.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,y.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Ce(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,y.jsx)(Pm,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function Im({ctx:e,t,ask:n,appId:a,speechAvailable:i,loadVisualOverride:l,transcribeAudioOverride:r,onSubmitted:o}){let[s,u]=(0,Se.useState)(0),[g,m]=(0,Se.useState)(0),[d,h]=(0,Se.useState)({}),[w,T]=(0,Se.useState)({}),[N,f]=(0,Se.useState)({}),[p,c]=(0,Se.useState)(!1),[v,b]=(0,Se.useState)(null),[E,k]=(0,Se.useState)(null),C=(0,Se.useId)(),Q=(0,Se.useRef)(null);(0,Se.useEffect)(()=>{let x=Q.current;if(x){if(E){if(!x.open&&typeof x.showModal=="function")try{x.showModal()}catch{}}else if(x.open&&typeof x.close=="function")try{x.close()}catch{}}},[E]),(0,Se.useEffect)(()=>{u(0),m(0),h({}),T({}),c(!1),b(null),k(null)},[n.key]),(0,Se.useEffect)(()=>{m(0),k(null)},[s]),(0,Se.useEffect)(()=>{if(!E)return;let x=z=>{z.key==="Escape"&&(z.preventDefault(),k(null))};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[E]);let A=(0,Se.useMemo)(()=>{let x=new Set;for(let z of n.questions){let _=z.html,j=td(z.visual,_),_e=nd(z.visual,z.visualPath);!j&&_e&&x.add(_e);for(let gt of z.options??[]){let se=gt.html,Me=td(gt.visual,se),Kt=nd(gt.visual,gt.visualPath);!Me&&Kt&&x.add(Kt)}}return[...x]},[n]);(0,Se.useEffect)(()=>{let x=!1;for(let z of A)f(j=>j[z]?j:{...j,[z]:{status:"loading"}}),(l?l(z).then(j=>({html:j})):e?Kl(e,"readVisualFile",{sessionId:n.sessionId,...a?{appId:a}:{},visualPath:z}):Promise.reject(new Error("Visual loader unavailable"))).then(j=>{x||f(_e=>({..._e,[z]:{status:"ready",html:j.html}}))}).catch(j=>{if(x)return;let _e=j instanceof Error?j.message:String(j);f(gt=>({...gt,[z]:{status:"error",error:_e}}))});return()=>{x=!0}},[e,n.sessionId,a,l,A]);let K=(0,Se.useCallback)((x,z,_)=>{let j=td(x,_);if(j)return{status:"ready",html:j};if(x?.error)return{status:"error",error:x.error};let _e=nd(x,z);if(_e)return N[_e]??{status:"loading"}},[N]),V=n.questions,R=V[s]??V[0];if(!R)return null;let q=d[R.id]??[],he=w[R.id]??"",B=!!R.multiSelect,ae=x=>{b(null),h(z=>{let _=z[R.id]??[];if(B){let j=_.includes(x);return{...z,[R.id]:j?_.filter(_e=>_e!==x):[..._,x]}}return{...z,[R.id]:[x]}})},Ee=x=>{b(null),T(z=>({...z,[R.id]:x}))},qe=x=>{b(null),T(z=>{let _=(z[R.id]??"").trim();return{...z,[R.id]:_?`${_} ${x}`:x}})},D=R.html,O=K(R.visual,R.visualPath,D),F=R.options??[],Ne=F.map(x=>K(x.visual,x.visualPath,x.html)),ze=Ne.some(x=>x!==void 0),ge=F.map((x,z)=>({opt:x,state:Ne[z]})).filter(x=>x.state!==void 0),be=O!==void 0||ze,Qe=q.length>0||he.trim().length>0||F.length===0,La=async()=>{if(!Qe){b(t("askSelectRequired"));return}c(!0),b(null);try{let x=V.map(z=>{let _=d[z.id]??[],j=(w[z.id]??"").trim();return{id:z.id,selected:_,...j?{custom:j}:{}}});n.resolve({answers:x}),o?.()}catch(x){let z=x instanceof Error?x.message:String(x);b(Ce(t,"askSubmitError",{error:z})),c(!1)}},Y=()=>{if(!p){c(!0),b(null);try{let x=t("askLetAiDecidePayload"),z=V.map(_=>({id:_.id,selected:[],custom:x}));n.resolve({answers:z}),o?.()}catch(x){let z=x instanceof Error?x.message:String(x);b(Ce(t,"askSubmitError",{error:z})),c(!1)}}},ee=(0,Se.useMemo)(()=>{let x=[];return O!==void 0&&x.push({id:"question-visual",title:R.header||R.question,state:O}),F.forEach((z,_)=>{let j=Ne[_];j!==void 0&&x.push({id:`option-${_}`,title:z.label,optionLabel:z.label,optionIndex:_,state:j})}),x},[R.header,R.question,F,Ne,O]),oe=(x,z="single")=>{let _=ze&&ee.some(_e=>_e.id===`option-${g}`)?`option-${g}`:ee[0]?.id,j=x||_;j&&k({activeId:j,mode:z,fitMode:"fit"})},Va=(x,z)=>{let _=`option-${z}`;ee.some(j=>j.id===_)&&(m(z),k(j=>j?{...j,activeId:_}:null)),ae(x.label)},Jl=()=>(0,y.jsx)("div",{className:ze?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:F.map((x,z)=>{let _=q.includes(x.label),j=Ne[z];return(0,y.jsxs)("div",{role:B?"checkbox":"radio","aria-checked":_,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":_?"true":void 0,onClick:()=>ae(x.label),onKeyDown:_e=>{(_e.key==="Enter"||_e.key===" ")&&(_e.preventDefault(),ae(x.label))},children:[(0,y.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,y.jsxs)("div",{children:[(0,y.jsx)("div",{className:"dsh-app-center-ask-option-label",children:x.label}),x.description&&(0,y.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:x.description})]}),(0,y.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":B?"true":void 0,"data-selected":_?"true":void 0,"aria-hidden":"true",children:_&&(0,y.jsx)(At,{size:11})})]}),j&&(0,y.jsx)(Qo,{t,title:x.label,state:j,onZoom:()=>oe(`option-${z}`,"single")})]},x.label)})}),Pl=ze?"tabs":R.visualLayout==="split"||O!==void 0?"split":"grid",Il=()=>{let x=Math.min(g,Math.max(0,F.length-1)),z=F[x],_=Ne[x];return z?(0,y.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,y.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:F.map((j,_e)=>{let gt=q.includes(j.label);return(0,y.jsxs)("button",{type:"button",role:"tab","aria-selected":_e===x,className:"dsh-app-center-tab","data-selected":gt?"true":void 0,onClick:()=>{m(_e),B||ae(j.label)},children:[B&&(0,y.jsx)("span",{role:"checkbox","aria-checked":gt,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":gt?"true":void 0,onClick:se=>{se.stopPropagation(),m(_e),ae(j.label)},children:gt&&(0,y.jsx)(At,{size:10})}),(0,y.jsx)("span",{children:j.label}),!B&&gt&&(0,y.jsx)(At,{size:11})]},j.label)})}),z.description&&(0,y.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:z.description}),_&&(0,y.jsx)(Qo,{t,title:z.label,state:_,tall:!0,onZoom:()=>oe(`option-${x}`,"single")})]}):null},Ut=E?ee.find(x=>x.id===E.activeId)??ee[0]:void 0;return(0,y.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,y.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,y.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,y.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:R.header||t("askNeedConfirm")}),be&&(0,y.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,y.jsx)("span",{className:"dsh-app-center-pill",children:t(B?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,y.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[ee.length>0&&(0,y.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>oe(void 0,"single"),children:[(0,y.jsx)(Xl,{size:12}),(0,y.jsx)("span",{children:t("askZoomIn")})]}),ge.length>=2&&(0,y.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>oe(void 0,"compare"),children:[(0,y.jsx)(Xl,{size:12}),(0,y.jsx)("span",{children:t("askCompareAll")})]}),V.length>1&&(0,y.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:Ce(t,"askStepProgress",{current:s+1,total:V.length})})]})]}),(0,y.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,y.jsx)("h2",{className:"dsh-app-center-ask-question",children:R.question}),R.detail&&(0,y.jsx)("p",{className:"dsh-app-center-ask-detail",children:R.detail})]}),ee.length>0&&(0,y.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,y.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>oe(void 0,"single"),children:[(0,y.jsx)(Xl,{size:12}),(0,y.jsx)("span",{children:t("askOpenFullscreen")})]}),ge.length>=2&&(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>oe(void 0,"compare"),children:(0,y.jsx)("span",{children:t("askCompareAll")})})]}),Pl==="tabs"?Il():Pl==="split"&&O?(0,y.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,y.jsx)(Qo,{t,title:R.header||t("askZoomTitle"),state:O,tall:!0,onZoom:()=>oe("question-visual","single")}),Jl()]}):(0,y.jsxs)(y.Fragment,{children:[O&&(0,y.jsx)(Qo,{t,title:R.header||t("askZoomTitle"),state:O,tall:!0,onZoom:()=>oe("question-visual","single")}),F.length>0&&Jl()]}),(0,y.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,y.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:he,placeholder:t("askCustomPlaceholder"),onChange:x=>Ee(x.target.value)}),(e||r)&&(0,y.jsx)(Fl,{ctx:e,t,speechAvailable:i,compact:!0,disabled:p,transcribeAudioOverride:r,onTranscript:qe})]}),v&&(0,y.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:v}),(0,y.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,y.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[V.length>1&&s>0&&(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:p,onClick:()=>u(x=>Math.max(0,x-1)),children:t("askPrev")}),(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:p,onClick:Y,children:t("askLetAiDecide")})]}),(0,y.jsx)("div",{className:"dsh-app-center-ask-nav",children:V.length>1&&s<V.length-1?(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!Qe,onClick:()=>u(x=>Math.min(V.length-1,x+1)),children:t("askNext")}):(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:p||!Qe,onClick:()=>void La(),children:t(p?"askSubmitting":"askSubmit")})})]}),E&&Ut&&(0,y.jsxs)("dialog",{ref:Q,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":C,onCancel:x=>{x.preventDefault(),k(null)},children:[(0,y.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,y.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,y.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,y.jsx)("h3",{id:C,className:"dsh-app-center-fs-title",title:R.question,children:R.question}),V.length>1&&(0,y.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[s+1," / ",V.length]})]}),(0,y.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[E.mode==="compare"&&(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>k(x=>x?{...x,fitMode:x.fitMode==="fit"?"actual":"fit"}:null),children:E.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),ee.length>1&&(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>k(x=>x?{...x,mode:x.mode==="compare"?"single":"compare"}:null),children:E.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,y.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>k(null),children:(0,y.jsx)(qo,{size:16})})]})]}),E.mode==="compare"?(0,y.jsx)("div",{className:ge.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,y.jsx)("div",{className:ge.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(ge.length,3)))},children:ge.map(({opt:x,state:z})=>{let _=q.includes(x.label);return(0,y.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":_?"true":void 0,children:[(0,y.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,y.jsx)("span",{className:"dsh-app-center-compare-title",title:x.label,children:x.label}),(0,y.jsxs)("button",{type:"button",className:_?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ae(x.label),children:[_&&(0,y.jsx)(At,{size:11}),(0,y.jsx)("span",{children:t(_?"askSelectedOption":"askSelectThisOption")})]})]}),!z||z.status==="loading"?(0,y.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):z.status==="error"||!z.html?(0,y.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Ce(t,"askVisualLoadError",{error:z.error??"empty"})}):(0,y.jsx)(Pm,{html:z.html,title:x.label,variant:"compare",fitMode:E.fitMode})]},x.label)})})}):(0,y.jsxs)("div",{className:"dsh-app-center-fs-single",children:[F.length>0&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:B?"group":"radiogroup",children:F.map((x,z)=>{let _=q.includes(x.label),j=Ut.id===`option-${z}`;return(0,y.jsxs)("button",{type:"button",role:B?"checkbox":"radio","aria-checked":_,className:"dsh-app-center-fs-top-btn","data-viewing":j?"true":void 0,"data-selected":_?"true":void 0,onClick:()=>Va(x,z),children:[(0,y.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":B?"true":void 0,"data-selected":_?"true":void 0,"aria-hidden":"true",children:_&&(0,y.jsx)(At,{size:10})}),(0,y.jsx)("span",{className:"dsh-app-center-fs-top-label",children:x.label}),_&&(0,y.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${x.label}`)})}),(0,y.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,y.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,y.jsx)("span",{children:t("askOptionsHeading")}),(0,y.jsx)("span",{className:"dsh-app-center-num",children:F.length})]}),R.detail&&(0,y.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:R.detail}),(0,y.jsx)("div",{className:"dsh-app-center-fs-option-list",role:B?"group":"radiogroup",children:F.map((x,z)=>{let _=q.includes(x.label),j=Ut.id===`option-${z}`;return(0,y.jsxs)("button",{type:"button",role:B?"checkbox":"radio","aria-checked":_,className:"dsh-app-center-fs-option-card","data-viewing":j?"true":void 0,"data-selected":_?"true":void 0,onClick:()=>Va(x,z),children:[(0,y.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,y.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":B?"true":void 0,"data-selected":_?"true":void 0,"aria-hidden":"true",children:_&&(0,y.jsx)(At,{size:10})}),(0,y.jsx)("span",{className:"dsh-app-center-fs-option-title",children:x.label}),_&&(0,y.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),x.description&&(0,y.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:x.description})]},`fs-side-${x.label}`)})})]})]}),(0,y.jsx)("div",{className:"dsh-app-center-fs-stage",children:Ut.state.status==="ready"&&Ut.state.html?(0,y.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:Ut.state.html,title:Ut.title}):(0,y.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Ut.state.status==="error"?Ce(t,"askVisualLoadError",{error:Ut.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,y.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,y.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,y.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:he,placeholder:t("askCustomPlaceholder"),onChange:x=>Ee(x.target.value)}),(e||r)&&(0,y.jsx)(Fl,{ctx:e,t,speechAvailable:i,compact:!0,disabled:p,transcribeAudioOverride:r,onTranscript:qe})]}),(0,y.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:p,onClick:Y,children:t("askLetAiDecide")}),V.length>1&&s<V.length-1?(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!Qe,onClick:()=>u(x=>Math.min(V.length-1,x+1)),children:t("askNext")}):(0,y.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:p||!Qe,onClick:()=>void La(),children:t(p?"askSubmitting":"askSubmit")})]})]})]})]})}var ne=Le(ht(),1);function ry(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var oy=`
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
`,qi=(e,t)=>{let a=_m[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,l)=>t[l]!==void 0?String(t[l]):`{${l}}`):a};function sy({cfg:e}){let[t,n]=(0,$.useState)(e.appName),[a,i]=(0,$.useState)(void 0),[l,r]=(0,$.useState)(!0),[o,s]=(0,$.useState)(!0),[u,g]=(0,$.useState)(void 0),[m,d]=(0,$.useState)(null),[h,w]=(0,$.useState)(void 0),[T,N]=(0,$.useState)([]),[f,p]=(0,$.useState)(null),[c,v]=(0,$.useState)(!1),[b,E]=(0,$.useState)(null),[k,C]=(0,$.useState)(0),[Q,A]=(0,$.useState)(""),[K,V]=(0,$.useState)(!1),[R,q]=(0,$.useState)(!1),[he,B]=(0,$.useState)(null),[ae,Ee]=(0,$.useState)(null),[qe,D]=(0,$.useState)(!0),[O,F]=(0,$.useState)(!1),Ne=(0,$.useRef)(Date.now()),ze=(0,$.useRef)(!1),ge=(0,$.useCallback)(async(se,Me)=>{let Kt=new Headers(Me?.headers||{});Kt.set("Authorization",`Bearer ${e.token}`),Kt.set("X-DSH-App-Id",e.appId),Me?.body&&!Kt.has("Content-Type")&&Kt.set("Content-Type","application/json");let qa=await fetch(`${e.httpUrl}${se}`,{...Me,headers:Kt}),Re=await qa.json().catch(()=>({}));if(!qa.ok)throw new Error(Re.error||`HTTP ${qa.status}`);return Re},[e]);(0,$.useEffect)(()=>{if(!l)return;let se=window.setInterval(()=>{C(Math.max(0,Math.floor((Date.now()-Ne.current)/1e3)))},1e3);return()=>window.clearInterval(se)},[l]),(0,$.useEffect)(()=>{let se=!1,Me,Kt=async()=>{if(se)return;let qa=l;try{let Re=await ge(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(se)return;let Xo=!!Re.running;qa=Xo,r(Xo),Xo&&s(!0),typeof Re.appName=="string"&&Re.appName&&n(Re.appName),typeof Re.initialPrompt=="string"&&Re.initialPrompt&&i(Re.initialPrompt),Re.timeline!==void 0&&Re.timeline!==null&&g(Re.timeline),d(Re.liveActivity??null),typeof Re.lastAssistantText=="string"&&Re.lastAssistantText.trim()&&w(Re.lastAssistantText),N(Array.isArray(Re.pendingInput)?Re.pendingInput:[]);let ja=Re.pendingQuestion;ja&&typeof ja.key=="string"&&Array.isArray(ja.questions)&&ja.questions.length>0?p(ad=>ad?.key===ja.key?ad:ja):p(null),typeof Re.speechAvailable=="boolean"&&v(Re.speechAvailable),E(typeof Re.lastError=="string"?Re.lastError:null)}catch{}se||(Me=window.setTimeout(()=>{Kt()},qa?1200:3e3))};return Kt(),()=>{se=!0,Me!==void 0&&window.clearTimeout(Me)}},[ge,e.sessionId]);let be=(0,$.useMemo)(()=>!!(f&&ry(f.questions)),[f]);(0,$.useEffect)(()=>{be?(O&&F(!1),ze.current||(ze.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):ze.current&&(ze.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[be,O]);let Qe=(0,$.useCallback)(async se=>{let Me=await ge(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(se)}`);if(typeof Me.html!="string")throw new Error("Empty HTML visual response");return Me.html},[ge,e.sessionId]),La=(0,$.useCallback)(async se=>{let Me=await ge("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:se})});return String(Me.text??Me.transcript??Me.value?.text??"").trim()},[ge]),Y=(0,$.useMemo)(()=>f?{key:f.key,sessionId:e.sessionId,questions:f.questions,resolve:se=>{ge(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:se.answers,callId:f.callId})}).then(()=>{p(null),r(!0),s(!0)}).catch(Me=>{B({kind:"error",text:Me instanceof Error?Me.message:String(Me)})})},reject:()=>{ge(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:f.callId})}).catch(()=>{}),p(null)}}:null,[f,ge,e.sessionId]),ee=(0,$.useCallback)(async()=>(await ge("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ge]),oe=(0,$.useCallback)(async se=>{await ge(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(se)})},[ge,e.sessionId]),Va=async()=>{let se=Q.trim();if(!(!se||K)){V(!0),B(null);try{await ge(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:se,mode:l?"steer":"queue"})}),A(""),Ne.current=Date.now(),C(0),r(!0),s(!0),B({kind:"status",text:qi("studioSteerSent")})}catch(Me){B({kind:"error",text:Me instanceof Error?Me.message:String(Me)})}finally{V(!1)}}},Jl=async()=>{if(!R){q(!0);try{await ge(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),r(!1)}catch{}finally{q(!1)}}},Pl=()=>{let se=!qe;D(se),window.dshBuildPanel?.setAlwaysOnTop(se).catch(()=>{})},Il=()=>{let se=!O;F(se),window.dshBuildPanel?.setCollapsed(se).catch(()=>{})},Ut=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},x=!!Y||T.includes("question"),z=T.includes("approval")||T.includes("other"),_=!l&&!x&&!z&&o&&!b,j=z?(0,ne.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,ne.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,ne.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:Ut,children:(0,ne.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,_e=Y?(0,ne.jsx)(Im,{t:qi,ask:Y,appId:e.appId,speechAvailable:c,loadVisualOverride:Qe,transcribeAudioOverride:La,onSubmitted:()=>{r(!0),s(!0)}}):void 0,gt=z?"\u5F85\u5BA1\u6279":x?"\u5F85\u786E\u8BA4":b?"\u5931\u8D25":l?"\u6784\u5EFA\u4E2D":_?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,ne.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,ne.jsx)("style",{children:oy+`
`+Jm}),(0,ne.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,ne.jsxs)("div",{className:"dsh-bp-title-group",children:[l&&!x&&!z?(0,ne.jsx)(Tt,{size:12}):(0,ne.jsx)("span",{className:"dsh-app-center-dot","data-state":x||z?"warn":b?"error":_?"done":"idle"}),(0,ne.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,ne.jsx)("span",{className:"dsh-app-center-pill",children:gt})]}),(0,ne.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,ne.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":qe?"true":void 0,title:qe?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":qe?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:Pl,children:(0,ne.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:qe?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,ne.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,ne.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,ne.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:O?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":O?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:Il,children:(0,ne.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:O?(0,ne.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,ne.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,ne.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:Ut,children:(0,ne.jsx)(Om,{size:13})})]})]}),O?(0,ne.jsxs)("div",{className:"dsh-bp-mini",children:[(0,ne.jsx)("span",{className:"dsh-bp-mini-text",children:h?.split(`
`)[0]||m?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,ne.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:Il,children:"\u5C55\u5F00"})]}):(0,ne.jsx)("div",{className:"dsh-bp-body",children:(0,ne.jsx)(Fm,{t:qi,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:l,isCompleted:_,elapsedSec:k,lastError:b,notice:he,lastAssistantText:h,fallbackNarrative:qi(_?"studioNarrativeDone":l?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:m,fallbackTimeline:u,approvalNode:j,askNode:_e,compactMode:!0,steerText:Q,sendingSteer:K,stopping:R,speechAvailable:c,transcribeAudioOverride:La,onSteerChange:A,onSendSteer:()=>void Va(),onStop:()=>void Jl(),selectedModel:ae,onModelChange:Ee,loadCatalogOverride:ee,selectModelOverride:oe})})]})}var Wm=document.getElementById("root"),$m=window.__DSH_BUILD_PANEL_CONFIG__;Wm&&$m&&(0,ev.createRoot)(Wm).render((0,ne.jsx)(sy,{cfg:$m}));})();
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

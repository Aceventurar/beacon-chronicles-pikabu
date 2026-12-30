import{V as K,q as J,C as G,a0 as $e,a1 as we,a2 as te,h as ve,a3 as as,a4 as ee,Q as zi,r as Y,n as Vs,o as Ze,a5 as De,g as Pe,M as le,G as pe,J as Qe,a6 as It,a7 as Ln,$ as Js,a8 as Hn,s as Io,p as es,c as Qt,a9 as ir,I as Dt,K as ts,_ as oi,aa as Pi,ab as Ti,ac as Kl,X as Ls,z as zn,Y as jl,ad as fo,ae as cs,e as Gn,af as Ql,H as Fn,y as Un,i as $l,f as Jl,ag as Ha,ah as eh,w as th,x as sh,ai as ih,aj as ah,P as oh,ak as za,al as rh,am as nh,an as lh,ao as hh,ap as ch}from"./three-CoJQc3YW.js";import{E as dh,B as uh,a as ph,R as mh,b as fh,C as vh,V as gh,c as Ga,S as Sh}from"./postprocessing-zWMq3j5b.js";import{dc as et,dd as Wn,de,df as Mh,f as Ca,p as zt,ak as ar,dg as yh,al as Ws,dh as or,di as Gi,A as Os,dj as wh,dk as Gt,H as Ee,dl as N,B as vo,cs as Ch,dm as dt,dn as st,dp as Wi,dq as rr,dr as nr,ds as Fa,a as Z,P as ma,s as $,M as bh,dt as xh,du as Ah,c5 as wi,dv as _h,dw as lr,dx as Rh,dy as Ph,dz as Ns,dA as ba,dB as Th,bj as Ci,dC as kh,i as fa,ab as Eh,dD as va,dE as ga,dF as Ih,dG as go,dH as Dh,dI as Vi,dJ as Oh,dK as Nh,dL as Bh,v as Cs,dM as _t,_ as at,T as Ye,dN as hr,dO as bs,dP as Lh,k as Hh,l as zh,dQ as Ua,h as cr,t as dr,dR as Wa,dS as Gh,dT as ur,dU as Xi,dV as Yi,b as Va,Q as pr,X as Fh,dW as mr,c0 as Uh,dX as Wh,dY as fr,d as Lt,dZ as Vh,a6 as qi,a7 as vr,d_ as Xa,d$ as gr,e0 as Xh,e1 as Yh,e2 as qh,bS as Zh,e3 as Kh}from"./index-CBQf4Zfn.js";import{d as Me,l as di,n as Sr,m as xe,B as jh,H as Vn,o as Qh,p as $h,q as Jh,s as ec,t as tc,v as sc,w as ic,F as ac,x as oc,M as rc,y as nc,z as Mr,b as yr,P as lc,A as hc,C as cc,D as dc,E as uc,L as pc,G as mc,I as fc,J as vc,K as gc,N as Sc,a as Zi,c as Ya,O as Ki,Q as mi,R as wr,T as Mc,U as Cr,V as yc,Z as fi,W as wc,X as Cc,Y as br,_ as bc,$ as xc,a0 as qa,a1 as Ac}from"./LaserAndCombatRenderer-RF0CwgqZ.js";import{i as xs}from"./ui-core-C85hrc0p.js";import"./motion-icons-CXm_K2Jp.js";function ss(m){if(m===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return m}function Xn(m,e){m.prototype=Object.create(e.prototype),m.prototype.constructor=m,m.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var bt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ki={duration:.5,overwrite:!1,delay:0},Do,it,Ne,Nt=1e8,Re=1/Nt,So=Math.PI*2,_c=So/4,Rc=0,Yn=Math.sqrt,Pc=Math.cos,Tc=Math.sin,tt=function(e){return typeof e=="string"},Ue=function(e){return typeof e=="function"},os=function(e){return typeof e=="number"},Oo=function(e){return typeof e>"u"},Kt=function(e){return typeof e=="object"},pt=function(e){return e!==!1},No=function(){return typeof window<"u"},ji=function(e){return Ue(e)||tt(e)},qn=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},lt=Array.isArray,kc=/random\([^)]+\)/g,Ec=/,\s*/g,xr=/(?:-?\.?\d|\.)+/gi,Zn=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ei=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Za=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Kn=/[+-]=-?[.\d]+/,Ic=/[^,'"\[\]\s]+/gi,Dc=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ze,Yt,Mo,Bo,xt={},xa={},jn,Qn=function(e){return(xa=ri(e,xt))&&gt},Lo=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ei=function(e,t){return!t&&console.warn(e)},$n=function(e,t){return e&&(xt[e]=t)&&xa&&(xa[e]=t)||xt},Ii=function(){return 0},Oc={suppressEvents:!0,isStart:!0,kill:!1},Sa={suppressEvents:!0,kill:!1},Nc={suppressEvents:!0},Ho={},vs=[],yo={},Jn,Mt={},Ka={},Ar=30,Ma=[],zo="",Go=function(e){var t=e[0],i,s;if(Kt(t)||Ue(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(s=Ma.length;s--&&!Ma[s].targetTest(t););i=Ma[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new wl(e[s],i)))||e.splice(s,1);return e},zs=function(e){return e._gsap||Go(Bt(e))[0]._gsap},el=function(e,t,i){return(i=e[t])&&Ue(i)?e[t]():Oo(i)&&e.getAttribute&&e.getAttribute(t)||i},mt=function(e,t){return(e=e.split(",")).forEach(t)||e},Ve=function(e){return Math.round(e*1e5)/1e5||0},He=function(e){return Math.round(e*1e7)/1e7||0},si=function(e,t){var i=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+s:i==="-"?e-s:i==="*"?e*s:e/s},Bc=function(e,t){for(var i=t.length,s=0;e.indexOf(t[s])<0&&++s<i;);return s<i},Aa=function(){var e=vs.length,t=vs.slice(0),i,s;for(yo={},vs.length=0,i=0;i<e;i++)s=t[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Fo=function(e){return!!(e._initted||e._startAt||e.add)},tl=function(e,t,i,s){vs.length&&!it&&Aa(),e.render(t,i,!!(it&&t<0&&Fo(e))),vs.length&&!it&&Aa()},sl=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Ic).length<2?t:tt(e)?e.trim():e},il=function(e){return e},At=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Lc=function(e){return function(t,i){for(var s in i)s in t||s==="duration"&&e||s==="ease"||(t[s]=i[s])}},ri=function(e,t){for(var i in t)e[i]=t[i];return e},_r=function m(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Kt(t[i])?m(e[i]||(e[i]={}),t[i]):t[i]);return e},_a=function(e,t){var i={},s;for(s in e)s in t||(i[s]=e[s]);return i},Ai=function(e){var t=e.parent||ze,i=e.keyframes?Lc(lt(e.keyframes)):At;if(pt(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},Hc=function(e,t){for(var i=e.length,s=i===t.length;s&&i--&&e[i]===t[i];);return i<0},al=function(e,t,i,s,a){var o=e[s],r;if(a)for(r=t[a];o&&o[a]>r;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[s]=t,t._prev=o,t.parent=t._dp=e,t},Oa=function(e,t,i,s){i===void 0&&(i="_first"),s===void 0&&(s="_last");var a=t._prev,o=t._next;a?a._next=o:e[i]===t&&(e[i]=o),o?o._prev=a:e[s]===t&&(e[s]=a),t._next=t._prev=t.parent=null},Ss=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Gs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},zc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},wo=function(e,t,i,s){return e._startAt&&(it?e._startAt.revert(Sa):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},Gc=function m(e){return!e||e._ts&&m(e.parent)},Rr=function(e){return e._repeat?ni(e._tTime,e=e.duration()+e._rDelay)*e:0},ni=function(e,t){var i=Math.floor(e=He(e/t));return e&&i===e?i-1:i},Ra=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Na=function(e){return e._end=He(e._start+(e._tDur/Math.abs(e._ts||e._rts||Re)||0))},Ba=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=He(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Na(e),i._dirty||Gs(i,e)),e},ol=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Ra(e.rawTime(),t),(!t._dur||Fi(0,t.totalDuration(),i)-t._tTime>Re)&&t.render(i,!0)),Gs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Re}},qt=function(e,t,i,s){return t.parent&&Ss(t),t._start=He((os(i)?i:!i&&Pa(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==ze?kt(e,i,t):e._time)+t._delay),t._end=He(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),al(e,t,"_first","_last",e._sort?"_start":0),Pa(t)||(e._recent=t),s||ol(e,t),e._ts<0&&Ba(e,e._tTime),e},rl=function(e,t){return(xt.ScrollTrigger||Lo("scrollTrigger",t))&&xt.ScrollTrigger.create(t,e)},nl=function(e,t,i,s,a){if(Wo(e,t,a),!e._initted)return 1;if(!i&&e._pt&&!it&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Jn!==yt.frame)return vs.push(e),e._lazy=[a,s],1},Fc=function m(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||m(t))},Pa=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Uc=function(e,t,i,s){var a=e.ratio,o=t<0||!t&&(!e._start&&Fc(e)&&!(!e._initted&&Pa(e))||(e._ts<0||e._dp._ts<0)&&!Pa(e))?0:1,r=e._rDelay,n=0,h,l,c;if(r&&e._repeat&&(n=Fi(0,e._tDur,t),l=ni(n,r),e._yoyo&&l&1&&(o=1-o),l!==ni(e._tTime,r)&&(a=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==a||it||s||e._zTime===Re||!t&&e._zTime){if(!e._initted&&nl(e,t,s,i,n))return;for(c=e._zTime,e._zTime=t||(i?Re:0),i||(i=t&&!c),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=n,h=e._pt;h;)h.r(o,h.d),h=h._next;t<0&&wo(e,t,i,!0),e._onUpdate&&!i&&wt(e,"onUpdate"),n&&e._repeat&&!i&&e.parent&&wt(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ss(e,1),!i&&!it&&(wt(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Wc=function(e,t,i){var s;if(i>t)for(s=e._first;s&&s._start<=i;){if(s.data==="isPause"&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=i;){if(s.data==="isPause"&&s._start<t)return s;s=s._prev}},li=function(e,t,i,s){var a=e._repeat,o=He(t)||0,r=e._tTime/e._tDur;return r&&!s&&(e._time*=o/e._dur),e._dur=o,e._tDur=a?a<0?1e10:He(o*(a+1)+e._rDelay*a):o,r>0&&!s&&Ba(e,e._tTime=e._tDur*r),e.parent&&Na(e),i||Gs(e.parent,e),e},Pr=function(e){return e instanceof ut?Gs(e):li(e,e._dur)},Vc={_start:0,endTime:Ii,totalDuration:Ii},kt=function m(e,t,i){var s=e.labels,a=e._recent||Vc,o=e.duration()>=Nt?a.endTime(!1):e._dur,r,n,h;return tt(t)&&(isNaN(t)||t in s)?(n=t.charAt(0),h=t.substr(-1)==="%",r=t.indexOf("="),n==="<"||n===">"?(r>=0&&(t=t.replace(/=/,"")),(n==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(r<0?a:i).totalDuration()/100:1)):r<0?(t in s||(s[t]=o),s[t]):(n=parseFloat(t.charAt(r-1)+t.substr(r+1)),h&&i&&(n=n/100*(lt(i)?i[0]:i).totalDuration()),r>1?m(e,t.substr(0,r-1),i)+n:o+n)):t==null?o:+t},_i=function(e,t,i){var s=os(t[1]),a=(s?2:1)+(e<2?0:1),o=t[a],r,n;if(s&&(o.duration=t[1]),o.parent=i,e){for(r=o,n=i;n&&!("immediateRender"in r);)r=n.vars.defaults||{},n=pt(n.vars.inherit)&&n.parent;o.immediateRender=pt(r.immediateRender),e<2?o.runBackwards=1:o.startAt=t[a-1]}return new qe(t[0],o,t[a+1])},ws=function(e,t){return e||e===0?t(e):t},Fi=function(e,t,i){return i<e?e:i>t?t:i},rt=function(e,t){return!tt(e)||!(t=Dc.exec(e))?"":t[1]},Xc=function(e,t,i){return ws(i,function(s){return Fi(e,t,s)})},Co=[].slice,ll=function(e,t){return e&&Kt(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Kt(e[0]))&&!e.nodeType&&e!==Yt},Yc=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(s){var a;return tt(s)&&!t||ll(s,1)?(a=i).push.apply(a,Bt(s)):i.push(s)})||i},Bt=function(e,t,i){return Ne&&!t&&Ne.selector?Ne.selector(e):tt(e)&&!i&&(Mo||!hi())?Co.call((t||Bo).querySelectorAll(e),0):lt(e)?Yc(e,i):ll(e)?Co.call(e,0):e?[e]:[]},bo=function(e){return e=Bt(e)[0]||Ei("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Bt(t,i.querySelectorAll?i:i===e?Ei("Invalid scope")||Bo.createElement("div"):e)}},hl=function(e){return e.sort(function(){return .5-Math.random()})},cl=function(e){if(Ue(e))return e;var t=Kt(e)?e:{each:e},i=Fs(t.ease),s=t.from||0,a=parseFloat(t.base)||0,o={},r=s>0&&s<1,n=isNaN(s)||r,h=t.axis,l=s,c=s;return tt(s)?l=c={center:.5,edges:.5,end:1}[s]||0:!r&&n&&(l=s[0],c=s[1]),function(d,f,v){var u=(v||t).length,p=o[u],S,M,g,x,y,_,A,C,w;if(!p){if(w=t.grid==="auto"?0:(t.grid||[1,Nt])[1],!w){for(A=-Nt;A<(A=v[w++].getBoundingClientRect().left)&&w<u;);w<u&&w--}for(p=o[u]=[],S=n?Math.min(w,u)*l-.5:s%w,M=w===Nt?0:n?u*c/w-.5:s/w|0,A=0,C=Nt,_=0;_<u;_++)g=_%w-S,x=M-(_/w|0),p[_]=y=h?Math.abs(h==="y"?x:g):Yn(g*g+x*x),y>A&&(A=y),y<C&&(C=y);s==="random"&&hl(p),p.max=A-C,p.min=C,p.v=u=(parseFloat(t.amount)||parseFloat(t.each)*(w>u?u-1:h?h==="y"?u/w:w:Math.max(w,u/w))||0)*(s==="edges"?-1:1),p.b=u<0?a-u:a,p.u=rt(t.amount||t.each)||0,i=i&&u<0?od(i):i}return u=(p[d]-p.min)/p.max||0,He(p.b+(i?i(u):u)*p.v)+p.u}},xo=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var s=He(Math.round(parseFloat(i)/e)*e*t);return(s-s%1)/t+(os(i)?0:rt(i))}},dl=function(e,t){var i=lt(e),s,a;return!i&&Kt(e)&&(s=i=e.radius||Nt,e.values?(e=Bt(e.values),(a=!os(e[0]))&&(s*=s)):e=xo(e.increment)),ws(t,i?Ue(e)?function(o){return a=e(o),Math.abs(a-o)<=s?a:o}:function(o){for(var r=parseFloat(a?o.x:o),n=parseFloat(a?o.y:0),h=Nt,l=0,c=e.length,d,f;c--;)a?(d=e[c].x-r,f=e[c].y-n,d=d*d+f*f):d=Math.abs(e[c]-r),d<h&&(h=d,l=c);return l=!s||h<=s?e[l]:o,a||l===o||os(o)?l:l+rt(o)}:xo(e))},ul=function(e,t,i,s){return ws(lt(e)?!t:i===!0?!!(i=0):!s,function(){return lt(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*s)/s})},qc=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(s){return t.reduce(function(a,o){return o(a)},s)}},Zc=function(e,t){return function(i){return e(parseFloat(i))+(t||rt(i))}},Kc=function(e,t,i){return ml(e,t,0,1,i)},pl=function(e,t,i){return ws(i,function(s){return e[~~t(s)]})},jc=function m(e,t,i){var s=t-e;return lt(e)?pl(e,m(0,e.length),t):ws(i,function(a){return(s+(a-e)%s)%s+e})},Qc=function m(e,t,i){var s=t-e,a=s*2;return lt(e)?pl(e,m(0,e.length-1),t):ws(i,function(o){return o=(a+(o-e)%a)%a||0,e+(o>s?a-o:o)})},Di=function(e){return e.replace(kc,function(t){var i=t.indexOf("[")+1,s=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(Ec);return ul(i?s:+s[0],i?0:+s[1],+s[2]||1e-5)})},ml=function(e,t,i,s,a){var o=t-e,r=s-i;return ws(a,function(n){return i+((n-e)/o*r||0)})},$c=function m(e,t,i,s){var a=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!a){var o=tt(e),r={},n,h,l,c,d;if(i===!0&&(s=1)&&(i=null),o)e={p:e},t={p:t};else if(lt(e)&&!lt(t)){for(l=[],c=e.length,d=c-2,h=1;h<c;h++)l.push(m(e[h-1],e[h]));c--,a=function(v){v*=c;var u=Math.min(d,~~v);return l[u](v-u)},i=t}else s||(e=ri(lt(e)?[]:{},e));if(!l){for(n in t)Uo.call(r,e,n,"get",t[n]);a=function(v){return Yo(v,r)||(o?e.p:e)}}}return ws(i,a)},Tr=function(e,t,i){var s=e.labels,a=Nt,o,r,n;for(o in s)r=s[o]-t,r<0==!!i&&r&&a>(r=Math.abs(r))&&(n=o,a=r);return n},wt=function(e,t,i){var s=e.vars,a=s[t],o=Ne,r=e._ctx,n,h,l;if(a)return n=s[t+"Params"],h=s.callbackScope||e,i&&vs.length&&Aa(),r&&(Ne=r),l=n?a.apply(h,n):a.call(h),Ne=o,l},bi=function(e){return Ss(e),e.scrollTrigger&&e.scrollTrigger.kill(!!it),e.progress()<1&&wt(e,"onInterrupt"),e},ti,fl=[],vl=function(e){if(e)if(e=!e.name&&e.default||e,No()||e.headless){var t=e.name,i=Ue(e),s=t&&!i&&e.init?function(){this._props=[]}:e,a={init:Ii,render:Yo,add:Uo,kill:fd,modifier:md,rawVars:0},o={targetTest:0,get:0,getSetter:Xo,aliases:{},register:0};if(hi(),e!==s){if(Mt[t])return;At(s,At(_a(e,a),o)),ri(s.prototype,ri(a,_a(e,o))),Mt[s.prop=t]=s,e.targetTest&&(Ma.push(s),Ho[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}$n(t,s),e.register&&e.register(gt,s,ft)}else fl.push(e)},Ie=255,xi={aqua:[0,Ie,Ie],lime:[0,Ie,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ie],navy:[0,0,128],white:[Ie,Ie,Ie],olive:[128,128,0],yellow:[Ie,Ie,0],orange:[Ie,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ie,0,0],pink:[Ie,192,203],cyan:[0,Ie,Ie],transparent:[Ie,Ie,Ie,0]},ja=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ie+.5|0},gl=function(e,t,i){var s=e?os(e)?[e>>16,e>>8&Ie,e&Ie]:0:xi.black,a,o,r,n,h,l,c,d,f,v;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),xi[e])s=xi[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),o=e.charAt(2),r=e.charAt(3),e="#"+a+a+o+o+r+r+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&Ie,s&Ie,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&Ie,e&Ie]}else if(e.substr(0,3)==="hsl"){if(s=v=e.match(xr),!t)n=+s[0]%360/360,h=+s[1]/100,l=+s[2]/100,o=l<=.5?l*(h+1):l+h-l*h,a=l*2-o,s.length>3&&(s[3]*=1),s[0]=ja(n+1/3,a,o),s[1]=ja(n,a,o),s[2]=ja(n-1/3,a,o);else if(~e.indexOf("="))return s=e.match(Zn),i&&s.length<4&&(s[3]=1),s}else s=e.match(xr)||xi.transparent;s=s.map(Number)}return t&&!v&&(a=s[0]/Ie,o=s[1]/Ie,r=s[2]/Ie,c=Math.max(a,o,r),d=Math.min(a,o,r),l=(c+d)/2,c===d?n=h=0:(f=c-d,h=l>.5?f/(2-c-d):f/(c+d),n=c===a?(o-r)/f+(o<r?6:0):c===o?(r-a)/f+2:(a-o)/f+4,n*=60),s[0]=~~(n+.5),s[1]=~~(h*100+.5),s[2]=~~(l*100+.5)),i&&s.length<4&&(s[3]=1),s},Sl=function(e){var t=[],i=[],s=-1;return e.split(gs).forEach(function(a){var o=a.match(ei)||[];t.push.apply(t,o),i.push(s+=o.length+1)}),t.c=i,t},kr=function(e,t,i){var s="",a=(e+s).match(gs),o=t?"hsla(":"rgba(",r=0,n,h,l,c;if(!a)return e;if(a=a.map(function(d){return(d=gl(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(l=Sl(e),n=i.c,n.join(s)!==l.c.join(s)))for(h=e.replace(gs,"1").split(ei),c=h.length-1;r<c;r++)s+=h[r]+(~n.indexOf(r)?a.shift()||o+"0,0,0,0)":(l.length?l:a.length?a:i).shift());if(!h)for(h=e.split(gs),c=h.length-1;r<c;r++)s+=h[r]+a[r];return s+h[c]},gs=(function(){var m="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in xi)m+="|"+e+"\\b";return new RegExp(m+")","gi")})(),Jc=/hsl[a]?\(/,Ml=function(e){var t=e.join(" "),i;if(gs.lastIndex=0,gs.test(t))return i=Jc.test(t),e[1]=kr(e[1],i),e[0]=kr(e[0],i,Sl(e[1])),!0},Oi,yt=(function(){var m=Date.now,e=500,t=33,i=m(),s=i,a=1e3/240,o=a,r=[],n,h,l,c,d,f,v=function u(p){var S=m()-s,M=p===!0,g,x,y,_;if((S>e||S<0)&&(i+=S-t),s+=S,y=s-i,g=y-o,(g>0||M)&&(_=++c.frame,d=y-c.time*1e3,c.time=y=y/1e3,o+=g+(g>=a?0:a-g),x=1),M||(n=h(u)),x)for(f=0;f<r.length;f++)r[f](y,d,_,p)};return c={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){jn&&(!Mo&&No()&&(Yt=Mo=window,Bo=Yt.document||{},xt.gsap=gt,(Yt.gsapVersions||(Yt.gsapVersions=[])).push(gt.version),Qn(xa||Yt.GreenSockGlobals||!Yt.gsap&&Yt||{}),fl.forEach(vl)),l=typeof requestAnimationFrame<"u"&&requestAnimationFrame,n&&c.sleep(),h=l||function(p){return setTimeout(p,o-c.time*1e3+1|0)},Oi=1,v(2))},sleep:function(){(l?cancelAnimationFrame:clearTimeout)(n),Oi=0,h=Ii},lagSmoothing:function(p,S){e=p||1/0,t=Math.min(S||33,e)},fps:function(p){a=1e3/(p||240),o=c.time*1e3+a},add:function(p,S,M){var g=S?function(x,y,_,A){p(x,y,_,A),c.remove(g)}:p;return c.remove(p),r[M?"unshift":"push"](g),hi(),g},remove:function(p,S){~(S=r.indexOf(p))&&r.splice(S,1)&&f>=S&&f--},_listeners:r},c})(),hi=function(){return!Oi&&yt.wake()},ge={},ed=/^[\d.\-M][\d.\-,\s]/,td=/["']/g,sd=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),s=i[0],a=1,o=i.length,r,n,h;a<o;a++)n=i[a],r=a!==o-1?n.lastIndexOf(","):n.length,h=n.substr(0,r),t[s]=isNaN(h)?h.replace(td,"").trim():+h,s=n.substr(r+1).trim();return t},id=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<i?e.indexOf(")",i+1):i)},ad=function(e){var t=(e+"").split("("),i=ge[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[sd(t[1])]:id(e).split(",").map(sl)):ge._CE&&ed.test(e)?ge._CE("",e):i},od=function(e){return function(t){return 1-e(1-t)}},Fs=function(e,t){return e&&(Ue(e)?e:ge[e]||ad(e))||t},Xs=function(e,t,i,s){i===void 0&&(i=function(n){return 1-t(1-n)}),s===void 0&&(s=function(n){return n<.5?t(n*2)/2:1-t((1-n)*2)/2});var a={easeIn:t,easeOut:i,easeInOut:s},o;return mt(e,function(r){ge[r]=xt[r]=a,ge[o=r.toLowerCase()]=i;for(var n in a)ge[o+(n==="easeIn"?".in":n==="easeOut"?".out":".inOut")]=ge[r+"."+n]=a[n]}),a},yl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Qa=function m(e,t,i){var s=t>=1?t:1,a=(i||(e?.3:.45))/(t<1?t:1),o=a/So*(Math.asin(1/s)||0),r=function(l){return l===1?1:s*Math.pow(2,-10*l)*Tc((l-o)*a)+1},n=e==="out"?r:e==="in"?function(h){return 1-r(1-h)}:yl(r);return a=So/a,n.config=function(h,l){return m(e,h,l)},n},$a=function m(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},s=e==="out"?i:e==="in"?function(a){return 1-i(1-a)}:yl(i);return s.config=function(a){return m(e,a)},s};mt("Linear,Quad,Cubic,Quart,Quint,Strong",function(m,e){var t=e<5?e+1:e;Xs(m+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});ge.Linear.easeNone=ge.none=ge.Linear.easeIn;Xs("Elastic",Qa("in"),Qa("out"),Qa());(function(m,e){var t=1/e,i=2*t,s=2.5*t,a=function(r){return r<t?m*r*r:r<i?m*Math.pow(r-1.5/e,2)+.75:r<s?m*(r-=2.25/e)*r+.9375:m*Math.pow(r-2.625/e,2)+.984375};Xs("Bounce",function(o){return 1-a(1-o)},a)})(7.5625,2.75);Xs("Expo",function(m){return Math.pow(2,10*(m-1))*m+m*m*m*m*m*m*(1-m)});Xs("Circ",function(m){return-(Yn(1-m*m)-1)});Xs("Sine",function(m){return m===1?1:-Pc(m*_c)+1});Xs("Back",$a("in"),$a("out"),$a());ge.SteppedEase=ge.steps=xt.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,s=e+(t?0:1),a=t?1:0,o=1-Re;return function(r){return((s*Fi(0,o,r)|0)+a)*i}}};ki.ease=ge["quad.out"];mt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(m){return zo+=m+","+m+"Params,"});var wl=function(e,t){this.id=Rc++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:el,this.set=t?t.getSetter:Xo},Ni=(function(){function m(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,li(this,+t.duration,1,1),this.data=t.data,Ne&&(this._ctx=Ne,Ne.data.push(this)),Oi||yt.wake()}var e=m.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,li(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,s){if(hi(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(Ba(this,i),!a._dp||a.parent||ol(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&qt(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Re||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),tl(this,i,s)),this},e.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Rr(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},e.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Rr(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,s){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*a,s):this._repeat?ni(this._tTime,a)+1:1},e.timeScale=function(i,s){if(!arguments.length)return this._rts===-Re?0:this._rts;if(this._rts===i)return this;var a=this.parent&&this._ts?Ra(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Re?0:this._rts;var r=this.totalDuration();return(o!==this._rts<0||a>0&&a<r)&&this.totalTime(Fi(-Math.abs(this._delay),r,a),s!==!1),Na(this),zc(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{hi(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==Re,o;if(a)for(this._tTime-=Re,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+Re){a=!1;break}o=o._next}this.totalTime(s,a)}return this},e.startTime=function(i){if(arguments.length){this._start=He(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&qt(s,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(pt(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var s=this.parent||this._dp;return s?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ra(s.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=Nc);var s=it;return it=i,Fo(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),it=s,this},e.globalTime=function(i){for(var s=this,a=arguments.length?i:s.rawTime();s;)a=s._start+a/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):a},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Pr(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,Pr(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,s){return this.totalTime(kt(this,i),pt(s))},e.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,pt(s)),this._dur||(this._zTime=-Re),this},e.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},e.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Re:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Re,this},e.isActive=function(){var i=this.parent||this._dp,s=this._start,a;return!!(!i||this._ts&&this._initted&&i.isActive()&&(a=i.rawTime(!0))>=s&&a<this.endTime(!0)-Re)},e.eventCallback=function(i,s,a){var o=this.vars;return arguments.length>1?(s?(o[i]=s,a&&(o[i+"Params"]=a),i==="onUpdate"&&(this._onUpdate=s)):delete o[i],this):o[i]},e.then=function(i){var s=this,a=s._prom;return new Promise(function(o){var r=Ue(i)?i:il,n=function(){var l=s.then;s.then=null,a&&a(),Ue(r)&&(r=r(s))&&(r.then||r===s)&&(s.then=l),o(r),s.then=l};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?n():s._prom=n})},e.kill=function(){bi(this)},m})();At(Ni.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Re,_prom:0,_ps:!1,_rts:1});var ut=(function(m){Xn(e,m);function e(i,s){var a;return i===void 0&&(i={}),a=m.call(this,i)||this,a.labels={},a.smoothChildTiming=!!i.smoothChildTiming,a.autoRemoveChildren=!!i.autoRemoveChildren,a._sort=pt(i.sortChildren),ze&&qt(i.parent||ze,ss(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),i.scrollTrigger&&rl(ss(a),i.scrollTrigger),a}var t=e.prototype;return t.to=function(s,a,o){return _i(0,arguments,this),this},t.from=function(s,a,o){return _i(1,arguments,this),this},t.fromTo=function(s,a,o,r){return _i(2,arguments,this),this},t.set=function(s,a,o){return a.duration=0,a.parent=this,Ai(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new qe(s,a,kt(this,o),1),this},t.call=function(s,a,o){return qt(this,qe.delayedCall(0,s,a),o)},t.staggerTo=function(s,a,o,r,n,h,l){return o.duration=a,o.stagger=o.stagger||r,o.onComplete=h,o.onCompleteParams=l,o.parent=this,new qe(s,o,kt(this,n)),this},t.staggerFrom=function(s,a,o,r,n,h,l){return o.runBackwards=1,Ai(o).immediateRender=pt(o.immediateRender),this.staggerTo(s,a,o,r,n,h,l)},t.staggerFromTo=function(s,a,o,r,n,h,l,c){return r.startAt=o,Ai(r).immediateRender=pt(r.immediateRender),this.staggerTo(s,a,r,n,h,l,c)},t.render=function(s,a,o){var r=this._time,n=this._dirty?this.totalDuration():this._tDur,h=this._dur,l=s<=0?0:He(s),c=this._zTime<0!=s<0&&(this._initted||!h),d,f,v,u,p,S,M,g,x,y,_,A;if(this!==ze&&l>n&&s>=0&&(l=n),l!==this._tTime||o||c){if(r!==this._time&&h&&(l+=this._time-r,s+=this._time-r),d=l,x=this._start,g=this._ts,S=!g,c&&(h||(r=this._zTime),(s||!a)&&(this._zTime=s)),this._repeat){if(_=this._yoyo,p=h+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,a,o);if(d=He(l%p),l===n?(u=this._repeat,d=h):(y=He(l/p),u=~~y,u&&u===y&&(d=h,u--),d>h&&(d=h)),y=ni(this._tTime,p),!r&&this._tTime&&y!==u&&this._tTime-y*p-this._dur<=0&&(y=u),_&&u&1&&(d=h-d,A=1),u!==y&&!this._lock){var C=_&&y&1,w=C===(_&&u&1);if(u<y&&(C=!C),r=C?0:l%h?h:l,this._lock=1,this.render(r||(A?0:He(u*p)),a,!h)._lock=0,this._tTime=l,!a&&this.parent&&wt(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,y=u),r&&r!==this._time||S!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,n=this._tDur,w&&(this._lock=2,r=C?h:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!S)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=Wc(this,He(r),He(d)),M&&(l-=d-(d=M._start))),this._tTime=l,this._time=d,this._act=!!g,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,r=0),!r&&l&&h&&!a&&!y&&(wt(this,"onStart"),this._tTime!==l))return this;if(d>=r&&s>=0)for(f=this._first;f;){if(v=f._next,(f._act||d>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(s,a,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,a,o),d!==this._time||!this._ts&&!S){M=0,v&&(l+=this._zTime=-Re);break}}f=v}else{f=this._last;for(var R=s<0?s:d;f;){if(v=f._prev,(f._act||R<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(s,a,o);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,a,o||it&&Fo(f)),d!==this._time||!this._ts&&!S){M=0,v&&(l+=this._zTime=R?-Re:Re);break}}f=v}}if(M&&!a&&(this.pause(),M.render(d>=r?0:-Re)._zTime=d>=r?1:-1,this._ts))return this._start=x,Na(this),this.render(s,a,o);this._onUpdate&&!a&&wt(this,"onUpdate",!0),(l===n&&this._tTime>=this.totalDuration()||!l&&r)&&(x===this._start||Math.abs(g)!==Math.abs(this._ts))&&(this._lock||((s||!h)&&(l===n&&this._ts>0||!l&&this._ts<0)&&Ss(this,1),!a&&!(s<0&&!r)&&(l||r||!n)&&(wt(this,l===n&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(l<n&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(s,a){var o=this;if(os(a)||(a=kt(this,a,s)),!(s instanceof Ni)){if(lt(s))return s.forEach(function(r){return o.add(r,a)}),this;if(tt(s))return this.addLabel(s,a);if(Ue(s))s=qe.delayedCall(0,s);else return this}return this!==s?qt(this,s,a):this},t.getChildren=function(s,a,o,r){s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=!0),r===void 0&&(r=-Nt);for(var n=[],h=this._first;h;)h._start>=r&&(h instanceof qe?a&&n.push(h):(o&&n.push(h),s&&n.push.apply(n,h.getChildren(!0,a,o)))),h=h._next;return n},t.getById=function(s){for(var a=this.getChildren(1,1,1),o=a.length;o--;)if(a[o].vars.id===s)return a[o]},t.remove=function(s){return tt(s)?this.removeLabel(s):Ue(s)?this.killTweensOf(s):(s.parent===this&&Oa(this,s),s===this._recent&&(this._recent=this._last),Gs(this))},t.totalTime=function(s,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=He(yt.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),m.prototype.totalTime.call(this,s,a),this._forcing=0,this):this._tTime},t.addLabel=function(s,a){return this.labels[s]=kt(this,a),this},t.removeLabel=function(s){return delete this.labels[s],this},t.addPause=function(s,a,o){var r=qe.delayedCall(0,a||Ii,o);return r.data="isPause",this._hasPause=1,qt(this,r,kt(this,s))},t.removePause=function(s){var a=this._first;for(s=kt(this,s);a;)a._start===s&&a.data==="isPause"&&Ss(a),a=a._next},t.killTweensOf=function(s,a,o){for(var r=this.getTweensOf(s,o),n=r.length;n--;)ds!==r[n]&&r[n].kill(s,a);return this},t.getTweensOf=function(s,a){for(var o=[],r=Bt(s),n=this._first,h=os(a),l;n;)n instanceof qe?Bc(n._targets,r)&&(h?(!ds||n._initted&&n._ts)&&n.globalTime(0)<=a&&n.globalTime(n.totalDuration())>a:!a||n.isActive())&&o.push(n):(l=n.getTweensOf(r,a)).length&&o.push.apply(o,l),n=n._next;return o},t.tweenTo=function(s,a){a=a||{};var o=this,r=kt(o,s),n=a,h=n.startAt,l=n.onStart,c=n.onStartParams,d=n.immediateRender,f,v=qe.to(o,At({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:r,overwrite:"auto",duration:a.duration||Math.abs((r-(h&&"time"in h?h.time:o._time))/o.timeScale())||Re,onStart:function(){if(o.pause(),!f){var p=a.duration||Math.abs((r-(h&&"time"in h?h.time:o._time))/o.timeScale());v._dur!==p&&li(v,p,0,1).render(v._time,!0,!0),f=1}l&&l.apply(v,c||[])}},a));return d?v.render(0):v},t.tweenFromTo=function(s,a,o){return this.tweenTo(a,At({startAt:{time:kt(this,s)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(s){return s===void 0&&(s=this._time),Tr(this,kt(this,s))},t.previousLabel=function(s){return s===void 0&&(s=this._time),Tr(this,kt(this,s),1)},t.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Re)},t.shiftChildren=function(s,a,o){o===void 0&&(o=0);var r=this._first,n=this.labels,h;for(s=He(s);r;)r._start>=o&&(r._start+=s,r._end+=s),r=r._next;if(a)for(h in n)n[h]>=o&&(n[h]+=s);return Gs(this)},t.invalidate=function(s){var a=this._first;for(this._lock=0;a;)a.invalidate(s),a=a._next;return m.prototype.invalidate.call(this,s)},t.clear=function(s){s===void 0&&(s=!0);for(var a=this._first,o;a;)o=a._next,this.remove(a),a=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Gs(this)},t.totalDuration=function(s){var a=0,o=this,r=o._last,n=Nt,h,l,c;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(c=o.parent;r;)h=r._prev,r._dirty&&r.totalDuration(),l=r._start,l>n&&o._sort&&r._ts&&!o._lock?(o._lock=1,qt(o,r,l-r._delay,1)._lock=0):n=l,l<0&&r._ts&&(a-=l,(!c&&!o._dp||c&&c.smoothChildTiming)&&(o._start+=He(l/o._ts),o._time-=l,o._tTime-=l),o.shiftChildren(-l,!1,-1/0),n=0),r._end>a&&r._ts&&(a=r._end),r=h;li(o,o===ze&&o._time>a?o._time:a,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(s){if(ze._ts&&(tl(ze,Ra(s,ze)),Jn=yt.frame),yt.frame>=Ar){Ar+=bt.autoSleep||120;var a=ze._first;if((!a||!a._ts)&&bt.autoSleep&&yt._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||yt.sleep()}}},e})(Ni);At(ut.prototype,{_lock:0,_hasPause:0,_forcing:0});var rd=function(e,t,i,s,a,o,r){var n=new ft(this._pt,e,t,0,1,_l,null,a),h=0,l=0,c,d,f,v,u,p,S,M;for(n.b=i,n.e=s,i+="",s+="",(S=~s.indexOf("random("))&&(s=Di(s)),o&&(M=[i,s],o(M,e,t),i=M[0],s=M[1]),d=i.match(Za)||[];c=Za.exec(s);)v=c[0],u=s.substring(h,c.index),f?f=(f+1)%5:u.substr(-5)==="rgba("&&(f=1),v!==d[l++]&&(p=parseFloat(d[l-1])||0,n._pt={_next:n._pt,p:u||l===1?u:",",s:p,c:v.charAt(1)==="="?si(p,v)-p:parseFloat(v)-p,m:f&&f<4?Math.round:0},h=Za.lastIndex);return n.c=h<s.length?s.substring(h,s.length):"",n.fp=r,(Kn.test(s)||S)&&(n.e=0),this._pt=n,n},Uo=function(e,t,i,s,a,o,r,n,h,l){Ue(s)&&(s=s(a||0,e,o));var c=e[t],d=i!=="get"?i:Ue(c)?h?e[t.indexOf("set")||!Ue(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():c,f=Ue(c)?h?dd:xl:Vo,v;if(tt(s)&&(~s.indexOf("random(")&&(s=Di(s)),s.charAt(1)==="="&&(v=si(d,s)+(rt(d)||0),(v||v===0)&&(s=v))),!l||d!==s||Ao)return!isNaN(d*s)&&s!==""?(v=new ft(this._pt,e,t,+d||0,s-(d||0),typeof c=="boolean"?pd:Al,0,f),h&&(v.fp=h),r&&v.modifier(r,this,e),this._pt=v):(!c&&!(t in e)&&Lo(t,s),rd.call(this,e,t,d,s,f,n||bt.stringFilter,h))},nd=function(e,t,i,s,a){if(Ue(e)&&(e=Ri(e,a,t,i,s)),!Kt(e)||e.style&&e.nodeType||lt(e)||qn(e))return tt(e)?Ri(e,a,t,i,s):e;var o={},r;for(r in e)o[r]=Ri(e[r],a,t,i,s);return o},Cl=function(e,t,i,s,a,o){var r,n,h,l;if(Mt[e]&&(r=new Mt[e]).init(a,r.rawVars?t[e]:nd(t[e],s,a,o,i),i,s,o)!==!1&&(i._pt=n=new ft(i._pt,a,e,0,1,r.render,r,0,r.priority),i!==ti))for(h=i._ptLookup[i._targets.indexOf(a)],l=r._props.length;l--;)h[r._props[l]]=n;return r},ds,Ao,Wo=function m(e,t,i){var s=e.vars,a=s.ease,o=s.startAt,r=s.immediateRender,n=s.lazy,h=s.onUpdate,l=s.runBackwards,c=s.yoyoEase,d=s.keyframes,f=s.autoRevert,v=e._dur,u=e._startAt,p=e._targets,S=e.parent,M=S&&S.data==="nested"?S.vars.targets:p,g=e._overwrite==="auto"&&!Do,x=e.timeline,y=s.easeReverse||c,_,A,C,w,R,I,T,E,P,B,H,L,F;if(x&&(!d||!a)&&(a="none"),e._ease=Fs(a,ki.ease),e._rEase=y&&(Fs(y)||e._ease),e._from=!x&&!!s.runBackwards,e._from&&(e.ratio=1),!x||d&&!s.stagger){if(E=p[0]?zs(p[0]).harness:0,L=E&&s[E.prop],_=_a(s,Ho),u&&(u._zTime<0&&u.progress(1),t<0&&l&&r&&!f?u.render(-1,!0):u.revert(l&&v?Sa:Oc),u._lazy=0),o){if(Ss(e._startAt=qe.set(p,At({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!u&&pt(n),startAt:null,delay:0,onUpdate:h&&function(){return wt(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(it||!r&&!f)&&e._startAt.revert(Sa),r&&v&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(l&&v&&!u){if(t&&(r=!1),C=At({overwrite:!1,data:"isFromStart",lazy:r&&!u&&pt(n),immediateRender:r,stagger:0,parent:S},_),L&&(C[E.prop]=L),Ss(e._startAt=qe.set(p,C)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(it?e._startAt.revert(Sa):e._startAt.render(-1,!0)),e._zTime=t,!r)m(e._startAt,Re,Re);else if(!t)return}for(e._pt=e._ptCache=0,n=v&&pt(n)||n&&!v,A=0;A<p.length;A++){if(R=p[A],T=R._gsap||Go(p)[A]._gsap,e._ptLookup[A]=B={},yo[T.id]&&vs.length&&Aa(),H=M===p?A:M.indexOf(R),E&&(P=new E).init(R,L||_,e,H,M)!==!1&&(e._pt=w=new ft(e._pt,R,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(O){B[O]=w}),P.priority&&(I=1)),!E||L)for(C in _)Mt[C]&&(P=Cl(C,_,e,H,R,M))?P.priority&&(I=1):B[C]=w=Uo.call(e,R,C,"get",_[C],H,M,0,s.stringFilter);e._op&&e._op[A]&&e.kill(R,e._op[A]),g&&e._pt&&(ds=e,ze.killTweensOf(R,B,e.globalTime(t)),F=!e.parent,ds=0),e._pt&&n&&(yo[T.id]=1)}I&&Rl(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!F,d&&t<=0&&x.render(Nt,!0,!0)},ld=function(e,t,i,s,a,o,r,n){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,c,d,f;if(!h)for(h=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Ao=1,e.vars[t]="+=0",Wo(e,r),Ao=0,n?Ei(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(l)}for(f=h.length;f--;)c=h[f],l=c._pt||c,l.s=(s||s===0)&&!a?s:l.s+(s||0)+o*l.c,l.c=i-l.s,c.e&&(c.e=Ve(i)+rt(c.e)),c.b&&(c.b=l.s+rt(c.b))},hd=function(e,t){var i=e[0]?zs(e[0]).harness:0,s=i&&i.aliases,a,o,r,n;if(!s)return t;a=ri({},t);for(o in s)if(o in a)for(n=s[o].split(","),r=n.length;r--;)a[n[r]]=a[o];return a},cd=function(e,t,i,s){var a=t.ease||s||"power1.inOut",o,r;if(lt(t))r=i[e]||(i[e]=[]),t.forEach(function(n,h){return r.push({t:h/(t.length-1)*100,v:n,e:a})});else for(o in t)r=i[o]||(i[o]=[]),o==="ease"||r.push({t:parseFloat(e),v:t[o],e:a})},Ri=function(e,t,i,s,a){return Ue(e)?e.call(t,i,s,a):tt(e)&&~e.indexOf("random(")?Di(e):e},Ta=zo+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",bl={};mt(Ta+",id,stagger,delay,duration,paused,scrollTrigger",function(m){return bl[m]=1});Ta=Ta.split(",");var qe=(function(m){Xn(e,m);function e(i,s,a,o){var r;typeof s=="number"&&(a.duration=s,s=a,a=null),r=m.call(this,o?s:Ai(s))||this;var n=r.vars,h=n.duration,l=n.delay,c=n.immediateRender,d=n.stagger,f=n.overwrite,v=n.keyframes,u=n.defaults,p=n.scrollTrigger,S=s.parent||ze,M=(lt(i)||qn(i)?os(i[0]):"length"in s)?[i]:Bt(i),g,x,y,_,A,C,w,R;if(r._targets=M.length?Go(M):Ei("GSAP target "+i+" not found. https://gsap.com",!bt.nullTargetWarn)||[],r._ptLookup=[],r._overwrite=f,v||d||ji(h)||ji(l)){s=r.vars;var I=s.easeReverse||s.yoyoEase;if(g=r.timeline=new ut({data:"nested",defaults:u||{},targets:S&&S.data==="nested"?S.vars.targets:M}),g.kill(),g.parent=g._dp=ss(r),g._start=0,d||ji(h)||ji(l)){if(_=M.length,w=d&&cl(d),Kt(d))for(A in d)~Ta.indexOf(A)&&(R||(R={}),R[A]=d[A]);for(x=0;x<_;x++)y=_a(s,bl),y.stagger=0,I&&(y.easeReverse=I),R&&ri(y,R),C=M[x],y.duration=+Ri(h,ss(r),x,C,M),y.delay=(+Ri(l,ss(r),x,C,M)||0)-r._delay,!d&&_===1&&y.delay&&(r._delay=l=y.delay,r._start+=l,y.delay=0),g.to(C,y,w?w(x,C,M):0),g._ease=ge.none;g.duration()?h=l=0:r.timeline=0}else if(v){Ai(At(g.vars.defaults,{ease:"none"})),g._ease=Fs(v.ease||s.ease||"none");var T=0,E,P,B;if(lt(v))v.forEach(function(H){return g.to(M,H,">")}),g.duration();else{y={};for(A in v)A==="ease"||A==="easeEach"||cd(A,v[A],y,v.easeEach);for(A in y)for(E=y[A].sort(function(H,L){return H.t-L.t}),T=0,x=0;x<E.length;x++)P=E[x],B={ease:P.e,duration:(P.t-(x?E[x-1].t:0))/100*h},B[A]=P.v,g.to(M,B,T),T+=B.duration;g.duration()<h&&g.to({},{duration:h-g.duration()})}}h||r.duration(h=g.duration())}else r.timeline=0;return f===!0&&!Do&&(ds=ss(r),ze.killTweensOf(M),ds=0),qt(S,ss(r),a),s.reversed&&r.reverse(),s.paused&&r.paused(!0),(c||!h&&!v&&r._start===He(S._time)&&pt(c)&&Gc(ss(r))&&S.data!=="nested")&&(r._tTime=-Re,r.render(Math.max(0,-l)||0)),p&&rl(ss(r),p),r}var t=e.prototype;return t.render=function(s,a,o){var r=this._time,n=this._tDur,h=this._dur,l=s<0,c=s>n-Re&&!l?n:s<Re?0:s,d,f,v,u,p,S,M,g;if(!h)Uc(this,s,a,o);else if(c!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==l||this._lazy){if(d=c,g=this.timeline,this._repeat){if(u=h+this._rDelay,this._repeat<-1&&l)return this.totalTime(u*100+s,a,o);if(d=He(c%u),c===n?(v=this._repeat,d=h):(p=He(c/u),v=~~p,v&&v===p?(d=h,v--):d>h&&(d=h)),S=this._yoyo&&v&1,S&&(d=h-d),p=ni(this._tTime,u),d===r&&!o&&this._initted&&v===p)return this._tTime=c,this;v!==p&&this.vars.repeatRefresh&&!S&&!this._lock&&d!==u&&this._initted&&(this._lock=o=1,this.render(He(u*v),!0).invalidate()._lock=0)}if(!this._initted){if(nl(this,l?s:d,o,a,c))return this._tTime=0,this;if(r!==this._time&&!(o&&this.vars.repeatRefresh&&v!==p))return this;if(h!==this._dur)return this.render(s,a,o)}if(this._rEase){var x=d<r;if(x!==this._inv){var y=x?r:h-r;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=y?(x?-1:1)/y:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(d/h);if(this._from&&(this.ratio=M=1-M),this._tTime=c,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&c&&!a&&!p&&(wt(this,"onStart"),this._tTime!==c))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;g&&g.render(s<0?s:g._dur*g._ease(d/this._dur),a,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!a&&(l&&wo(this,s,a,o),wt(this,"onUpdate")),this._repeat&&v!==p&&this.vars.onRepeat&&!a&&this.parent&&wt(this,"onRepeat"),(c===this._tDur||!c)&&this._tTime===c&&(l&&!this._onUpdate&&wo(this,s,!0,!0),(s||!h)&&(c===this._tDur&&this._ts>0||!c&&this._ts<0)&&Ss(this,1),!a&&!(l&&!r)&&(c||r||S)&&(wt(this,c===n?"onComplete":"onReverseComplete",!0),this._prom&&!(c<n&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),m.prototype.invalidate.call(this,s)},t.resetTo=function(s,a,o,r,n){Oi||yt.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),l;return this._initted||Wo(this,h),l=this._ease(h/this._dur),ld(this,s,a,o,r,l,h,n)?this.resetTo(s,a,o,r,1):(Ba(this,0),this.parent||al(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(s,a){if(a===void 0&&(a="all"),!s&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?bi(this):this.scrollTrigger&&this.scrollTrigger.kill(!!it),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,a,ds&&ds.vars.overwrite!==!0)._first||bi(this),this.parent&&o!==this.timeline.totalDuration()&&li(this,this._dur*this.timeline._tDur/o,0,1),this}var r=this._targets,n=s?Bt(s):r,h=this._ptLookup,l=this._pt,c,d,f,v,u,p,S;if((!a||a==="all")&&Hc(r,n))return a==="all"&&(this._pt=0),bi(this);for(c=this._op=this._op||[],a!=="all"&&(tt(a)&&(u={},mt(a,function(M){return u[M]=1}),a=u),a=hd(r,a)),S=r.length;S--;)if(~n.indexOf(r[S])){d=h[S],a==="all"?(c[S]=a,v=d,f={}):(f=c[S]=c[S]||{},v=a);for(u in v)p=d&&d[u],p&&((!("kill"in p.d)||p.d.kill(u)===!0)&&Oa(this,p,"_pt"),delete d[u]),f!=="all"&&(f[u]=1)}return this._initted&&!this._pt&&l&&bi(this),this},e.to=function(s,a){return new e(s,a,arguments[2])},e.from=function(s,a){return _i(1,arguments)},e.delayedCall=function(s,a,o,r){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:a,onReverseComplete:a,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:r})},e.fromTo=function(s,a,o){return _i(2,arguments)},e.set=function(s,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(s,a)},e.killTweensOf=function(s,a,o){return ze.killTweensOf(s,a,o)},e})(Ni);At(qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});mt("staggerTo,staggerFrom,staggerFromTo",function(m){qe[m]=function(){var e=new ut,t=Co.call(arguments,0);return t.splice(m==="staggerFromTo"?5:4,0,0),e[m].apply(e,t)}});var Vo=function(e,t,i){return e[t]=i},xl=function(e,t,i){return e[t](i)},dd=function(e,t,i,s){return e[t](s.fp,i)},ud=function(e,t,i){return e.setAttribute(t,i)},Xo=function(e,t){return Ue(e[t])?xl:Oo(e[t])&&e.setAttribute?ud:Vo},Al=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},pd=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},_l=function(e,t){var i=t._pt,s="";if(!e&&t.b)s=t.b;else if(e===1&&t.e)s=t.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+s,i=i._next;s+=t.c}t.set(t.t,t.p,s,t)},Yo=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},md=function(e,t,i,s){for(var a=this._pt,o;a;)o=a._next,a.p===s&&a.modifier(e,t,i),a=o},fd=function(e){for(var t=this._pt,i,s;t;)s=t._next,t.p===e&&!t.op||t.op===e?Oa(this,t,"_pt"):t.dep||(i=1),t=s;return!i},vd=function(e,t,i,s){s.mSet(e,t,s.m.call(s.tween,i,s.mt),s)},Rl=function(e){for(var t=e._pt,i,s,a,o;t;){for(i=t._next,s=a;s&&s.pr>t.pr;)s=s._next;(t._prev=s?s._prev:o)?t._prev._next=t:a=t,(t._next=s)?s._prev=t:o=t,t=i}e._pt=a},ft=(function(){function m(t,i,s,a,o,r,n,h,l){this.t=i,this.s=a,this.c=o,this.p=s,this.r=r||Al,this.d=n||this,this.set=h||Vo,this.pr=l||0,this._next=t,t&&(t._prev=this)}var e=m.prototype;return e.modifier=function(i,s,a){this.mSet=this.mSet||this.set,this.set=vd,this.m=i,this.mt=a,this.tween=s},m})();mt(zo+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(m){return Ho[m]=1});xt.TweenMax=xt.TweenLite=qe;xt.TimelineLite=xt.TimelineMax=ut;ze=new ut({sortChildren:!1,defaults:ki,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});bt.stringFilter=Ml;var Us=[],ya={},gd=[],Er=0,Sd=0,Ja=function(e){return(ya[e]||gd).map(function(t){return t()})},Bi=function(){var e=Date.now(),t=[];e-Er>2&&(Ja("matchMediaInit"),Us.forEach(function(i){var s=i.queries,a=i.conditions,o,r,n,h;for(r in s)o=Yt.matchMedia(s[r]).matches,o&&(n=1),o!==a[r]&&(a[r]=o,h=1);h&&(i.revert(),n&&t.push(i))}),Ja("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),Er=e,Ja("matchMedia"))},Pl=(function(){function m(t,i){this.selector=i&&bo(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Sd++,t&&this.add(t)}var e=m.prototype;return e.add=function(i,s,a){Ue(i)&&(a=s,s=i,i=Ue);var o=this,r=function(){var h=Ne,l=o.selector,c;return h&&h!==o&&h.data.push(o),a&&(o.selector=bo(a)),Ne=o,c=s.apply(o,arguments),Ue(c)&&o._r.push(c),Ne=h,o.selector=l,o.isReverted=!1,c};return o.last=r,i===Ue?r(o,function(n){return o.add(null,n)}):i?o[i]=r:r},e.ignore=function(i){var s=Ne;Ne=null,i(this),Ne=s},e.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof m?i.push.apply(i,s.getTweens()):s instanceof qe&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,s){var a=this;if(i?(function(){for(var r=a.getTweens(),n=a.data.length,h;n--;)h=a.data[n],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(l){return r.splice(r.indexOf(l),1)}));for(r.map(function(l){return{g:l._dur||l._delay||l._sat&&!l._sat.vars.immediateRender?l.globalTime(0):-1/0,t:l}}).sort(function(l,c){return c.g-l.g||-1/0}).forEach(function(l){return l.t.revert(i)}),n=a.data.length;n--;)h=a.data[n],h instanceof ut?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof qe)&&h.revert&&h.revert(i);a._r.forEach(function(l){return l(i,a)}),a.isReverted=!0})():this.data.forEach(function(r){return r.kill&&r.kill()}),this.clear(),s){for(var o=Us.length;o--;)Us[o].id===this.id&&Us.splice(o,1);this._mqs&&this._mqs.forEach(function(r){return r.removeListener?r.removeListener(Bi):r.removeEventListener("change",Bi)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},m})(),Md=(function(){function m(t){this.contexts=[],this.scope=t,Ne&&Ne.data.push(this)}var e=m.prototype;return e.add=function(i,s,a){Kt(i)||(i={matches:i});var o=new Pl(0,a||this.scope),r=o.conditions={},n,h,l;Ne&&!o.selector&&(o.selector=Ne.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=i;for(h in i)h==="all"?l=1:(n=Yt.matchMedia(i[h]),n&&(Us.indexOf(o)<0&&Us.push(o),(r[h]=n.matches)&&(l=1),n.addListener?n.addListener(Bi):n.addEventListener("change",Bi),(o._mqs||(o._mqs=[])).push(n)));return l&&s(o,function(c){return o.add(null,c)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},m})(),ka={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(s){return vl(s)})},timeline:function(e){return new ut(e)},getTweensOf:function(e,t){return ze.getTweensOf(e,t)},getProperty:function(e,t,i,s){tt(e)&&(e=Bt(e)[0]);var a=zs(e||{}).get,o=i?il:sl;return i==="native"&&(i=""),e&&(t?o((Mt[t]&&Mt[t].get||a)(e,t,i,s)):function(r,n,h){return o((Mt[r]&&Mt[r].get||a)(e,r,n,h))})},quickSetter:function(e,t,i){if(e=Bt(e),e.length>1){var s=e.map(function(l){return gt.quickSetter(l,t,i)}),a=s.length;return function(l){for(var c=a;c--;)s[c](l)}}e=e[0]||{};var o=Mt[t],r=zs(e),n=r.harness&&(r.harness.aliases||{})[t]||t,h=o?function(l){var c=new o;ti._pt=0,c.init(e,i?l+i:l,ti,0,[e]),c.render(1,c),ti._pt&&Yo(1,ti)}:r.set(e,n);return o?h:function(l){return h(e,n,i?l+i:l,r,1)}},quickTo:function(e,t,i){var s,a=gt.to(e,At((s={},s[t]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),o=function(n,h,l){return a.resetTo(t,n,h,l)};return o.tween=a,o},isTweening:function(e){return ze.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Fs(e.ease,ki.ease)),_r(ki,e||{})},config:function(e){return _r(bt,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,s=e.plugins,a=e.defaults,o=e.extendTimeline;(s||"").split(",").forEach(function(r){return r&&!Mt[r]&&!xt[r]&&Ei(t+" effect requires "+r+" plugin.")}),Ka[t]=function(r,n,h){return i(Bt(r),At(n||{},a),h)},o&&(ut.prototype[t]=function(r,n,h){return this.add(Ka[t](r,Kt(n)?n:(h=n)&&{},this),h)})},registerEase:function(e,t){ge[e]=Fs(t)},parseEase:function(e,t){return arguments.length?Fs(e,t):ge},getById:function(e){return ze.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new ut(e),s,a;for(i.smoothChildTiming=pt(e.smoothChildTiming),ze.remove(i),i._dp=0,i._time=i._tTime=ze._time,s=ze._first;s;)a=s._next,(t||!(!s._dur&&s instanceof qe&&s.vars.onComplete===s._targets[0]))&&qt(i,s,s._start-s._delay),s=a;return qt(ze,i,0),i},context:function(e,t){return e?new Pl(e,t):Ne},matchMedia:function(e){return new Md(e)},matchMediaRefresh:function(){return Us.forEach(function(e){var t=e.conditions,i,s;for(s in t)t[s]&&(t[s]=!1,i=1);i&&e.revert()})||Bi()},addEventListener:function(e,t){var i=ya[e]||(ya[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=ya[e],s=i&&i.indexOf(t);s>=0&&i.splice(s,1)},utils:{wrap:jc,wrapYoyo:Qc,distribute:cl,random:ul,snap:dl,normalize:Kc,getUnit:rt,clamp:Xc,splitColor:gl,toArray:Bt,selector:bo,mapRange:ml,pipe:qc,unitize:Zc,interpolate:$c,shuffle:hl},install:Qn,effects:Ka,ticker:yt,updateRoot:ut.updateRoot,plugins:Mt,globalTimeline:ze,core:{PropTween:ft,globals:$n,Tween:qe,Timeline:ut,Animation:Ni,getCache:zs,_removeLinkedListItem:Oa,reverting:function(){return it},context:function(e){return e&&Ne&&(Ne.data.push(e),e._ctx=Ne),Ne},suppressOverwrites:function(e){return Do=e}}};mt("to,from,fromTo,delayedCall,set,killTweensOf",function(m){return ka[m]=qe[m]});yt.add(ut.updateRoot);ti=ka.to({},{duration:0});var yd=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},wd=function(e,t){var i=e._targets,s,a,o;for(s in t)for(a=i.length;a--;)o=e._ptLookup[a][s],o&&(o=o.d)&&(o._pt&&(o=yd(o,s)),o&&o.modifier&&o.modifier(t[s],e,i[a],s))},eo=function(e,t){return{name:e,headless:1,rawVars:1,init:function(s,a,o){o._onInit=function(r){var n,h;if(tt(a)&&(n={},mt(a,function(l){return n[l]=1}),a=n),t){n={};for(h in a)n[h]=t(a[h]);a=n}wd(r,a)}}}},gt=ka.registerPlugin({name:"attr",init:function(e,t,i,s,a){var o,r,n;this.tween=i;for(o in t)n=e.getAttribute(o)||"",r=this.add(e,"setAttribute",(n||0)+"",t[o],s,a,0,0,o),r.op=o,r.b=n,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)it?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},eo("roundProps",xo),eo("modifiers"),eo("snap",dl))||ka;qe.version=ut.version=gt.version="3.15.1";jn=1;No()&&hi();ge.Power0;ge.Power1;ge.Power2;ge.Power3;ge.Power4;ge.Linear;ge.Quad;ge.Cubic;ge.Quart;ge.Quint;ge.Strong;ge.Elastic;ge.Back;ge.SteppedEase;ge.Bounce;ge.Sine;ge.Expo;ge.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ir,us,ii,qo,Hs,Dr,Zo,Cd=function(){return typeof window<"u"},rs={},Bs=180/Math.PI,ai=Math.PI/180,Zs=Math.atan2,Or=1e8,Ko=/([A-Z])/g,bd=/(left|right|width|margin|padding|x)/i,xd=/[\s,\(]\S/,Zt={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},_o=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ad=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_d=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Rd=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Pd=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Tl=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},kl=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Td=function(e,t,i){return e.style[t]=i},kd=function(e,t,i){return e.style.setProperty(t,i)},Ed=function(e,t,i){return e._gsap[t]=i},Id=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Dd=function(e,t,i,s,a){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(a,o)},Od=function(e,t,i,s,a){var o=e._gsap;o[t]=i,o.renderTransform(a,o)},Ge="transform",vt=Ge+"Origin",Nd=function m(e,t){var i=this,s=this.target,a=s.style,o=s._gsap;if(e in rs&&a){if(this.tfm=this.tfm||{},e!=="transform")e=Zt[e]||e,~e.indexOf(",")?e.split(",").forEach(function(r){return i.tfm[r]=is(s,r)}):this.tfm[e]=o.x?o[e]:is(s,e),e===vt&&(this.tfm.zOrigin=o.zOrigin);else return Zt.transform.split(",").forEach(function(r){return m.call(i,r,t)});if(this.props.indexOf(Ge)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(vt,t,"")),e=Ge}(a||t)&&this.props.push(e,t,a[e])},El=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Bd=function(){var e=this.props,t=this.target,i=t.style,s=t._gsap,a,o;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?i[e[a]]=e[a+2]:i.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(Ko,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=Zo(),(!a||!a.isStart)&&!i[Ge]&&(El(i),s.zOrigin&&i[vt]&&(i[vt]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Il=function(e,t){var i={target:e,props:[],revert:Bd,save:Nd};return e._gsap||gt.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(s){return i.save(s)}),i},Dl,Ro=function(e,t){var i=us.createElementNS?us.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):us.createElement(e);return i&&i.style?i:us.createElement(e)},Ct=function m(e,t,i){var s=getComputedStyle(e);return s[t]||s.getPropertyValue(t.replace(Ko,"-$1").toLowerCase())||s.getPropertyValue(t)||!i&&m(e,ci(t)||t,1)||""},Nr="O,Moz,ms,Ms,Webkit".split(","),ci=function(e,t,i){var s=t||Hs,a=s.style,o=5;if(e in a&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Nr[o]+e in a););return o<0?null:(o===3?"ms":o>=0?Nr[o]:"")+e},Po=function(){Cd()&&window.document&&(Ir=window,us=Ir.document,ii=us.documentElement,Hs=Ro("div")||{style:{}},Ro("div"),Ge=ci(Ge),vt=Ge+"Origin",Hs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Dl=!!ci("perspective"),Zo=gt.core.reverting,qo=1)},Br=function(e){var t=e.ownerSVGElement,i=Ro("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),a;s.style.display="block",i.appendChild(s),ii.appendChild(i);try{a=s.getBBox()}catch{}return i.removeChild(s),ii.removeChild(i),a},Lr=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Ol=function(e){var t,i;try{t=e.getBBox()}catch{t=Br(e),i=1}return t&&(t.width||t.height)||i||(t=Br(e)),t&&!t.width&&!t.x&&!t.y?{x:+Lr(e,["x","cx","x1"])||0,y:+Lr(e,["y","cy","y1"])||0,width:0,height:0}:t},Nl=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ol(e))},Ms=function(e,t){if(t){var i=e.style,s;t in rs&&t!==vt&&(t=Ge),i.removeProperty?(s=t.substr(0,2),(s==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(s==="--"?t:t.replace(Ko,"-$1").toLowerCase())):i.removeAttribute(t)}},ps=function(e,t,i,s,a,o){var r=new ft(e._pt,t,i,0,1,o?kl:Tl);return e._pt=r,r.b=s,r.e=a,e._props.push(i),r},Hr={deg:1,rad:1,turn:1},Ld={grid:1,flex:1},ys=function m(e,t,i,s){var a=parseFloat(i)||0,o=(i+"").trim().substr((a+"").length)||"px",r=Hs.style,n=bd.test(t),h=e.tagName.toLowerCase()==="svg",l=(h?"client":"offset")+(n?"Width":"Height"),c=100,d=s==="px",f=s==="%",v,u,p,S;if(s===o||!a||Hr[s]||Hr[o])return a;if(o!=="px"&&!d&&(a=m(e,t,i,"px")),S=e.getCTM&&Nl(e),(f||o==="%")&&(rs[t]||~t.indexOf("adius")))return v=S?e.getBBox()[n?"width":"height"]:e[l],Ve(f?a/v*c:a/100*v);if(r[n?"width":"height"]=c+(d?o:s),u=s!=="rem"&&~t.indexOf("adius")||s==="em"&&e.appendChild&&!h?e:e.parentNode,S&&(u=(e.ownerSVGElement||{}).parentNode),(!u||u===us||!u.appendChild)&&(u=us.body),p=u._gsap,p&&f&&p.width&&n&&p.time===yt.time&&!p.uncache)return Ve(a/p.width*c);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=c+s,v=e[l],M?e.style[t]=M:Ms(e,t)}else(f||o==="%")&&!Ld[Ct(u,"display")]&&(r.position=Ct(e,"position")),u===e&&(r.position="static"),u.appendChild(Hs),v=Hs[l],u.removeChild(Hs),r.position="absolute";return n&&f&&(p=zs(u),p.time=yt.time,p.width=u[l]),Ve(d?v*a/c:v&&a?c/v*a:0)},is=function(e,t,i,s){var a;return qo||Po(),t in Zt&&t!=="transform"&&(t=Zt[t],~t.indexOf(",")&&(t=t.split(",")[0])),rs[t]&&t!=="transform"?(a=Hi(e,s),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:Ia(Ct(e,vt))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||s||~(a+"").indexOf("calc("))&&(a=Ea[t]&&Ea[t](e,t,i)||Ct(e,t)||el(e,t)||(t==="opacity"?1:0))),i&&!~(a+"").trim().indexOf(" ")?ys(e,t,a,i)+i:a},Hd=function(e,t,i,s){if(!i||i==="none"){var a=ci(t,e,1),o=a&&Ct(e,a,1);o&&o!==i?(t=a,i=o):t==="borderColor"&&(i=Ct(e,"borderTopColor"))}var r=new ft(this._pt,e.style,t,0,1,_l),n=0,h=0,l,c,d,f,v,u,p,S,M,g,x,y;if(r.b=i,r.e=s,i+="",s+="",s.substring(0,6)==="var(--"&&(s=Ct(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(u=e.style[t],e.style[t]=s,s=Ct(e,t)||s,u?e.style[t]=u:Ms(e,t)),l=[i,s],Ml(l),i=l[0],s=l[1],d=i.match(ei)||[],y=s.match(ei)||[],y.length){for(;c=ei.exec(s);)p=c[0],M=s.substring(n,c.index),v?v=(v+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(v=1),p!==(u=d[h++]||"")&&(f=parseFloat(u)||0,x=u.substr((f+"").length),p.charAt(1)==="="&&(p=si(f,p)+x),S=parseFloat(p),g=p.substr((S+"").length),n=ei.lastIndex-g.length,g||(g=g||bt.units[t]||x,n===s.length&&(s+=g,r.e+=g)),x!==g&&(f=ys(e,t,u,g)||0),r._pt={_next:r._pt,p:M||h===1?M:",",s:f,c:S-f,m:v&&v<4||t==="zIndex"?Math.round:0});r.c=n<s.length?s.substring(n,s.length):""}else r.r=t==="display"&&s==="none"?kl:Tl;return Kn.test(s)&&(r.e=0),this._pt=r,r},zr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},zd=function(e){var t=e.split(" "),i=t[0],s=t[1]||"50%";return(i==="top"||i==="bottom"||s==="left"||s==="right")&&(e=i,i=s,s=e),t[0]=zr[i]||i,t[1]=zr[s]||s,t.join(" ")},Gd=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,s=i.style,a=t.u,o=i._gsap,r,n,h;if(a==="all"||a===!0)s.cssText="",n=1;else for(a=a.split(","),h=a.length;--h>-1;)r=a[h],rs[r]&&(n=1,r=r==="transformOrigin"?vt:Ge),Ms(i,r);n&&(Ms(i,Ge),o&&(o.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Hi(i,1),o.uncache=1,El(s)))}},Ea={clearProps:function(e,t,i,s,a){if(a.data!=="isFromStart"){var o=e._pt=new ft(e._pt,t,i,0,0,Gd);return o.u=s,o.pr=-10,o.tween=a,e._props.push(i),1}}},Li=[1,0,0,1,0,0],Bl={},Ll=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Gr=function(e){var t=Ct(e,Ge);return Ll(t)?Li:t.substr(7).match(Zn).map(Ve)},jo=function(e,t){var i=e._gsap||zs(e),s=e.style,a=Gr(e),o,r,n,h;return i.svg&&e.getAttribute("transform")?(n=e.transform.baseVal.consolidate().matrix,a=[n.a,n.b,n.c,n.d,n.e,n.f],a.join(",")==="1,0,0,1,0,0"?Li:a):(a===Li&&!e.offsetParent&&e!==ii&&!i.svg&&(n=s.display,s.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,r=e.nextElementSibling,ii.appendChild(e)),a=Gr(e),n?s.display=n:Ms(e,"display"),h&&(r?o.insertBefore(e,r):o?o.appendChild(e):ii.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},To=function(e,t,i,s,a,o){var r=e._gsap,n=a||jo(e,!0),h=r.xOrigin||0,l=r.yOrigin||0,c=r.xOffset||0,d=r.yOffset||0,f=n[0],v=n[1],u=n[2],p=n[3],S=n[4],M=n[5],g=t.split(" "),x=parseFloat(g[0])||0,y=parseFloat(g[1])||0,_,A,C,w;i?n!==Li&&(A=f*p-v*u)&&(C=x*(p/A)+y*(-u/A)+(u*M-p*S)/A,w=x*(-v/A)+y*(f/A)-(f*M-v*S)/A,x=C,y=w):(_=Ol(e),x=_.x+(~g[0].indexOf("%")?x/100*_.width:x),y=_.y+(~(g[1]||g[0]).indexOf("%")?y/100*_.height:y)),s||s!==!1&&r.smooth?(S=x-h,M=y-l,r.xOffset=c+(S*f+M*u)-S,r.yOffset=d+(S*v+M*p)-M):r.xOffset=r.yOffset=0,r.xOrigin=x,r.yOrigin=y,r.smooth=!!s,r.origin=t,r.originIsAbsolute=!!i,e.style[vt]="0px 0px",o&&(ps(o,r,"xOrigin",h,x),ps(o,r,"yOrigin",l,y),ps(o,r,"xOffset",c,r.xOffset),ps(o,r,"yOffset",d,r.yOffset)),e.setAttribute("data-svg-origin",x+" "+y)},Hi=function(e,t){var i=e._gsap||new wl(e);if("x"in i&&!t&&!i.uncache)return i;var s=e.style,a=i.scaleX<0,o="px",r="deg",n=getComputedStyle(e),h=Ct(e,vt)||"0",l,c,d,f,v,u,p,S,M,g,x,y,_,A,C,w,R,I,T,E,P,B,H,L,F,O,q,re,he,X,k,b;return l=c=d=u=p=S=M=g=x=0,f=v=1,i.svg=!!(e.getCTM&&Nl(e)),n.translate&&((n.translate!=="none"||n.scale!=="none"||n.rotate!=="none")&&(s[Ge]=(n.translate!=="none"?"translate3d("+(n.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(n.rotate!=="none"?"rotate("+n.rotate+") ":"")+(n.scale!=="none"?"scale("+n.scale.split(" ").join(",")+") ":"")+(n[Ge]!=="none"?n[Ge]:"")),s.scale=s.rotate=s.translate="none"),A=jo(e,i.svg),i.svg&&(i.uncache?(F=e.getBBox(),h=i.xOrigin-F.x+"px "+(i.yOrigin-F.y)+"px",L=""):L=!t&&e.getAttribute("data-svg-origin"),To(e,L||h,!!L||i.originIsAbsolute,i.smooth!==!1,A)),y=i.xOrigin||0,_=i.yOrigin||0,A!==Li&&(I=A[0],T=A[1],E=A[2],P=A[3],l=B=A[4],c=H=A[5],A.length===6?(f=Math.sqrt(I*I+T*T),v=Math.sqrt(P*P+E*E),u=I||T?Zs(T,I)*Bs:0,M=E||P?Zs(E,P)*Bs+u:0,M&&(v*=Math.abs(Math.cos(M*ai))),i.svg&&(l-=y-(y*I+_*E),c-=_-(y*T+_*P))):(b=A[6],X=A[7],q=A[8],re=A[9],he=A[10],k=A[11],l=A[12],c=A[13],d=A[14],C=Zs(b,he),p=C*Bs,C&&(w=Math.cos(-C),R=Math.sin(-C),L=B*w+q*R,F=H*w+re*R,O=b*w+he*R,q=B*-R+q*w,re=H*-R+re*w,he=b*-R+he*w,k=X*-R+k*w,B=L,H=F,b=O),C=Zs(-E,he),S=C*Bs,C&&(w=Math.cos(-C),R=Math.sin(-C),L=I*w-q*R,F=T*w-re*R,O=E*w-he*R,k=P*R+k*w,I=L,T=F,E=O),C=Zs(T,I),u=C*Bs,C&&(w=Math.cos(C),R=Math.sin(C),L=I*w+T*R,F=B*w+H*R,T=T*w-I*R,H=H*w-B*R,I=L,B=F),p&&Math.abs(p)+Math.abs(u)>359.9&&(p=u=0,S=180-S),f=Ve(Math.sqrt(I*I+T*T+E*E)),v=Ve(Math.sqrt(H*H+b*b)),C=Zs(B,H),M=Math.abs(C)>2e-4?C*Bs:0,x=k?1/(k<0?-k:k):0),i.svg&&(L=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Ll(Ct(e,Ge)),L&&e.setAttribute("transform",L))),Math.abs(M)>90&&Math.abs(M)<270&&(a?(f*=-1,M+=u<=0?180:-180,u+=u<=0?180:-180):(v*=-1,M+=M<=0?180:-180)),t=t||i.uncache,i.x=l-((i.xPercent=l&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=c-((i.yPercent=c&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Ve(f),i.scaleY=Ve(v),i.rotation=Ve(u)+r,i.rotationX=Ve(p)+r,i.rotationY=Ve(S)+r,i.skewX=M+r,i.skewY=g+r,i.transformPerspective=x+o,(i.zOrigin=parseFloat(h.split(" ")[2])||!t&&i.zOrigin||0)&&(s[vt]=Ia(h)),i.xOffset=i.yOffset=0,i.force3D=bt.force3D,i.renderTransform=i.svg?Ud:Dl?Hl:Fd,i.uncache=0,i},Ia=function(e){return(e=e.split(" "))[0]+" "+e[1]},to=function(e,t,i){var s=rt(t);return Ve(parseFloat(t)+parseFloat(ys(e,"x",i+"px",s)))+s},Fd=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Hl(e,t)},As="0deg",vi="0px",_s=") ",Hl=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,o=i.x,r=i.y,n=i.z,h=i.rotation,l=i.rotationY,c=i.rotationX,d=i.skewX,f=i.skewY,v=i.scaleX,u=i.scaleY,p=i.transformPerspective,S=i.force3D,M=i.target,g=i.zOrigin,x="",y=S==="auto"&&e&&e!==1||S===!0;if(g&&(c!==As||l!==As)){var _=parseFloat(l)*ai,A=Math.sin(_),C=Math.cos(_),w;_=parseFloat(c)*ai,w=Math.cos(_),o=to(M,o,A*w*-g),r=to(M,r,-Math.sin(_)*-g),n=to(M,n,C*w*-g+g)}p!==vi&&(x+="perspective("+p+_s),(s||a)&&(x+="translate("+s+"%, "+a+"%) "),(y||o!==vi||r!==vi||n!==vi)&&(x+=n!==vi||y?"translate3d("+o+", "+r+", "+n+") ":"translate("+o+", "+r+_s),h!==As&&(x+="rotate("+h+_s),l!==As&&(x+="rotateY("+l+_s),c!==As&&(x+="rotateX("+c+_s),(d!==As||f!==As)&&(x+="skew("+d+", "+f+_s),(v!==1||u!==1)&&(x+="scale("+v+", "+u+_s),M.style[Ge]=x||"translate(0, 0)"},Ud=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,o=i.x,r=i.y,n=i.rotation,h=i.skewX,l=i.skewY,c=i.scaleX,d=i.scaleY,f=i.target,v=i.xOrigin,u=i.yOrigin,p=i.xOffset,S=i.yOffset,M=i.forceCSS,g=parseFloat(o),x=parseFloat(r),y,_,A,C,w;n=parseFloat(n),h=parseFloat(h),l=parseFloat(l),l&&(l=parseFloat(l),h+=l,n+=l),n||h?(n*=ai,h*=ai,y=Math.cos(n)*c,_=Math.sin(n)*c,A=Math.sin(n-h)*-d,C=Math.cos(n-h)*d,h&&(l*=ai,w=Math.tan(h-l),w=Math.sqrt(1+w*w),A*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),y*=w,_*=w)),y=Ve(y),_=Ve(_),A=Ve(A),C=Ve(C)):(y=c,C=d,_=A=0),(g&&!~(o+"").indexOf("px")||x&&!~(r+"").indexOf("px"))&&(g=ys(f,"x",o,"px"),x=ys(f,"y",r,"px")),(v||u||p||S)&&(g=Ve(g+v-(v*y+u*A)+p),x=Ve(x+u-(v*_+u*C)+S)),(s||a)&&(w=f.getBBox(),g=Ve(g+s/100*w.width),x=Ve(x+a/100*w.height)),w="matrix("+y+","+_+","+A+","+C+","+g+","+x+")",f.setAttribute("transform",w),M&&(f.style[Ge]=w)},Wd=function(e,t,i,s,a){var o=360,r=tt(a),n=parseFloat(a)*(r&&~a.indexOf("rad")?Bs:1),h=n-s,l=s+h+"deg",c,d;return r&&(c=a.split("_")[1],c==="short"&&(h%=o,h!==h%(o/2)&&(h+=h<0?o:-o)),c==="cw"&&h<0?h=(h+o*Or)%o-~~(h/o)*o:c==="ccw"&&h>0&&(h=(h-o*Or)%o-~~(h/o)*o)),e._pt=d=new ft(e._pt,t,i,s,h,Ad),d.e=l,d.u="deg",e._props.push(i),d},Fr=function(e,t){for(var i in t)e[i]=t[i];return e},Vd=function(e,t,i){var s=Fr({},i._gsap),a="perspective,force3D,transformOrigin,svgOrigin",o=i.style,r,n,h,l,c,d,f,v;s.svg?(h=i.getAttribute("transform"),i.setAttribute("transform",""),o[Ge]=t,r=Hi(i,1),Ms(i,Ge),i.setAttribute("transform",h)):(h=getComputedStyle(i)[Ge],o[Ge]=t,r=Hi(i,1),o[Ge]=h);for(n in rs)h=s[n],l=r[n],h!==l&&a.indexOf(n)<0&&(f=rt(h),v=rt(l),c=f!==v?ys(i,n,h,v):parseFloat(h),d=parseFloat(l),e._pt=new ft(e._pt,r,n,c,d-c,_o),e._pt.u=v||0,e._props.push(n));Fr(r,s)};mt("padding,margin,Width,Radius",function(m,e){var t="Top",i="Right",s="Bottom",a="Left",o=(e<3?[t,i,s,a]:[t+a,t+i,s+i,s+a]).map(function(r){return e<2?m+r:"border"+r+m});Ea[e>1?"border"+m:m]=function(r,n,h,l,c){var d,f;if(arguments.length<4)return d=o.map(function(v){return is(r,v,h)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(l+"").split(" "),f={},o.forEach(function(v,u){return f[v]=d[u]=d[u]||d[(u-1)/2|0]}),r.init(n,f,c)}});var zl={name:"css",register:Po,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,s,a){var o=this._props,r=e.style,n=i.vars.startAt,h,l,c,d,f,v,u,p,S,M,g,x,y,_,A,C,w;qo||Po(),this.styles=this.styles||Il(e),C=this.styles.props,this.tween=i;for(u in t)if(u!=="autoRound"&&(l=t[u],!(Mt[u]&&Cl(u,t,i,s,e,a)))){if(f=typeof l,v=Ea[u],f==="function"&&(l=l.call(i,s,e,a),f=typeof l),f==="string"&&~l.indexOf("random(")&&(l=Di(l)),v)v(this,e,u,l,i)&&(A=1);else if(u.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(u)+"").trim(),l+="",gs.lastIndex=0,gs.test(h)||(p=rt(h),S=rt(l),S?p!==S&&(h=ys(e,u,h,S)+S):p&&(l+=p)),this.add(r,"setProperty",h,l,s,a,0,0,u),o.push(u),C.push(u,0,r[u]);else if(f!=="undefined"){if(n&&u in n?(h=typeof n[u]=="function"?n[u].call(i,s,e,a):n[u],tt(h)&&~h.indexOf("random(")&&(h=Di(h)),rt(h+"")||h==="auto"||(h+=bt.units[u]||rt(is(e,u))||""),(h+"").charAt(1)==="="&&(h=is(e,u))):h=is(e,u),d=parseFloat(h),M=f==="string"&&l.charAt(1)==="="&&l.substr(0,2),M&&(l=l.substr(2)),c=parseFloat(l),u in Zt&&(u==="autoAlpha"&&(d===1&&is(e,"visibility")==="hidden"&&c&&(d=0),C.push("visibility",0,r.visibility),ps(this,r,"visibility",d?"inherit":"hidden",c?"inherit":"hidden",!c)),u!=="scale"&&u!=="transform"&&(u=Zt[u],~u.indexOf(",")&&(u=u.split(",")[0]))),g=u in rs,g){if(this.styles.save(u),w=l,f==="string"&&l.substring(0,6)==="var(--"){if(l=Ct(e,l.substring(4,l.indexOf(")"))),l.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=l,l=Ct(e,"perspective"),R?e.style.perspective=R:Ms(e,"perspective")}c=parseFloat(l)}if(x||(y=e._gsap,y.renderTransform&&!t.parseTransform||Hi(e,t.parseTransform),_=t.smoothOrigin!==!1&&y.smooth,x=this._pt=new ft(this._pt,r,Ge,0,1,y.renderTransform,y,0,-1),x.dep=1),u==="scale")this._pt=new ft(this._pt,y,"scaleY",y.scaleY,(M?si(y.scaleY,M+c):c)-y.scaleY||0,_o),this._pt.u=0,o.push("scaleY",u),u+="X";else if(u==="transformOrigin"){C.push(vt,0,r[vt]),l=zd(l),y.svg?To(e,l,0,_,0,this):(S=parseFloat(l.split(" ")[2])||0,S!==y.zOrigin&&ps(this,y,"zOrigin",y.zOrigin,S),ps(this,r,u,Ia(h),Ia(l)));continue}else if(u==="svgOrigin"){To(e,l,1,_,0,this);continue}else if(u in Bl){Wd(this,y,u,d,M?si(d,M+l):l);continue}else if(u==="smoothOrigin"){ps(this,y,"smooth",y.smooth,l);continue}else if(u==="force3D"){y[u]=l;continue}else if(u==="transform"){Vd(this,l,e);continue}}else u in r||(u=ci(u)||u);if(g||(c||c===0)&&(d||d===0)&&!xd.test(l)&&u in r)p=(h+"").substr((d+"").length),c||(c=0),S=rt(l)||(u in bt.units?bt.units[u]:p),p!==S&&(d=ys(e,u,h,S)),this._pt=new ft(this._pt,g?y:r,u,d,(M?si(d,M+c):c)-d,!g&&(S==="px"||u==="zIndex")&&t.autoRound!==!1?Pd:_o),this._pt.u=S||0,g&&w!==l?(this._pt.b=h,this._pt.e=w,this._pt.r=Rd):p!==S&&S!=="%"&&(this._pt.b=h,this._pt.r=_d);else if(u in r)Hd.call(this,e,u,h,M?M+l:l);else if(u in e)this.add(e,u,h||e[u],M?M+l:l,s,a);else if(u!=="parseTransform"){Lo(u,l);continue}g||(u in r?C.push(u,0,r[u]):typeof e[u]=="function"?C.push(u,2,e[u]()):C.push(u,1,h||e[u])),o.push(u)}}A&&Rl(this)},render:function(e,t){if(t.tween._time||!Zo())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:is,aliases:Zt,getSetter:function(e,t,i){var s=Zt[t];return s&&s.indexOf(",")<0&&(t=s),t in rs&&t!==vt&&(e._gsap.x||is(e,"x"))?i&&Dr===i?t==="scale"?Id:Ed:(Dr=i||{})&&(t==="scale"?Dd:Od):e.style&&!Oo(e.style[t])?Td:~t.indexOf("-")?kd:Xo(e,t)},core:{_removeProperty:Ms,_getMatrix:jo}};gt.utils.checkPrefix=ci;gt.core.getStyleSaver=Il;(function(m,e,t,i){var s=mt(m+","+e+","+t,function(a){rs[a]=1});mt(e,function(a){bt.units[a]="deg",Bl[a]=1}),Zt[s[13]]=m+","+e,mt(i,function(a){var o=a.split(":");Zt[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");mt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(m){bt.units[m]="px"});gt.registerPlugin(zl);var wa=gt.registerPlugin(zl)||gt;wa.core.Tween;const Xd={targetX:0,targetZ:9.8,aimAngleRad:Math.PI*.5,targetDist:9.8,usedCursorAim:!1};function Yd(m,e={...Xd}){const{castSource:t,autoGyro:i,isHeliosPrologue:s,hasCursorWorld:a,cursorWorldX:o,cursorWorldZ:r,beaconAngleRad:n,beaconAimDistance:h,enemies:l,projectiles:c}=m;if(!i&&!s&&t==="HOTKEY"){const M=a?o:Math.cos(n)*Math.max(4.5,h),g=a?r:Math.sin(n)*Math.max(4.5,h),x=Math.hypot(M,g);if(x>=et.MIN_CURSOR_AIM_DIST){const y=Math.min(et.MAX_CURSOR_AIM_DIST,x),_=y/x;return e.targetX=M*_,e.targetZ=g*_,e.targetDist=y,e.aimAngleRad=Math.atan2(e.targetZ,e.targetX),e.usedCursorAim=!0,e}}let d=-1/0,f=0,v=0,u=!1;const p=5.5*5.5;for(let M=0;M<l.length;M++){const g=l[M];if(g.hp<=0||g.emergenceTimer>0)continue;const x=Math.hypot(g.x,g.z);if(x>25.5)continue;let y=g.isBoss?9.5:g.isAbyssalPylon?4.2:g.role==="ARTILLERY"||g.role==="SUPPORT"?5.8:g.isElite?5:2.2;if(y+=Math.max(0,(21-x)*.24),x>.2){const w=Math.abs(Wn(Math.atan2(g.z,g.x)-n));y+=Math.max(0,1.4*(1-w/Math.PI))}let _=g.x*1.5,A=g.z*1.5,C=1.5;for(let w=0;w<l.length;w++){if(w===M)continue;const R=l[w];if(R.hp<=0||R.emergenceTimer>0)continue;const I=R.x-g.x,T=R.z-g.z;if(I*I+T*T<=p){const P=R.isBoss?2.4:R.isElite?1.6:1;y+=1.85*P,_+=R.x*P,A+=R.z*P,C+=P}}y>d&&(d=y,f=_/C,v=A/C,u=!0)}if(!u&&c){let M=1/0;for(let g=0;g<c.length;g++){const x=c[g];if(x.isPlayerOwned)continue;const y=Math.hypot(x.x,x.z);y>=1.5&&y<=21&&y<M&&(M=y,f=x.x,v=x.z,u=!0)}}if(u){const M=Math.hypot(f,v);if(M>.25){const g=Math.min(et.MAX_CURSOR_AIM_DIST,Math.max(2.6,M)),x=g/M;return e.targetX=f*x,e.targetZ=v*x,e.targetDist=g,e.aimAngleRad=Math.atan2(e.targetZ,e.targetX),e.usedCursorAim=!1,e}}const S=et.DEFAULT_FALLBACK_AIM_DIST;return e.targetX=Math.cos(n)*S,e.targetZ=Math.sin(n)*S,e.targetDist=S,e.aimAngleRad=n,e.usedCursorAim=!1,e}function Ur(m,e,t,i,s,a,o=et.TSUNAMI_CONE_HALF_ANGLE_RAD){const r=Math.hypot(m,e),n=1.65,h=r>.05?Math.atan2(e,m):a,l=Math.abs(Wn(h-a))<=o,c=l?Math.max(i,s):i,d=t>=1?c+.35:n+(c-n)*t;return{hit:r<=d,inDirectionalBreakerCone:l}}const Rs={x:0,z:0},gi=Array.from({length:32},()=>({key:"",mod:null,x:0,z:0,distFromBeacon:0,angleFromBeacon:0,coolAndReady:!1}));function Ks(m,e,t,i,s,a){const o=Math.cos(s),r=Math.sin(s),n=m-t,h=e-i,l=n*o+h*r;return l<=.25||l>a?1/0:Math.max(0,n*n+h*h-l*l)}function Wr(m,e){e.length=0;const t=Math.max(0,Math.min(3,(m.level??1)-1)),i=zt[m.type]?.splitAnglesDegByLevel[t];if(!i||i.length===0)return e.push(m.rotationRad),1;for(let s=0;s<i.length;s++)e.push(m.rotationRad+i[s]*Math.PI/180);return e.length}const Vr=[],Xr=[];function qd(m,e={angleRad:null,lockedEnemyId:null,routedViaPrismKey:null,interceptingProjectile:!1}){const{enemies:t,projectiles:i,geysers:s,modulesMap:a,islandsMap:o}=m;if(i&&i.length>0){let u=-1/0,p=0,S=!1;for(let M=0;M<i.length;M++){const g=i[M];if(g.isPlayerOwned)continue;const x=Math.hypot(g.x,g.z),y=g.kind==="BOSS_METEOR"||g.kind==="SPECTRAL_FIRESHIP"?15.5:g.kind==="ABYSSAL_TORPEDO"?14:11.2;if(x<1.2||x>y)continue;const A=(g.kind==="BOSS_METEOR"?24:g.kind==="SPECTRAL_FIRESHIP"?20:g.kind==="ABYSSAL_TORPEDO"?18:13)-x+g.beamBurnTimer*12;A>u&&(u=A,p=Math.atan2(g.z,g.x),S=!0)}if(S)return e.angleRad=p,e.lockedEnemyId=m.lockedEnemyId,e.routedViaPrismKey=null,e.interceptingProjectile=!0,e}let r=null,n=1/0,h=1/0;const l=(u,p)=>{const S=u.isBoss?2.2:u.role==="ARTILLERY"||u.role==="SUPPORT"?2.4:u.isElite?1.35:0;return p-S};if(m.lockedEnemyId!==null)for(let u=0;u<t.length;u++){const p=t[u];if(p.id===m.lockedEnemyId){if(p.hp>0&&!p.isAbyssalPylon&&p.emergenceTimer<=0){r=p;const S=Math.hypot(p.x,p.z);n=l(p,S)}break}}let c=null,d=1/0;for(let u=0;u<t.length;u++){const p=t[u];if(p.hp<=0||p.isAbyssalPylon||p.emergenceTimer>0)continue;const S=Math.hypot(p.x,p.z);S<h&&(h=S);const M=l(p,S);M<d&&(d=M,c=p)}if(s&&h>7)for(let u=0;u<s.length;u++){const p=s[u];if(!p.active||p.detonated)continue;let S=0;for(let M=0;M<t.length;M++){const g=t[M];if(g.hp<=0||g.emergenceTimer>0)continue;const x=g.x-p.x,y=g.z-p.z;x*x+y*y<=7.2*7.2&&S++}if(S>=1)return e.angleRad=Math.atan2(p.z,p.x),e.lockedEnemyId=r?r.id:c?c.id:null,e.routedViaPrismKey=null,e.interceptingProjectile=!1,e}const f=r&&c&&d+1.35>=n?r:c;if(!f)return e.angleRad=null,e.lockedEnemyId=null,e.routedViaPrismKey=null,e.interceptingProjectile=!1,e;const v=Math.atan2(f.z,f.x);if(a&&a.size>0){let u=0;for(const[y,_]of a.entries()){if(u>=gi.length)break;if(o?.get(y)?.ruined)continue;de(_.q,_.r,Rs);const C=Math.hypot(Rs.x,Rs.z);if(C<.8)continue;const w=(_.prismOverheatTimer??0)>0,R=(_.cocoonTimer??0)>0,I=Math.max(_.prismHeat01??0,(_.prismEnergizedSec??0)/Math.max(1,Mh.OVERHEAT_BASE_SEC));if(R&&h>6.8)return e.angleRad=Math.atan2(Rs.z,Rs.x),e.lockedEnemyId=f.id,e.routedViaPrismKey=y,e.interceptingProjectile=!1,e;const T=gi[u++];T.key=y,T.mod=_,T.x=Rs.x,T.z=Rs.z,T.distFromBeacon=C,T.angleFromBeacon=Math.atan2(T.z,T.x),T.coolAndReady=!w&&!R&&I<.86}const p=Ca.MODULE_HIT_RADIUS*Ca.MODULE_HIT_RADIUS,S=2.35*2.35;let M=null,g=v,x=-1/0;for(let y=0;y<u;y++){const _=gi[y];if(!_.coolAndReady)continue;let A=!1;for(let T=0;T<u;T++){if(T===y)continue;const E=gi[T];if(!(E.distFromBeacon>=_.distFromBeacon-.1)&&Ks(E.x,E.z,0,0,_.angleFromBeacon,_.distFromBeacon)<=p){A=!0;break}}if(A)continue;let C=0,w=!1,R=0;const I=Wr(_.mod,Vr);for(let T=0;T<I;T++){const E=Vr[T];let P=null,B=26;for(let H=0;H<u;H++){if(H===y)continue;const L=gi[H];if(!L.coolAndReady)continue;const F=L.x-_.x,O=L.z-_.z,q=Math.hypot(F,O);q<B&&Ks(L.x,L.z,_.x,_.z,E,B)<=p&&(B=q,P=L)}Ks(f.x,f.z,_.x,_.z,E,B)<=S&&(w=!0,C+=10+_.mod.level*2);for(let H=0;H<t.length;H++){const L=t[H];L.hp<=0||L.emergenceTimer>0||Ks(L.x,L.z,_.x,_.z,E,B)<=S&&R++}if(P){const H=Wr(P.mod,Xr);for(let L=0;L<H;L++){const F=Xr[L];Ks(f.x,f.z,P.x,P.z,F,28)<=S&&(w=!0,C+=16+(_.mod.level+P.mod.level)*2);for(let O=0;O<t.length;O++){const q=t[O];q.hp<=0||q.emergenceTimer>0||Ks(q.x,q.z,P.x,P.z,F,28)<=S&&R++}}}}if(w||R>=2&&h>5.8){const T=C+R*3.5;T>x&&(x=T,M=_.key,g=_.angleFromBeacon)}}if(M!==null)return e.angleRad=g,e.lockedEnemyId=f.id,e.routedViaPrismKey=M,e.interceptingProjectile=!1,e}return e.angleRad=v,e.lockedEnemyId=f.id,e.routedViaPrismKey=null,e.interceptingProjectile=!1,e}const Ut={DAY:{nightMix:0,eclipseMix:0,sunDirX:.62,sunDirY:.68,sunDirZ:.39,sunDistance:36,sunIntensity:2.38,sunColorHex:"#fff4d2",hemiSkyHex:"#7dd3fc",hemiGroundHex:"#06203a",hemiIntensity:1.18,beaconLightIntensity:2.35,beaconLightDistance:26,exposure:1.11,fogDensityMultiplier:.82,windGust:.18,cloudShadowStrength:.05,cloudDriftSpeed:.18,cottageWindowHdr:.42,combatDesaturation:0},SUNSET:{nightMix:.34,eclipseMix:0,sunDirX:.76,sunDirY:.38,sunDirZ:.52,sunDistance:40,sunIntensity:2.24,sunColorHex:"#fcd34d",hemiSkyHex:"#60a5fa",hemiGroundHex:"#071d38",hemiIntensity:1.12,beaconLightIntensity:3.25,beaconLightDistance:30,exposure:1.11,fogDensityMultiplier:.86,windGust:.34,cloudShadowStrength:.03,cloudDriftSpeed:.24,cottageWindowHdr:1.32,combatDesaturation:0},STORM_NIGHT:{nightMix:1,eclipseMix:0,sunDirX:.72,sunDirY:.4,sunDirZ:.56,sunDistance:36,sunIntensity:1.66,sunColorHex:"#e0f2fe",hemiSkyHex:"#67e8f9",hemiGroundHex:"#0c2746",hemiIntensity:1.32,beaconLightIntensity:4.55,beaconLightDistance:36,exposure:1.13,fogDensityMultiplier:.88,windGust:.74,cloudShadowStrength:0,cloudDriftSpeed:.42,cottageWindowHdr:1.54,combatDesaturation:0},BOSS_ECLIPSE:{nightMix:.94,eclipseMix:1,sunDirX:.72,sunDirY:.4,sunDirZ:.56,sunDistance:38,sunIntensity:1.46,sunColorHex:"#ffe4e6",hemiSkyHex:"#a855f7",hemiGroundHex:"#121633",hemiIntensity:1.16,beaconLightIntensity:4.3,beaconLightDistance:36,exposure:1.08,fogDensityMultiplier:.96,windGust:.96,cloudShadowStrength:0,cloudDriftSpeed:.58,cottageWindowHdr:1.36,combatDesaturation:0}};function Rt(m,e,t,i){m.r=Me(m.r,e.r,t,i),m.g=Me(m.g,e.g,t,i),m.b=Me(m.b,e.b,t,i)}function Zd(m,e,t="STARRY_CALM"){return m==="NIGHT_SIEGE"||m==="SECOND_CHANCE_REVIVE"||m==="GAME_OVER"?e||t==="BLOOD_ECLIPSE"?"BOSS_ECLIPSE":"STORM_NIGHT":m==="OPTICS_SETUP"?"SUNSET":m==="COLD_OPEN"?"STORM_NIGHT":"DAY"}class Kd{targetPhase="DAY";regionId="SUNLIT_SHALLOWS";actNumber=1;weather="STARRY_CALM";bossPhase2TintHex=null;reduceFlashes=!1;nightMix=0;eclipseMix=0;sunIntensity=Ut.DAY.sunIntensity;sunDistance=Ut.DAY.sunDistance;hemiIntensity=Ut.DAY.hemiIntensity;beaconIntensity=Ut.DAY.beaconLightIntensity;beaconDistance=Ut.DAY.beaconLightDistance;exposure=Ut.DAY.exposure;fogDensity=.0085;windGust=Ut.DAY.windGust;windAngleRad=.58;cloudShadowStrength=Ut.DAY.cloudShadowStrength;cottageWindowHdr=Ut.DAY.cottageWindowHdr;environmentDesaturation=0;cloudShadowOffset=new K(0,0);horizonLightningGlow=0;horizonLightningAzimuthRad=1.1;curSunDir=new J(.64,.68,.36).normalize();targetSunDir=new J;shadowForward=new J;shadowRight=new J;shadowUp=new J;shadowRefUp=new J;shadowAnchorScratch=new J;shadowSnappedTarget=new J;curSunCol=new G("#fef3c7");targetSunCol=new G;curHemiSkyCol=new G("#bae6fd");targetHemiSkyCol=new G;curHemiGroundCol=new G("#062038");targetHemiGroundCol=new G;curFogCol=new G("#05192e");targetFogCol=new G;curDayDeep=new G("#062c49");targetDayDeep=new G;curDayShallow=new G("#0ea5b7");targetDayShallow=new G;curNightDeep=new G("#030d1e");targetNightDeep=new G;curNightShallow=new G("#0b5e78");targetNightShallow=new G;curPlankton=new G("#22d3ee");targetPlankton=new G;curFoam=new G("#f0fdfa");targetFoam=new G;curAuroraPrimary=new G("#2dd4bf");targetAuroraPrimary=new G;curAuroraSecondary=new G("#818cf8");targetAuroraSecondary=new G;scratchTint=new G;snapshotOut;constructor(){this.snapshotOut={phase:this.targetPhase,regionId:this.regionId,actNumber:this.actNumber,nightMix:0,eclipseMix:0,fogDensity:this.fogDensity,windGust:this.windGust,windAngleRad:this.windAngleRad,horizonLightningGlow:0,horizonLightningAzimuthRad:this.horizonLightningAzimuthRad,cloudShadowOffset:this.cloudShadowOffset,cloudShadowStrength:this.cloudShadowStrength,cottageWindowHdrIntensity:this.cottageWindowHdr,environmentDesaturation:0,worldEvolution:ar.ACT_I.worldEvolution}}setPhase(e,t=!1){this.targetPhase=e,t&&this.snapToTargets()}getPhase(){return this.targetPhase}setRegion(e,t=!1){this.regionId=e,t&&this.snapToTargets()}getRegion(){return this.regionId}setWaveAndAct(e){const t=yh(Math.max(1,Math.floor(e)));this.actNumber=t.actNumber}setActNumber(e){this.actNumber=e}setWeather(e){this.weather=e}setBossPhase2SkyTint(e){this.bossPhase2TintHex=e}setReduceFlashes(e){this.reduceFlashes=e,this.reduceFlashes&&(this.horizonLightningGlow=0)}isReduceFlashesEnabled(){return this.reduceFlashes}getWorldEvolution(){const e=this.actNumber===1?"ACT_I":this.actNumber===2?"ACT_II":this.actNumber===3?"ACT_III":"ACT_IV";return ar[e].worldEvolution}computeTargetColorsAndScalars(){const e=Ut[this.targetPhase],i=(Ws[this.regionId]??Ws.SUNLIT_SHALLOWS).palette,s=or[this.weather]??or.STARRY_CALM,a=this.getWorldEvolution();this.targetDayDeep.set(i.dayDeepHex),this.targetDayShallow.set(i.dayShallowHex),this.targetNightDeep.set(i.nightDeepHex),this.targetNightShallow.set(i.nightShallowHex),this.targetPlankton.set(i.planktonHex),this.targetFoam.set(i.foamHex),e.combatDesaturation>0&&(this.regionId==="SUNLIT_SHALLOWS"?(this.scratchTint.set("#0b5e78"),this.targetNightShallow.lerp(this.scratchTint,Math.min(.45,e.combatDesaturation*1.8))):this.regionId==="FROSTFANG_FJORD"&&(this.scratchTint.set("#075985"),this.targetNightShallow.lerp(this.scratchTint,Math.min(.24,e.combatDesaturation*.95)))),a.distantHorizonBeaconsLit&&(this.scratchTint.set("#fde68a"),this.targetDayShallow.lerp(this.scratchTint,.12)),this.targetAuroraPrimary.set(i.auroraPrimaryHex),this.targetAuroraSecondary.set(i.auroraSecondaryHex),this.scratchTint.set(s.auroraPrimaryHex),this.targetAuroraPrimary.lerp(this.scratchTint,.42),this.scratchTint.set(s.auroraSecondaryHex),this.targetAuroraSecondary.lerp(this.scratchTint,.42),this.targetPhase==="BOSS_ECLIPSE"&&(this.scratchTint.set(this.bossPhase2TintHex??"#be123c"),this.targetAuroraPrimary.lerp(this.scratchTint,this.bossPhase2TintHex?.72:.48)),this.targetSunDir.set(e.sunDirX,e.sunDirY,e.sunDirZ).normalize(),this.targetSunCol.set(e.sunColorHex),this.regionId==="FROSTFANG_FJORD"?(this.scratchTint.set("#bae6fd"),this.targetSunCol.lerp(this.scratchTint,.22)):this.regionId==="OBSIDIAN_CALDERA"?(this.scratchTint.set("#fda4af"),this.targetSunCol.lerp(this.scratchTint,.26)):this.regionId==="ASTRAL_HORIZON"&&(this.scratchTint.set("#e9d5ff"),this.targetSunCol.lerp(this.scratchTint,.22)),this.bossPhase2TintHex&&this.targetPhase==="BOSS_ECLIPSE"&&(this.scratchTint.set(this.bossPhase2TintHex),this.targetSunCol.lerp(this.scratchTint,.45)),this.targetHemiSkyCol.set(e.hemiSkyHex),this.scratchTint.set(i.skyHorizonHex),this.targetHemiSkyCol.lerp(this.scratchTint,.28),this.targetHemiGroundCol.set(e.hemiGroundHex),this.scratchTint.set(i.nightDeepHex),this.targetHemiGroundCol.lerp(this.scratchTint,.4),this.targetFogCol.copy(this.targetDayDeep),this.scratchTint.set(i.skyZenithHex),this.targetFogCol.lerp(this.scratchTint,.38),this.scratchTint.copy(this.targetNightDeep).lerp(this.targetNightShallow,.14),this.targetFogCol.lerp(this.scratchTint,e.nightMix),this.targetPhase==="SUNSET"?(this.scratchTint.set(this.regionId==="OBSIDIAN_CALDERA"?"#1c0b1e":this.regionId==="ASTRAL_HORIZON"?"#120a2a":"#0a1f3d"),this.targetFogCol.lerp(this.scratchTint,.28)):this.targetPhase==="BOSS_ECLIPSE"&&(this.scratchTint.set("#12061e"),this.targetFogCol.lerp(this.scratchTint,.36));const r=(i.fogDensity+s.fogDensity)*.5*e.fogDensityMultiplier,n=this.weather==="MAGNETIC_TEMPEST"?.18:0,h=Math.min(1.25,e.windGust+n),l=this.regionId==="FROSTFANG_FJORD"?-.45:this.regionId==="OBSIDIAN_CALDERA"?1.15:.58;return{targetFogDensity:r,targetGust:h,targetWindAngle:l,profile:e}}snapToTargets(){const{targetFogDensity:e,targetGust:t,targetWindAngle:i,profile:s}=this.computeTargetColorsAndScalars();this.nightMix=s.nightMix,this.eclipseMix=s.eclipseMix,this.sunIntensity=s.sunIntensity,this.sunDistance=s.sunDistance,this.hemiIntensity=s.hemiIntensity,this.beaconIntensity=s.beaconLightIntensity,this.beaconDistance=s.beaconLightDistance,this.exposure=s.exposure,this.fogDensity=e,this.windGust=t,this.windAngleRad=i,this.cloudShadowStrength=s.cloudShadowStrength,this.cottageWindowHdr=s.cottageWindowHdr,this.environmentDesaturation=s.combatDesaturation,this.curSunDir.copy(this.targetSunDir),this.curSunCol.copy(this.targetSunCol),this.curHemiSkyCol.copy(this.targetHemiSkyCol),this.curHemiGroundCol.copy(this.targetHemiGroundCol),this.curFogCol.copy(this.targetFogCol),this.curDayDeep.copy(this.targetDayDeep),this.curDayShallow.copy(this.targetDayShallow),this.curNightDeep.copy(this.targetNightDeep),this.curNightShallow.copy(this.targetNightShallow),this.curPlankton.copy(this.targetPlankton),this.curFoam.copy(this.targetFoam),this.curAuroraPrimary.copy(this.targetAuroraPrimary),this.curAuroraSecondary.copy(this.targetAuroraSecondary)}stepHorizonLightning(e){this.horizonLightningGlow=0}update(e,t){const i=di(e);this.stepHorizonLightning(i);const{targetFogDensity:s,targetGust:a,targetWindAngle:o,profile:r}=this.computeTargetColorsAndScalars(),n=2.15;this.nightMix=Me(this.nightMix,r.nightMix,n,i),this.eclipseMix=Me(this.eclipseMix,r.eclipseMix,n,i),this.sunIntensity=Me(this.sunIntensity,r.sunIntensity,n,i),this.sunDistance=Me(this.sunDistance,r.sunDistance,n,i),this.hemiIntensity=Me(this.hemiIntensity,r.hemiIntensity,n,i),this.beaconIntensity=Me(this.beaconIntensity,r.beaconLightIntensity,n,i),this.beaconDistance=Me(this.beaconDistance,r.beaconLightDistance,n,i),this.exposure=Me(this.exposure,r.exposure,n,i),this.fogDensity=Me(this.fogDensity,s,n,i),this.windGust=Me(this.windGust,a,2.6,i),this.windAngleRad=Me(this.windAngleRad,o,1.5,i),this.cloudShadowStrength=Me(this.cloudShadowStrength,r.cloudShadowStrength,n,i),this.cottageWindowHdr=Me(this.cottageWindowHdr,r.cottageWindowHdr,2.8,i),this.environmentDesaturation=Me(this.environmentDesaturation,r.combatDesaturation,n,i),this.curSunDir.x=Me(this.curSunDir.x,this.targetSunDir.x,n,i),this.curSunDir.y=Me(this.curSunDir.y,this.targetSunDir.y,n,i),this.curSunDir.z=Me(this.curSunDir.z,this.targetSunDir.z,n,i),this.curSunDir.lengthSq()>1e-6?this.curSunDir.normalize():this.curSunDir.set(.64,.68,.36).normalize(),this.curSunDir.distanceToSquared(this.targetSunDir)<1e-6&&this.curSunDir.copy(this.targetSunDir),Math.abs(this.sunDistance-r.sunDistance)<.001&&(this.sunDistance=r.sunDistance),Math.abs(this.exposure-r.exposure)<1e-4&&(this.exposure=r.exposure),Rt(this.curSunCol,this.targetSunCol,n,i),Rt(this.curHemiSkyCol,this.targetHemiSkyCol,n,i),Rt(this.curHemiGroundCol,this.targetHemiGroundCol,n,i),Rt(this.curFogCol,this.targetFogCol,n,i),Rt(this.curDayDeep,this.targetDayDeep,n,i),Rt(this.curDayShallow,this.targetDayShallow,n,i),Rt(this.curNightDeep,this.targetNightDeep,n,i),Rt(this.curNightShallow,this.targetNightShallow,n,i),Rt(this.curPlankton,this.targetPlankton,n,i),Rt(this.curFoam,this.targetFoam,n,i),Rt(this.curAuroraPrimary,this.targetAuroraPrimary,n,i),Rt(this.curAuroraSecondary,this.targetAuroraSecondary,n,i);const h=r.cloudDriftSpeed*i;return this.cloudShadowOffset.x=(this.cloudShadowOffset.x+Math.cos(this.windAngleRad)*h)%1e3,this.cloudShadowOffset.y=(this.cloudShadowOffset.y+Math.sin(this.windAngleRad)*h)%1e3,t&&this.applyToScene(t),this.snapshotOut.phase=this.targetPhase,this.snapshotOut.regionId=this.regionId,this.snapshotOut.actNumber=this.actNumber,this.snapshotOut.nightMix=this.nightMix,this.snapshotOut.eclipseMix=this.eclipseMix,this.snapshotOut.fogDensity=this.fogDensity,this.snapshotOut.windGust=this.windGust,this.snapshotOut.windAngleRad=this.windAngleRad,this.snapshotOut.horizonLightningGlow=this.horizonLightningGlow,this.snapshotOut.horizonLightningAzimuthRad=this.horizonLightningAzimuthRad,this.snapshotOut.cloudShadowStrength=this.cloudShadowStrength,this.snapshotOut.cottageWindowHdrIntensity=this.cottageWindowHdr,this.snapshotOut.environmentDesaturation=this.environmentDesaturation,this.snapshotOut.worldEvolution=this.getWorldEvolution(),this.snapshotOut}applyToScene(e){if(e.sunLight){const t=e.sunLight;t.color.copy(this.curSunCol),t.intensity=this.sunIntensity,t.shadow.bias=-4e-4,t.shadow.normalBias=.035,this.shadowForward.copy(this.curSunDir),this.shadowForward.lengthSq()<=1e-6?this.shadowForward.set(.64,.68,.36).normalize():this.shadowForward.normalize();const i=1/512;this.shadowForward.set(Math.round(this.shadowForward.x/i)*i,Math.round(this.shadowForward.y/i)*i,Math.round(this.shadowForward.z/i)*i),this.shadowForward.lengthSq()<=1e-6&&this.shadowForward.set(.64,.68,.36),this.shadowForward.normalize(),Math.abs(this.shadowForward.y)>.98?this.shadowRefUp.set(0,0,1):this.shadowRefUp.set(0,1,0),this.shadowRight.crossVectors(this.shadowRefUp,this.shadowForward).normalize(),this.shadowUp.crossVectors(this.shadowForward,this.shadowRight).normalize();const s=t.shadow.camera,a=s.zoom>0?s.zoom:1,o=Math.max(.1,(s.right-s.left)/a),r=Math.max(.1,(s.top-s.bottom)/a),n=Math.max(1,t.shadow.mapSize.x||1024),h=Math.max(1,t.shadow.mapSize.y||1024),l=o/n,c=r/h;e.shadowFocusTarget?this.shadowAnchorScratch.set(Math.max(-28,Math.min(28,e.shadowFocusTarget.x)),0,Math.max(-28,Math.min(28,e.shadowFocusTarget.z))):this.shadowAnchorScratch.set(0,0,0);const d=Math.round(this.shadowAnchorScratch.dot(this.shadowRight)/l)*l,f=Math.round(this.shadowAnchorScratch.dot(this.shadowUp)/c)*c,v=Math.round(this.shadowAnchorScratch.dot(this.shadowForward)/l)*l,u=Math.round(this.sunDistance/l)*l;this.shadowSnappedTarget.set(0,0,0).addScaledVector(this.shadowRight,d).addScaledVector(this.shadowUp,f).addScaledVector(this.shadowForward,v),t.target.position.copy(this.shadowSnappedTarget),t.target.updateMatrixWorld(),t.position.copy(this.shadowSnappedTarget).addScaledVector(this.shadowForward,u)}e.hemiLight&&(e.hemiLight.color.copy(this.curHemiSkyCol),e.hemiLight.groundColor.copy(this.curHemiGroundCol),e.hemiLight.intensity=this.hemiIntensity),e.beaconPointLight&&(e.beaconPointLight.intensity=this.beaconIntensity,e.beaconPointLight.distance=this.beaconDistance),e.fog&&(e.fog.color.copy(this.curFogCol),e.fog.density=this.fogDensity),e.renderer&&(e.renderer.toneMappingExposure=this.exposure),e.oceanUniforms&&(e.oceanUniforms.uNightMix.value=this.nightMix,e.oceanUniforms.uSunDir.value.copy(this.curSunDir),e.oceanUniforms.uDayDeep.value.copy(this.curDayDeep),e.oceanUniforms.uDayShallow.value.copy(this.curDayShallow),e.oceanUniforms.uNightDeep.value.copy(this.curNightDeep),e.oceanUniforms.uNightShallow.value.copy(this.curNightShallow),e.oceanUniforms.uPlanktonColor.value.copy(this.curPlankton),e.oceanUniforms.uFoamColor.value.copy(this.curFoam)),e.skyUniforms&&(e.skyUniforms.uNightMix.value=this.nightMix,e.skyUniforms.uSunDir.value.copy(this.curSunDir),e.skyUniforms.uAuroraPrimary.value.copy(this.curAuroraPrimary),e.skyUniforms.uAuroraSecondary.value.copy(this.curAuroraSecondary)),e.windUniforms&&(e.windUniforms.uWindGust.value=this.windGust,e.windUniforms.uWindDir.value.set(Math.cos(this.windAngleRad),Math.sin(this.windAngleRad)))}}const Pt=96,jd={FIRE_SOOT:{dark:[.055,.045,.048],glow:[1.95,.72,.14]},PLASMA_SOOT:{dark:[.06,.035,.09],glow:[1.55,.34,1.95]},FROST_MIST:{dark:[.16,.34,.48],glow:[.58,1.48,1.95]},DAWN_STORM:{dark:[.06,.075,.12],glow:[2.15,1.48,.42]},STEAM_GEYSER:{dark:[.14,.16,.2],glow:[1.45,.86,.48]}},Yr=new J,qr=new zi,Zr=new zi,Kr=new J,jr=new Y,Qd=new J(0,0,1);class $d{mesh;geometry;material;stateArr=new Float32Array(Pt*4);darkArr=new Float32Array(Pt*3);glowArr=new Float32Array(Pt*3);stateAttr;darkAttr;glowAttr;slots=[];nextSlot=0;activeCount=0;peakCount=0;unregisterTelemetry;constructor(){this.geometry=new $e(1,1),this.stateAttr=new we(this.stateArr,4),this.stateAttr.setUsage(te),this.darkAttr=new we(this.darkArr,3),this.darkAttr.setUsage(te),this.glowAttr=new we(this.glowArr,3),this.glowAttr.setUsage(te),this.geometry.setAttribute("aPlumeState",this.stateAttr),this.geometry.setAttribute("aDarkColor",this.darkAttr),this.geometry.setAttribute("aGlowColor",this.glowAttr),this.material=new ve({uniforms:{uTime:{value:0}},vertexShader:`
        attribute vec4 aPlumeState;
        attribute vec3 aDarkColor;
        attribute vec3 aGlowColor;
        varying vec2 vUv;
        varying vec4 vState;
        varying vec3 vDarkColor;
        varying vec3 vGlowColor;
        void main() {
          vUv = uv;
          vState = aPlumeState;
          vDarkColor = aDarkColor;
          vGlowColor = aGlowColor;
          vec4 localPos = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            localPos = instanceMatrix * localPos;
          #endif
          gl_Position = projectionMatrix * modelViewMatrix * localPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying vec4 vState;
        varying vec3 vDarkColor;
        varying vec3 vGlowColor;

        float hash21(vec2 p) {
          p = mod(p, 289.0);
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm3(vec2 p) {
          float v = 0.0;
          float a = 0.54;
          for (int i = 0; i < 3; i++) {
            v += a * vnoise(p);
            p = p * 2.04 + vec2(3.1, 1.7);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          float age = vState.x;
          float heat = vState.y;
          float maxOp = vState.z;
          float seed = vState.w;
          if (maxOp <= 0.005 || age >= 1.0) discard;

          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;

          // Billowing domain-warped cumulus silhouette (ZERO hard circular sticker edges!)
          vec2 np = p * 2.15 + vec2(seed * 7.3, -age * 1.45 + seed * 3.1);
          float warp = fbm3(np + vec2(uTime * 0.35, -uTime * 0.25));
          float cloud = fbm3(np * 1.35 + vec2(warp * 1.35, -warp * 0.95));

          // Eroding wispy smoke edge as the cloud ages and dissipates
          float radialMask = smoothstep(1.0, 0.14, r + (cloud - 0.5) * 0.52 + age * 0.26);
          float puffDensity = smoothstep(0.18, 0.78, radialMask * (0.55 + cloud * 0.85));
          if (puffDensity <= 0.015) discard;

          // Internal Blackbody core illumination (bright molten heart inside dark charcoal billows!)
          float coreMask = smoothstep(0.76, 0.05, r + (cloud - 0.52) * 0.38);
          float thermal = clamp(coreMask * heat * (0.55 + warp * 0.75), 0.0, 1.5);
          // White-hot center -> molten glow tint -> dark soot rim
          vec3 blackbody = mix(vGlowColor * 0.52, vGlowColor * 1.45, smoothstep(0.12, 0.65, thermal));
          blackbody = mix(blackbody, vec3(2.4, 2.25, 1.95), smoothstep(0.72, 1.25, thermal));

          // Subtle top-down ambient rim so dark smoke reads as 3D volume against dark water
          float topRim = smoothstep(-0.4, 0.85, p.y) * cloud * 0.14;
          vec3 smokeBase = vDarkColor * (0.75 + cloud * 0.65) + vec3(topRim * 0.45, topRim * 0.58, topRim * 0.78);
          vec3 finalCol = mix(smokeBase, blackbody, clamp(thermal * 0.92, 0.0, 1.0));

          float env = smoothstep(0.0, 0.14, age) * pow(1.0 - age, 1.35);
          float alpha = clamp(puffDensity * env * maxOp, 0.0, 0.92);
          if (alpha <= 0.01) discard;

          gl_FragColor = vec4(finalCol, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:as}),this.mesh=new ee(this.geometry,this.material,Pt),this.mesh.name="BlackbodySmokePool",this.mesh.instanceMatrix.setUsage(te),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0,this.mesh.visible=!1;for(let e=0;e<Pt;e++)this.slots.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,startScale:1,endScale:3,ageSec:0,durationSec:1.2,initialHeat:.9,maxOpacity:.7,drag:1.8,spinSpeed:.6,spinAngle:0,seed:e*3.17,darkR:.05,darkG:.04,darkB:.05,glowR:1.9,glowG:.7,glowB:.15});this.unregisterTelemetry=Gi({name:"vfx_blackbody_smoke",getStats:()=>({name:"vfx_blackbody_smoke",activeCount:this.activeCount,freeCount:Math.max(0,Pt-this.activeCount),capacity:Pt,peakActive:this.peakCount,expansionCount:0})})}spawnPlume(e){let t=this.slots[this.nextSlot%Pt];for(let s=0;s<Pt;s++)if(!this.slots[s].active){t=this.slots[s];break}this.nextSlot=(this.nextSlot+1)%Pt;const i=jd[e.style??"FIRE_SOOT"];t.active=!0,t.x=e.x,t.y=e.y,t.z=e.z,t.vx=e.vx??0,t.vy=e.vy??.65,t.vz=e.vz??0,t.startScale=e.startScale??1.1,t.endScale=e.endScale??3.2,t.ageSec=0,t.durationSec=Math.max(.25,e.durationSec??1.25),t.initialHeat=e.initialHeat??.92,t.maxOpacity=e.maxOpacity??.72,t.drag=e.drag??1.75,t.spinAngle=this.nextSlot*1.91%(Math.PI*2),t.spinSpeed=(this.nextSlot%2===0?1:-1)*(.35+this.nextSlot%5*.14),t.seed=(this.nextSlot*7.31+Math.abs(e.x*2.1+e.z))%97,t.darkR=i.dark[0],t.darkG=i.dark[1],t.darkB=i.dark[2],t.glowR=i.glow[0],t.glowG=i.glow[1],t.glowB=i.glow[2]}spawnRingBurst(e,t,i,s,a,o,r,n){const h=Math.max(1,Math.min(20,s));for(let l=0;l<h;l++){const c=l/h*Math.PI*2+l%3*.19,d=Math.cos(c),f=Math.sin(c),v=a*(.78+l*7%5*.11),u=o*(.76+l*11%7*.08);this.spawnPlume({x:e+d*v,y:t+l*5%4*.22,z:i+f*v,vx:d*u,vy:(n?.upwardSpeed??1.15)*(.75+l*3%5*.12),vz:f*u,startScale:(n?.startScale??1.45)*(.85+l%3*.14),endScale:(n?.endScale??4.2)*(.85+(l+1)%3*.14),durationSec:(n?.durationSec??1.35)*(.88+l%4*.09),initialHeat:n?.initialHeat??1,maxOpacity:n?.maxOpacity??.74,style:r})}}update(e,t,i){this.material.uniforms.uTime.value=t;let s=0;for(let a=0;a<Pt;a++){const o=this.slots[a];if(!o.active)continue;if(o.ageSec+=e,o.ageSec>=o.durationSec){o.active=!1;continue}const r=Math.exp(-o.drag*e);o.vx*=r,o.vz*=r,o.vy*=Math.exp(-o.drag*.45*e),o.x+=o.vx*e,o.y=Math.max(.28,o.y+o.vy*e),o.z+=o.vz*e,o.spinAngle+=o.spinSpeed*e;const n=o.ageSec/o.durationSec,h=1-Math.pow(1-n,2.2),l=o.startScale+(o.endScale-o.startScale)*h,c=o.initialHeat*Math.pow(1-n,2.15);Yr.set(o.x,o.y,o.z),Zr.setFromAxisAngle(Qd,o.spinAngle),qr.copy(i.quaternion).multiply(Zr),Kr.set(l,l,l),jr.compose(Yr,qr,Kr),this.mesh.setMatrixAt(s,jr);const d=s*4;this.stateArr[d]=n,this.stateArr[d+1]=c,this.stateArr[d+2]=o.maxOpacity,this.stateArr[d+3]=o.seed;const f=s*3;this.darkArr[f]=o.darkR,this.darkArr[f+1]=o.darkG,this.darkArr[f+2]=o.darkB,this.glowArr[f]=o.glowR,this.glowArr[f+1]=o.glowG,this.glowArr[f+2]=o.glowB,s++}this.activeCount=s,s>this.peakCount&&(this.peakCount=s),this.mesh.count=s,this.mesh.visible=s>0,s>0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.stateAttr.needsUpdate=!0,this.darkAttr.needsUpdate=!0,this.glowAttr.needsUpdate=!0)}clearAll(){for(let e=0;e<Pt;e++)this.slots[e].active=!1;this.activeCount=0,this.mesh.count=0,this.mesh.visible=!1}getWarmupMaterials(){return[this.material]}dispose(){this.unregisterTelemetry(),this.geometry.dispose(),this.material.dispose()}}const Jt=36,nt=18,Gl=3,ct=6,Jd=nt+Gl*ct,eu=2,tu=4,Fl=6,Qo=Jt*Jd*eu,Qi=Qo*tu,su=Qo*Fl,$i=new G,ot=new J,Et=new J,ms=new J,Ul=new J(0,1,0),Wl=new J(1,0,0),Ji=new Float32Array(nt+1),ea=new Float32Array(nt+1),ta=new Float32Array(nt+1),so=new Float32Array(nt+1),Qr=new Float32Array(nt+1),$r=new Float32Array(nt+1),Jr=new Float32Array(nt+1),en=new Float32Array(nt+1),tn=new Float32Array(nt+1),sn=new Float32Array(nt+1),sa=new Float32Array(ct+1),ia=new Float32Array(ct+1),aa=new Float32Array(ct+1),oa=new Float32Array(ct+1),an=new Float32Array(ct+1),on=new Float32Array(ct+1),rn=new Float32Array(ct+1),nn=new Float32Array(ct+1),ln=new Float32Array(ct+1),hn=new Float32Array(ct+1);function $t(m){const e=Math.sin(m*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function cn(m,e,t,i,s,a,o,r,n,h){for(let l=0;l<=m;l++){const c=l>0?l-1:0,d=l<m?l+1:m;ot.set(e[d]-e[c],t[d]-t[c],i[d]-i[c]);const f=ot.length();f<1e-5?ot.set(1,0,0):ot.multiplyScalar(1/f);const v=Math.abs(ot.y)>.92?Wl:Ul;Et.crossVectors(ot,v).normalize(),ms.crossVectors(Et,ot).normalize(),s[l]=Et.x,a[l]=Et.y,o[l]=Et.z,r[l]=ms.x,n[l]=ms.y,h[l]=ms.z}}class iu{mesh;geometry;material;posArr;uvArr;colArr;alphaArr;posAttr;uvAttr;colAttr;alphaAttr;slots=[];nextSlot=0;activeCount=0;peakCount=0;unregisterTelemetry;constructor(){this.posArr=new Float32Array(Qi*3),this.uvArr=new Float32Array(Qi*2),this.colArr=new Float32Array(Qi*3),this.alphaArr=new Float32Array(Qi);const e=new Uint32Array(su);for(let t=0;t<Qo;t++){const i=t*4,s=t*6;e[s]=i,e[s+1]=i+1,e[s+2]=i+2,e[s+3]=i+1,e[s+4]=i+3,e[s+5]=i+2,this.uvArr[i*2]=0,this.uvArr[i*2+1]=0,this.uvArr[(i+1)*2]=1,this.uvArr[(i+1)*2+1]=0,this.uvArr[(i+2)*2]=0,this.uvArr[(i+2)*2+1]=1,this.uvArr[(i+3)*2]=1,this.uvArr[(i+3)*2+1]=1}this.geometry=new Vs,this.posAttr=new Ze(this.posArr,3),this.posAttr.setUsage(te),this.uvAttr=new Ze(this.uvArr,2),this.uvAttr.setUsage(te),this.colAttr=new Ze(this.colArr,3),this.colAttr.setUsage(te),this.alphaAttr=new Ze(this.alphaArr,1),this.alphaAttr.setUsage(te),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",this.uvAttr),this.geometry.setAttribute("aColor",this.colAttr),this.geometry.setAttribute("aAlpha",this.alphaAttr),this.geometry.setIndex(new Ze(e,1)),this.geometry.setDrawRange(0,0),this.material=new ve({uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
        attribute vec3 aColor;
        attribute float aAlpha;
        varying vec2 vUv;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vColor = aColor;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.004) discard;
          // vUv.y encodes continuous 0..1 axial progress along the full bolt/fork!
          float boltU = clamp(vUv.y, 0.0, 1.0);
          // Triangular sawtooth micro-jag (ZERO curvy noodle sine waves!)
          float saw1 = abs(fract(boltU * 11.0 - uTime * 9.0) - 0.5) * 2.0 - 0.5;
          float saw2 = abs(fract(boltU * 23.0 + uTime * 14.0) - 0.5) * 2.0 - 0.5;
          float pin = sin(boltU * 3.14159265);
          float jag = (saw1 * 0.14 + saw2 * 0.07) * pin;

          float rawSide = (vUv.x - 0.5) * 2.0;
          float d = abs(rawSide - jag);
          float edgeWindow = 1.0 - smoothstep(0.66, 0.98, abs(rawSide));

          // Razor-sharp white needle + deeply saturated elemental corona (never washes out to pastel lavender!)
          float needleCore = exp(-d * d * 72.0);
          float innerPlasma = exp(-d * d * 14.0);
          float arcaneCorona = exp(-d * d * 3.2) * edgeWindow;

          float contactNode =
            (exp(-boltU * 24.0) + exp(-(1.0 - boltU) * 22.0)) *
            exp(-rawSide * rawSide * 7.5) * 0.48;

          vec3 saturatedSheath = vColor * 1.74;
          vec3 voltCore = mix(vColor * 1.52, vec3(1.48, 1.58, 0.72), 0.32);
          vec3 col =
            saturatedSheath * (arcaneCorona * 1.18 + innerPlasma * 1.58 + contactNode * 1.25) +
            voltCore * (needleCore * 1.18 + contactNode * 0.52);

          float a = clamp(
            (arcaneCorona * 0.58 + innerPlasma * 0.82 + needleCore * 0.92 + contactNode * 0.75) *
              edgeWindow * vAlpha * uIntensity,
            0.0,
            1.0
          );
          if (a <= 0.006) discard;
          gl_FragColor = vec4(clamp(col * a, vec3(0.0), vec3(1.75)), a);
        }
      `,transparent:!0,depthWrite:!1,side:Pe,blending:De}),this.mesh=new le(this.geometry,this.material),this.mesh.name="BranchingLightningPool",this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.visible=!1;for(let t=0;t<Jt;t++)this.slots.push({active:!1,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,r:.25,g:.95,b:.78,ageSec:0,durationSec:.26,width:.32,jitter:.72,forks:2,seed:t*17.3+1.1});this.unregisterTelemetry=Gi({name:"vfx_branching_lightning",getStats:()=>({name:"vfx_branching_lightning",activeCount:this.activeCount,freeCount:Math.max(0,Jt-this.activeCount),capacity:Jt,peakActive:this.peakCount,expansionCount:0})})}spawnBolt(e,t,i,s,a,o,r,n){let h=this.slots[this.nextSlot%Jt];for(let l=0;l<Jt;l++)if(!this.slots[l].active){h=this.slots[l];break}this.nextSlot=(this.nextSlot+1)%Jt,$i.set(r),h.active=!0,h.x0=e,h.y0=t,h.z0=i,h.x1=s,h.y1=a,h.z1=o,h.r=$i.r,h.g=$i.g,h.b=$i.b,h.ageSec=0,h.durationSec=Math.max(.09,n?.durationSec??.28),h.width=n?.width??.32,h.jitter=n?.jitter??.74,h.forks=Math.min(Gl,Math.max(0,n?.forks??2)),h.seed=n?.seed??this.nextSlot*19.37+Math.abs(e+o)*3.13+1.7}writeMiteredChainQuads(e,t,i,s,a,o,r,n,h,l,c,d,f,v,u,p,S){for(let M=0;M<t;M++){const g=M/t,x=(M+1)/t,y=o[M],_=o[M+1],A=S?p*(1-g*.55):p,C=S?p*(1-x*.65):p;for(let w=0;w<2;w++){const R=(w===0?r[M]:l[M])*y,I=(w===0?n[M]:c[M])*y,T=(w===0?h[M]:d[M])*y,E=(w===0?r[M+1]:l[M+1])*_,P=(w===0?n[M+1]:c[M+1])*_,B=(w===0?h[M+1]:d[M+1])*_,H=e*4,L=H*3;this.posArr[L]=i[M]-R,this.posArr[L+1]=s[M]-I,this.posArr[L+2]=a[M]-T,this.posArr[L+3]=i[M]+R,this.posArr[L+4]=s[M]+I,this.posArr[L+5]=a[M]+T,this.posArr[L+6]=i[M+1]-E,this.posArr[L+7]=s[M+1]-P,this.posArr[L+8]=a[M+1]-B,this.posArr[L+9]=i[M+1]+E,this.posArr[L+10]=s[M+1]+P,this.posArr[L+11]=a[M+1]+B;const F=H*2;this.uvArr[F]=0,this.uvArr[F+1]=g,this.uvArr[F+2]=1,this.uvArr[F+3]=g,this.uvArr[F+4]=0,this.uvArr[F+5]=x,this.uvArr[F+6]=1,this.uvArr[F+7]=x;for(let O=0;O<4;O++){const q=(H+O)*3;this.colArr[q]=f,this.colArr[q+1]=v,this.colArr[q+2]=u,this.alphaArr[H+O]=O<2?A:C}e++}}return e}update(e,t,i){this.material.uniforms.uTime.value=t,this.material.uniforms.uIntensity.value=i?.58:1;let s=0,a=0;for(let o=0;o<Jt;o++){const r=this.slots[o];if(!r.active)continue;if(r.ageSec+=e,r.ageSec>=r.durationSec){r.active=!1;continue}a++;const n=r.ageSec/r.durationSec,h=Math.floor(r.ageSec*24),l=r.seed+h*7.13,c=(n<.08?.72+n/.08*.28:Math.pow(1-(n-.08)/.92,2.05))*(.84+.16*$t(l+99.1));ot.set(r.x1-r.x0,r.y1-r.y0,r.z1-r.z0);const d=Math.max(.25,ot.length());ot.multiplyScalar(1/d);const f=Math.abs(ot.y)>.92?Wl:Ul;Et.crossVectors(ot,f).normalize(),ms.crossVectors(Et,ot).normalize();const v=Math.min(1.15,r.jitter*(.3+d*.058)),u=Math.min(.62,.18+d*.055),p=r.width*(.76+.36*(1-n));let S=0;for(let M=0;M<=nt;M++){const g=M/nt,x=Math.sin(g*Math.PI),y=$t(l+M*3.71)*2-1,A=((M%2===0?1:-1)*.42+y*.58)*v*x,C=M===0||M===nt?0:S*.25+A*.75;S=C;const w=x*u+($t(l+M*5.39+19.2)*2-1)*v*.36*x;Ji[M]=r.x0+(r.x1-r.x0)*g+Et.x*C+ms.x*w,ea[M]=Math.max(.22,r.y0+(r.y1-r.y0)*g+Et.y*C+ms.y*w),ta[M]=r.z0+(r.z1-r.z0)*g+Et.z*C+ms.z*w,so[M]=p*(.24+.76*Math.pow(x,.55))}cn(nt,Ji,ea,ta,Qr,$r,Jr,en,tn,sn),s=this.writeMiteredChainQuads(s,nt,Ji,ea,ta,so,Qr,$r,Jr,en,tn,sn,r.r,r.g,r.b,c,!1);for(let M=0;M<r.forks;M++){const g=M===0?5:M===1?10:13,x=Ji[g],y=ea[g],_=ta[g],A=M%2===0?1:-1,C=Math.min(3.8,d*(.24+.14*$t(l+M*23.1))),w=.52+.24*$t(l+M*31.7),R=ot.x*.68+Et.x*A*w,I=ot.y*.35+($t(l+M*13.7)-.45)*.48,T=ot.z*.68+Et.z*A*w;sa[0]=x,ia[0]=y,aa[0]=_,oa[0]=so[g]*.58;for(let E=1;E<=ct;E++){const P=E/ct,B=v*.42*P;sa[E]=x+R*C*P+($t(l+M*41+E*7.1)*2-1)*B,ia[E]=Math.max(.2,y+I*C*P+($t(l+M*47+E*9.3)*2-1)*B*.5),aa[E]=_+T*C*P+($t(l+M*53+E*11.7)*2-1)*B,oa[E]=oa[0]*Math.max(.04,Math.pow(1-P,.85))}cn(ct,sa,ia,aa,an,on,rn,nn,ln,hn),s=this.writeMiteredChainQuads(s,ct,sa,ia,aa,oa,an,on,rn,nn,ln,hn,r.r,r.g,r.b,c*.82,!0)}}if(this.activeCount=a,a>this.peakCount&&(this.peakCount=a),s===0){this.mesh.visible=!1,this.geometry.setDrawRange(0,0);return}this.mesh.visible=!0,this.geometry.setDrawRange(0,s*Fl),this.posAttr.needsUpdate=!0,this.uvAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0}clearAll(){for(let e=0;e<Jt;e++)this.slots[e].active=!1;this.activeCount=0,this.mesh.visible=!1,this.geometry.setDrawRange(0,0)}getWarmupMaterials(){return[this.material]}dispose(){this.unregisterTelemetry(),this.geometry.dispose(),this.material.dispose()}}const Wt=new J(0,1,0),ae=new Y,ue=new J,Le=new J,Fe=new J,be=new J,ra=new J,ne=new J,ce=new zi,ht=new Io,We=new G,na=new G,Se={x:0,z:0},Oe=new Hn,ns=7,Ps=64,dn=12,Si=10,Tt=8,Ts=84,ks=10,js=24,Es=20,io=16,Is=24,un=52,Mi=20,Vt=18,pn=40,ao=8,oo=6,mn=6,fn={dominant:"SOLAR",hasCryo:!1,hasStorm:!1,hasPlasma:!1,hasVoid:!1,prismCount:0,primaryHex:"#fbbf24",secondaryHex:"#fde68a"};function au(m=72,e=20){const t=(m+1)*(e+1),i=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t*2),o=[],r=f=>{if(f<=.6){const u=f/.6;return Math.pow(u,1.55)*(1-.06*Math.sin(u*Math.PI))}const v=(f-.6)/.4;return Math.pow(Math.max(0,1-v),1.35)*.96+.04*(1-v)};let n=0,h=0;const l=.015;for(let f=0;f<=m;f++){const v=f/m-.5;for(let u=0;u<=e;u++){const p=u/e,S=r(p),M=r(Math.max(0,p-l)),x=(r(Math.min(1,p+l))-M)/(2*l);i[n]=v,i[n+1]=p,i[n+2]=S;const y=Math.hypot(-x*.55,1)||1;s[n]=-x*.55/y,s[n+1]=1/y,s[n+2]=0,n+=3,a[h]=f/m,a[h+1]=p,h+=2}}const c=e+1;for(let f=0;f<m;f++)for(let v=0;v<e;v++){const u=f*c+v,p=(f+1)*c+v,S=(f+1)*c+(v+1),M=f*c+(v+1);o.push(u,p,M,p,S,M)}const d=new Vs;return d.setAttribute("position",new Ze(i,3)),d.setAttribute("normal",new Ze(s,3)),d.setAttribute("uv",new Ze(a,2)),d.setIndex(o),d}function ou(m=32,e=.11){const i=2*(m+1)*2,s=new Float32Array(i*3),a=new Float32Array(i*2),o=[];let r=0;for(let h=0;h<2;h++){const l=h*(m+1)*2;for(let c=0;c<=m;c++){const d=c/m,f=4*d*(1-d),v=.28+.72*Math.sin(d*Math.PI);for(let u=-1;u<=1;u+=2){const p=u*e*v,S=h===0?p:0,M=h===1?p:0;s[r*3]=S,s[r*3+1]=f+M,s[r*3+2]=d,a[r*2]=u*.5+.5,a[r*2+1]=d,r++}}for(let c=0;c<m;c++){const d=l+c*2,f=d+1,v=d+2,u=d+3;o.push(d,v,f,f,v,u)}}const n=new Vs;return n.setAttribute("position",new Ze(s,3)),n.setAttribute("uv",new Ze(a,2)),n.setIndex(o),n}function ru(){const m=new Qe(.03,.16,.78,6,2,!1),e=m.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getY(t),a=e.getZ(t);s<-.25?e.setXYZ(t,i*.22,s*1.18,a*.22):s>.25&&e.setXYZ(t,i*.15,s*1.32,a*.15)}return m.computeVertexNormals(),m}const La=`
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.y), u.y);
  }

  float vnoise2Clean(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += amp * vnoise2Clean(p);
      p = rot * p * 2.07 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }
`;function nu(){const m={uTime:{value:0},uIntensity:{value:1},uCryoMix:{value:0},uBioColor:{value:new G("#38bdf8")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:as,vertexShader:`
      uniform float uTime;
      attribute vec4 aCrescentA;
      attribute vec4 aCrescentB;

      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying float vChop;
      varying float vArcEnv;
      varying float vProgress;
      varying float vCrestSeed;

      void main() {
        vUv = uv;
        float progress = aCrescentB.w;
        vProgress = progress;
        vCrestSeed = aCrescentB.z;

        if (progress <= 0.001) {
          vNormalW = vec3(0.0, 1.0, 0.0);
          vViewDirW = vec3(0.0, 1.0, 0.0);
          vChop = 0.0;
          vArcEnv = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        float centerAngle = aCrescentA.x;
        float arcHalfSpan = aCrescentA.y;
        float waveRadius = aCrescentA.z;
        float radialWidth = aCrescentA.w;
        float waveHeight = aCrescentB.x;
        float spiralSkew = aCrescentB.y;
        float crestSeed = aCrescentB.z;

        float uArc = position.x;
        float prof = position.y;
        float baseH = position.z;

        // Smooth crescent tip tapering so each rogue wave feathers organically into spray
        float tipSin = sin(clamp(uArc + 0.5, 0.0, 1.0) * 3.14159265);
        float arcHeightEnv = pow(max(tipSin, 0.0001), 0.52);
        vArcEnv = tipSin;

        // Multi-harmonic storm chop unique to each crescent via crestSeed
        float chopA = sin(uArc * 11.0 + crestSeed * 6.283 - uTime * 3.6);
        float chopB = cos(uArc * 19.0 - crestSeed * 4.12 + uTime * 5.4);
        float chopC = sin(uArc * 31.0 + crestSeed * 2.7 + uTime * 7.8);
        float crestZone = smoothstep(0.22, 0.62, prof) * (1.0 - smoothstep(0.75, 1.0, prof) * 0.45);
        float chop = (0.46 * chopA + 0.34 * chopB + 0.20 * chopC) * crestZone;
        vChop = chop;

        float theta = centerAngle + uArc * (arcHalfSpan * 2.0) + (prof - 0.52) * spiralSkew;
        float cosA = cos(theta);
        float sinA = sin(theta);

        // Physical radial thickness stays ~1.9m..2.4m even when waveRadius reaches 22m!
        float rOffset = (prof - 0.56) * radialWidth + chop * 0.22;
        float rWorld = max(0.32, waveRadius + rOffset);
        float yWorld = 0.08 + baseH * waveHeight * arcHeightEnv * (0.92 + 0.28 * chop);

        vec3 worldP = vec3(cosA * rWorld, yWorld, sinA * rWorld);
        vec3 radialDir = vec3(cosA, 0.0, sinA);
        vec3 tangDir = vec3(-sinA, 0.0, cosA);
        vec3 localN = normalize(
          radialDir * normal.x +
          vec3(0.0, normal.y, 0.0) -
          tangDir * (chopB * 0.18 * crestZone)
        );

        vec4 worldPos = modelMatrix * vec4(worldP, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * localN);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uCryoMix;
      uniform vec3 uBioColor;

      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying float vChop;
      varying float vArcEnv;
      varying float vProgress;
      varying float vCrestSeed;
      ${La}

      void main() {
        if (vProgress <= 0.001) discard;
        float uArc = vUv.x;
        float prof = vUv.y;

        // Feather crescent tips, inner back trough, and outer surf toe so ZERO hard geometric seams appear!
        float tipAlpha = smoothstep(0.0, 0.24, vArcEnv);
        float innerSkirt = smoothstep(0.0, 0.16, prof);
        float outerToeFade = 1.0 - smoothstep(0.86, 1.0, prof);
        if (tipAlpha * innerSkirt * outerToeFade < 0.01) discard;

        vec3 nW = normalize(vNormalW);
        vec3 vW = normalize(vViewDirW);
        float ndotv = clamp(abs(dot(nW, vW)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.05);

        // Domain-warped organic sea-foam lace (ZERO regular stripes or checkerboards!)
        vec2 uvDom = vec2(uArc * 7.5 + vCrestSeed * 3.1, prof * 4.2 - uTime * 2.3);
        float warp = fbm3(uvDom);
        float foamFbm = fbm3(uvDom * 2.35 + vec2(warp * 1.85, -uTime * 1.7));
        float fineLace = vnoise2Clean(uvDom * 6.2 + vec2(-warp * 2.4, uTime * 3.9));
        float foamField = clamp(foamFbm * 0.66 + fineLace * 0.34, 0.0, 1.0);

        // Living pelagic palette: deep ocean sapphire -> translucent emerald-turquoise SSS crest -> crisp lacy whitewater!
        vec3 deepPelagic = mix(vec3(0.012, 0.14, 0.32), vec3(0.04, 0.24, 0.48), uCryoMix * 0.6);
        vec3 midSapphire = mix(vec3(0.02, 0.38, 0.68), vec3(0.12, 0.58, 0.88), uCryoMix * 0.65);
        vec3 sssAquamarine = mix(vec3(0.09, 0.88, 0.92), vec3(0.45, 0.96, 1.05), uCryoMix * 0.7);
        vec3 underPocket = vec3(0.008, 0.09, 0.23);
        vec3 whiteFoam = mix(vec3(0.92, 0.98, 1.00), vec3(0.96, 0.99, 1.05), uCryoMix);

        float upperCrest = smoothstep(0.24, 0.58, prof) * (1.0 - smoothstep(0.64, 0.86, prof));
        float sssBand = smoothstep(0.34, 0.58, prof) * (1.0 - smoothstep(0.60, 0.76, prof));
        float pocketShadow = smoothstep(0.63, 0.76, prof) * (1.0 - smoothstep(0.80, 0.94, prof));

        vec3 waterCol = mix(deepPelagic, midSapphire, smoothstep(0.08, 0.44, prof));
        waterCol = mix(waterCol, sssAquamarine, upperCrest * (0.48 + 0.44 * fresnel));
        waterCol += sssAquamarine * (sssBand * (0.28 + 0.52 * pow(1.0 - ndotv, 1.45)) * uIntensity);
        waterCol = mix(waterCol, underPocket, pocketShadow * 0.68);

        // Lacy breaking crest whitewater + forward surf lace + trailing wind-streaks
        float crestPeakMask = smoothstep(0.45, 0.59, prof) * (1.0 - smoothstep(0.64, 0.77, prof));
        float surfApronMask = smoothstep(0.76, 0.94, prof) * (1.0 - smoothstep(0.94, 1.0, prof));
        float backStreaks = smoothstep(0.60, 0.84, foamField) * smoothstep(0.14, 0.50, prof) * 0.52;

        float crestFoam = smoothstep(0.32, 0.68, crestPeakMask * (0.54 + 0.64 * foamField + 0.26 * vChop));
        float apronFoam = surfApronMask * smoothstep(0.34, 0.74, foamField) * 0.86;
        float foamTotal = clamp(crestFoam + apronFoam + backStreaks, 0.0, 1.0);

        // Build-reactive bioluminescent / elemental veins shimmering inside the crest
        float bioFilament = smoothstep(0.75, 0.93, warp * 0.52 + fineLace * 0.48) * upperCrest;

        vec3 finalCol = mix(waterCol, whiteFoam * (1.06 * uIntensity), foamTotal);
        finalCol += uBioColor * (bioFilament * 0.62 * uIntensity);

        float lifeIn = smoothstep(0.0, 0.08, vProgress);
        float lifeOut = 1.0 - smoothstep(0.58, 1.0, vProgress);
        float erode = smoothstep(vProgress * 0.42, vProgress * 0.42 + 0.36, foamField + (1.0 - vProgress) * 0.52);

        float translucentBody = 0.46 + foamTotal * 0.42 + fresnel * 0.16;
        float alpha = clamp(
          translucentBody * tipAlpha * innerSkirt * outerToeFade * lifeIn * lifeOut * erode,
          0.0,
          0.86
        );
        if (alpha < 0.01) discard;

        gl_FragColor = vec4(clamp(finalCol, vec3(0.0), vec3(1.52)), alpha);
      }
    `}),uniforms:m}}function lu(){const m={uTime:{value:0},uIntensity:{value:1},uPrimaryColor:{value:new G("#f97316")},uSecondaryColor:{value:new G("#fef08a")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      uniform float uTime;
      attribute vec4 aCrescentA;
      attribute vec4 aCrescentB;

      varying vec2 vUv;
      varying float vTongue;
      varying float vArcEnv;
      varying float vProgress;
      varying float vCrestSeed;

      void main() {
        vUv = uv;
        float progress = aCrescentB.w;
        vProgress = progress;
        vCrestSeed = aCrescentB.z;

        if (progress <= 0.001) {
          vTongue = 0.0;
          vArcEnv = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        float centerAngle = aCrescentA.x;
        float arcHalfSpan = aCrescentA.y;
        float waveRadius = aCrescentA.z;
        float radialWidth = aCrescentA.w;
        float waveHeight = aCrescentB.x;
        float spiralSkew = aCrescentB.y;
        float crestSeed = aCrescentB.z;

        float uArc = position.x;
        float prof = position.y;
        float baseH = position.z;

        float tipSin = sin(clamp(uArc + 0.5, 0.0, 1.0) * 3.14159265);
        vArcEnv = tipSin;

        float t1 = 0.5 + 0.5 * sin(uArc * 13.0 + crestSeed * 5.1 - uTime * 6.2);
        float t2 = 0.5 + 0.5 * cos(uArc * 23.0 - crestSeed * 3.4 + uTime * 9.1);
        float t3 = 0.5 + 0.5 * sin(uArc * 37.0 + uTime * 13.4);
        float tongue = 0.46 * t1 + 0.34 * t2 + 0.20 * t3;
        vTongue = tongue;

        float theta = centerAngle + uArc * (arcHalfSpan * 2.0) + (prof - 0.5) * spiralSkew;
        float cosA = cos(theta);
        float sinA = sin(theta);

        float rOffset = (prof - 0.54) * radialWidth + (tongue - 0.48) * 0.36 * smoothstep(0.25, 0.75, prof);
        float rWorld = max(0.35, waveRadius + rOffset);
        float yWorld = 0.14 + baseH * waveHeight * pow(max(tipSin, 0.0001), 0.55) * (0.68 + 0.65 * tongue);

        vec4 worldPos = modelMatrix * vec4(cosA * rWorld, yWorld, sinA * rWorld, 1.0);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;

      varying vec2 vUv;
      varying float vTongue;
      varying float vArcEnv;
      varying float vProgress;
      varying float vCrestSeed;
      ${La}

      void main() {
        if (vProgress <= 0.001) discard;
        float uArc = vUv.x;
        float prof = vUv.y;

        float tipMask = smoothstep(0.0, 0.22, vArcEnv);
        float radialEnv = smoothstep(0.02, 0.24, prof) * (1.0 - smoothstep(0.80, 1.0, prof));
        if (tipMask * radialEnv < 0.01) discard;

        vec2 pDom = vec2(uArc * 9.0 + vCrestSeed * 2.7, prof * 5.0 - uTime * 4.2);
        float plasmaA = fbm3(pDom);
        float plasmaB = fbm3(pDom * 2.2 + vec2(plasmaA * 1.5, -uTime * 2.6));
        float flame = clamp(0.54 * plasmaA + 0.46 * plasmaB, 0.0, 1.0);

        float crestCore = exp(-pow((prof - 0.58) * 4.8, 2.0));
        float filament = smoothstep(0.36, 0.84, flame * 0.78 + vTongue * 0.34 + crestCore * 0.28);

        vec3 rubyBase = uPrimaryColor * 0.85;
        vec3 col = mix(rubyBase, uPrimaryColor, clamp(filament + crestCore * 0.4, 0.0, 1.0));
        col = mix(col, uSecondaryColor, pow(filament, 1.85) * 0.88);
        col = mix(col, vec3(1.0, 0.98, 0.90), pow(crestCore * filament, 2.1) * 0.72);

        float lifeIn = smoothstep(0.0, 0.08, vProgress);
        float lifeOut = 1.0 - smoothstep(0.45, 1.0, vProgress);
        float erode = smoothstep(vProgress * 0.62, vProgress * 0.62 + 0.28, flame + crestCore * 0.42);

        float alpha = clamp(
          tipMask * radialEnv * (0.34 + 0.66 * filament) * lifeIn * lifeOut * erode,
          0.0,
          0.84
        );
        if (alpha < 0.01) discard;

        gl_FragColor = vec4(clamp(col * (1.48 * uIntensity), vec3(0.0), vec3(1.62)), alpha);
      }
    `}),uniforms:m}}function ro(m="#f59e0b",e="#fef3c7"){const t={uTime:{value:0},uProgress:{value:0},uIntensity:{value:1},uWarmColor:{value:new G(m)},uCoreColor:{value:new G(e)}};return{material:new ve({uniforms:t,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vUv = uv;
        vec4 wp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 worldPos = modelMatrix * wp;
        vNormalW = normalize(mat3(modelMatrix) * n);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uIntensity;
      uniform vec3 uWarmColor;
      uniform vec3 uCoreColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;

      void main() {
        float ndotv = clamp(abs(dot(normalize(vNormalW), normalize(vViewDirW))), 0.0, 1.0);
        float radialCore = pow(ndotv, 2.45);
        float verticalEnv = smoothstep(0.0, 0.12, vUv.y) * pow(1.0 - vUv.y, 1.55);

        float ang = vUv.x * 6.2831853;
        float fluteA = 0.58 + 0.42 * sin(ang * 6.0 - uTime * 4.2 + vUv.y * 5.0);
        float fluteB = 0.64 + 0.36 * cos(ang * 11.0 + uTime * 5.8 - vUv.y * 7.0);
        float upwardSilk = 0.76 + 0.24 * sin(vUv.y * 16.0 - uTime * 15.0);

        vec3 col = mix(uWarmColor, uCoreColor, radialCore);
        col = mix(col, vec3(1.0, 0.99, 0.95), pow(radialCore, 3.0) * 0.65);

        float life = smoothstep(0.0, 0.09, uProgress) * (1.0 - smoothstep(0.36, 1.0, uProgress));
        float alpha = clamp(radialCore * verticalEnv * fluteA * fluteB * upwardSilk * life * 0.58, 0.0, 0.56);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(clamp(col * (1.46 * uIntensity), vec3(0.0), vec3(1.58)), alpha);
      }
    `}),uniforms:t}}function hu(){const m={uTime:{value:0},uProgress:{value:0},uIntensity:{value:1},uSeed:{value:0},uPrimaryColor:{value:new G("#f97316")},uSecondaryColor:{value:new G("#fde68a")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uIntensity;
      uniform float uSeed;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      ${La}

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0 || r < 0.70) discard;
        float ang = atan(p.y, p.x) + uSeed;

        float outerLip = exp(-pow((r - 0.92) * 34.0, 2.0));
        float innerTrack = exp(-pow((r - 0.80) * 38.0, 2.0)) * 0.62;
        float emberWake = smoothstep(0.74, 0.91, r) * (1.0 - smoothstep(0.92, 0.99, r));

        float rayFreq = 5.0 + mod(floor(uSeed * 7.0), 4.0) * 2.0;
        float compassRays = pow(max(0.0, cos(ang * rayFreq - uTime * 2.6)), 14.0) * emberWake;
        float plasmaLace = fbm3(vec2(ang * 4.2 + uSeed, r * 12.0 - uTime * 4.4));

        vec3 col = mix(uPrimaryColor, uSecondaryColor, outerLip + compassRays * 0.62);
        col = mix(col, vec3(1.00, 0.97, 0.88), outerLip * 0.68);

        float edgeMask = 1.0 - smoothstep(0.94, 1.0, r);
        float life = smoothstep(0.0, 0.06, uProgress) * (1.0 - smoothstep(0.50, 1.0, uProgress));
        float waveMask = outerLip * (0.76 + 0.34 * plasmaLace) +
                         innerTrack +
                         compassRays * 0.88 +
                         emberWake * smoothstep(0.50, 0.86, plasmaLace) * 0.32;
        float alpha = clamp(waveMask * edgeMask * life, 0.0, 0.76);
        if (alpha < 0.01) discard;

        gl_FragColor = vec4(clamp(col * (1.46 * uIntensity), vec3(0.0), vec3(1.58)), alpha);
      }
    `}),uniforms:m}}function cu(){const m={uTime:{value:0},uOpacity:{value:.85},uPrimaryColor:{value:new G("#fde68a")},uSecondaryColor:{value:new G("#38bdf8")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      ${La}

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float f1 = fbm3(p * 3.8 + vec2(uTime * 2.6, -uTime * 1.9));
        float f2 = vnoise2Clean(p * 8.5 - vec2(uTime * 4.2, uTime * 3.1));
        float boil = smoothstep(0.36, 0.82, f1 * 0.64 + f2 * 0.36);

        float coreGlow = exp(-r * r * 5.2);
        float wakeRing = exp(-pow((r - 0.68) * 6.2, 2.0)) * boil;
        float edgeFeather = 1.0 - smoothstep(0.68, 1.0, r);

        vec3 col = mix(uSecondaryColor, uPrimaryColor, clamp(coreGlow * 0.85 + boil * 0.45, 0.0, 1.0));
        col = mix(col, vec3(1.0, 0.98, 0.92), coreGlow * 0.65);

        float alpha = clamp((coreGlow * (0.48 + 0.52 * boil) + wakeRing * 0.85) * edgeFeather * uOpacity, 0.0, 0.84);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(clamp(col * 1.48, vec3(0.0), vec3(1.58)), alpha);
      }
    `}),uniforms:m}}function vn(m,e){const t={uTime:{value:0},uOpacity:{value:.9},uCoreColor:{value:new G(m)},uRimColor:{value:new G(e)}};return{material:new ve({uniforms:t,transparent:!0,depthWrite:!1,blending:De,vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vec4 wp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 mv = modelViewMatrix * wp;
        vNormalV = normalize(normalMatrix * n);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uCoreColor;
      uniform vec3 uRimColor;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      void main() {
        float ndotv = clamp(abs(dot(normalize(vNormalV), normalize(vViewDir))), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.2);
        float facetSpec = pow(ndotv, 4.5);
        vec3 col = mix(uCoreColor, uRimColor, fresnel * 0.85);
        col += vec3(1.0, 0.99, 0.96) * facetSpec * 0.62;
        float alpha = clamp((0.46 + fresnel * 0.44 + facetSpec * 0.25) * uOpacity, 0.0, 0.92);
        gl_FragColor = vec4(clamp(col * 1.46, vec3(0.0), vec3(1.58)), alpha);
      }
    `}),uniforms:t}}function no(){const m={uTime:{value:0},uProgress:{value:0},uPrimaryColor:{value:new G("#c084fc")},uSecondaryColor:{value:new G("#fde68a")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      varying vec3 vInstTint;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vInstTint = instanceColor;
        #endif
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      varying vec3 vInstTint;

      void main() {
        float centerDist = abs(vUv.x - 0.5) * 2.0;
        float spine = pow(max(0.0, 1.0 - centerDist), 2.8);
        float aura = pow(max(0.0, 1.0 - centerDist), 1.35) * 0.45;
        float endFeather = smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

        float head = clamp(uProgress * 1.85, 0.0, 1.15);
        float reached = 1.0 - smoothstep(head - 0.10, head + 0.03, vUv.y);
        float packetA = exp(-pow((vUv.y - fract(uTime * 3.1)) * 6.5, 2.0));
        float packetB = exp(-pow((vUv.y - fract(uTime * 3.1 + 0.5)) * 7.5, 2.0)) * 0.65;
        float packet = packetA + packetB;

        vec3 basePrimary = uPrimaryColor * vInstTint;
        vec3 col = mix(basePrimary, uSecondaryColor, clamp(spine * 0.68 + packet * 0.48, 0.0, 1.0));
        col = mix(col, vec3(1.0, 0.98, 0.92), pow(spine, 3.2) * 0.62);

        float fadeOut = 1.0 - smoothstep(0.46, 1.0, uProgress);
        float alpha = clamp((spine + aura) * endFeather * reached * fadeOut * (0.68 + packet * 0.42), 0.0, 0.90);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(clamp(col * 1.52, vec3(0.0), vec3(1.62)), alpha);
      }
    `}),uniforms:m}}function du(){const m={uTime:{value:0},uOpacity:{value:0},uCoreColor:{value:new G("#fff7ed")},uRimColor:{value:new G("#f97316")},uVoidEclipseMix:{value:0}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,blending:De,vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec3 vPos;
      void main() {
        vPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uCoreColor;
      uniform vec3 uRimColor;
      uniform float uVoidEclipseMix;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec3 vPos;
      void main() {
        float ndotv = clamp(abs(dot(normalize(vNormalV), normalize(vViewDir))), 0.0, 1.0);
        float core = pow(max(ndotv, 0.001), 2.8);
        float rim = pow(max(1.0 - ndotv, 0.001), 2.8) * (1.0 - smoothstep(0.86, 1.0, 1.0 - ndotv));
        float plasma = 0.82 + 0.18 * sin(vPos.y * 8.0 - uTime * 12.0 + sin(vPos.x * 6.0) * 1.4);

        vec3 sunCol = mix(uRimColor, uCoreColor, core) + uRimColor * rim * 0.72;
        vec3 eclipseCol = mix(vec3(0.18, 0.04, 0.32), uCoreColor, rim * 1.35) + uRimColor * rim * 0.95;
        vec3 col = mix(sunCol, eclipseCol, uVoidEclipseMix);

        float alpha = clamp((mix(core * 0.82, rim * 0.95, uVoidEclipseMix * 0.7) + rim * 0.38) * plasma * uOpacity, 0.0, 0.90);
        gl_FragColor = vec4(clamp(col * 1.52, vec3(0.0), vec3(1.62)), alpha);
      }
    `}),uniforms:m}}function gn(m,e,t=!1){const i={uTime:{value:0},uOpacity:{value:0},uPrimaryColor:{value:new G(m)},uSecondaryColor:{value:new G(e)}};return{material:new ve({uniforms:i,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:t?`
      attribute vec4 aSleeveMeta;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec3 vInstTint;
      varying float vInstOpacity;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vInstTint = instanceColor;
        #endif
        vInstOpacity = aSleeveMeta.y;
        vec4 wp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 mv = modelViewMatrix * wp;
        vNormalV = normalize(normalMatrix * n);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `:`
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec3 vInstTint;
      varying float vInstOpacity;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vInstTint = instanceColor;
        #endif
        vInstOpacity = uOpacity;
        vec4 wp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 mv = modelViewMatrix * wp;
        vNormalV = normalize(normalMatrix * n);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec3 vInstTint;
      varying float vInstOpacity;
      void main() {
        float ndotv = clamp(abs(dot(normalize(vNormalV), normalize(vViewDir))), 0.0, 1.0);
        float softCyl = pow(max(ndotv, 0.001), 2.25);
        float vFade = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.52, 1.0, vUv.y));
        float helixA = 0.5 + 0.5 * sin(vUv.x * 18.84955 + vUv.y * 11.0 - uTime * 9.2);
        float helixB = 0.5 + 0.5 * sin(-vUv.x * 12.56637 + vUv.y * 15.0 - uTime * 11.8);
        float stream = pow(max(helixA, helixB), 2.5);
        vec3 col = mix(uPrimaryColor * vInstTint, uSecondaryColor, stream * 0.72);
        col = mix(col, vec3(1.0, 0.98, 0.92), pow(softCyl, 3.0) * 0.45);
        float alpha = clamp(softCyl * vFade * (0.32 + 0.68 * stream) * vInstOpacity, 0.0, 0.78);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(clamp(col * 1.48, vec3(0.0), vec3(1.58)), alpha);
      }
    `}),uniforms:i}}function uu(){const m={uTime:{value:0},uOpacity:{value:.92},uAccentColor:{value:new G("#8ef0ff")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uAccentColor;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0 || r < 0.24) discard;
        float ang = atan(p.y, p.x);

        float outerRim = exp(-pow((r - 0.89) * 44.0, 2.0));
        float midTrack = exp(-pow((r - 0.73) * 48.0, 2.0)) * 0.88;
        float innerRim = exp(-pow((r - 0.52) * 46.0, 2.0)) * 0.76;

        float sunSpikes = pow(max(0.0, cos(ang * 6.0 - uTime * 0.85)), 26.0) *
                          smoothstep(0.46, 0.68, r) * (1.0 - smoothstep(0.88, 0.96, r));
        float minorSpikes = pow(max(0.0, cos(ang * 12.0 + uTime * 1.15)), 32.0) *
                            smoothstep(0.54, 0.73, r) * (1.0 - smoothstep(0.84, 0.91, r)) * 0.68;

        float runeBand = exp(-pow((r - 0.81) * 34.0, 2.0));
        float runeGlyphs = step(0.36, fract(ang * 5.729578 + uTime * 0.45)) *
                           smoothstep(0.15, 0.75, sin(ang * 36.0 - uTime * 2.2)) * runeBand * 0.75;
        float degreeTicks = smoothstep(0.72, 0.96, cos(ang * 36.0 + uTime * 1.4)) *
                            smoothstep(0.66, 0.71, r) * (1.0 - smoothstep(0.74, 0.77, r)) * 0.62;

        float starR = 0.62 + 0.08 * cos(ang * 6.0 + uTime * 1.1);
        float starChord = exp(-pow((r - starR) * 42.0, 2.0)) * 0.72;

        float circularFeather = 1.0 - smoothstep(0.92, 1.0, r);
        float mask = clamp(
          (outerRim + midTrack + innerRim + sunSpikes * 1.05 + minorSpikes + runeGlyphs + degreeTicks + starChord) * circularFeather,
          0.0,
          1.0
        );
        if (mask < 0.01) discard;

        vec3 warmGold = vec3(1.00, 0.76, 0.24);
        vec3 champagne = vec3(1.00, 0.95, 0.78);

        vec3 col = mix(warmGold, uAccentColor, runeGlyphs * 0.46 + starChord * 0.34);
        col = mix(col, champagne, (outerRim + sunSpikes) * 0.62);

        gl_FragColor = vec4(clamp(col * 1.48, vec3(0.0), vec3(1.60)), clamp(mask * uOpacity, 0.0, 0.90));
      }
    `}),uniforms:m}}function pu(){const m={uTime:{value:0},uSecondaryColor:{value:new G("#fef08a")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      attribute vec4 aSleeveMeta;
      varying vec2 vUv;
      varying vec3 vInstTint;
      varying float vProgress;
      varying float vOpacity;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0, 0.9, 0.5);
        #ifdef USE_INSTANCING_COLOR
          vInstTint = instanceColor;
        #endif
        vProgress = aSleeveMeta.x;
        vOpacity = aSleeveMeta.y;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      varying vec3 vInstTint;
      varying float vProgress;
      varying float vOpacity;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);

        float core = exp(-r * r * 20.0);
        float mainRays = pow(max(0.0, cos(ang * 3.0 + uTime * 2.2)), 20.0) * exp(-r * 3.1);
        float subRays = pow(max(0.0, cos(ang * 6.0 - uTime * 3.2)), 26.0) * exp(-r * 4.2) * 0.62;
        float spectralHue = 0.5 + 0.5 * sin(ang * 3.0 - vProgress * 6.28318);
        vec3 col = mix(vInstTint, uSecondaryColor, spectralHue * 0.62);
        col = mix(col, vec3(1.0, 0.98, 0.92), clamp(core * 0.85 + mainRays * 0.55, 0.0, 1.0));
        float edgeMask = 1.0 - smoothstep(0.72, 1.0, r);
        float intensity = (core * 0.95 + mainRays * 1.05 + subRays) * edgeMask;
        float alpha = clamp(intensity * vOpacity, 0.0, 0.90);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(clamp(col * 1.52, vec3(0.0), vec3(1.60)), alpha);
      }
    `}),uniforms:m}}function lo(m=!1){const e={uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uPrimaryColor:{value:new G("#38bdf8")},uSecondaryColor:{value:new G("#fde68a")}};return{material:new ve({uniforms:e,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:m?`
      attribute vec4 aSleeveMeta;
      varying vec2 vUv;
      varying vec3 vInstTint;
      varying float vProgress;
      varying float vOpacity;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vInstTint = instanceColor;
        #endif
        vProgress = aSleeveMeta.x;
        vOpacity = aSleeveMeta.y;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `:`
      uniform float uProgress;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vInstTint;
      varying float vProgress;
      varying float vOpacity;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0);
        vProgress = uProgress;
        vOpacity = uOpacity;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      varying vec3 vInstTint;
      varying float vProgress;
      varying float vOpacity;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);

        float waveR = 0.24 + vProgress * 0.68;
        float ringMain = exp(-pow((r - waveR) * 24.0, 2.0));
        float ringInner = exp(-pow((r - max(0.10, waveR - 0.13)) * 32.0, 2.0)) * 0.56;
        float facetShimmer = 0.72 + 0.28 * sin(ang * 12.0 + uTime * 7.5);
        float causticSpokes = pow(max(0.0, cos(ang * 6.0 - uTime * 4.5)), 10.0) * ringMain * 0.52;
        vec3 col = mix(uPrimaryColor * vInstTint, uSecondaryColor, smoothstep(waveR - 0.05, waveR + 0.05, r));
        col = mix(col, vec3(1.0, 0.98, 0.94), ringMain * 0.45);
        float outerMask = 1.0 - smoothstep(0.88, 1.0, r);
        float alpha = clamp((ringMain * facetShimmer + ringInner + causticSpokes) * outerMask * vOpacity, 0.0, 0.88);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(clamp(col * 1.52, vec3(0.0), vec3(1.60)), alpha);
      }
    `}),uniforms:e}}function mu(){const m={uTime:{value:0}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      attribute vec4 aSleeveMeta;
      varying vec2 vUv;
      varying vec3 vPrimaryCol;
      varying vec3 vSecondaryCol;
      varying float vProgress;
      void main() {
        vUv = uv;
        vPrimaryCol = vec3(1.0, 0.9, 0.54);
        #ifdef USE_INSTANCING_COLOR
          vPrimaryCol = instanceColor;
        #endif
        vProgress = aSleeveMeta.x;
        vSecondaryCol = aSleeveMeta.yzw;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vPrimaryCol;
      varying vec3 vSecondaryCol;
      varying float vProgress;

      void main() {
        float centerDist = abs(vUv.x - 0.5) * 2.0;
        float spine = pow(max(0.0, 1.0 - centerDist), 2.8);
        float aura = pow(max(0.0, 1.0 - centerDist), 1.35) * 0.45;
        float endFeather = smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

        float head = clamp(vProgress * 1.85, 0.0, 1.15);
        float reached = 1.0 - smoothstep(head - 0.10, head + 0.03, vUv.y);
        float packetA = exp(-pow((vUv.y - fract(uTime * 3.1)) * 6.5, 2.0));
        float packetB = exp(-pow((vUv.y - fract(uTime * 3.1 + 0.5)) * 7.5, 2.0)) * 0.65;
        float packet = packetA + packetB;

        vec3 col = mix(vPrimaryCol, vSecondaryCol, clamp(spine * 0.68 + packet * 0.48, 0.0, 1.0));
        col = mix(col, vec3(1.0, 0.98, 0.92), pow(spine, 3.2) * 0.62);

        float fadeOut = 1.0 - smoothstep(0.46, 1.0, vProgress);
        float alpha = clamp((spine + aura) * endFeather * reached * fadeOut * (0.68 + packet * 0.42), 0.0, 0.90);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(clamp(col * 1.52, vec3(0.0), vec3(1.62)), alpha);
      }
    `}),uniforms:m}}function ho(m,e){const t={uTime:{value:0},uOpacity:{value:1},uInnerColor:{value:new G(m)},uOuterColor:{value:new G(e)}};return{material:new ve({uniforms:t,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      varying vec3 vInstTint;
      void main() {
        vUv = uv;
        vInstTint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vInstTint = instanceColor;
        #endif
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      varying vec2 vUv;
      varying vec3 vInstTint;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0 || r < 0.34) discard;
        float ang = atan(p.y, p.x);

        float outerTrack = exp(-pow((r - 0.87) * 42.0, 2.0));
        float innerTrack = exp(-pow((r - 0.65) * 46.0, 2.0)) * 0.88;

        float sectorAng = mod(ang + 0.5235988, 1.0471976) - 0.5235988;
        float hexRadius = r * cos(sectorAng);
        float hexChord = exp(-pow((hexRadius - 0.75) * 44.0, 2.0)) * 0.82;

        float vertexNodes = pow(max(0.0, cos(ang * 6.0)), 22.0) *
                            exp(-pow((r - 0.86) * 24.0, 2.0)) * 1.15;

        float runeOrbit = exp(-pow((r - 0.76) * 32.0, 2.0));
        float runeArcs = step(0.32, fract(ang * 3.8197186 + uTime * 0.35)) *
                         smoothstep(0.10, 0.82, cos(ang * 24.0 - uTime * 2.8)) *
                         runeOrbit * 0.72;
        float fineTicks = smoothstep(0.68, 0.96, cos(ang * 24.0 + uTime * 1.8)) *
                          smoothstep(0.81, 0.85, r) * (1.0 - smoothstep(0.88, 0.91, r)) * 0.58;

        float circularFeather = 1.0 - smoothstep(0.92, 1.0, r);
        float mask = clamp(
          (outerTrack + innerTrack + hexChord + vertexNodes + runeArcs + fineTicks) * circularFeather,
          0.0,
          1.0
        );
        if (mask < 0.01) discard;

        vec3 outerTinted = uOuterColor * vInstTint;
        vec3 col = mix(outerTinted, uInnerColor, clamp(innerTrack + hexChord * 0.65 + vertexNodes * 0.85, 0.0, 1.0));
        col = mix(col, vec3(1.0, 0.97, 0.90), vertexNodes * 0.55 + outerTrack * 0.28);

        gl_FragColor = vec4(clamp(col * 1.48, vec3(0.0), vec3(1.58)), clamp(mask * uOpacity, 0.0, 0.88));
      }
    `}),uniforms:t}}function fu(){const m={uTime:{value:0},uOpacity:{value:0},uMode:{value:0},uInfusionColor:{value:new G("#38bdf8")}};return{material:new ve({uniforms:m,transparent:!0,depthWrite:!1,side:Pe,blending:De,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vUv = uv;
        vec4 wp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 worldPos = modelMatrix * wp;
        vNormalW = normalize(mat3(modelMatrix) * n);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uMode;
      uniform vec3 uInfusionColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;

      void main() {
        float along = vUv.y;
        float ndotv = clamp(abs(dot(normalize(vNormalW), normalize(vViewDirW))), 0.0, 1.0);
        float softCylinder = pow(ndotv, 1.28);
        float rimGlow = pow(1.0 - ndotv, 2.2) * smoothstep(0.04, 0.35, ndotv);

        float phaseA = (vUv.x * 2.0 - along * 6.5 + uTime * 4.1) * 6.2831853;
        float phaseB = (vUv.x * 2.0 + along * 5.0 - uTime * 3.2) * 6.2831853;
        float phaseC = (vUv.x * 3.0 - along * 8.5 + uTime * 5.4) * 6.2831853;

        float strandGold = pow(0.5 + 0.5 * cos(phaseA), 10.0);
        float strandOpal = pow(0.5 + 0.5 * cos(phaseB), 12.0);
        float strandPrism = pow(0.5 + 0.5 * cos(phaseC), 14.0);
        float travelNode = exp(-pow((fract(along * 3.2 - uTime * 3.0) - 0.5) * 5.2, 2.0)) * 0.55;

        vec3 dawnGold = vec3(1.00, 0.82, 0.28);
        vec3 champagne = vec3(1.00, 0.97, 0.86);
        vec3 roseSpectrum = vec3(0.98, 0.46, 0.82);
        vec3 eclipseViolet = vec3(0.56, 0.26, 0.96);

        vec3 col;
        float patternMask;
        if (uMode < 0.5) {
          // Mode 0: Helios Zenith Double-Helix
          col = dawnGold * (strandGold * 1.1 + travelNode * 0.6) + uInfusionColor * (strandOpal * 0.88);
          col = mix(col, champagne, clamp((strandGold * strandOpal) * 1.6 + strandGold * 0.35, 0.0, 0.85));
          patternMask = (strandGold * 0.90 + strandOpal * 0.68 + travelNode * 0.65) * softCylinder;
        } else if (uMode < 1.5) {
          // Mode 1: Prismatic Spectrum Dispersion Hyper-Beam
          vec3 rainbowShift = mix(uInfusionColor, roseSpectrum, 0.5 + 0.5 * sin(along * 12.0 - uTime * 5.2));
          col = dawnGold * strandGold + rainbowShift * (strandOpal * 0.95) + champagne * (strandPrism * 0.85);
          col += rainbowShift * rimGlow * 0.75;
          patternMask = (strandGold * 0.85 + strandOpal * 0.80 + strandPrism * 0.65 + rimGlow * 0.55) * softCylinder;
        } else {
          // Mode 2: Solar Eclipse Judgment Corona
          col = mix(eclipseViolet, dawnGold, clamp(rimGlow * 1.45 + strandGold * 0.85, 0.0, 1.0));
          col = mix(col, champagne, strandGold * rimGlow * 1.35 + travelNode * 0.55);
          patternMask = clamp(rimGlow * 1.25 + strandGold * 0.82 + strandOpal * 0.48 + travelNode * 0.5, 0.0, 1.0);
        }

        float endFade = smoothstep(0.0, 0.06, along) * (1.0 - smoothstep(0.92, 1.0, along));
        float alpha = clamp(patternMask * endFade * uOpacity, 0.0, 0.88);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(clamp(col * 1.48, vec3(0.0), vec3(1.58)), alpha);
      }
    `}),uniforms:m}}class fs{group=new pe;static summarizeBuildInfusion(e,t=fn){let i=.5,s=0,a=0,o=0,r=0,n=0;if(e)for(const c of e.values()){n++;const d=1+Math.max(0,(c.level??1)-1)*.45+(c.archPrismId?1.25:0);c.type==="CRYO"||c.archPrismId==="AURORA_STAR"?s+=d:c.type==="ARC_TESLA"||c.archPrismId==="TEMPEST_CORE"?a+=d:c.type==="THERMAL"||c.archPrismId==="PLASMA_FURNACE"?o+=d:c.type==="SINGULARITY"||c.archPrismId==="BLACK_SUN"?r+=d:i+=d}let h="SOLAR",l=i;return s>l&&(l=s,h="CRYO"),a>l&&(l=a,h="STORM"),o>l&&(l=o,h="PLASMA"),r>l&&(h="VOID"),t.dominant=h,t.hasCryo=s>0,t.hasStorm=a>0,t.hasPlasma=o>0,t.hasVoid=r>0,t.prismCount=n,h==="CRYO"?(t.primaryHex="#06b6d4",t.secondaryHex="#e0f2fe"):h==="STORM"?(t.primaryHex="#38bdf8",t.secondaryHex="#fde047"):h==="PLASMA"?(t.primaryHex="#f43f5e",t.secondaryHex="#fbbf24"):h==="VOID"?(t.primaryHex="#a855f7",t.secondaryHex="#fde68a"):(t.primaryHex="#f59e0b",t.secondaryHex="#fef08a"),t}supernovaGroup=new pe;supernovaImplosionCore;supernovaImplosionMat;supernovaImplosionUniforms;supernovaPillar;supernovaPillarUniforms;supernovaCrescentsMesh;supernovaCrescentUniforms;supernovaCrescentAttrA;supernovaCrescentAttrB;supernovaCrescents=[];supernovaSunburstDisc;supernovaSunburstUniforms;supernovaProminencesMesh;supernovaProminenceUniforms;supernovaMeteorsMesh;supernovaMeteorsUniforms;supernovaMeteorSlots=[];supernovaSparksMesh;supernovaSparksMat;supernovaSparkAngles=new Float32Array(Ps);supernovaSparkSpeeds=new Float32Array(Ps);supernovaSparkHeights=new Float32Array(Ps);supernovaActive=!1;supernovaAgeSec=0;supernovaDetonated=!1;supernovaEchoFired=!1;supernovaVariant=-1;supernovaMaxRadius=Os.SOLAR_SUPERNOVA.radius;supernovaAimRad=0;supernovaHasStorm=!1;supernovaHasVoid=!1;supernovaPrimaryHex="#f97316";supernovaSecondaryHex="#fef08a";supernovaDurationSec=1.48;tsunamiGroup=new pe;tsunamiCrescentsMesh;tsunamiCrescentUniforms;tsunamiCrescentAttrA;tsunamiCrescentAttrB;tsunamiCrescents=[];tsunamiDrawbackRing;tsunamiDrawbackUniforms;tsunamiGeysersMesh;tsunamiGeyserUniforms;tsunamiGeyserAngles=new Float32Array(ks);tsunamiGeyserDelay=new Float32Array(ks);tsunamiIceShardsMesh;tsunamiIceShardUniforms;tsunamiIceAngles=new Float32Array(js);tsunamiIcePhase=new Float32Array(js);tsunamiSprayMesh;tsunamiSprayMat;tsunamiSprayAngles=new Float32Array(Ts);tsunamiSprayPhase=new Float32Array(Ts);tsunamiActive=!1;tsunamiAgeSec=0;tsunamiDetonated=!1;tsunamiMistStep=0;tsunamiArcBoltTimer=0;tsunamiVariant=-1;tsunamiMaxRadius=Os.STORM_SURGE.radius;tsunamiHasCryo=!1;tsunamiHasStorm=!1;tsunamiHasPlasma=!1;tsunamiBioHex="#38bdf8";tsunamiDurationSec=1.56;overdriveConduitGeo;overdriveSpireGeo;overdriveConduitsMesh;overdriveConduitUniforms;overdriveLeyLinesMesh;overdriveLeyLineUniforms;overdriveSpiresMesh;overdriveSpireMat;overdriveSpireUniforms;overdriveSpireEndX=new Float32Array(Es);overdriveSpireEndZ=new Float32Array(Es);overdriveConduitCount=0;overdriveLeyLineCount=0;overdriveConduitAgeSec=0;overdriveConduitDurationSec=.88;overdrivePersistentGroup=new pe;unitSigilPlaneGeo;overdriveHaloMatA;overdriveHaloMatB;overdriveLowerHalosMesh;overdriveUpperHalosMesh;overdriveHostX=new Float32Array(Is);overdriveHostZ=new Float32Array(Is);overdriveHostColorHex=new Array(Is).fill("#c084fc");overdriveBeaconCrown;overdriveBeaconBaseSigil;overdriveSparksMesh;overdriveSparksMat;overdriveVariant=-1;overdriveBeamPulseTimer=0;overdriveArcTimer=0;dawnbreakerGroup=new pe;astrolabeRoot=new pe;astrolabeSigilMat;astrolabeSigilUniforms;astrolabeCrownOuter;astrolabeCrownInner;astrolabeBaseSanctuary;astrolabeSunCore;dawnMotesMesh;dawnMotesMat;dawnHelixGeo;dawnHelixMesh;dawnHelixUniforms;dawnChildSleevesMesh;dawnFurrowNodesMesh;dawnFurrowUniforms;dawnMachRingsMesh;dawnMachRingUniforms;dawnVortexRose;dawnVortexMat;dawnSkyPillar;dawnSkyPillarUniforms;dawnbreakerCastFlashAge=99;dawnbreakerSlamFired=!1;dawnbreakerVariant=-1;dawnTrailTimer=0;dawnOrbitalStrikeTimer=0;dawnInfusionHex="#38bdf8";coherenceSleeveGeo;coherenceRaySleevesMesh;coherenceSleeveUniforms;coherenceSleeveAttr;coherenceRaySleeves=[];coherenceBurstStarsMesh;coherenceBurstStarUniforms;coherenceBurstStarAttr;coherenceBurstRingsMesh;coherenceBurstRingUniforms;coherenceBurstRingAttr;coherenceBurstPillarsMesh;coherenceBurstPillarUniforms;coherenceBurstPillarAttr;coherencePrismBursts=[];ownedGeometries=[];ownedMaterials=[];unregisterTelemetry;activeEffectsCount=0;peakEffectsCount=0;infusionScratch={...fn};prismOrderScratch=[];constructor(){this.group.name="CombatAbilityVfxSuite",this.unitSigilPlaneGeo=new $e(2,2),this.overdriveConduitGeo=ou(32,.115),this.overdriveSpireGeo=new Qe(.06,.36,3.8,16,1,!0);const e=au(72,20),t=e.clone(),i=e.clone(),s=ru(),a=new It(.095,0);a.scale(.55,3.6,.55),this.ownedGeometries.push(this.unitSigilPlaneGeo,this.overdriveConduitGeo,this.overdriveSpireGeo,e,t,i,s,a);const o=new Ln(1,28,20);this.ownedGeometries.push(o);const r=du();this.supernovaImplosionMat=r.material,this.supernovaImplosionUniforms=r.uniforms,this.ownedMaterials.push(this.supernovaImplosionMat),this.supernovaImplosionCore=new le(o,this.supernovaImplosionMat),this.supernovaImplosionCore.position.set(0,4.54,0),this.supernovaImplosionCore.renderOrder=9,this.supernovaGroup.add(this.supernovaImplosionCore);const n=new Qe(.85,2.15,18,32,1,!0);this.ownedGeometries.push(n);const h=ro("#f97316","#fef08a");this.ownedMaterials.push(h.material),this.supernovaPillarUniforms=h.uniforms,this.supernovaPillar=new le(n,h.material),this.supernovaPillar.position.set(0,9.2,0),this.supernovaPillar.renderOrder=8,this.supernovaGroup.add(this.supernovaPillar),this.supernovaCrescentAttrA=new we(new Float32Array(ns*4),4),this.supernovaCrescentAttrA.setUsage(te),this.supernovaCrescentAttrB=new we(new Float32Array(ns*4),4),this.supernovaCrescentAttrB.setUsage(te),t.setAttribute("aCrescentA",this.supernovaCrescentAttrA),t.setAttribute("aCrescentB",this.supernovaCrescentAttrB);const l=lu();this.ownedMaterials.push(l.material),this.supernovaCrescentUniforms=l.uniforms,this.supernovaCrescentsMesh=new ee(t,l.material,ns),this.supernovaCrescentsMesh.frustumCulled=!1,this.supernovaCrescentsMesh.renderOrder=7,this.supernovaCrescentsMesh.visible=!1,ae.identity();for(let X=0;X<ns;X++)this.supernovaCrescentsMesh.setMatrixAt(X,ae),this.supernovaCrescents.push({baseAngle:X/ns*Math.PI*2,angularVel:0,arcHalfSpan:.72,delayNorm:0,speedMult:1,radialWidth:2.1,heightMult:1,spiralSkew:0,seed:X*1.37+.5});this.supernovaGroup.add(this.supernovaCrescentsMesh);const c=hu();this.ownedMaterials.push(c.material),this.supernovaSunburstUniforms=c.uniforms,this.supernovaSunburstDisc=new le(this.unitSigilPlaneGeo,c.material),this.supernovaSunburstDisc.rotation.x=-Math.PI/2,this.supernovaSunburstDisc.position.set(0,.28,0),this.supernovaSunburstDisc.renderOrder=6,this.supernovaGroup.add(this.supernovaSunburstDisc);const d=no();d.uniforms.uPrimaryColor.value.set("#f97316"),d.uniforms.uSecondaryColor.value.set("#fef08a"),this.ownedMaterials.push(d.material),this.supernovaProminenceUniforms=d.uniforms,this.supernovaProminencesMesh=new ee(this.overdriveConduitGeo,d.material,dn),this.supernovaProminencesMesh.instanceMatrix.setUsage(te),this.supernovaProminencesMesh.frustumCulled=!1,this.supernovaProminencesMesh.renderOrder=8,this.supernovaGroup.add(this.supernovaProminencesMesh);const f=vn("#fb923c","#fef9c3");this.ownedMaterials.push(f.material),this.supernovaMeteorsUniforms=f.uniforms,this.supernovaMeteorsMesh=new ee(s,f.material,Si),this.supernovaMeteorsMesh.instanceMatrix.setUsage(te),this.supernovaMeteorsMesh.frustumCulled=!1,this.supernovaMeteorsMesh.renderOrder=9,this.supernovaMeteorsMesh.visible=!1,this.supernovaGroup.add(this.supernovaMeteorsMesh);for(let X=0;X<Si;X++)this.supernovaMeteorSlots.push({active:!1,impacted:!1,delaySec:0,durationSec:.48,startX:0,startZ:0,targetX:4,targetZ:4,peakY:9.5});this.supernovaSparksMat=new Js({color:new G(1.54,1.04,.36),transparent:!0,opacity:.92,blending:De,depthWrite:!1}),this.ownedMaterials.push(this.supernovaSparksMat),this.supernovaSparksMesh=new ee(a,this.supernovaSparksMat,Ps),this.supernovaSparksMesh.instanceMatrix.setUsage(te),this.supernovaSparksMesh.frustumCulled=!1,this.supernovaSparksMesh.renderOrder=9,this.supernovaGroup.add(this.supernovaSparksMesh),this.supernovaGroup.visible=!1,this.group.add(this.supernovaGroup),this.tsunamiCrescentAttrA=new we(new Float32Array(Tt*4),4),this.tsunamiCrescentAttrA.setUsage(te),this.tsunamiCrescentAttrB=new we(new Float32Array(Tt*4),4),this.tsunamiCrescentAttrB.setUsage(te),i.setAttribute("aCrescentA",this.tsunamiCrescentAttrA),i.setAttribute("aCrescentB",this.tsunamiCrescentAttrB);const v=nu();this.ownedMaterials.push(v.material),this.tsunamiCrescentUniforms=v.uniforms,this.tsunamiCrescentsMesh=new ee(i,v.material,Tt),this.tsunamiCrescentsMesh.frustumCulled=!1,this.tsunamiCrescentsMesh.renderOrder=7,this.tsunamiCrescentsMesh.visible=!1,ae.identity();for(let X=0;X<Tt;X++){this.tsunamiCrescentsMesh.setMatrixAt(X,ae);const k=X/Tt*Math.PI*2;this.tsunamiCrescents.push({baseAngle:k,centerAngle:k,angularVel:0,arcHalfSpan:.68,delayNorm:0,speedMult:1,radialWidth:2.1,heightMult:1,spiralSkew:0,seed:X*1.91+.35})}this.tsunamiGroup.add(this.tsunamiCrescentsMesh);const u=lo(!1);u.uniforms.uPrimaryColor.value.set("#38bdf8"),u.uniforms.uSecondaryColor.value.set("#e0f2fe"),this.ownedMaterials.push(u.material),this.tsunamiDrawbackUniforms=u.uniforms,this.tsunamiDrawbackRing=new le(this.unitSigilPlaneGeo,u.material),this.tsunamiDrawbackRing.rotation.x=-Math.PI/2,this.tsunamiDrawbackRing.position.set(0,.27,0),this.tsunamiDrawbackRing.renderOrder=6,this.tsunamiGroup.add(this.tsunamiDrawbackRing);const p=new Qe(.18,.62,1,18,1,!0);p.translate(0,.5,0),this.ownedGeometries.push(p);const S=ro("#0ea5e9","#f0f9ff");this.ownedMaterials.push(S.material),this.tsunamiGeyserUniforms=S.uniforms,this.tsunamiGeysersMesh=new ee(p,S.material,ks),this.tsunamiGeysersMesh.instanceMatrix.setUsage(te),this.tsunamiGeysersMesh.frustumCulled=!1,this.tsunamiGeysersMesh.renderOrder=8,this.tsunamiGeysersMesh.visible=!1,this.tsunamiGroup.add(this.tsunamiGeysersMesh);const M=vn("#38bdf8","#f0f9ff");this.ownedMaterials.push(M.material),this.tsunamiIceShardUniforms=M.uniforms,this.tsunamiIceShardsMesh=new ee(s,M.material,js),this.tsunamiIceShardsMesh.instanceMatrix.setUsage(te),this.tsunamiIceShardsMesh.frustumCulled=!1,this.tsunamiIceShardsMesh.renderOrder=8,this.tsunamiIceShardsMesh.visible=!1,this.tsunamiGroup.add(this.tsunamiIceShardsMesh);const g=new It(.075,0);g.scale(.5,3.2,.5),this.ownedGeometries.push(g),this.tsunamiSprayMat=new Js({color:new G(.96,1.34,1.48),transparent:!0,opacity:.84,blending:De,depthWrite:!1}),this.ownedMaterials.push(this.tsunamiSprayMat),this.tsunamiSprayMesh=new ee(g,this.tsunamiSprayMat,Ts),this.tsunamiSprayMesh.instanceMatrix.setUsage(te),this.tsunamiSprayMesh.frustumCulled=!1,this.tsunamiSprayMesh.renderOrder=8,this.tsunamiGroup.add(this.tsunamiSprayMesh),this.tsunamiGroup.visible=!1,this.group.add(this.tsunamiGroup);const x=no();x.uniforms.uPrimaryColor.value.set("#ffffff"),x.uniforms.uSecondaryColor.value.set("#fde68a"),this.ownedMaterials.push(x.material),this.overdriveConduitUniforms=x.uniforms,this.overdriveConduitsMesh=new ee(this.overdriveConduitGeo,x.material,Es),this.overdriveConduitsMesh.instanceMatrix.setUsage(te),this.overdriveConduitsMesh.frustumCulled=!1,this.overdriveConduitsMesh.renderOrder=8,this.overdriveConduitsMesh.count=0,this.overdriveConduitsMesh.visible=!1;const y=no();y.uniforms.uPrimaryColor.value.set("#ffffff"),y.uniforms.uSecondaryColor.value.set("#e0f2fe"),this.ownedMaterials.push(y.material),this.overdriveLeyLineUniforms=y.uniforms,this.overdriveLeyLinesMesh=new ee(this.overdriveConduitGeo,y.material,io),this.overdriveLeyLinesMesh.instanceMatrix.setUsage(te),this.overdriveLeyLinesMesh.frustumCulled=!1,this.overdriveLeyLinesMesh.renderOrder=8,this.overdriveLeyLinesMesh.count=0,this.overdriveLeyLinesMesh.visible=!1;const _=gn("#ffffff","#fde68a",!1);this.overdriveSpireMat=_.material,this.overdriveSpireUniforms=_.uniforms,this.ownedMaterials.push(this.overdriveSpireMat),this.overdriveSpiresMesh=new ee(this.overdriveSpireGeo,this.overdriveSpireMat,Es),this.overdriveSpiresMesh.instanceMatrix.setUsage(te),this.overdriveSpiresMesh.frustumCulled=!1,this.overdriveSpiresMesh.renderOrder=8,this.overdriveSpiresMesh.count=0,this.overdriveSpiresMesh.visible=!1,this.group.add(this.overdriveConduitsMesh,this.overdriveSpiresMesh),this.overdriveHaloMatA=ho("#fde68a","#ffffff"),this.overdriveHaloMatB=ho("#f8fafc","#ffffff"),this.ownedMaterials.push(this.overdriveHaloMatA.material,this.overdriveHaloMatB.material),this.overdriveLowerHalosMesh=new ee(this.unitSigilPlaneGeo,this.overdriveHaloMatA.material,Is),this.overdriveLowerHalosMesh.instanceMatrix.setUsage(te),this.overdriveLowerHalosMesh.frustumCulled=!1,this.overdriveLowerHalosMesh.renderOrder=7,this.overdriveLowerHalosMesh.count=0,this.overdriveLowerHalosMesh.visible=!1,this.overdriveUpperHalosMesh=new ee(this.unitSigilPlaneGeo,this.overdriveHaloMatB.material,Is),this.overdriveUpperHalosMesh.instanceMatrix.setUsage(te),this.overdriveUpperHalosMesh.frustumCulled=!1,this.overdriveUpperHalosMesh.renderOrder=7,this.overdriveUpperHalosMesh.count=0,this.overdriveUpperHalosMesh.visible=!1,We.set("#c084fc");for(let X=0;X<Es;X++)this.overdriveConduitsMesh.setColorAt(X,We),this.overdriveSpiresMesh.setColorAt(X,We);for(let X=0;X<io;X++)this.overdriveLeyLinesMesh.setColorAt(X,We);for(let X=0;X<Is;X++)this.overdriveLowerHalosMesh.setColorAt(X,We),this.overdriveUpperHalosMesh.setColorAt(X,We);this.overdrivePersistentGroup.add(this.overdriveLowerHalosMesh,this.overdriveUpperHalosMesh,this.overdriveLeyLinesMesh),this.overdriveBeaconCrown=new le(this.unitSigilPlaneGeo,this.overdriveHaloMatA.material),this.overdriveBeaconCrown.rotation.x=-Math.PI/2,this.overdriveBeaconCrown.position.set(0,6.32,0),this.overdriveBeaconCrown.scale.setScalar(1.42),this.overdriveBeaconCrown.renderOrder=8,this.overdriveBeaconBaseSigil=new le(this.unitSigilPlaneGeo,this.overdriveHaloMatB.material),this.overdriveBeaconBaseSigil.rotation.x=-Math.PI/2,this.overdriveBeaconBaseSigil.position.set(0,.38,0),this.overdriveBeaconBaseSigil.scale.setScalar(2.35),this.overdriveBeaconBaseSigil.renderOrder=7,this.overdrivePersistentGroup.add(this.overdriveBeaconCrown,this.overdriveBeaconBaseSigil),this.overdriveSparksMat=new Js({color:new G(1.42,1.18,1.52),transparent:!0,opacity:.85,blending:De,depthWrite:!1}),this.ownedMaterials.push(this.overdriveSparksMat),this.overdriveSparksMesh=new ee(a,this.overdriveSparksMat,un),this.overdriveSparksMesh.instanceMatrix.setUsage(te),this.overdriveSparksMesh.frustumCulled=!1,this.overdriveSparksMesh.renderOrder=8,this.overdrivePersistentGroup.add(this.overdriveSparksMesh),this.overdrivePersistentGroup.visible=!1,this.group.add(this.overdrivePersistentGroup);const A=uu();this.astrolabeSigilMat=A.material,this.astrolabeSigilUniforms=A.uniforms,this.ownedMaterials.push(this.astrolabeSigilMat),this.astrolabeCrownOuter=new le(this.unitSigilPlaneGeo,this.astrolabeSigilMat),this.astrolabeCrownOuter.rotation.x=-Math.PI/2,this.astrolabeCrownOuter.scale.setScalar(1.92),this.astrolabeCrownOuter.renderOrder=9,this.astrolabeCrownInner=new le(this.unitSigilPlaneGeo,this.astrolabeSigilMat),this.astrolabeCrownInner.rotation.x=-Math.PI/2,this.astrolabeCrownInner.position.y=.12,this.astrolabeCrownInner.scale.setScalar(1.24),this.astrolabeCrownInner.renderOrder=9;const C=new It(.24,0);C.scale(.85,1.48,.85),this.ownedGeometries.push(C),this.astrolabeSunCore=new le(C,this.supernovaImplosionMat),this.astrolabeSunCore.position.y=.08,this.astrolabeSunCore.renderOrder=10,this.astrolabeRoot.position.set(0,6.38,0),this.astrolabeRoot.add(this.astrolabeCrownOuter,this.astrolabeCrownInner,this.astrolabeSunCore),this.astrolabeBaseSanctuary=new le(this.unitSigilPlaneGeo,this.astrolabeSigilMat),this.astrolabeBaseSanctuary.rotation.x=-Math.PI/2,this.astrolabeBaseSanctuary.position.set(0,.36,0),this.astrolabeBaseSanctuary.scale.setScalar(3.05),this.astrolabeBaseSanctuary.renderOrder=7,this.dawnMotesMat=new Js({color:new G(1.52,1.24,.56),transparent:!0,opacity:.85,blending:De,depthWrite:!1}),this.ownedMaterials.push(this.dawnMotesMat),this.dawnMotesMesh=new ee(a,this.dawnMotesMat,pn),this.dawnMotesMesh.instanceMatrix.setUsage(te),this.dawnMotesMesh.frustumCulled=!1,this.dawnMotesMesh.renderOrder=9,this.dawnHelixGeo=new Qe(.26,.34,1,36,28,!0),this.ownedGeometries.push(this.dawnHelixGeo);const w=fu();this.ownedMaterials.push(w.material),this.dawnHelixUniforms=w.uniforms,this.dawnHelixMesh=new le(this.dawnHelixGeo,w.material),this.dawnHelixMesh.frustumCulled=!1,this.dawnHelixMesh.renderOrder=8,this.dawnChildSleevesMesh=new ee(this.dawnHelixGeo,w.material,mn),this.dawnChildSleevesMesh.instanceMatrix.setUsage(te),this.dawnChildSleevesMesh.frustumCulled=!1,this.dawnChildSleevesMesh.renderOrder=8,this.dawnChildSleevesMesh.count=0,this.dawnChildSleevesMesh.visible=!1,this.dawnbreakerGroup.add(this.dawnChildSleevesMesh);const R=cu();this.ownedMaterials.push(R.material),this.dawnFurrowUniforms=R.uniforms,this.dawnFurrowNodesMesh=new ee(this.unitSigilPlaneGeo,R.material,ao),this.dawnFurrowNodesMesh.instanceMatrix.setUsage(te),this.dawnFurrowNodesMesh.frustumCulled=!1,this.dawnFurrowNodesMesh.renderOrder=6,this.dawnFurrowNodesMesh.visible=!1;const I=new $e(2,2);I.rotateX(-Math.PI/2),this.ownedGeometries.push(I);const T=lo(!1);T.uniforms.uPrimaryColor.value.set("#fde68a"),T.uniforms.uSecondaryColor.value.set("#7dd3fc"),this.ownedMaterials.push(T.material),this.dawnMachRingUniforms=T.uniforms,this.dawnMachRingsMesh=new ee(I,T.material,oo),this.dawnMachRingsMesh.instanceMatrix.setUsage(te),this.dawnMachRingsMesh.frustumCulled=!1,this.dawnMachRingsMesh.renderOrder=9,this.dawnMachRingsMesh.visible=!1,this.dawnVortexMat=ho("#fde68a","#38bdf8"),this.ownedMaterials.push(this.dawnVortexMat.material),this.dawnVortexRose=new le(this.unitSigilPlaneGeo,this.dawnVortexMat.material),this.dawnVortexRose.rotation.x=-Math.PI/2,this.dawnVortexRose.renderOrder=8;const E=new Qe(1.05,2.55,24,32,1,!0);this.ownedGeometries.push(E);const P=ro("#f59e0b","#fef9c3");this.ownedMaterials.push(P.material),this.dawnSkyPillarUniforms=P.uniforms,this.dawnSkyPillar=new le(E,P.material),this.dawnSkyPillar.position.set(0,12.2,0),this.dawnSkyPillar.renderOrder=8,this.dawnSkyPillar.visible=!1,this.dawnbreakerGroup.visible=!1,this.dawnbreakerGroup.add(this.astrolabeRoot,this.astrolabeBaseSanctuary,this.dawnMotesMesh,this.dawnHelixMesh,this.dawnFurrowNodesMesh,this.dawnMachRingsMesh,this.dawnVortexRose,this.dawnSkyPillar),this.group.add(this.dawnbreakerGroup),this.coherenceSleeveGeo=new Qe(.16,.16,1,16,1,!0),this.coherenceSleeveGeo.rotateX(Math.PI/2),this.coherenceSleeveGeo.translate(0,0,.5),this.coherenceSleeveAttr=new we(new Float32Array(Mi*4),4),this.coherenceSleeveAttr.setUsage(te),this.coherenceSleeveGeo.setAttribute("aSleeveMeta",this.coherenceSleeveAttr);const B=new $e(3,3);this.coherenceBurstStarAttr=new we(new Float32Array(Vt*4),4),this.coherenceBurstStarAttr.setUsage(te),B.setAttribute("aSleeveMeta",this.coherenceBurstStarAttr);const H=new $e(3.8,3.8);H.rotateX(-Math.PI/2),this.coherenceBurstRingAttr=new we(new Float32Array(Vt*4),4),this.coherenceBurstRingAttr.setUsage(te),H.setAttribute("aSleeveMeta",this.coherenceBurstRingAttr);const L=this.overdriveSpireGeo.clone();this.coherenceBurstPillarAttr=new we(new Float32Array(Vt*4),4),this.coherenceBurstPillarAttr.setUsage(te),L.setAttribute("aSleeveMeta",this.coherenceBurstPillarAttr),this.ownedGeometries.push(this.coherenceSleeveGeo,B,H,L);const F=mu();this.ownedMaterials.push(F.material),this.coherenceSleeveUniforms=F.uniforms,this.coherenceRaySleevesMesh=new ee(this.coherenceSleeveGeo,F.material,Mi),this.coherenceRaySleevesMesh.instanceMatrix.setUsage(te),this.coherenceRaySleevesMesh.frustumCulled=!1,this.coherenceRaySleevesMesh.renderOrder=9,this.coherenceRaySleevesMesh.count=0,this.coherenceRaySleevesMesh.visible=!1,We.set("#fde68a");for(let X=0;X<Mi;X++)this.coherenceRaySleevesMesh.setColorAt(X,We),this.coherenceRaySleeves.push({matrix:new Y,primaryColor:new G("#fde68a"),secondaryColor:new G("#67e8f9"),active:!1,delaySec:0,ageSec:0,durationSec:.48});this.group.add(this.coherenceRaySleevesMesh);const O=pu(),q=lo(!0);q.uniforms.uPrimaryColor.value.set("#ffffff"),q.uniforms.uSecondaryColor.value.set("#e0f2fe");const re=gn("#ffffff","#fef9c3",!0);this.ownedMaterials.push(O.material,q.material,re.material),this.coherenceBurstStarUniforms=O.uniforms,this.coherenceBurstRingUniforms=q.uniforms,this.coherenceBurstPillarUniforms=re.uniforms,this.coherenceBurstStarsMesh=new ee(B,O.material,Vt),this.coherenceBurstStarsMesh.instanceMatrix.setUsage(te),this.coherenceBurstStarsMesh.frustumCulled=!1,this.coherenceBurstStarsMesh.renderOrder=10,this.coherenceBurstStarsMesh.count=0,this.coherenceBurstStarsMesh.visible=!1,this.coherenceBurstRingsMesh=new ee(H,q.material,Vt),this.coherenceBurstRingsMesh.instanceMatrix.setUsage(te),this.coherenceBurstRingsMesh.frustumCulled=!1,this.coherenceBurstRingsMesh.renderOrder=9,this.coherenceBurstRingsMesh.count=0,this.coherenceBurstRingsMesh.visible=!1,this.coherenceBurstPillarsMesh=new ee(L,re.material,Vt),this.coherenceBurstPillarsMesh.instanceMatrix.setUsage(te),this.coherenceBurstPillarsMesh.frustumCulled=!1,this.coherenceBurstPillarsMesh.renderOrder=8,this.coherenceBurstPillarsMesh.count=0,this.coherenceBurstPillarsMesh.visible=!1,We.set("#fde68a");for(let X=0;X<Vt;X++)this.coherenceBurstStarsMesh.setColorAt(X,We),this.coherenceBurstRingsMesh.setColorAt(X,We),this.coherenceBurstPillarsMesh.setColorAt(X,We),this.coherencePrismBursts.push({x:0,y:0,z:0,primaryColor:new G("#fde68a"),active:!1,delaySec:0,ageSec:0,durationSec:.64});this.group.add(this.coherenceBurstStarsMesh,this.coherenceBurstRingsMesh,this.coherenceBurstPillarsMesh);const he=2+Es+Mi+Vt;this.unregisterTelemetry=Gi({name:"vfx_combat_abilities_3d",getStats:()=>({name:"vfx_combat_abilities_3d",activeCount:this.activeEffectsCount,freeCount:Math.max(0,he-this.activeEffectsCount),capacity:he,peakActive:this.peakEffectsCount,expansionCount:0})})}pickNextVariant(e){return e<0?Math.floor(Math.random()*3):(e+1+Math.floor(Math.random()*2))%3}triggerSolarSupernova(e){this.supernovaVariant=this.pickNextVariant(this.supernovaVariant);const t=this.supernovaVariant,i=fs.summarizeBuildInfusion(e?.modulesMap,this.infusionScratch);this.supernovaActive=!0,this.supernovaAgeSec=0,this.supernovaDetonated=!1,this.supernovaEchoFired=!1,this.supernovaMaxRadius=Math.max(Os.SOLAR_SUPERNOVA.radius,e?.effectiveRadius??Os.SOLAR_SUPERNOVA.radius),this.supernovaAimRad=e?.aimRad??Math.random()*Math.PI*2,this.supernovaHasStorm=i.hasStorm,this.supernovaHasVoid=i.hasVoid,this.supernovaPrimaryHex=i.dominant==="VOID"?"#c084fc":i.dominant==="CRYO"?"#38bdf8":i.dominant==="STORM"?"#f59e0b":"#f97316",this.supernovaSecondaryHex=i.dominant==="CRYO"?"#fef08a":i.dominant==="STORM"?"#7dd3fc":"#fef08a",this.supernovaImplosionUniforms.uVoidEclipseMix.value=i.hasVoid?.85:0,this.supernovaImplosionUniforms.uRimColor.value.set(this.supernovaPrimaryHex),this.supernovaPillarUniforms.uWarmColor.value.set(this.supernovaPrimaryHex),this.supernovaSunburstUniforms.uSeed.value=Math.random()*6.283,this.supernovaSunburstUniforms.uPrimaryColor.value.set(this.supernovaPrimaryHex),this.supernovaSunburstUniforms.uSecondaryColor.value.set(this.supernovaSecondaryHex),this.supernovaProminenceUniforms.uPrimaryColor.value.set(this.supernovaPrimaryHex),this.supernovaProminenceUniforms.uSecondaryColor.value.set(this.supernovaSecondaryHex);const s=this.supernovaAimRad+(Math.random()-.5)*.65,a=Math.random()<.5?1:-1;for(let h=0;h<ns;h++){const l=this.supernovaCrescents[h],c=h/ns;if(l.seed=Math.random()*25+h*1.7,l.baseAngle=s+c*Math.PI*2+(Math.random()-.5)*.28,t===2)l.spiralSkew=a*(.48+Math.random()*.24),l.angularVel=a*(1.55+h%2*.45),l.arcHalfSpan=.68+Math.random()*.16,l.delayNorm=h%2*.08,l.radialWidth=1.95,l.heightMult=1.05+h%3*.18;else if(t===1)l.spiralSkew=(Math.random()-.5)*.18,l.angularVel=(Math.random()-.5)*.45,l.arcHalfSpan=.58+Math.random()*.22,l.delayNorm=h%3*.05,l.radialWidth=1.85,l.heightMult=.92+Math.random()*.35;else{const d=h===0;d&&(l.baseAngle=this.supernovaAimRad),l.spiralSkew=(Math.random()-.5)*.24,l.angularVel=(Math.random()-.5)*.55,l.arcHalfSpan=d?.92:.62+Math.random()*.24,l.delayNorm=d?0:.03+h%3*.045,l.radialWidth=d?2.35:1.95,l.heightMult=d?1.42:.95+Math.random()*.38}l.speedMult=.92+Math.random()*.18,this.supernovaCrescentAttrA.setXYZW(h,l.baseAngle,l.arcHalfSpan,1.35,l.radialWidth),this.supernovaCrescentAttrB.setXYZW(h,1.35,l.spiralSkew,l.seed,0)}this.supernovaCrescentUniforms.uPrimaryColor.value.set(this.supernovaPrimaryHex),this.supernovaCrescentUniforms.uSecondaryColor.value.set(this.supernovaSecondaryHex),this.supernovaCrescentsMesh.visible=!1;for(let h=0;h<Ps;h++)this.supernovaSparkAngles[h]=h/Ps*Math.PI*2+(Math.random()-.5)*.24,this.supernovaSparkSpeeds[h]=.62+Math.random()*.62,this.supernovaSparkHeights[h]=2+Math.random()*4.4;const o=t===0?dn:8;this.supernovaProminencesMesh.count=o;for(let h=0;h<o;h++){const l=s+h/o*Math.PI*2+(Math.random()-.5)*.34,c=t===2?a*.42:(Math.random()-.5)*.38,d=4.6+Math.random()*Math.min(8.5,this.supernovaMaxRadius*.58);Le.set(Math.cos(l)*1.15,4.54,Math.sin(l)*1.15),Fe.set(Math.cos(l+c)*d,.34,Math.sin(l+c)*d);const f=Le.distanceTo(Fe);Oe.position.copy(Le),Oe.lookAt(Fe),Oe.scale.set(1.15+Math.random()*.4,1.55+Math.random()*1.25,f),Oe.updateMatrix(),this.supernovaProminencesMesh.setMatrixAt(h,Oe.matrix)}this.supernovaProminencesMesh.instanceMatrix.needsUpdate=!0;const r=e?.enemyPositionsXZ,n=e?.targetEpicenterXZ;this.supernovaMeteorsUniforms.uCoreColor.value.set(this.supernovaPrimaryHex),this.supernovaMeteorsUniforms.uRimColor.value.set("#fef9c3");for(let h=0;h<Si;h++){const l=this.supernovaMeteorSlots[h],c=!!n&&h<4;if(l.active=c||t===1,l.impacted=!1,c&&n){const d=Math.atan2(n.z,n.x),f=h/4*Math.PI*2,v=h===0?0:1.05+h%2*.45;l.delaySec=h===0?.02:.05+h*.032,l.durationSec=h===0?.16:.22+h*.035,l.startX=Math.cos(d)*.95,l.startZ=Math.sin(d)*.95,l.targetX=n.x+Math.cos(f)*v,l.targetZ=n.z+Math.sin(f)*v,l.peakY=h===0?9.4:7.8+h*.65}else{l.delaySec=.11+h*.046+Math.random()*.03,l.durationSec=.38+Math.random()*.14;const d=s+h/Si*Math.PI*2;if(l.startX=Math.cos(d)*.95,l.startZ=Math.sin(d)*.95,r&&r.length>0&&h<r.length*2){const f=r[h%r.length],v=Math.hypot(f.x,f.z),u=v>this.supernovaMaxRadius&&v>.1?this.supernovaMaxRadius/v:1;l.targetX=f.x*u+(Math.random()-.5)*1.3,l.targetZ=f.z*u+(Math.random()-.5)*1.3}else{const f=4.5+Math.random()*Math.max(5.5,this.supernovaMaxRadius-5),v=d+(Math.random()-.5)*.52;l.targetX=Math.cos(v)*f,l.targetZ=Math.sin(v)*f}l.peakY=8.2+Math.random()*3.4}}return this.supernovaMeteorsMesh.visible=!1,this.supernovaGroup.visible=!0,t}triggerTidalTsunami(e){this.tsunamiVariant=this.pickNextVariant(this.tsunamiVariant);const t=this.tsunamiVariant,i=fs.summarizeBuildInfusion(e?.modulesMap,this.infusionScratch);this.tsunamiActive=!0,this.tsunamiAgeSec=0,this.tsunamiDetonated=!1,this.tsunamiMistStep=0,this.tsunamiArcBoltTimer=0,this.tsunamiMaxRadius=Math.max(Os.STORM_SURGE.radius,e?.effectiveRadius??Os.STORM_SURGE.radius),this.tsunamiHasCryo=i.hasCryo,this.tsunamiHasStorm=i.hasStorm,this.tsunamiHasPlasma=i.hasPlasma,this.tsunamiBioHex=i.dominant==="VOID"?"#c084fc":i.dominant==="PLASMA"?"#fbbf24":i.dominant==="STORM"?"#fde047":"#38bdf8";const s=e?.aimRad??Math.random()*Math.PI*2,a=Math.random()<.5?1:-1,o=i.hasCryo?.85:0;for(let r=0;r<Tt;r++){const n=this.tsunamiCrescents[r];if(n.seed=Math.random()*30+r*2.13,t===0){const h=r===0,l=r%2;n.baseAngle=h?s:s+r/Tt*Math.PI*2+(Math.random()-.5)*.25,n.angularVel=(Math.random()-.5)*.22,n.arcHalfSpan=h?.88:.56+Math.random()*.2,n.delayNorm=h?0:l*.085+Math.random()*.03,n.speedMult=h?1.04:.94+Math.random()*.12,n.radialWidth=h?2.45:1.92+Math.random()*.35,n.heightMult=h?1.36:.88+Math.random()*.34,n.spiralSkew=(Math.random()-.5)*.16}else t===1?(n.baseAngle=s+r/Tt*Math.PI*2,n.angularVel=a*(1.28+r%2*.32),n.arcHalfSpan=.62+Math.random()*.16,n.delayNorm=r%2*.065,n.speedMult=.96+r%3*.05,n.radialWidth=2.05,n.heightMult=1.04+r%2*.22,n.spiralSkew=a*(.52+Math.random()*.18)):(n.baseAngle=s+r/Tt*Math.PI*2+(Math.random()-.5)*.22,n.angularVel=(Math.random()-.5)*.35,n.arcHalfSpan=.52+Math.random()*.18,n.delayNorm=r%3*.045,n.speedMult=.95+Math.random()*.14,n.radialWidth=1.85+Math.random()*.32,n.heightMult=1.12+Math.random()*.32,n.spiralSkew=(Math.random()-.5)*.22);if(e?.coneMaxRadius&&(r===0||r===1)){const h=Math.max(1.12,e.coneMaxRadius/Math.max(6,this.tsunamiMaxRadius));n.baseAngle=s+(r===0?0:(Math.random()-.5)*.24),n.angularVel=0,n.arcHalfSpan=r===0?.98:.78,n.delayNorm=r===0?0:.055,n.speedMult=r===0?h:h*.88,n.radialWidth=r===0?2.62:2.25,n.heightMult=r===0?1.54:1.28,n.spiralSkew=0}n.centerAngle=n.baseAngle,this.tsunamiCrescentAttrA.setXYZW(r,n.baseAngle,n.arcHalfSpan,1.65,n.radialWidth),this.tsunamiCrescentAttrB.setXYZW(r,1.38,n.spiralSkew,n.seed,0)}this.tsunamiCrescentUniforms.uCryoMix.value=o,this.tsunamiCrescentUniforms.uBioColor.value.set(this.tsunamiBioHex),this.tsunamiCrescentsMesh.visible=!1;for(let r=0;r<Ts;r++)this.tsunamiSprayAngles[r]=r/Ts*Math.PI*2+(Math.random()-.5)*.18,this.tsunamiSprayPhase[r]=Math.random();for(let r=0;r<ks;r++)this.tsunamiGeyserAngles[r]=s+r/ks*Math.PI*2+(Math.random()-.5)*.28,this.tsunamiGeyserDelay[r]=t===1?.04+r%2*.08:.06+r/ks*.42;this.tsunamiGeyserUniforms.uWarmColor.value.set(i.hasCryo?"#38bdf8":"#0284c7"),this.tsunamiGeyserUniforms.uCoreColor.value.set("#f0f9ff");for(let r=0;r<js;r++)this.tsunamiIceAngles[r]=r/js*Math.PI*2+(Math.random()-.5)*.25,this.tsunamiIcePhase[r]=Math.random();return this.tsunamiIceShardsMesh.visible=!1,this.tsunamiGeysersMesh.visible=!1,this.tsunamiDrawbackRing.visible=!0,this.tsunamiGroup.visible=!0,t}triggerPrismOverdriveCast(e,t=0){this.overdriveVariant=this.pickNextVariant(this.overdriveVariant);const i=this.overdriveVariant;this.overdriveBeamPulseTimer=.08,this.prismOrderScratch.length=0;for(const l of e.values())this.prismOrderScratch.push(l);i===0?this.prismOrderScratch.sort((l,c)=>{de(l.q,l.r,Se);const d=Math.hypot(Se.x,Se.z);de(c.q,c.r,Se);const f=Math.hypot(Se.x,Se.z);return d-f}):i===1?this.prismOrderScratch.sort((l,c)=>{de(l.q,l.r,Se);const d=((Math.atan2(Se.z,Se.x)-t)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);de(c.q,c.r,Se);const f=((Math.atan2(Se.z,Se.x)-t)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return d-f}):this.prismOrderScratch.sort((l,c)=>(c.level??1)-(l.level??1));let s=0,a=0,o=0,r=4.54,n=0,h=0;for(let l=0;l<this.prismOrderScratch.length&&!(s>=Es);l++){const c=this.prismOrderScratch[l];de(c.q,c.r,Se);const d=wh[c.type]??1.72,f=zt[c.type]?.beamHaloHex??"#c084fc";We.set(f);const v=Math.atan2(Se.z,Se.x),u=i===0&&l>0?o:Math.cos(v)*1.25,p=i===0&&l>0?r:4.54,S=i===0&&l>0?n:Math.sin(v)*1.25;if(this.writeOverdriveConduitInstance(s,u,p,S,Se.x,d,Se.z,We)&&s++,i===0&&l>0&&h<io){Le.set(o,r+.18,n),Fe.set(Se.x,d+.18,Se.z);const M=Le.distanceTo(Fe);M>.3&&(Oe.position.copy(Le),Oe.lookAt(Fe),Oe.scale.set(.68,.55,M),Oe.updateMatrix(),this.overdriveLeyLinesMesh.setMatrixAt(h,Oe.matrix),this.overdriveLeyLinesMesh.setColorAt(h,We),h++)}if(o=Se.x,r=d,n=Se.z,a<this.coherencePrismBursts.length){const M=this.coherencePrismBursts[a++];M.x=Se.x,M.y=0,M.z=Se.z,M.primaryColor.set(f),M.active=!0,M.delaySec=.04+l*.048,M.ageSec=0,M.durationSec=.62}}if(s===0){We.set("#c084fc");for(let l=0;l<6;l++){const c=t+l/6*Math.PI*2;this.writeOverdriveConduitInstance(s,Math.cos(c)*1.25,4.54,Math.sin(c)*1.25,Math.cos(c)*4.2,.95,Math.sin(c)*4.2,We)&&s++}}return this.overdriveConduitCount=s,this.overdriveLeyLineCount=h,this.overdriveConduitAgeSec=0,this.overdriveConduitUniforms.uProgress.value=.01,this.overdriveConduitsMesh.count=s,this.overdriveSpiresMesh.count=s,this.overdriveConduitsMesh.visible=s>0,this.overdriveSpiresMesh.visible=s>0,s>0&&(this.overdriveConduitsMesh.instanceMatrix.needsUpdate=!0,this.overdriveConduitsMesh.instanceColor&&(this.overdriveConduitsMesh.instanceColor.needsUpdate=!0),this.overdriveSpiresMesh.instanceMatrix.needsUpdate=!0,this.overdriveSpiresMesh.instanceColor&&(this.overdriveSpiresMesh.instanceColor.needsUpdate=!0)),this.overdriveLeyLinesMesh.count=h,this.overdriveLeyLinesMesh.visible=h>0,h>0&&(this.overdriveLeyLinesMesh.instanceMatrix.needsUpdate=!0,this.overdriveLeyLinesMesh.instanceColor&&(this.overdriveLeyLinesMesh.instanceColor.needsUpdate=!0)),i}writeOverdriveConduitInstance(e,t,i,s,a,o,r,n){Le.set(t,i,s),Fe.set(a,o,r),be.subVectors(Fe,Le);const h=be.length();if(h<.2)return!1;const l=Math.min(3.8,1.25+h*.2);return Oe.position.copy(Le),Oe.lookAt(Fe),Oe.scale.set(1,l,h),Oe.updateMatrix(),this.overdriveConduitsMesh.setMatrixAt(e,Oe.matrix),this.overdriveConduitsMesh.setColorAt(e,n),this.overdriveSpireEndX[e]=a,this.overdriveSpireEndZ[e]=r,ue.set(a,2.15,r),ce.identity(),ne.set(1,1,1),ae.compose(ue,ce,ne),this.overdriveSpiresMesh.setMatrixAt(e,ae),this.overdriveSpiresMesh.setColorAt(e,n),!0}triggerDawnbreakerCast(e){this.dawnbreakerVariant=this.pickNextVariant(this.dawnbreakerVariant);const t=this.dawnbreakerVariant,i=fs.summarizeBuildInfusion(e,this.infusionScratch);return this.dawnbreakerCastFlashAge=0,this.dawnbreakerSlamFired=!1,this.dawnTrailTimer=0,this.dawnOrbitalStrikeTimer=.22,this.dawnInfusionHex=t===2?"#c084fc":i.dominant==="SOLAR"?"#38bdf8":i.primaryHex,this.dawnHelixUniforms.uMode.value=t,this.dawnHelixUniforms.uInfusionColor.value.set(this.dawnInfusionHex),this.astrolabeSigilUniforms.uAccentColor.value.set(this.dawnInfusionHex),this.dawnFurrowUniforms.uPrimaryColor.value.set(t===2?"#fbbf24":"#fde68a"),this.dawnFurrowUniforms.uSecondaryColor.value.set(this.dawnInfusionHex),this.dawnMachRingUniforms.uPrimaryColor.value.set("#fde68a"),this.dawnMachRingUniforms.uSecondaryColor.value.set(this.dawnInfusionHex),this.dawnSkyPillarUniforms.uWarmColor.value.set(t===2?"#a855f7":"#f59e0b"),this.dawnSkyPillarUniforms.uCoreColor.value.set("#fef9c3"),this.dawnbreakerGroup.visible=!0,t}triggerCoherenceSurge(e,t,i,s){this.spawnRayPulseSleeves(e,s,.48);let a=0;for(const o of t.values()){if(a>=Vt)break;if(!(i.length===0||i.includes(o.id)))continue;const n=zt[o.type]?.beamHaloHex??"#fde68a";de(o.q,o.r,Se);const h=this.coherencePrismBursts[a];h.x=Se.x,h.y=0,h.z=Se.z,h.primaryColor.set(n),h.active=!0,h.delaySec=Math.min(.22,.04+a*.035),h.ageSec=0,h.durationSec=.64,a++}if(a<Vt){const o=Math.cos(s),r=Math.sin(s),n=this.coherencePrismBursts[a];n.x=o*1.38,n.y=3.06,n.z=r*1.38,n.primaryColor.set("#38bdf8"),n.active=!0,n.delaySec=0,n.ageSec=0,n.durationSec=.64}}spawnRayPulseSleeves(e,t,i){let s=0;for(let a=0;a<e.length&&s<Mi;a++){const o=e[a];if(o.isSpireCelestialBeam||o.isTeslaSeaFence)continue;const r=o.depth===0&&!o.isAutonomousPulse&&Math.hypot(o.startX,o.startZ)<1.8,n=o.startAnchorY??(r?4.54:1.72),h=o.endAnchorY??(o.hitModuleId?1.72:.52);r?Le.set(o.dirX*1.38,n,o.dirZ*1.38):Le.set(o.startX,n,o.startZ),Fe.set(o.endX,h,o.endZ);const l=Le.distanceTo(Fe);if(l<.2)continue;const c=this.coherenceRaySleeves[s++];Oe.position.copy(Le),Oe.lookAt(Fe);const d=o.depth===0?1.22:.96;Oe.scale.set(d,d,l),Oe.updateMatrix(),c.matrix.copy(Oe.matrix),c.primaryColor.set(o.haloHex||"#fde68a"),c.secondaryColor.set(o.coreHex||"#67e8f9"),c.active=!0,c.delaySec=Math.min(.24,o.depth*.052),c.ageSec=0,c.durationSec=i}if(s===0){const a=Math.cos(t),o=Math.sin(t);Le.set(a*1.38,4.54,o*1.38),Fe.set(a*16,.52,o*16);const r=this.coherenceRaySleeves[0];Oe.position.copy(Le),Oe.lookAt(Fe),Oe.scale.set(1.22,1.22,Le.distanceTo(Fe)),Oe.updateMatrix(),r.matrix.copy(Oe.matrix),r.primaryColor.set("#fde68a"),r.secondaryColor.set("#67e8f9"),r.active=!0,r.delaySec=0,r.ageSec=0,r.durationSec=i}}getTransientLightBoost(e){let t=0;if(this.supernovaActive)if(this.supernovaAgeSec<.095){const i=Math.sin(this.supernovaAgeSec/.095*Math.PI);t=Math.min(t,-.58*i)}else{const i=(this.supernovaAgeSec-.095)/Math.max(.2,this.supernovaDurationSec-.095),s=Math.max(0,1-i/.72);t=Math.max(t,s*1.42)}if(this.tsunamiActive&&this.tsunamiAgeSec<.095){const i=Math.sin(this.tsunamiAgeSec/.095*Math.PI);t=Math.min(t,-.38*i)}if(this.dawnbreakerCastFlashAge<.85)if(this.dawnbreakerCastFlashAge<.1){const i=Math.sin(this.dawnbreakerCastFlashAge/.1*Math.PI);t=Math.min(t,-.62*i)}else{const i=Math.max(0,1-(this.dawnbreakerCastFlashAge-.1)/.75);t=Math.max(t,i*1.24)}return e?t*.28:t}update(e){const t=di(e.dt),{elapsedSec:i,reduceFlashes:s}=e;if(this.group.visible=e.visible,!e.visible)return;const a=s?.45:1,r=(this.supernovaActive?1:0)+(this.tsunamiActive?1:0)+(e.overdriveRemaining>.01||this.overdriveConduitCount>0?1:0)+(e.ultimateActiveTimer>.01?1:0)>=3||e.qualityTier==="LOW";let n=0;if(this.supernovaActive)if(this.supernovaAgeSec+=t,this.supernovaAgeSec>=this.supernovaDurationSec)this.supernovaActive=!1,this.supernovaGroup.visible=!1,this.supernovaCrescentsMesh.visible=!1;else{n++;const v=this.supernovaAgeSec/this.supernovaDurationSec,u=this.supernovaMaxRadius;if(this.supernovaImplosionUniforms.uTime.value=i,this.supernovaAgeSec<.1){const S=Math.min(1,this.supernovaAgeSec/.095);this.supernovaImplosionCore.visible=!0;const M=1.95*(1-S*.76);this.supernovaImplosionCore.scale.setScalar(M),this.supernovaImplosionUniforms.uOpacity.value=(.36+.62*S)*a}else{const S=Math.min(1,(this.supernovaAgeSec-.1)/.28);this.supernovaImplosionCore.visible=S<1,this.supernovaImplosionCore.scale.setScalar(.46+S*1.65),this.supernovaImplosionUniforms.uOpacity.value=(1-S)*.82*a}if(this.supernovaAgeSec>=.095){if(!this.supernovaDetonated&&(this.supernovaDetonated=!0,e.blackbodySmoke?.spawnRingBurst(0,.68,0,r?6:12,2.2,7.5,this.supernovaHasVoid?"PLASMA_SOOT":"FIRE_SOOT",{startScale:1.35,endScale:4.2,durationSec:1.5,initialHeat:.92,maxOpacity:.58,upwardSpeed:1.25}),e.refractionEffect?.triggerWave(0,1.2,0,{maxRadius:1.05,durationSec:.72,amplitude:.032,ringWidth:.095,tintHex:this.supernovaPrimaryHex}),e.refractionEffect?.triggerImpactFlash(.2,.09,this.supernovaSecondaryHex),e.onSpawnOceanBurstLight?.(0,0,this.supernovaPrimaryHex,18.5,1.48,1.25),e.onSpawnOceanRipple?.(0,0,this.supernovaPrimaryHex,1.35,u),this.supernovaHasStorm&&e.lightningPool)){const _=r?4:7;for(let A=0;A<_;A++){const C=this.supernovaAimRad+A/_*Math.PI*2+Math.random()*.3,w=6.5+Math.random()*5;e.lightningPool.spawnBolt(Math.cos(C)*1.25,4.54,Math.sin(C)*1.25,Math.cos(C)*w,.45,Math.sin(C)*w,A%2===0?"#fde047":"#38bdf8",{durationSec:.26,width:.16,jitter:.68,forks:r?1:2})}}const S=Math.min(1,(this.supernovaAgeSec-.095)/(this.supernovaDurationSec-.095)),M=1-Math.pow(1-S,2.55),g=1.45+(u-1.45)*M;this.supernovaVariant===2&&!this.supernovaEchoFired&&S>=.32&&(this.supernovaEchoFired=!0,e.onSpawnOceanRipple?.(0,0,this.supernovaSecondaryHex,1.12,u*.88),e.onSpawnOceanBurstLight?.(0,0,this.supernovaSecondaryHex,15,1.15,.75)),this.supernovaPillar.visible=!0;const x=.5+Math.sin(Math.min(1,S*1.5)*Math.PI)*.88;this.supernovaPillar.scale.set(x,1,x),this.supernovaPillarUniforms.uTime.value=i,this.supernovaPillarUniforms.uProgress.value=S,this.supernovaPillarUniforms.uIntensity.value=a,this.supernovaCrescentUniforms.uTime.value=i,this.supernovaCrescentUniforms.uIntensity.value=a;let y=!1;for(let _=0;_<ns;_++){const A=this.supernovaCrescents[_],C=Math.max(0,Math.min(1,(S-A.delayNorm)/Math.max(.2,1-A.delayNorm)));if(C<=.001){this.supernovaCrescentAttrB.setW(_,0);continue}y=!0;const w=1-Math.pow(1-C,2.45),R=1.35+(u*A.speedMult-1.35)*w,I=(1.35+Math.sin(Math.min(1,C*1.2)*Math.PI)*1.85)*A.heightMult*(1-C*.32);this.supernovaCrescentAttrA.setXYZW(_,A.baseAngle+C*A.angularVel,A.arcHalfSpan,R,A.radialWidth),this.supernovaCrescentAttrB.setXYZW(_,Math.max(.55,I),A.spiralSkew,A.seed,C)}this.supernovaCrescentsMesh.visible=y,y&&(this.supernovaCrescentAttrA.needsUpdate=!0,this.supernovaCrescentAttrB.needsUpdate=!0),this.supernovaSunburstDisc.visible=!0,this.supernovaSunburstDisc.scale.setScalar(g*1.04),this.supernovaSunburstUniforms.uTime.value=i,this.supernovaSunburstUniforms.uProgress.value=S,this.supernovaSunburstUniforms.uIntensity.value=a,this.supernovaProminencesMesh.visible=S<.78,this.supernovaProminencesMesh.visible&&(this.supernovaProminenceUniforms.uTime.value=i*1.4,this.supernovaProminenceUniforms.uProgress.value=Math.min(1,S/.76))}else this.supernovaPillar.visible=!1,this.supernovaSunburstDisc.visible=!1,this.supernovaProminencesMesh.visible=!1,this.supernovaCrescentsMesh.visible=!1;{let S=0;for(let M=0;M<Si;M++){const g=this.supernovaMeteorSlots[M];if(!g.active){ne.setScalar(1e-4),ae.compose(ue.set(0,-20,0),ce.identity(),ne),this.supernovaMeteorsMesh.setMatrixAt(M,ae);continue}const x=this.supernovaAgeSec-g.delaySec;if(x<0){ne.setScalar(1e-4),ae.compose(ue.set(0,-20,0),ce.identity(),ne),this.supernovaMeteorsMesh.setMatrixAt(M,ae);continue}if(x>=g.durationSec){g.impacted||(g.impacted=!0,e.onSpawnOceanRipple?.(g.targetX,g.targetZ,this.supernovaPrimaryHex,.92,5.2),e.onSpawnOceanBurstLight?.(g.targetX,g.targetZ,this.supernovaPrimaryHex,7.5,1.22,.55),e.blackbodySmoke?.spawnPlume({x:g.targetX,y:.42,z:g.targetZ,vx:0,vy:1.35,vz:0,startScale:.85,endScale:2.35,durationSec:.95,initialHeat:.92,maxOpacity:.48,style:"FIRE_SOOT"})),ne.setScalar(1e-4),ae.compose(ue.set(0,-20,0),ce.identity(),ne),this.supernovaMeteorsMesh.setMatrixAt(M,ae);continue}S++;const y=x/g.durationSec,_=Math.min(1,y+.04),A=P=>4.54*(1-P)+.25*P+4*P*(1-P)*(g.peakY-2.4),C=g.startX+(g.targetX-g.startX)*y,w=g.startZ+(g.targetZ-g.startZ)*y,R=A(y),I=g.startX+(g.targetX-g.startX)*_,T=g.startZ+(g.targetZ-g.startZ)*_,E=A(_);ue.set(C,R,w),be.set(I-C,E-R,T-w),be.lengthSq()>1e-6?be.normalize():be.copy(Wt),ce.setFromUnitVectors(Wt,be),ne.set(1.55,2.35,1.55),ae.compose(ue,ce,ne),this.supernovaMeteorsMesh.setMatrixAt(M,ae)}this.supernovaMeteorsMesh.visible=S>0,S>0&&(this.supernovaMeteorsMesh.instanceMatrix.needsUpdate=!0)}const p=this.supernovaVariant===2?.68:.26;for(let S=0;S<Ps;S++){const M=this.supernovaSparkAngles[S],g=this.supernovaSparkSpeeds[S],x=this.supernovaSparkHeights[S];if(this.supernovaAgeSec<.095){const y=this.supernovaAgeSec/.095,_=(1-y)*(4.2+g*2.5),A=Math.cos(M)*_,C=Math.sin(M)*_,w=4.54+(1-y)*(x-3);ue.set(A,w,C),be.set(-A,4.54-w,-C),be.lengthSq()>1e-5?be.normalize():be.copy(Wt),ce.setFromUnitVectors(Wt,be),ne.set(.76,1.48,.76)}else{const y=Math.min(1,(this.supernovaAgeSec-.095)/(this.supernovaDurationSec-.095)),_=Math.min(1.01,y+.025),A=1-Math.pow(1-y,2.25),C=1-Math.pow(1-Math.min(1,_),2.25),w=.85+A*u*g,R=.85+C*u*g,I=M+y*p,T=M+_*p,E=Math.cos(I)*w,P=Math.sin(I)*w,B=Math.max(.28,4.54*(1-A)+.34*A+Math.sin(y*Math.PI)*x*.76),H=Math.cos(T)*R,L=Math.sin(T)*R,F=Math.max(.26,4.54*(1-C)+.34*C+Math.sin(Math.min(1,_)*Math.PI)*x*.76);ue.set(E,B,P),be.set(H-E,F-B,L-P),be.lengthSq()>1e-6?be.normalize():be.copy(Wt),ce.setFromUnitVectors(Wt,be);const O=Math.max(.001,1-y*.88);ne.set(.75*O,(1.18+g*.65)*O,.75*O)}ae.compose(ue,ce,ne),this.supernovaSparksMesh.setMatrixAt(S,ae)}this.supernovaSparksMesh.instanceMatrix.needsUpdate=!0,this.supernovaSparksMat.opacity=Math.max(0,.92*(1-Math.max(0,v-.52)/.48))}if(this.tsunamiActive)if(this.tsunamiAgeSec+=t,this.tsunamiAgeSec>=this.tsunamiDurationSec)this.tsunamiActive=!1,this.tsunamiGroup.visible=!1,this.tsunamiCrescentsMesh.visible=!1;else{n++;const v=this.tsunamiMaxRadius;if(this.tsunamiAgeSec<.095){const u=this.tsunamiAgeSec/.095;this.tsunamiDrawbackRing.visible=!0;const p=6.8*(1-u*.66);this.tsunamiDrawbackRing.scale.setScalar(p),this.tsunamiDrawbackUniforms.uTime.value=i,this.tsunamiDrawbackUniforms.uProgress.value=1-u*.7,this.tsunamiDrawbackUniforms.uOpacity.value=Math.sin(u*Math.PI)*.85*a,this.tsunamiCrescentsMesh.visible=!1,this.tsunamiGeysersMesh.visible=!1,this.tsunamiIceShardsMesh.visible=!1;for(let S=0;S<Ts;S++){const M=this.tsunamiSprayAngles[S],g=(1-u)*(5.2+S%4*1.1)+1.4,x=Math.cos(M),y=Math.sin(M);ue.set(x*g,.34+u*.55,y*g),be.set(-x,.25,-y).normalize(),ce.setFromUnitVectors(Wt,be),ne.set(.65,1.35,.65),ae.compose(ue,ce,ne),this.tsunamiSprayMesh.setMatrixAt(S,ae)}this.tsunamiSprayMesh.instanceMatrix.needsUpdate=!0,this.tsunamiSprayMat.opacity=.78}else{this.tsunamiDrawbackRing.visible=!1,this.tsunamiDetonated||(this.tsunamiDetonated=!0,e.onSpawnOceanRipple?.(0,0,this.tsunamiBioHex,1.42,v),e.onSpawnOceanBurstLight?.(0,0,this.tsunamiBioHex,22,1.38,1.35));const u=Math.min(1,(this.tsunamiAgeSec-.095)/(this.tsunamiDurationSec-.095)),p=1-Math.pow(1-u,2.35),S=1.65+(v-1.65)*p,M=Math.max(.55,1.38+Math.sin(Math.min(1,u*1.18)*Math.PI*.85)*1.95*(1-Qs(.68,1,u)*.65));this.tsunamiCrescentUniforms.uTime.value=i,this.tsunamiCrescentUniforms.uIntensity.value=s?.82:1;let g=!1;for(let _=0;_<Tt;_++){const A=this.tsunamiCrescents[_],C=Math.max(0,Math.min(1,(u-A.delayNorm)/Math.max(.2,1-A.delayNorm)));if(C<=.001){this.tsunamiCrescentAttrB.setW(_,0);continue}g=!0;const w=1-Math.pow(1-C,2.35),R=1.65+(v*A.speedMult-1.65)*w,I=A.baseAngle+C*A.angularVel;A.centerAngle=I,this.tsunamiCrescentAttrA.setXYZW(_,I,A.arcHalfSpan,R,A.radialWidth),this.tsunamiCrescentAttrB.setXYZW(_,M*A.heightMult,A.spiralSkew,A.seed,C)}this.tsunamiCrescentsMesh.visible=g,g&&(this.tsunamiCrescentAttrA.needsUpdate=!0,this.tsunamiCrescentAttrB.needsUpdate=!0);const x=.08+this.tsunamiMistStep*.24;if(this.tsunamiMistStep<3&&u>=x&&(this.tsunamiMistStep++,e.blackbodySmoke?.spawnRingBurst(0,.52,0,r?5:10,S*.94,3.4,this.tsunamiHasPlasma?"STEAM_GEYSER":"FROST_MIST",{startScale:1.15,endScale:3.1,durationSec:1.15,initialHeat:.55,maxOpacity:.44,upwardSpeed:.78}),this.tsunamiMistStep===1&&e.onSpawnOceanRipple?.(0,0,"#7dd3fc",1.08,v*.92)),(this.tsunamiHasStorm||this.tsunamiVariant===2)&&e.lightningPool&&u<.76){this.tsunamiArcBoltTimer+=t;const _=r?.28:.16;if(this.tsunamiArcBoltTimer>=_){this.tsunamiArcBoltTimer=0;const A=Math.floor(Math.random()*Tt),C=(A+1)%Tt,w=this.tsunamiCrescents[A],R=this.tsunamiCrescents[C],I=S*.96,T=w.centerAngle,E=R.centerAngle;e.lightningPool.spawnBolt(Math.cos(T)*I,M*.85,Math.sin(T)*I,Math.cos(E)*I,M*.82,Math.sin(E)*I,this.tsunamiHasStorm?"#fde047":"#7dd3fc",{durationSec:.16,width:.13,jitter:.55,forks:1})}}if(this.tsunamiVariant===1||this.tsunamiVariant===2){const _=this.tsunamiVariant===1?6:ks;this.tsunamiGeysersMesh.count=_,this.tsunamiGeysersMesh.visible=!0,this.tsunamiGeyserUniforms.uTime.value=i,this.tsunamiGeyserUniforms.uProgress.value=u,this.tsunamiGeyserUniforms.uIntensity.value=a;for(let A=0;A<_;A++){const C=this.tsunamiGeyserDelay[A],w=Math.max(0,Math.min(1,(u-C)/.52));if(w<=.001||w>=1){ne.setScalar(1e-4),ae.compose(ue.set(0,-20,0),ce.identity(),ne),this.tsunamiGeysersMesh.setMatrixAt(A,ae);continue}const R=this.tsunamiVariant===1?u*1.45:0,I=this.tsunamiGeyserAngles[A]+R,T=this.tsunamiVariant===1?S*.96:3.4+(v-4.5)*Math.min(1,C*1.95+w*.35),E=Math.sin(w*Math.PI),P=(this.tsunamiVariant===1?3.8:4.6)*E,B=(this.tsunamiVariant===1?.95:1.15)*(.65+.35*E);ue.set(Math.cos(I)*T,.12,Math.sin(I)*T),ht.set(0,i*4.5+A,0),ce.setFromEuler(ht),ne.set(B,Math.max(.2,P),B),ae.compose(ue,ce,ne),this.tsunamiGeysersMesh.setMatrixAt(A,ae)}this.tsunamiGeysersMesh.instanceMatrix.needsUpdate=!0}else this.tsunamiGeysersMesh.visible=!1;if(this.tsunamiHasCryo){this.tsunamiIceShardsMesh.visible=!0,this.tsunamiIceShardUniforms.uOpacity.value=.9*(1-Qs(.62,1,u))*a;for(let _=0;_<js;_++){const A=this.tsunamiIcePhase[_],C=(u*2.2+A)%1,w=this.tsunamiIceAngles[_]+u*(this.tsunamiVariant===1?.85:.18),R=S+(A-.5)*1.4,I=.25+Math.sin(C*Math.PI)*(M*.95);ue.set(Math.cos(w)*R,I,Math.sin(w)*R),ht.set(Math.sin(w)*.48+C*1.4,-w,-Math.cos(w)*.48),ce.setFromEuler(ht);const T=Math.max(.001,Math.sin(C*Math.PI)*(1.25+_%3*.32)*(1-u*.45));ne.set(T,T*1.35,T),ae.compose(ue,ce,ne),this.tsunamiIceShardsMesh.setMatrixAt(_,ae)}this.tsunamiIceShardsMesh.instanceMatrix.needsUpdate=!0}else this.tsunamiIceShardsMesh.visible=!1;const y=this.tsunamiVariant===1?.82:.28;for(let _=0;_<Ts;_++){const A=this.tsunamiSprayAngles[_]+u*y,C=this.tsunamiSprayPhase[_],w=(u*2.8+C)%1,R=Math.cos(A),I=Math.sin(A),T=S+(w-.35)*1.85,E=.28+M*(.72+Math.sin(w*Math.PI)*.52)*(1-w*.34);ue.set(R*T,E,I*T);const P=Math.cos(w*Math.PI)*.78-.22;be.set(R*.8-I*.46,P,I*.8+R*.46).normalize(),ce.setFromUnitVectors(Wt,be);const B=Math.max(.001,Math.sin(w*Math.PI)*(1-u*.58));ne.set(.68*B,(1.08+_%3*.26)*B,.68*B),ae.compose(ue,ce,ne),this.tsunamiSprayMesh.setMatrixAt(_,ae)}this.tsunamiSprayMesh.instanceMatrix.needsUpdate=!0,this.tsunamiSprayMat.opacity=.84*(1-Qs(.64,1,u))}}if(this.overdriveConduitCount>0)if(this.overdriveConduitAgeSec+=t,this.overdriveConduitAgeSec>=this.overdriveConduitDurationSec)this.overdriveConduitCount=0,this.overdriveConduitsMesh.count=0,this.overdriveSpiresMesh.count=0,this.overdriveConduitsMesh.visible=!1,this.overdriveSpiresMesh.visible=!1;else{n+=this.overdriveConduitCount;const v=this.overdriveConduitAgeSec/this.overdriveConduitDurationSec;this.overdriveConduitUniforms.uTime.value=i,this.overdriveConduitUniforms.uProgress.value=v;const u=Qs(.06,.26,v)*(1-Qs(.38,1,v));this.overdriveSpireUniforms.uTime.value=i,this.overdriveSpireUniforms.uOpacity.value=u*.8*a;const p=.58+v*.58,S=.78+u*.52;ce.identity(),ne.set(p,S,p);for(let M=0;M<this.overdriveConduitCount;M++)ue.set(this.overdriveSpireEndX[M],2.15,this.overdriveSpireEndZ[M]),ae.compose(ue,ce,ne),this.overdriveSpiresMesh.setMatrixAt(M,ae);this.overdriveSpiresMesh.instanceMatrix.needsUpdate=!0}const h=e.overdriveRemaining>.01;if(this.overdrivePersistentGroup.visible=h,h){n++;const v=Math.min(1,e.overdriveRemaining/.45),u=fs.summarizeBuildInfusion(e.modulesMap,this.infusionScratch);this.overdriveHaloMatA.uniforms.uTime.value=i,this.overdriveHaloMatA.uniforms.uOpacity.value=.88*v,this.overdriveHaloMatB.uniforms.uTime.value=-i*1.25,this.overdriveHaloMatB.uniforms.uOpacity.value=.82*v,this.overdriveBeaconCrown.rotation.z=i*1.25;const p=1.38+.07*Math.sin(i*7);this.overdriveBeaconCrown.scale.setScalar(p),this.overdriveBeaconBaseSigil.rotation.z=-i*.72,this.overdriveBeaconBaseSigil.scale.setScalar(2.34+.06*Math.cos(i*5.2)),this.overdriveVariant===0&&this.overdriveLeyLineCount>0?(this.overdriveLeyLinesMesh.visible=!0,this.overdriveLeyLineUniforms.uTime.value=i*1.2,this.overdriveLeyLineUniforms.uProgress.value=.36):this.overdriveLeyLinesMesh.visible=!1,this.overdriveVariant===1&&(this.overdriveBeamPulseTimer-=t,this.overdriveBeamPulseTimer<=0&&(this.overdriveBeamPulseTimer=.68,this.spawnRayPulseSleeves(e.raySegments,0,.4)));let S=0;const M=this.overdriveVariant===2;for(const y of e.modulesMap.values()){if(S>=Is)break;de(y.q,y.r,Se);const _=zt[y.type]?.beamHaloHex??u.primaryHex;this.overdriveHostX[S]=Se.x,this.overdriveHostZ[S]=Se.z,this.overdriveHostColorHex[S]=_,We.set(_);const A=1.04+.06*Math.sin(i*8+S);ue.set(Se.x,.76,Se.z),ht.set(-Math.PI/2,0,i*1.5+S*.5),ce.setFromEuler(ht),ne.setScalar(1.08*A),ae.compose(ue,ce,ne),this.overdriveLowerHalosMesh.setMatrixAt(S,ae),this.overdriveLowerHalosMesh.setColorAt(S,We),ue.set(Se.x,M?1.88:2.12,Se.z),M?ht.set(-Math.PI/2+Math.sin(i*2.6+S)*.52,Math.cos(i*2.1+S*.7)*.48,-i*2.8-S*.6):ht.set(-Math.PI/2,0,-i*2.1-S*.4),ce.setFromEuler(ht),ne.setScalar((M?.82:.68)*A),ae.compose(ue,ce,ne),this.overdriveUpperHalosMesh.setMatrixAt(S,ae),this.overdriveUpperHalosMesh.setColorAt(S,We),S++}this.overdriveLowerHalosMesh.count=S,this.overdriveLowerHalosMesh.visible=S>0,this.overdriveUpperHalosMesh.count=S,this.overdriveUpperHalosMesh.visible=S>0,S>0&&(this.overdriveLowerHalosMesh.instanceMatrix.needsUpdate=!0,this.overdriveLowerHalosMesh.instanceColor&&(this.overdriveLowerHalosMesh.instanceColor.needsUpdate=!0),this.overdriveUpperHalosMesh.instanceMatrix.needsUpdate=!0,this.overdriveUpperHalosMesh.instanceColor&&(this.overdriveUpperHalosMesh.instanceColor.needsUpdate=!0)),na.set(u.primaryHex),this.overdriveSparksMat.color.setRGB(.55+na.r*.95,.55+na.g*.95,.55+na.b*.95);const g=Math.max(1,S),x=M?1.65:1.18;ce.identity();for(let y=0;y<un;y++){const _=y%g,A=S>0?this.overdriveHostX[_]:0,C=S>0?this.overdriveHostZ[_]:0,w=S>0?.8:1.2,R=(i*x+y*.19)%1,I=y*2.39996+i*(M?3.2:2.1),T=(S>0?.62:1.65)+Math.sin(R*Math.PI)*.24;ue.set(A+Math.cos(I)*T,w+R*(S>0?1.85:4.2),C+Math.sin(I)*T);const E=Math.max(.001,Math.sin(R*Math.PI)*.44*v);ne.set(E*.55,E*1.05,E*.55),ae.compose(ue,ce,ne),this.overdriveSparksMesh.setMatrixAt(y,ae)}if(this.overdriveSparksMesh.instanceMatrix.needsUpdate=!0,e.lightningPool&&S>0){this.overdriveArcTimer+=t;const y=M?.24:.36,_=e.qualityTier==="LOW"?y*1.6:y;if(this.overdriveArcTimer>=_){this.overdriveArcTimer=0;const A=Math.floor(i*7.9+Math.random()*S)%S,C=this.overdriveHostX[A],w=this.overdriveHostZ[A],R=this.overdriveHostColorHex[A]||"#c084fc",I=Math.atan2(w,C);if(e.lightningPool.spawnBolt(Math.cos(I)*1.32,4.54,Math.sin(I)*1.32,C,1.72,w,R,{durationSec:.18,width:.14,jitter:.52,forks:1}),S>=2){const T=(A+1)%S;e.lightningPool.spawnBolt(C,1.72,w,this.overdriveHostX[T],1.72,this.overdriveHostZ[T],"#fde68a",{durationSec:.16,width:.12,jitter:.44,forks:1})}}}}this.dawnbreakerCastFlashAge<10&&(this.dawnbreakerCastFlashAge+=t);const l=e.ultimateActiveTimer>.01;if(this.dawnbreakerGroup.visible=l,l){n++;const v=Math.min(1,this.dawnbreakerCastFlashAge/.4),u=1-Math.pow(1-v,3),p=Math.min(1,e.ultimateActiveTimer/.45),S=(.35+.65*u)*(.88+.12*p);this.astrolabeRoot.scale.setScalar(S),this.astrolabeCrownOuter.rotation.set(-Math.PI/2+Math.sin(i*1.2)*.14,Math.cos(i*.95)*.12,i*1.05),this.astrolabeCrownInner.rotation.set(-Math.PI/2-Math.cos(i*1.5)*.16,-Math.sin(i*1.3)*.14,-i*1.65),this.astrolabeSunCore.rotation.y=i*2.6,this.astrolabeSunCore.scale.setScalar(.92+.14*Math.sin(i*11)),this.supernovaImplosionUniforms.uTime.value=i,this.supernovaImplosionUniforms.uVoidEclipseMix.value=this.dawnbreakerVariant===2?.9:0,this.supernovaImplosionUniforms.uOpacity.value=.88*p*a,this.astrolabeBaseSanctuary.rotation.z=-i*.52,this.astrolabeBaseSanctuary.scale.setScalar(3.05*S),this.astrolabeSigilUniforms.uTime.value=i,this.astrolabeSigilUniforms.uOpacity.value=.88*p*a,ce.identity();for(let y=0;y<pn;y++){const _=(i*.74+y*.137)%1,A=y*2.39996+i*1.08,C=1.45+y%4*.42+Math.sin(_*Math.PI)*.25;ue.set(Math.cos(A)*C,.55+_*8.4,Math.sin(A)*C);const w=Math.max(.001,Math.sin(_*Math.PI)*.5*p);ne.set(w*.52,w*1.18,w*.52),ae.compose(ue,ce,ne),this.dawnMotesMesh.setMatrixAt(y,ae)}if(this.dawnMotesMesh.instanceMatrix.needsUpdate=!0,!this.dawnbreakerSlamFired&&this.dawnbreakerCastFlashAge>=.11&&(this.dawnbreakerSlamFired=!0,e.blackbodySmoke?.spawnRingBurst(0,.75,0,r?5:10,2.3,7.8,"DAWN_STORM",{startScale:1.45,endScale:4.4,durationSec:1.85,initialHeat:.92,maxOpacity:.56,upwardSpeed:1.35}),e.refractionEffect?.triggerWave(0,1.4,0,{maxRadius:1.14,durationSec:.8,amplitude:.034,ringWidth:.105,tintHex:"#fde68a"}),e.refractionEffect?.triggerImpactFlash(.18,.09,"#fef08a"),e.onSpawnOceanBurstLight?.(0,0,"#fde68a",22,1.38,1.85),e.onSpawnOceanRipple?.(0,0,"#fde68a",1.45,24),e.lightningPool)){const y=r?4:6;for(let _=0;_<y;_++){const A=_/y*Math.PI*2+Math.random()*.4;e.lightningPool.spawnBolt(Math.cos(A)*.85,11.5,Math.sin(A)*.85,Math.cos(A)*6.8,.42,Math.sin(A)*6.8,_%2===0?"#fde68a":this.dawnInfusionHex,{durationSec:.26,width:.16,jitter:.72,forks:r?1:2})}}const M=this.dawnbreakerCastFlashAge>=.1?Math.min(1,(this.dawnbreakerCastFlashAge-.1)/.18)*p:0;if(this.dawnSkyPillar.visible=M>.02,this.dawnSkyPillar.visible){const y=.72+.09*Math.sin(i*9.5)+(1-Math.min(1,this.dawnbreakerCastFlashAge/.85))*.48;this.dawnSkyPillar.scale.set(y,1,y),this.dawnSkyPillarUniforms.uTime.value=i,this.dawnSkyPillarUniforms.uProgress.value=Math.min(.55,.12+this.dawnbreakerCastFlashAge*.12),this.dawnSkyPillarUniforms.uIntensity.value=M*a*.9}let g=null,x=0;for(let y=0;y<e.raySegments.length;y++){const _=e.raySegments[y];if(!(_.isAutonomousPulse||_.isSpireCelestialBeam||_.isTeslaSeaFence)){if(_.depth===0&&Math.hypot(_.startX,_.startZ)<1.8&&!g)g=_;else if(_.depth>=1&&x<mn){const A=_.startAnchorY??1.72,C=_.endAnchorY??(_.hitModuleId?1.72:.52);Le.set(_.startX,A,_.startZ),Fe.set(_.endX,C,_.endZ),be.subVectors(Fe,Le);const w=be.length();w>.35&&(ra.addVectors(Le,Fe).multiplyScalar(.5),be.normalize(),ce.setFromUnitVectors(Wt,be),ne.set(.48,w,.48),ae.compose(ra,ce,ne),this.dawnChildSleevesMesh.setMatrixAt(x++,ae))}}}if(this.dawnChildSleevesMesh.count=x,this.dawnChildSleevesMesh.visible=x>0,x>0&&(this.dawnChildSleevesMesh.instanceMatrix.needsUpdate=!0),g){const y=g.endAnchorY??(g.hitModuleId?1.72:.52);Le.set(g.dirX*1.38,4.54,g.dirZ*1.38),Fe.set(g.endX,y,g.endZ),be.subVectors(Fe,Le);const _=be.length();if(_>.25){if(ra.addVectors(Le,Fe).multiplyScalar(.5),be.normalize(),ce.setFromUnitVectors(Wt,be),this.dawnHelixMesh.visible=!0,this.dawnHelixMesh.position.copy(ra),this.dawnHelixMesh.quaternion.copy(ce),this.dawnHelixMesh.scale.set(.84,_,.84),this.dawnHelixUniforms.uTime.value=i,this.dawnHelixUniforms.uOpacity.value=.86*p,this.dawnVortexRose.visible=!0,this.dawnVortexRose.position.set(g.endX,y+.06,g.endZ),this.dawnVortexRose.rotation.z=i*3,this.dawnVortexRose.scale.setScalar(1.08+.1*Math.sin(i*11)),this.dawnVortexMat.uniforms.uTime.value=i*1.4,this.dawnVortexMat.uniforms.uOpacity.value=.9*p,this.dawnbreakerVariant===0){this.dawnMachRingsMesh.visible=!0,this.dawnMachRingUniforms.uTime.value=i,this.dawnMachRingUniforms.uProgress.value=.72,this.dawnMachRingUniforms.uOpacity.value=.82*p*a;for(let R=0;R<oo;R++){const I=(i*2.25+R/oo)%1;ue.lerpVectors(Le,Fe,I);const T=(.48+I*.65)*Math.sin(I*Math.PI);ne.setScalar(Math.max(.001,T)),ae.compose(ue,ce,ne),this.dawnMachRingsMesh.setMatrixAt(R,ae)}this.dawnMachRingsMesh.instanceMatrix.needsUpdate=!0}else this.dawnMachRingsMesh.visible=!1;const A=Math.hypot(g.endX,g.endZ),C=4.2;if(A>C+1.2){this.dawnFurrowNodesMesh.visible=!0,this.dawnFurrowUniforms.uTime.value=i,this.dawnFurrowUniforms.uOpacity.value=.78*p*a,ht.set(-Math.PI/2,0,0),ce.setFromEuler(ht);for(let R=0;R<ao;R++){const I=(R+.5)/ao,T=C+(A-C)*I,E=g.dirX*T,P=g.dirZ*T;ue.set(E,.27,P);const B=(.72+Math.sin(i*9+R*1.3)*.14)*(.65+.45*I);ne.set(B,B*1.45,B),ht.set(-Math.PI/2,0,-Math.atan2(g.dirZ,g.dirX)+Math.PI/2),ce.setFromEuler(ht),ae.compose(ue,ce,ne),this.dawnFurrowNodesMesh.setMatrixAt(R,ae)}this.dawnFurrowNodesMesh.instanceMatrix.needsUpdate=!0}else this.dawnFurrowNodesMesh.visible=!1;this.dawnTrailTimer+=t;const w=r?.24:.12;if(this.dawnTrailTimer>=w){this.dawnTrailTimer=0;const R=.45+Math.random()*.55,I=g.endX*R,T=g.endZ*R,E=Math.hypot(I,T)>4,P=E?I:g.endX,B=E?T:g.endZ;e.blackbodySmoke?.spawnPlume({x:P,y:.42,z:B,vx:-g.dirZ*(Math.random()<.5?.85:-.85),vy:1.15,vz:g.dirX*(Math.random()<.5?.85:-.85),startScale:.88,endScale:2.55,durationSec:1.05,initialHeat:.88,maxOpacity:.44,style:E?"STEAM_GEYSER":"DAWN_STORM"}),e.onSpawnOceanBurstLight?.(g.endX,g.endZ,"#fde68a",10.5,1.12,.38),E&&e.onSpawnOceanRipple?.(P,B,"#fde68a",.65,4.8)}this.dawnOrbitalStrikeTimer-=t,this.dawnOrbitalStrikeTimer<=0&&(this.dawnOrbitalStrikeTimer=this.dawnbreakerVariant===2?.4:.58,this.dawnbreakerVariant===2&&e.lightningPool?(e.lightningPool.spawnBolt(g.endX+(Math.random()-.5)*1.5,11,g.endZ+(Math.random()-.5)*1.5,g.endX,.45,g.endZ,"#fde68a",{durationSec:.22,width:.17,jitter:.64,forks:r?1:2}),e.onSpawnOceanRipple?.(g.endX,g.endZ,"#c084fc",.95,6.2)):this.dawnbreakerVariant===1&&x>0&&this.spawnRayPulseSleeves(e.raySegments,0,.36))}else this.dawnHelixMesh.visible=!1,this.dawnVortexRose.visible=!1,this.dawnMachRingsMesh.visible=!1,this.dawnFurrowNodesMesh.visible=!1}else this.dawnHelixMesh.visible=!1,this.dawnVortexRose.visible=!1,this.dawnMachRingsMesh.visible=!1,this.dawnFurrowNodesMesh.visible=!1}let c=0;for(let v=0;v<this.coherenceRaySleeves.length;v++){const u=this.coherenceRaySleeves[v];if(!u.active)continue;if(u.delaySec>0){u.delaySec-=t,n++;continue}if(u.ageSec+=t,u.ageSec>=u.durationSec){u.active=!1;continue}n++;const p=u.ageSec/u.durationSec,S=c++;this.coherenceRaySleevesMesh.setMatrixAt(S,u.matrix),this.coherenceRaySleevesMesh.setColorAt(S,u.primaryColor),this.coherenceSleeveAttr.setXYZW(S,p,u.secondaryColor.r,u.secondaryColor.g,u.secondaryColor.b)}this.coherenceRaySleevesMesh.count=c,this.coherenceRaySleevesMesh.visible=c>0,c>0&&(this.coherenceSleeveUniforms.uTime.value=i,this.coherenceRaySleevesMesh.instanceMatrix.needsUpdate=!0,this.coherenceRaySleevesMesh.instanceColor&&(this.coherenceRaySleevesMesh.instanceColor.needsUpdate=!0),this.coherenceSleeveAttr.needsUpdate=!0);let d=0,f=0;for(let v=0;v<this.coherencePrismBursts.length;v++){const u=this.coherencePrismBursts[v];if(!u.active)continue;if(u.delaySec>0){u.delaySec-=t,n++;continue}if(u.ageSec+=t,u.ageSec>=u.durationSec){u.active=!1;continue}n++;const p=u.ageSec/u.durationSec,S=1-Math.pow(1-p,3),M=(1-Qs(.28,1,p))*a,g=d++;if(ue.set(u.x,u.y+1.48,u.z),ht.set(-Math.PI/2,0,i*1.6+v*.9),ce.setFromEuler(ht),ne.setScalar(.52+S*1.25),ae.compose(ue,ce,ne),this.coherenceBurstStarsMesh.setMatrixAt(g,ae),this.coherenceBurstStarsMesh.setColorAt(g,u.primaryColor),this.coherenceBurstStarAttr.setXYZW(g,p,M*.9,0,0),ue.set(u.x,u.y+1.38,u.z),ce.identity(),ne.setScalar(.62+S*1.18),ae.compose(ue,ce,ne),this.coherenceBurstRingsMesh.setMatrixAt(g,ae),this.coherenceBurstRingsMesh.setColorAt(g,u.primaryColor),this.coherenceBurstRingAttr.setXYZW(g,p,M*.88,0,0),!(u.y>2.5)){const y=f++;ue.set(u.x,u.y+2.25,u.z),ce.identity(),ne.set(.5+S*.55,.72+S*.4,.5+S*.55),ae.compose(ue,ce,ne),this.coherenceBurstPillarsMesh.setMatrixAt(y,ae),this.coherenceBurstPillarsMesh.setColorAt(y,u.primaryColor),this.coherenceBurstPillarAttr.setXYZW(y,p,M*.68,0,0)}}this.coherenceBurstStarsMesh.count=d,this.coherenceBurstRingsMesh.count=d,this.coherenceBurstStarsMesh.visible=d>0,this.coherenceBurstRingsMesh.visible=d>0,d>0&&(this.coherenceBurstStarUniforms.uTime.value=i,this.coherenceBurstRingUniforms.uTime.value=i,this.coherenceBurstStarsMesh.instanceMatrix.needsUpdate=!0,this.coherenceBurstRingsMesh.instanceMatrix.needsUpdate=!0,this.coherenceBurstStarsMesh.instanceColor&&(this.coherenceBurstStarsMesh.instanceColor.needsUpdate=!0),this.coherenceBurstRingsMesh.instanceColor&&(this.coherenceBurstRingsMesh.instanceColor.needsUpdate=!0),this.coherenceBurstStarAttr.needsUpdate=!0,this.coherenceBurstRingAttr.needsUpdate=!0),this.coherenceBurstPillarsMesh.count=f,this.coherenceBurstPillarsMesh.visible=f>0,f>0&&(this.coherenceBurstPillarUniforms.uTime.value=i,this.coherenceBurstPillarsMesh.instanceMatrix.needsUpdate=!0,this.coherenceBurstPillarsMesh.instanceColor&&(this.coherenceBurstPillarsMesh.instanceColor.needsUpdate=!0),this.coherenceBurstPillarAttr.needsUpdate=!0),this.activeEffectsCount=n,n>this.peakEffectsCount&&(this.peakEffectsCount=n),We.setRGB(1,1,1)}clearAll(){this.supernovaActive=!1,this.supernovaGroup.visible=!1,this.supernovaCrescentsMesh.visible=!1,this.supernovaMeteorsMesh.visible=!1,this.tsunamiActive=!1,this.tsunamiGroup.visible=!1,this.tsunamiCrescentsMesh.visible=!1,this.tsunamiGeysersMesh.visible=!1,this.tsunamiIceShardsMesh.visible=!1,this.overdrivePersistentGroup.visible=!1,this.overdriveLeyLinesMesh.visible=!1,this.dawnbreakerGroup.visible=!1,this.dawnSkyPillar.visible=!1,this.dawnMachRingsMesh.visible=!1,this.dawnFurrowNodesMesh.visible=!1,this.dawnChildSleevesMesh.count=0,this.dawnChildSleevesMesh.visible=!1,this.supernovaDetonated=!1,this.supernovaEchoFired=!1,this.tsunamiDetonated=!1,this.dawnbreakerSlamFired=!1,this.tsunamiMistStep=0,this.overdriveConduitCount=0,this.overdriveLeyLineCount=0,this.overdriveConduitsMesh.count=0,this.overdriveLeyLinesMesh.count=0,this.overdriveSpiresMesh.count=0,this.overdriveConduitsMesh.visible=!1,this.overdriveSpiresMesh.visible=!1,this.coherenceRaySleevesMesh.count=0,this.coherenceRaySleevesMesh.visible=!1,this.coherenceBurstStarsMesh.count=0,this.coherenceBurstRingsMesh.count=0,this.coherenceBurstPillarsMesh.count=0,this.coherenceBurstStarsMesh.visible=!1,this.coherenceBurstRingsMesh.visible=!1,this.coherenceBurstPillarsMesh.visible=!1;for(let e=0;e<this.coherenceRaySleeves.length;e++)this.coherenceRaySleeves[e].active=!1;for(let e=0;e<this.coherencePrismBursts.length;e++)this.coherencePrismBursts[e].active=!1;this.activeEffectsCount=0}getWarmupMaterials(){return[this.supernovaImplosionMat,this.supernovaPillar.material,this.supernovaSunburstDisc.material,this.tsunamiDrawbackRing.material,this.overdriveHaloMatA.material,this.overdriveHaloMatB.material,this.astrolabeSigilMat,this.dawnHelixMesh.material,this.dawnVortexMat.material,this.dawnSkyPillar.material]}getInstancedWarmupMaterials(){return[this.supernovaCrescentsMesh.material,this.supernovaProminencesMesh.material,this.supernovaMeteorsMesh.material,this.supernovaSparksMat,this.tsunamiCrescentsMesh.material,this.tsunamiGeysersMesh.material,this.tsunamiIceShardsMesh.material,this.tsunamiSprayMat,this.overdriveConduitsMesh.material,this.overdriveLeyLinesMesh.material,this.overdriveSpireMat,this.overdriveHaloMatA.material,this.overdriveHaloMatB.material,this.overdriveSparksMat,this.dawnMotesMat,this.dawnChildSleevesMesh.material,this.dawnFurrowNodesMesh.material,this.dawnMachRingsMesh.material,this.coherenceRaySleevesMesh.material,this.coherenceBurstStarsMesh.material,this.coherenceBurstRingsMesh.material,this.coherenceBurstPillarsMesh.material]}dispose(){this.unregisterTelemetry(),this.clearAll();for(let e=0;e<this.ownedMaterials.length;e++)this.ownedMaterials[e].dispose();this.ownedMaterials.length=0;for(let e=0;e<this.ownedGeometries.length;e++)this.ownedGeometries[e].dispose();this.ownedGeometries.length=0}}function Qs(m,e,t){const i=Math.max(0,Math.min(1,(t-m)/Math.max(1e-5,e-m)));return i*i*(3-2*i)}const Ds=3,vu=`
uniform float uTime;
uniform float uAnyActive;
uniform float uRefractionScale;
uniform float uAnticipationDip;
uniform float uWaterEdgeRipple;
uniform float uImpactFlash;
uniform vec3 uImpactTint;
uniform vec4 uWavePos[3];    // xy = screen UV center (0..1), z = radius (aspect-corrected), w = amplitude
uniform vec4 uWaveMeta[3];   // x = ringWidth, yzw = RGB subtle chromatic rim tint

void mainUv(inout vec2 uv) {
  if (uAnyActive <= 0.5 || uRefractionScale <= 0.001) return;

  float aspect = resolution.x / max(1.0, resolution.y);
  vec2 aspVec = vec2(aspect, 1.0);

  for (int i = 0; i < 3; i++) {
    vec4 wp = uWavePos[i];
    if (wp.w <= 0.0001) continue;
    float ringW = max(0.018, uWaveMeta[i].x);
    vec2 diff = (uv - wp.xy) * aspVec;
    float dist = length(diff);
    float band = (dist - wp.z) / ringW;
    if (abs(band) < 1.0) {
      // Smooth S-curve lens distortion (compresses behind crest, expands ahead of crest like a real shock front!)
      float env = pow(1.0 - band * band, 2.0);
      float slope = -sin(band * 3.14159265) * env;
      vec2 dir = dist > 0.0001 ? diff / dist : vec2(0.0, 1.0);
      vec2 disp = (dir / aspVec) * slope * wp.w * uRefractionScale;
      uv = clamp(uv + disp, vec2(0.002), vec2(0.998));
    }
  }

  // Subtle Tsunami screen-edge wet sea-spray refraction ripple
  if (uWaterEdgeRipple > 0.001) {
    vec2 centered = uv * 2.0 - 1.0;
    float edgeMask = smoothstep(0.42, 1.05, length(centered));
    float ripX = sin(uv.y * 28.0 + uTime * 11.0) * cos(uv.x * 19.0 - uTime * 8.5);
    float ripY = cos(uv.x * 26.0 - uTime * 10.5) * sin(uv.y * 17.0 + uTime * 7.5);
    uv = clamp(uv + vec2(ripX, ripY) * (0.0075 * edgeMask * uWaterEdgeRipple * uRefractionScale), vec2(0.002), vec2(0.998));
  }
}

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  if (uAnyActive <= 0.5) {
    outputColor = inputColor;
    return;
  }
  vec3 col = inputColor.rgb;
  float aspect = resolution.x / max(1.0, resolution.y);
  vec2 aspVec = vec2(aspect, 1.0);

  // Subtle iridescent luminous rim riding the shockwave refraction crest
  if (uRefractionScale > 0.001) {
    for (int i = 0; i < 3; i++) {
      vec4 wp = uWavePos[i];
      if (wp.w <= 0.0001) continue;
      float ringW = max(0.018, uWaveMeta[i].x);
      float dist = length((uv - wp.xy) * aspVec);
      float band = abs(dist - wp.z) / ringW;
      if (band < 1.0) {
        float crest = pow(1.0 - band, 2.6);
        col += uWaveMeta[i].yzw * (crest * min(1.0, wp.w * 11.5) * 0.24 * uRefractionScale);
      }
    }
  }

  // PoE 2 / Diablo IV Anticipation Shadow-Dip: briefly crushes outer contrast right before impact!
  if (uAnticipationDip > 0.001) {
    float radial = length((uv - 0.5) * vec2(1.18, 1.0));
    float vig = smoothstep(0.16, 0.92, radial);
    float darken = 1.0 - uAnticipationDip * (0.14 + 0.34 * vig);
    col *= darken;
    // Slight contrast punch in the center so the charging core pops like cinema HDR
    col = mix(col, col * col * 1.18, uAnticipationDip * 0.22 * (1.0 - vig));
  }

  // Crisp 40-65ms impact-frame rim tint & luminance lift
  if (uImpactFlash > 0.001) {
    float edge = smoothstep(0.28, 0.98, length(uv * 2.0 - 1.0));
    col += uImpactTint * (uImpactFlash * (0.065 + 0.14 * edge));
  }

  // Cool turquoise sea-spray edge shimmer during Tsunami
  if (uWaterEdgeRipple > 0.001) {
    float edge = smoothstep(0.55, 1.08, length(uv * 2.0 - 1.0));
    col = mix(col, col + vec3(0.12, 0.42, 0.58) * 0.28, edge * uWaterEdgeRipple);
  }

  outputColor = vec4(max(col, vec3(0.0)), inputColor.a);
}
`,co=new J,ls=new G;class gu extends dh{waves=[];uWavePosArr=[];uWaveMetaArr=[];nextSlot=0;anticipationAge=99;anticipationDur=.15;anticipationPeak=0;waterEdgeAge=99;waterEdgeDur=.65;impactFlashAge=99;impactFlashDur=.08;impactFlashPeak=0;elapsedSec=0;constructor(){const e=[],t=[];for(let i=0;i<Ds;i++)e.push(new es(.5,.5,0,0)),t.push(new es(.08,1,.82,.42));super("ShockwaveRefractionEffect",vu,{blendFunction:uh.NORMAL,uniforms:new Map([["uTime",new Qt(0)],["uAnyActive",new Qt(0)],["uRefractionScale",new Qt(1)],["uAnticipationDip",new Qt(0)],["uWaterEdgeRipple",new Qt(0)],["uImpactFlash",new Qt(0)],["uImpactTint",new Qt(new J(1,.85,.45))],["uWavePos",new Qt(e)],["uWaveMeta",new Qt(t)]])}),this.uWavePosArr=e,this.uWaveMetaArr=t;for(let i=0;i<Ds;i++)this.waves.push({active:!1,worldX:0,worldY:.5,worldZ:0,ageSec:0,durationSec:.65,maxRadius:.85,peakAmplitude:.035,ringWidth:.085,tintR:1,tintG:.82,tintB:.42})}triggerWave(e,t,i,s){let a=this.waves[this.nextSlot%Ds];for(let o=0;o<Ds;o++)if(!this.waves[o].active){a=this.waves[o];break}this.nextSlot=(this.nextSlot+1)%Ds,ls.set(s?.tintHex??"#fbbf24"),a.active=!0,a.worldX=e,a.worldY=t,a.worldZ=i,a.ageSec=0,a.durationSec=Math.max(.18,s?.durationSec??.68),a.maxRadius=s?.maxRadius??.92,a.peakAmplitude=s?.amplitude??.036,a.ringWidth=s?.ringWidth??.095,a.tintR=ls.r,a.tintG=ls.g,a.tintB=ls.b}triggerAnticipationDip(e=.72,t=.16){this.anticipationAge=0,this.anticipationDur=Math.max(.06,t),this.anticipationPeak=Math.min(1,Math.max(0,e))}triggerWaterEdgeRipple(e=.85){this.waterEdgeAge=0,this.waterEdgeDur=Math.max(.2,e)}triggerImpactFlash(e=.65,t=.095,i="#fde047"){this.impactFlashAge=0,this.impactFlashDur=Math.max(.04,t),this.impactFlashPeak=Math.min(1,Math.max(0,e)),ls.set(i);const s=this.uniforms.get("uImpactTint")?.value;s&&s.set(ls.r,ls.g,ls.b)}clearAll(){for(let e=0;e<Ds;e++)this.waves[e].active=!1,this.uWavePosArr[e].set(.5,.5,0,0);this.anticipationAge=99,this.waterEdgeAge=99,this.impactFlashAge=99,this.uniforms.get("uAnyActive").value=0,this.uniforms.get("uAnticipationDip").value=0,this.uniforms.get("uWaterEdgeRipple").value=0,this.uniforms.get("uImpactFlash").value=0}tick(e,t,i,s){this.elapsedSec+=e,this.uniforms.get("uTime").value=this.elapsedSec;const a=i?s?.48:1:0;this.uniforms.get("uRefractionScale").value=a;let o=!1;for(let l=0;l<Ds;l++){const c=this.waves[l];if(!c.active){this.uWavePosArr[l].w=0;continue}if(c.ageSec+=e,c.ageSec>=c.durationSec){c.active=!1,this.uWavePosArr[l].w=0;continue}const d=c.ageSec/c.durationSec,f=1-Math.pow(1-d,2.5),v=.03+c.maxRadius*f,u=Math.min(1,d/.08),p=Math.pow(1-d,1.55),S=c.peakAmplitude*u*p;co.set(c.worldX,c.worldY,c.worldZ).project(t);const M=co.x*.5+.5,g=co.y*.5+.5;this.uWavePosArr[l].set(M,g,v,S),this.uWaveMetaArr[l].set(c.ringWidth*(.85+.45*d),c.tintR,c.tintG,c.tintB),S>1e-4&&a>.001&&(o=!0)}let r=0;if(this.anticipationAge<this.anticipationDur){this.anticipationAge+=e;const l=Math.min(1,this.anticipationAge/this.anticipationDur);r=Math.sin(l*Math.PI)*this.anticipationPeak*(s?.35:1)}this.uniforms.get("uAnticipationDip").value=r,r>.001&&(o=!0);let n=0;if(this.waterEdgeAge<this.waterEdgeDur){this.waterEdgeAge+=e;const l=Math.min(1,this.waterEdgeAge/this.waterEdgeDur);n=Math.sin(Math.min(1,l*2.2)*Math.PI*.5)*Math.pow(1-l,1.35)*(s?.45:1)}this.uniforms.get("uWaterEdgeRipple").value=n,n>.001&&(o=!0);let h=0;if(this.impactFlashAge<this.impactFlashDur){this.impactFlashAge+=e;const l=Math.min(1,this.impactFlashAge/this.impactFlashDur);h=Math.pow(1-l,1.8)*this.impactFlashPeak*(s?.25:1)}this.uniforms.get("uImpactFlash").value=h,h>.001&&(o=!0),this.uniforms.get("uAnyActive").value=o?1:0}}function Vl(){if(typeof window>"u")return 1;const m=Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio||1,e=Math.min(window.innerWidth||9999,window.innerHeight||9999);return!(typeof navigator<"u"&&((navigator.maxTouchPoints??0)>0||"ontouchstart"in window))&&e<=520&&m<1.75?Math.max(m,2):m}class Su{preset;emaAlpha;floorDpr;stepDownDelta;stepUpDelta;downscaleThresholdMs;downscaleHoldSec;severeThresholdMs;recoveryThresholdMs;recoveryHoldSec;onReliefChange;ceilingDpr;currentDpr;lastAppliedDpr;lastAppliedWidth=0;lastAppliedHeight=0;pendingDprResize=!1;pendingReliefNotify=null;transitionCooldownSec=0;emaFrameMs=16.67;lastFrameMs=16.67;frameHistoryRing=new Float32Array(60);frameSortScratch=new Float32Array(60);frameHistoryCursor=0;frameHistoryCount=0;lowFpsAccumSec=0;severeOverloadAccumSec=0;highHeadroomAccumSec=0;fastSpikeFrames=0;smaaRelieved=!1;shadowsRelieved=!1;stepDownCount=0;stepUpCount=0;telemetryOut;constructor(e={}){this.preset=e.initialPreset??"HIGH";const t=Math.max(5,Math.floor(e.emaWindowFrames??45));this.emaAlpha=2/(t+1),this.floorDpr=Math.max(.65,e.floorDpr??Gt[this.preset].minDynamicDpr),this.stepDownDelta=Math.max(.05,e.stepDownDelta??.15),this.stepUpDelta=Math.max(.05,e.stepUpDelta??.15),this.downscaleThresholdMs=e.downscaleThresholdMs??18.8,this.downscaleHoldSec=e.downscaleHoldSec??.85,this.severeThresholdMs=e.severeOverloadThresholdMs??1e3/38,this.recoveryThresholdMs=e.recoveryThresholdMs??14.8,this.recoveryHoldSec=e.recoveryHoldSec??5,this.onReliefChange=e.onFeatureReliefChange,this.ceilingDpr=this.computeCeilingDpr(),this.currentDpr=this.ceilingDpr,this.lastAppliedDpr=this.currentDpr,this.telemetryOut={fps:60,emaFrameMs:16.67,p95FrameMs:16.67,lastFrameMs:16.67,currentDpr:this.currentDpr,ceilingDpr:this.ceilingDpr,floorDpr:this.floorDpr,preset:this.preset,smaaRelieved:!1,shadowsRelieved:!1,stepDownCount:0,stepUpCount:0,drawCalls:0,triangles:0,geometries:0,textures:0,programs:0},typeof window<"u"&&(window.__getRenderPerfTelemetry=()=>this.getTelemetry())}computeCeilingDpr(){const e=Vl(),t=Gt[this.preset].maxDpr;return Math.max(this.floorDpr,Math.min(e,t))}setQualityPreset(e,t,i,s,a){this.preset=e,this.floorDpr=Math.max(.65,Gt[e].minDynamicDpr),this.ceilingDpr=this.computeCeilingDpr(),this.currentDpr=this.ceilingDpr,this.lowFpsAccumSec=0,this.severeOverloadAccumSec=0,this.highHeadroomAccumSec=0,this.fastSpikeFrames=0,this.transitionCooldownSec=0,this.pendingDprResize=!1,this.pendingReliefNotify=null,(this.smaaRelieved||this.shadowsRelieved)&&(this.smaaRelieved=!1,this.shadowsRelieved=!1,this.onReliefChange?.({disableSmaa:!1,disableShadows:!1})),t&&this.applyPixelRatio(t,i,s,a,!0)}refreshDeviceCeiling(){this.ceilingDpr=this.computeCeilingDpr(),this.currentDpr>this.ceilingDpr&&(this.currentDpr=this.ceilingDpr)}getCurrentDpr(){return this.currentDpr}applyPixelRatio(e,t,i,s,a=!1){const o=e.domElement,r=Math.max(1,Math.round(i??(o.clientWidth||1))),n=Math.max(1,Math.round(s??(o.clientHeight||1)));!a&&Math.abs(this.currentDpr-this.lastAppliedDpr)<.02&&r===this.lastAppliedWidth&&n===this.lastAppliedHeight||(this.lastAppliedDpr=this.currentDpr,this.lastAppliedWidth=r,this.lastAppliedHeight=n,e.setPixelRatio(this.currentDpr),e.setSize(r,n,!1),t&&t.setSize(r,n))}applyPendingChanges(e,t,i,s){let a=!1;if(this.pendingReliefNotify){const o=this.pendingReliefNotify;this.pendingReliefNotify=null;const r=Gt[this.preset].enableShadows&&!o.disableShadows;e.shadowMap.enabled!==r&&(e.shadowMap.enabled=r),this.onReliefChange?.(o),a=!0}return this.pendingDprResize&&(this.pendingDprResize=!1,this.applyPixelRatio(e,t,i,s,!1),a=!0),a}recordFrame(e,t,i,s,a,o=!1){if(this.captureRendererInfo(t),o||!Number.isFinite(e)||e<=5e-4||e>.2)return!1;const r=e*1e3;if(this.lastFrameMs=r,this.emaFrameMs+=(r-this.emaFrameMs)*this.emaAlpha,this.frameHistoryRing[this.frameHistoryCursor]=r,this.frameHistoryCursor=(this.frameHistoryCursor+1)%this.frameHistoryRing.length,this.frameHistoryCount<this.frameHistoryRing.length&&this.frameHistoryCount++,r>23&&r<115?this.fastSpikeFrames++:this.fastSpikeFrames=0,this.transitionCooldownSec>0)return this.transitionCooldownSec=Math.max(0,this.transitionCooldownSec-e),!1;if(this.fastSpikeFrames>=3&&this.currentDpr>this.floorDpr+.01){this.fastSpikeFrames=0,this.lowFpsAccumSec=0,this.highHeadroomAccumSec=0;const h=Math.max(this.floorDpr,Math.round((this.currentDpr-Math.max(.2,this.stepDownDelta))*100)/100);if(Math.abs(h-this.currentDpr)>=.02)return this.currentDpr=h,this.stepDownCount++,this.pendingDprResize=!0,this.transitionCooldownSec=.55,!0}let n=!1;if(this.emaFrameMs>this.downscaleThresholdMs){if(this.lowFpsAccumSec+=e,this.highHeadroomAccumSec=0,this.currentDpr>this.floorDpr+.01){if(this.lowFpsAccumSec>=this.downscaleHoldSec){this.lowFpsAccumSec=0;const h=Math.max(this.floorDpr,Math.round((this.currentDpr-this.stepDownDelta)*100)/100);Math.abs(h-this.currentDpr)>=.02&&(this.currentDpr=h,this.stepDownCount++,this.pendingDprResize=!0,this.transitionCooldownSec=2,n=!0)}}else this.emaFrameMs>this.severeThresholdMs?(this.severeOverloadAccumSec+=e,this.severeOverloadAccumSec>=this.downscaleHoldSec&&(this.severeOverloadAccumSec=0,!this.smaaRelieved&&Gt[this.preset].enableSmaa?(this.smaaRelieved=!0,this.pendingReliefNotify={disableSmaa:!0,disableShadows:this.shadowsRelieved},this.transitionCooldownSec=2.5,n=!0):!this.shadowsRelieved&&Gt[this.preset].enableShadows&&(this.shadowsRelieved=!0,this.pendingReliefNotify={disableSmaa:this.smaaRelieved,disableShadows:!0},this.transitionCooldownSec=2.5,n=!0))):this.severeOverloadAccumSec=0;return n}if(this.lowFpsAccumSec=Math.max(0,this.lowFpsAccumSec-e*2),this.severeOverloadAccumSec=Math.max(0,this.severeOverloadAccumSec-e*2),this.emaFrameMs<this.recoveryThresholdMs){const h=this.smaaRelieved||this.shadowsRelieved,l=this.currentDpr<this.ceilingDpr-.01;if(h||l){if(this.highHeadroomAccumSec+=e,this.highHeadroomAccumSec>=this.recoveryHoldSec){if(this.highHeadroomAccumSec=0,this.shadowsRelieved)this.shadowsRelieved=!1,this.pendingReliefNotify={disableSmaa:this.smaaRelieved,disableShadows:!1},this.transitionCooldownSec=3,n=!0;else if(this.smaaRelieved)this.smaaRelieved=!1,this.pendingReliefNotify={disableSmaa:!1,disableShadows:!1},this.transitionCooldownSec=3,n=!0;else if(l){const c=Math.min(this.ceilingDpr,Math.round((this.currentDpr+this.stepUpDelta)*100)/100);Math.abs(c-this.currentDpr)>=.02&&(this.currentDpr=c,this.stepUpCount++,this.pendingDprResize=!0,this.transitionCooldownSec=3,n=!0)}}}else this.highHeadroomAccumSec=0}else this.highHeadroomAccumSec=0;return n}captureRendererInfo(e){const t=e.info;this.telemetryOut.drawCalls=t.render.calls,this.telemetryOut.triangles=t.render.triangles,this.telemetryOut.geometries=t.memory.geometries,this.telemetryOut.textures=t.memory.textures,this.telemetryOut.programs=t.programs?t.programs.length:0}getTelemetry(){const e=Math.max(1,this.emaFrameMs);let t=this.emaFrameMs;if(this.frameHistoryCount>0){const i=this.frameHistoryCount;for(let a=0;a<i;a++)this.frameSortScratch[a]=this.frameHistoryRing[a];for(let a=1;a<i;a++){const o=this.frameSortScratch[a];let r=a-1;for(;r>=0&&this.frameSortScratch[r]>o;)this.frameSortScratch[r+1]=this.frameSortScratch[r],r--;this.frameSortScratch[r+1]=o}const s=Math.min(i-1,Math.max(0,Math.floor((i-1)*.95)));t=this.frameSortScratch[s]}return this.telemetryOut.fps=Math.round(1e3/e*10)/10,this.telemetryOut.emaFrameMs=Math.round(this.emaFrameMs*100)/100,this.telemetryOut.p95FrameMs=Math.round(t*100)/100,this.telemetryOut.lastFrameMs=Math.round(this.lastFrameMs*100)/100,this.telemetryOut.currentDpr=this.currentDpr,this.telemetryOut.ceilingDpr=this.ceilingDpr,this.telemetryOut.floorDpr=this.floorDpr,this.telemetryOut.preset=this.preset,this.telemetryOut.smaaRelieved=this.smaaRelieved,this.telemetryOut.shadowsRelieved=this.shadowsRelieved,this.telemetryOut.stepDownCount=this.stepDownCount,this.telemetryOut.stepUpCount=this.stepUpCount,this.telemetryOut}dispose(){typeof window<"u"&&window.__getRenderPerfTelemetry&&delete window.__getRenderPerfTelemetry}}const me={MAX_PINES:320,MAX_TIMBER_TRUNKS_AND_PILINGS:480,MAX_BOULDERS:384,MAX_RUNE_CRYSTALS:256,SUNKEN_ARCH_COUNT:5,BROKEN_AQUEDUCT_COUNT:4,SEA_STACK_COUNT:8,SEA_STACK_SURF_COUNT:18,SEA_STACK_PINE_COUNT:14,RUIN_BRASS_ACCENT_COUNT:15,RUIN_LANTERN_COUNT:9,RUNIC_OBELISK_COUNT:6,DISTANT_HORIZON_BEACON_COUNT:6,FROSTFANG_ICEBERG_COUNT:6,CALDERA_VENT_COUNT:6,ASTRAL_RING_COUNT:6,HARBOR_PYLON_COUNT:6};function je(m){let e=0,t=!1;const i=[];for(let l=0;l<m.length;l++){m[l].color&&(t=!0);const c=m[l].geo;!m[l].flatNormals&&!c.attributes.normal&&c.computeVertexNormals();const d=c.index?c.toNonIndexed():c.clone();d.applyMatrix4(m[l].matrix),m[l].flatNormals||!d.attributes.normal?d.computeVertexNormals():d.normalizeNormals(),e+=d.attributes.position.count,i.push(d)}const s=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e*2),r=t?new Float32Array(e*3):null;let n=0;for(let l=0;l<i.length;l++){const c=i[l],d=c.attributes.position,f=c.attributes.normal,v=c.attributes.uv,u=d.count;if(s.set(d.array,n*3),f&&a.set(f.array,n*3),v){const p=v.array,S=Math.min(u*2,p.length);o.set(p.subarray(0,S),n*2)}if(r){const p=m[l].color,S=p?p.r:1,M=p?p.g:1,g=p?p.b:1;for(let x=0;x<u;x++){const y=(n+x)*3;r[y]=S,r[y+1]=M,r[y+2]=g}}n+=u,c.dispose()}const h=new Vs;return h.setAttribute("position",new Ze(s,3)),h.setAttribute("normal",new Ze(a,3)),h.setAttribute("uv",new Ze(o,2)),r&&h.setAttribute("color",new Ze(r,3)),h.computeBoundingSphere(),h}function Sn(m,e=19,t=50,i=.58){m.fog=!0;const s=`agy_ruin_mist_v1_${e.toFixed(1)}_${t.toFixed(1)}_${i.toFixed(2)}`,a=m.customProgramCacheKey.bind(m);m.customProgramCacheKey=()=>`${a()}|${s}`;const o=m.onBeforeCompile.bind(m);return m.onBeforeCompile=(r,n)=>{o(r,n),r.vertexShader=r.vertexShader.replace("#include <common>",`
      #include <common>
      varying float vAgyRuinRadialDist;
      `),r.vertexShader=r.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      {
        vec4 agyMistLocal = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          agyMistLocal = instanceMatrix * agyMistLocal;
        #endif
        vec4 agyMistWp = modelMatrix * agyMistLocal;
        vAgyRuinRadialDist = length(agyMistWp.xz);
      }
      `),r.fragmentShader=r.fragmentShader.replace("#include <common>",`
      #include <common>
      varying float vAgyRuinRadialDist;
      `),r.fragmentShader=r.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      #ifdef USE_FOG
      {
        float agyHorizonVeil = smoothstep(${e.toFixed(2)}, ${t.toFixed(2)}, vAgyRuinRadialDist) * ${i.toFixed(3)};
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, agyHorizonVeil);
      }
      #endif
      `)},m.needsUpdate=!0,m}function Mu(m){const e=new Js({color:new G("#a5f3fc"),transparent:!0,opacity:.26,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return e.customProgramCacheKey=()=>"agy_seastack_surf_lace_v2",e.onBeforeCompile=t=>{t.uniforms.uSurfTime=m,t.vertexShader=t.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec2 vSurfLocalXZ;
      varying float vSurfRadialDist;
      `),t.vertexShader=t.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      {
        vSurfLocalXZ = position.xz;
        vec4 agySurfLocal = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          agySurfLocal = instanceMatrix * agySurfLocal;
        #endif
        vec4 agySurfWp = modelMatrix * agySurfLocal;
        vSurfRadialDist = length(agySurfWp.xz);
      }
      `),t.fragmentShader=t.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform float uSurfTime;
      varying vec2 vSurfLocalXZ;
      varying float vSurfRadialDist;
      `),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      {
        float r = length(vSurfLocalXZ);
        float ang = atan(vSurfLocalXZ.y, vSurfLocalXZ.x);
        float wobble = sin(ang * 3.0 + uSurfTime * 1.15) * 0.07 + cos(ang * 5.0 - uSurfTime * 0.85) * 0.05;
        float rNorm = clamp((r + wobble - 0.76) / 0.74, 0.0, 1.0);

        float shoreCollar = (1.0 - smoothstep(0.0, 0.62, rNorm)) * smoothstep(-0.02, 0.14, rNorm);
        float waveBreath = 0.72 + 0.28 * sin(uSurfTime * 1.45 + ang * 2.0);
        float surfAlpha = clamp(shoreCollar * waveBreath, 0.0, 1.0);
        surfAlpha *= 1.0 - smoothstep(38.0, 56.0, vSurfRadialDist);
        diffuseColor.rgb = mix(vec3(0.12, 0.68, 0.82), vec3(0.88, 0.98, 1.0), 1.0 - rNorm);
        diffuseColor.a *= surfAlpha;
      }
      `)},e.needsUpdate=!0,e}function Mn(){const m=new Ls(.52,.56,8),e=new Ls(.43,.52,8),t=new Ls(.33,.48,8),i=new Ls(.21,.42,8),s=new Y().makeRotationY(0).setPosition(0,.44,0),a=new Y().makeRotationY(.39).setPosition(0,.74,0),o=new Y().makeRotationY(.78).setPosition(0,1.02,0),r=new Y().makeRotationY(1.17).setPosition(0,1.28,0),n=je([{geo:m,matrix:s,flatNormals:!0},{geo:e,matrix:a,flatNormals:!0},{geo:t,matrix:o,flatNormals:!0},{geo:i,matrix:r,flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i.dispose(),n}function ko(){const m=new Qe(.14,.2,.76,6),e=new Ls(.14,.36,6),t=je([{geo:m,matrix:new Y().makeTranslation(0,.38,0),flatNormals:!0},{geo:e,matrix:new Y().makeTranslation(0,.94,0),flatNormals:!0}]);return m.dispose(),e.dispose(),t}function Ke(m,e,t,i,s,a,o,r,n){const h=new Qe(m,e,t,i,5,!1),l=h.attributes.position;for(let c=0;c<l.count;c++){let d=l.getX(c),f=l.getY(c)+t*.5,v=l.getZ(c);const u=Math.max(0,Math.min(1,f/Math.max(.01,t))),p=1+Math.sin(u*Math.PI*5+n)*.08*(1-u*.5);d*=p,v*=p;const S=Math.max(0,(u-.55)/.45);f+=(d*o+v*r)*1.15*S,d+=u*s,v+=u*a,l.setXYZ(c,d,f,v)}return h.computeVertexNormals(),h}function Da(m,e,t=10){const i=m,s=e,a=[new K(.001,0),new K(s*1.36,0),new K(s*1.34,i*.07),new K(s*1.16,i*.1),new K(s*1.24,i*.13),new K(s*.96,i*.165),new K(s*1.04,i*.19),new K(s*.96,i*.42),new K(s*.86,i*.68),new K(s*.8,i*.83),new K(s*.94,i*.855),new K(s*.82,i*.875),new K(s*1.14,i*.94),new K(s*1.32,i*.965),new K(s*1.32,i*1),new K(.001,i*1)],o=new oi(a,t);return o.computeVertexNormals(),o}function yu(){const m=new Pi;m.moveTo(-.68,1.5),m.lineTo(-1.08,1.5),m.lineTo(-1.08,1.92),m.lineTo(-.98,2.04);const e=10,t=Math.atan2(2.04-1.5,-.98-.36),i=Math.acos(-.36/1.44);for(let u=1;u<=e;u++){const p=t+(i-t)*u/e;m.lineTo(.36+Math.cos(p)*1.44,1.5+Math.sin(p)*1.44)}m.lineTo(0,3.08),m.lineTo(.16,2.86),m.lineTo(.38,2.74),m.lineTo(.46,2.58),m.lineTo(.68,2.48),m.lineTo(.78,2.26),m.lineTo(.98,2.02),m.lineTo(1.06,1.76),m.lineTo(1.06,1.5),m.lineTo(.68,1.5);const s=12,a=Math.acos(.36/1.04);for(let u=1;u<=s;u++){const p=a*u/s;m.lineTo(-.36+Math.cos(p)*1.04,1.5+Math.sin(p)*1.04)}const o=Math.acos(-.36/1.04);for(let u=1;u<s;u++){const p=o+(Math.PI-o)*u/s;m.lineTo(.36+Math.cos(p)*1.04,1.5+Math.sin(p)*1.04)}m.closePath();const r=new Ti(m,{depth:.28,bevelEnabled:!0,bevelThickness:.055,bevelSize:.045,bevelSegments:2,curveSegments:8});r.translate(0,0,-.14),r.computeVertexNormals();const n=Da(2.06,.24,10),h=Da(2.06,.24,10),l=[new K(.001,0),new K(.14,0),new K(.12,.22),new K(.15,.26),new K(.08,.58),new K(.015,.86),new K(.001,.88)],c=new oi(l,6);c.computeVertexNormals();const d=Ke(.38,.68,.92,6,-.06,.04,.15,.1,.4),f=Ke(.36,.64,.86,5,.08,-.05,-.18,.12,1.9),v=je([{geo:r,matrix:new Y,flatNormals:!1},{geo:n,matrix:new Y().makeTranslation(-.87,-.52,0),flatNormals:!1},{geo:h,matrix:new Y().makeTranslation(.87,-.52,0),flatNormals:!1},{geo:c,matrix:new Y().makeTranslation(-.98,2,0),flatNormals:!1},{geo:d,matrix:new Y().makeTranslation(-.92,-1.05,.05),flatNormals:!0},{geo:f,matrix:new Y().makeTranslation(.92,-1.02,-.04),flatNormals:!0}]);return r.dispose(),n.dispose(),h.dispose(),c.dispose(),d.dispose(),f.dispose(),v}function wu(){const m=Da(2.82,.25,10),e=Da(1.96,.23,10),t=new Pi;t.moveTo(-1.44,2.78),t.lineTo(-1.16,2.54),t.lineTo(-.98,2.26),t.lineTo(-.58,2.26),t.lineTo(-.38,2.6),t.lineTo(-.1,2.88),t.lineTo(.24,3.06),t.lineTo(.56,3.14),t.lineTo(.46,3.28),t.lineTo(.62,3.42),t.lineTo(-1.34,3.42),t.lineTo(-1.46,3.18),t.lineTo(-1.34,3),t.closePath();const i=new Ti(t,{depth:.3,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});i.translate(0,0,-.15),i.computeVertexNormals();const s=new Pi;s.moveTo(-1.36,3.4),s.lineTo(.58,3.4),s.lineTo(.52,3.54),s.lineTo(-1.32,3.54),s.closePath();const a=new Ti(s,{depth:.4,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:1});a.translate(0,0,-.2),a.computeVertexNormals();const o=Ke(.42,.72,.95,6,-.05,.06,.14,-.12,.8),r=Ke(.36,.66,.88,5,.1,-.04,-.2,.14,2.3),n=new Y().makeRotationZ(-.22).multiply(new Y().makeRotationX(.08));n.setPosition(.94,-.44,.1);const h=je([{geo:m,matrix:new Y().makeTranslation(-.78,-.52,0),flatNormals:!1},{geo:i,matrix:new Y,flatNormals:!1},{geo:a,matrix:new Y,flatNormals:!1},{geo:e,matrix:n,flatNormals:!1},{geo:o,matrix:new Y().makeTranslation(-.8,-1.06,0),flatNormals:!0},{geo:r,matrix:new Y().makeTranslation(.96,-1.02,.08),flatNormals:!0}]);return m.dispose(),e.dispose(),i.dispose(),a.dispose(),o.dispose(),r.dispose(),h}function Cu(){const m=Ke(.86,1.48,2.35,7,.12,-.08,.2,-.14,.3),e=Ke(.46,.88,3.15,6,-.14,.1,-.24,.16,1.4),t=Ke(.52,1.04,1.75,6,.16,.14,.22,.18,2.6),i=Ke(.68,1.22,1.08,7,-.08,-.12,-.14,-.16,3.8),s=new Qe(1.52,1.96,.72,8),a=new Y().makeRotationZ(.06).setPosition(-.26,-.35,.14),o=new Y().makeRotationZ(-.08).setPosition(.68,-.38,-.24),r=new Y().makeRotationX(.06).setPosition(.18,-.44,.72),n=new Y().makeTranslation(.05,-.52,.04),h=je([{geo:m,matrix:new Y().makeTranslation(0,-.32,0),flatNormals:!0},{geo:e,matrix:a,flatNormals:!0},{geo:t,matrix:o,flatNormals:!0},{geo:i,matrix:r,flatNormals:!0},{geo:s,matrix:n,flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i.dispose(),s.dispose(),h}function bu(){const m=new zn(.76,1.5,28,2);m.rotateX(-Math.PI/2);const e=m.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getZ(t),a=Math.atan2(s,i),o=1+Math.sin(a*3+.5)*.12+Math.cos(a*5-.8)*.07;e.setXYZ(t,i*o,0,s*o)}return m.computeVertexNormals(),m}function xu(){const m=[new K(.001,-.6),new K(.64,-.6),new K(.56,-.15),new K(.42,.08),new K(.46,.16),new K(.36,.26),new K(.28,1.25),new K(.22,1.72),new K(.3,1.8),new K(.19,1.9),new K(.04,2.08),new K(.001,2.1)],e=new oi(m,6);e.computeVertexNormals();const t=Ke(.06,.26,1.25,5,-.14,.06,-.25,.1,.7),i=Ke(.05,.24,1.05,5,.12,-.08,.22,-.1,2.1),s=je([{geo:e,matrix:new Y,flatNormals:!0},{geo:t,matrix:new Y().makeTranslation(-.36,-.55,.14),flatNormals:!0},{geo:i,matrix:new Y().makeTranslation(.34,-.58,-.12),flatNormals:!0}]);return e.dispose(),t.dispose(),i.dispose(),s}function Au(){const m=[new K(.001,.35),new K(.84,.35),new K(.68,.95),new K(.52,1.85),new K(.42,2.85),new K(.38,3.55),new K(.56,3.72),new K(.56,3.86),new K(.34,3.92),new K(.28,4.3),new K(.42,5.05),new K(.14,5.55),new K(.001,5.85)],e=new oi(m,10);e.computeVertexNormals();const t=Ke(.75,1.38,2.15,6,.08,-.06,.16,-.12,.5),i=Ke(.1,.62,2.45,5,-.24,.14,-.32,.2,1.8),s=Ke(.12,.56,1.95,5,.22,-.16,.28,-.2,3.2),a=je([{geo:e,matrix:new Y,flatNormals:!1},{geo:t,matrix:new Y().makeTranslation(0,-1.45,0),flatNormals:!0},{geo:i,matrix:new Y().makeTranslation(-.78,-1.35,.32),flatNormals:!0},{geo:s,matrix:new Y().makeTranslation(.74,-1.4,-.28),flatNormals:!0}]);return e.dispose(),t.dispose(),i.dispose(),s.dispose(),a}function yi(m,e,t,i,s,a){const o=new jl(1,3),r=o.attributes.position;for(let n=0;n<r.count;n++){const h=r.getX(n),l=r.getY(n),c=r.getZ(n),d=l*.5+.5,f=Math.atan2(c,h),v=1-Math.abs(Math.sin(f*2+l*1.4+a)),u=1-Math.abs(Math.cos(f*3-l*2.1+a*1.7)),p=1-Math.abs(Math.sin(h*3.4-c*3.1+l*2.6+a*.8)),S=.72+(v*v*.26+u*u*.18+p*.12);let M,g;if(l<-.15){const A=Math.min(1,(-.15-l)/.85);M=(1.16-A*.42)*(.88+.12*v),g=-.06-A*.52}else{const A=(l+.15)/1.15,C=1-.11*Math.exp(-Math.pow((A-.08)*9,2));M=Math.pow(Math.max(.04,1-A*.86),.72)*C*S;const R=Math.pow(Math.max(0,1-Math.abs(h*.72-c*.68)),2.2)*.34*A;g=-.06+(Math.pow(A,.88)+R)*e}const x=Math.max(0,d-.35),y=h*m*M+x*i,_=c*t*M+x*s;r.setXYZ(n,y,g,_)}return o.computeVertexNormals(),o}function _u(){const m=yi(1.22,2.28,1.08,.22,-.14,.35),e=yi(1.05,1.32,.92,-.26,.18,2.15),t=yi(.84,1.56,.78,.14,.22,3.85),i=yi(.36,.42,.3,.04,-.03,1.2),s=yi(.28,.34,.25,-.03,.04,4.6),a=je([{geo:m,matrix:new Y().makeTranslation(-.08,0,-.05),flatNormals:!0},{geo:e,matrix:new Y().makeRotationY(.55).setPosition(-.68,-.04,.32),flatNormals:!0},{geo:t,matrix:new Y().makeRotationY(-.48).setPosition(.56,-.03,-.22),flatNormals:!0},{geo:i,matrix:new Y().makeRotationY(.9).setPosition(-1.34,-.08,-.44),flatNormals:!0},{geo:s,matrix:new Y().makeRotationY(-.7).setPosition(1.26,-.08,.52),flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i.dispose(),s.dispose(),a}function Ru(){const m=ko(),e=ko(),t=new Y().makeRotationZ(-.48).multiply(new Y().makeRotationX(.22)).multiply(new Y().makeScale(.76,.88,.76));t.setPosition(.46,.34,.28);const i=new Y().makeRotationZ(.52).multiply(new Y().makeRotationX(-.24)).multiply(new Y().makeScale(.66,.76,.66));i.setPosition(-.54,.28,-.22);const s=je([{geo:m,matrix:t,flatNormals:!0},{geo:e,matrix:i,flatNormals:!0}]);return m.dispose(),e.dispose(),s}function Pu(m){const e=new Dt({color:"#ffffff",roughness:.3,metalness:.04,envMap:m,envMapIntensity:1.25,fog:!0});return e.customProgramCacheKey=()=>"agy_glacial_iceberg_sss_v2",e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vIceLocalPos;
      varying vec3 vIceLocalNorm;
      varying vec3 vIceWorldPos;
      varying vec3 vIceWorldNorm;
      `),t.vertexShader=t.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      {
        vIceLocalPos = position;
        vIceLocalNorm = normalize(normal);
        vec4 agyIceLocal = vec4(transformed, 1.0);
        vec3 agyIceN = objectNormal;
        #ifdef USE_INSTANCING
          agyIceLocal = instanceMatrix * agyIceLocal;
          agyIceN = mat3(instanceMatrix) * agyIceN;
        #endif
        vec4 agyIceWp = modelMatrix * agyIceLocal;
        vIceWorldPos = agyIceWp.xyz;
        vIceWorldNorm = normalize(mat3(modelMatrix) * agyIceN);
      }
      `),t.fragmentShader=t.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 vIceLocalPos;
      varying vec3 vIceLocalNorm;
      varying vec3 vIceWorldPos;
      varying vec3 vIceWorldNorm;
      `),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      {
        float h = vIceLocalPos.y;
        float upDot = clamp(vIceLocalNorm.y, 0.0, 1.0);

        // Rich Arctic palette: deep glacial cobalt base -> sapphire-aquamarine cliffs -> pure snow slopes
        vec3 submergedCobalt = vec3(0.03, 0.18, 0.38);
        vec3 deepGlacierBlue = vec3(0.10, 0.42, 0.68);
        vec3 translucentCyanIce = vec3(0.34, 0.72, 0.90);
        vec3 crispSnowMantle = vec3(0.92, 0.96, 1.0);

        float waterLine01 = smoothstep(-0.22, 0.16, h);
        float elevation01 = smoothstep(0.08, 1.55, h);
        vec3 iceAlbedo = mix(submergedCobalt, deepGlacierBlue, waterLine01);
        iceAlbedo = mix(iceAlbedo, translucentCyanIce, elevation01 * 0.78);

        // Natural diagonal glacial strata & deep blue crevasse shadows in concave cliff faces
        float strata = 0.5 + 0.5 * sin(h * 11.0 + vIceLocalPos.x * 2.8 - vIceLocalPos.z * 2.4);
        iceAlbedo = mix(iceAlbedo, deepGlacierBlue * 0.75, (1.0 - upDot) * strata * 0.34 * waterLine01);

        // Crisp white snow accumulation on upward-facing slopes & windward shoulders
        float snowMask = smoothstep(0.36, 0.68, upDot) * smoothstep(0.10, 0.52, h);
        iceAlbedo = mix(iceAlbedo, crispSnowMantle, snowMask * 0.92);

        diffuseColor.rgb *= iceAlbedo;
      }
      `),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      {
        float h = vIceLocalPos.y;
        float upDot = clamp(vIceLocalNorm.y, 0.0, 1.0);
        float wetFoot = 1.0 - smoothstep(-0.10, 0.22, h);
        float snowMask = smoothstep(0.36, 0.68, upDot) * smoothstep(0.10, 0.52, h);
        roughnessFactor = mix(0.18, 0.68, snowMask);
        roughnessFactor = mix(roughnessFactor, 0.08, wetFoot);
      }
      `),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      {
        vec3 V = normalize(cameraPosition - vIceWorldPos);
        vec3 N = normalize(vIceWorldNorm);
        float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.2);
        float h = vIceLocalPos.y;
        float upDot = clamp(vIceLocalNorm.y, 0.0, 1.0);
        float snowMask = smoothstep(0.36, 0.68, upDot) * smoothstep(0.10, 0.52, h);

        // Restrained internal subsurface turquoise glow ONLY in thin crystal ridges & grazing edges
        // (keeps shadowed faces deep cobalt so 3D form & facets read with high sculptural contrast!)
        float thinSummit = smoothstep(0.55, 1.85, h) * (1.0 - snowMask * 0.65);
        vec3 sssGlow = vec3(0.03, 0.34, 0.54) * (0.14 + thinSummit * 0.20);
        vec3 rimGlow = mix(vec3(0.14, 0.62, 0.86), vec3(0.55, 0.84, 1.0), snowMask) * (fresnel * 0.28);

        totalEmissiveRadiance += sssGlow + rimGlow;
      }
      `)},e.needsUpdate=!0,e}function Tu(m){return new ve({transparent:!0,depthWrite:!1,blending:as,side:Pe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:m},vertexShader:`
      varying vec2 vLocalXZ;
      void main() {
        vLocalXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      void main() {
        float r = length(vLocalXZ);
        if (r > 2.35) discard;
        float safeX = abs(vLocalXZ.x) < 1e-4 ? 1e-4 : vLocalXZ.x;
        float ang = atan(vLocalXZ.y, safeX);

        // Organic scalloped contour matching the asymmetric glacier shelf
        float contourWarp =
          sin(ang * 3.0 + 0.4) * 0.16 +
          cos(ang * 5.0 - 0.9) * 0.10 +
          sin(ang * 2.0 - uTime * 0.6) * 0.05;
        float rw = r + contourWarp;

        // 1. Soft underwater turquoise-cyan shelf glow visible through the dark sea (zero white puddle!)
        float shelfGlow = (1.0 - smoothstep(1.15, 2.22, rw)) * smoothstep(0.55, 1.08, rw);

        // 2. Thin delicate frost-foam waterline collar hugging the undercut ice cliff
        float pulse = 0.76 + 0.24 * sin(uTime * 1.8 + ang * 3.0);
        float waterlineLace = exp(-pow((rw - 1.24) * 7.5, 2.0)) * pulse;

        // 3. Tiny sharp drifting brash-ice crystal bits floating just outside the shelf
        vec2 cellCoord = vec2(ang * 5.73, rw * 4.2);
        vec2 cellId = floor(cellCoord);
        vec2 cellUv = fract(cellCoord) - 0.5;
        float rnd = hash12(cellId);
        float shardDist = max(abs(cellUv.x), abs(cellUv.y));
        float brashShard =
          step(0.80, rnd) *
          (1.0 - smoothstep(0.10, 0.22, shardDist)) *
          smoothstep(1.22, 1.38, rw) *
          (1.0 - smoothstep(1.85, 2.15, rw));

        vec3 rgb = mix(vec3(0.03, 0.52, 0.74), vec3(0.78, 0.95, 1.0), clamp(waterlineLace * 0.75 + brashShard, 0.0, 1.0));
        float alpha = clamp(shelfGlow * 0.22 + waterlineLace * 0.34 + brashShard * 0.68, 0.0, 0.72);
        if (alpha <= 0.005) discard;

        gl_FragColor = vec4(rgb, alpha);
      }
    `})}function ku(){const m=Ke(.14,.72,2.35,6,-.18,.1,-.35,.18,.6),e=Ke(.12,.68,2.05,5,.2,-.12,.32,-.2,2.2),t=Ke(.16,.64,1.65,5,.06,.2,.15,.28,3.8),i=je([{geo:m,matrix:new Y().makeTranslation(-.52,-.45,.18),flatNormals:!0},{geo:e,matrix:new Y().makeTranslation(.5,-.45,-.2),flatNormals:!0},{geo:t,matrix:new Y().makeTranslation(.04,-.48,.52),flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i}function yn(m,e){const t=new Float32Array(e);for(let s=0;s<e;s++)t[s]=(s*.61803398875%1+1)%1;const i=new we(t,1);return m.setAttribute("aWindPhase",i),i}class Eu{root=new pe;pbr;ownedGeometries=[];ownedMaterials=[];surfTimeUniform={value:0};pineCrownMesh;timberTrunkAndPilingMesh;basaltBoulderMesh;runeCrystalMesh;sunkenArchesMesh;brokenAqueductsMesh;seaStacksMesh;seaStackSurfMesh;seaStackPinesMesh;ruinBrassAccentsMesh;ruinLanternFlamesMesh;obeliskStoneMesh;obeliskRuneCoreMesh;obeliskRuneMaterial;horizonBeaconsMesh;horizonFlamesMesh;horizonFlameMaterial;twinLighthouseGroup=new pe;frostfangIcebergMesh;frostfangCrystalVeinMesh;frostfangWaterHaloMesh;calderaVentStoneMesh;calderaMagmaCrackMesh;astralMonolithRingMesh;harborHubRoot=new pe;harborStage1Group=new pe;harborStage2Group=new pe;harborStage3Group=new pe;harborCutterWheel=null;harborAstrolabeCrown=null;harborSailboats=[];sunkenArchAnchors=[];brokenAqueductAnchors=[];seaStackAnchors=[];horizonBeaconAnchors=[];calderaVentAnchors=[];staticOuterCarriers=[];glbOuterRuinsGroup=new pe;glbFrostfangGroup=new pe;glbFrostfangNodes=[];glbFrostfangLoaded=!1;glbCalderaGroup=new pe;glbCalderaNodes=[];glbCalderaLoaded=!1;glbAstralGroup=new pe;glbAstralNodes=[];glbAstralLoaded=!1;obeliskAnchors=[];icebergAnchors=[];icebergBaseAngles=[];icebergColliders=[];calderaVentColliders=[];astralRingAnchors=[];astralBaseAngles=[];astralRingColliders=[];worldScratch={x:0,z:0};activeRegion="SUNLIT_SHALLOWS";currentActIndex=1;greatSpireCount=0;activeSpireClusterIds=new Set;campaignCompleted=!1;obeliskLiftCurrent=0;obeliskGlowCurrent=.2;horizonFlameCurrent=.08;harborStage="INITIAL";disposed=!1;constructor(e){this.pbr=e,this.root.name="InstancedDioramaBatcherRoot";const t=this.trackGeo(Mn());yn(t,me.MAX_PINES);const i=this.pbr.getWindFoliageMaterial("#1c6b43",{anchorY:.12,fullSwayY:1.45,amplitude:.15,frequency:2.25,flutter:.026});this.pineCrownMesh=new ee(t,i,me.MAX_PINES),this.pineCrownMesh.count=0,this.pineCrownMesh.castShadow=!0,this.pineCrownMesh.receiveShadow=!0;const s=this.trackGeo(new Qe(.075,.105,.65,6)),a=this.pbr.getWetTimber("#5c3a21");this.timberTrunkAndPilingMesh=new ee(s,a,me.MAX_TIMBER_TRUNKS_AND_PILINGS),this.timberTrunkAndPilingMesh.count=0,this.timberTrunkAndPilingMesh.castShadow=!0,this.timberTrunkAndPilingMesh.receiveShadow=!0;const o=this.trackGeo(new ir(.32,0)),r=this.pbr.getWeatheredRock("BASALT","#29384d",!0);this.basaltBoulderMesh=new ee(o,r,me.MAX_BOULDERS),this.basaltBoulderMesh.count=0,this.basaltBoulderMesh.castShadow=!0,this.basaltBoulderMesh.receiveShadow=!0;const n=this.trackGeo(ko()),h=this.trackMat(new Dt({color:"#ffffff",emissive:"#38bdf8",emissiveIntensity:.85,roughness:.16,metalness:.12}));this.runeCrystalMesh=new ee(n,h,me.MAX_RUNE_CRYSTALS),this.runeCrystalMesh.count=0,this.root.add(this.pineCrownMesh,this.timberTrunkAndPilingMesh,this.basaltBoulderMesh,this.runeCrystalMesh);const l=r.envMap,c=this.trackMat(Sn(Sr({variant:"LIMESTONE",colorHex:"#5b738b",normalScale:.96,enableWaterlineWetness:!0,waterlineMinY:-.25,waterlineMaxY:.78,wetAlbedoScale:.36,wetRoughnessScale:.2,envMap:l}),44,68,.34)),d=this.trackMat(Sn(Sr({variant:"BASALT",colorHex:"#2b4259",normalScale:1.08,enableWaterlineWetness:!0,waterlineMinY:-.3,waterlineMaxY:.82,wetAlbedoScale:.34,wetRoughnessScale:.18,envMap:l}),44,68,.36)),f=this.trackMat(Mu(this.surfTimeUniform)),v=this.pbr.getMaritimeBrass("GILDED_GOLD","#fbbf24","#f59e0b",.22),u=this.trackMat(new Dt({color:"#fef3c7",emissive:"#fbbf24",emissiveIntensity:1.65,roughness:.12,fog:!0})),p=this.trackGeo(yu());this.sunkenArchesMesh=new ee(p,c,me.SUNKEN_ARCH_COUNT),this.sunkenArchesMesh.castShadow=!0,this.sunkenArchesMesh.receiveShadow=!0;const S=this.trackGeo(wu());this.brokenAqueductsMesh=new ee(S,c,me.BROKEN_AQUEDUCT_COUNT),this.brokenAqueductsMesh.castShadow=!0,this.brokenAqueductsMesh.receiveShadow=!0;const M=this.trackGeo(Cu());this.seaStacksMesh=new ee(M,d,me.SEA_STACK_COUNT),this.seaStacksMesh.castShadow=!0,this.seaStacksMesh.receiveShadow=!0;const g=this.trackGeo(Mn());yn(g,me.SEA_STACK_PINE_COUNT),this.seaStackPinesMesh=new ee(g,i,me.SEA_STACK_PINE_COUNT),this.seaStackPinesMesh.count=0;const x=this.trackGeo(new ts(.62,.065,8,24));this.ruinBrassAccentsMesh=new ee(x,v,me.RUIN_BRASS_ACCENT_COUNT),this.ruinBrassAccentsMesh.count=0;const y=this.trackGeo(new It(.28,1));y.scale(.85,1.32,.85),y.computeVertexNormals(),this.ruinLanternFlamesMesh=new ee(y,u,me.RUIN_LANTERN_COUNT),this.ruinLanternFlamesMesh.count=0;const _=this.trackGeo(bu());this.seaStackSurfMesh=new ee(_,f,me.SEA_STACK_SURF_COUNT),this.seaStackSurfMesh.renderOrder=1;const A=this.trackGeo(xu());this.obeliskStoneMesh=new ee(A,c,me.RUNIC_OBELISK_COUNT),this.obeliskStoneMesh.castShadow=!0;const C=this.trackGeo(new It(.36,0));C.scale(.82,1.45,.82),C.computeVertexNormals(),this.obeliskRuneMaterial=this.trackMat(new Dt({color:"#e0f2fe",emissive:"#38bdf8",emissiveIntensity:1.25,roughness:.12,fog:!0})),this.obeliskRuneCoreMesh=new ee(C,this.obeliskRuneMaterial,me.RUNIC_OBELISK_COUNT);const w=this.trackGeo(Au());this.horizonBeaconsMesh=new ee(w,c,me.DISTANT_HORIZON_BEACON_COUNT);const R=this.trackGeo(new It(.42,0));R.scale(.82,1.32,.82),R.computeVertexNormals(),this.horizonFlameMaterial=this.trackMat(new Dt({color:"#fef08a",emissive:"#fbbf24",emissiveIntensity:.08,roughness:.14,fog:!0})),this.horizonFlamesMesh=new ee(R,this.horizonFlameMaterial,me.DISTANT_HORIZON_BEACON_COUNT),this.buildShatteredTwinLighthouse(c,d,v,u),this.populateOuterReefStorytelling();const I=this.bakeStaticOuterReefCarriers(c,d,v,u);this.staticOuterCarriers=I,this.root.add(...I,this.glbOuterRuinsGroup,this.seaStackPinesMesh,this.seaStackSurfMesh,this.obeliskStoneMesh,this.obeliskRuneCoreMesh,this.horizonFlamesMesh),this.mountDistantHorizonGlbRuins();const T=this.trackGeo(_u()),E=this.trackMat(Pu(l));this.frostfangIcebergMesh=new ee(T,E,me.FROSTFANG_ICEBERG_COUNT),this.frostfangIcebergMesh.castShadow=!0,this.frostfangIcebergMesh.receiveShadow=!0;const P=this.trackGeo(Ru()),B=this.trackMat(new Dt({color:"#e0f2fe",emissive:"#22d3ee",emissiveIntensity:.92,roughness:.1,metalness:.12,envMap:l,envMapIntensity:1.6,fog:!0}));this.frostfangCrystalVeinMesh=new ee(P,B,me.FROSTFANG_ICEBERG_COUNT);const H=this.trackGeo(new $e(4.8,4.8,1,1));H.rotateX(-Math.PI/2);const L=this.trackMat(Tu(this.surfTimeUniform));this.frostfangWaterHaloMesh=new ee(H,L,me.FROSTFANG_ICEBERG_COUNT),this.frostfangWaterHaloMesh.renderOrder=1;const F=this.trackGeo(ku());this.calderaVentStoneMesh=new ee(F,d,me.CALDERA_VENT_COUNT);const O=this.trackGeo(new ir(.68,0)),q=this.pbr.getEtherCore("#f43f5e",1.52);this.calderaMagmaCrackMesh=new ee(O,q,me.CALDERA_VENT_COUNT);const re=this.trackGeo(new ts(1.9,.085,8,28)),he=this.pbr.getMaritimeBrass("GILDED_GOLD","#fde047","#c084fc",.16);this.astralMonolithRingMesh=new ee(re,he,me.ASTRAL_RING_COUNT),this.populateRegionLandmarks(),this.root.add(this.frostfangWaterHaloMesh,this.frostfangIcebergMesh,this.frostfangCrystalVeinMesh,this.glbFrostfangGroup,this.calderaVentStoneMesh,this.calderaMagmaCrackMesh,this.glbCalderaGroup,this.glbAstralGroup,this.astralMonolithRingMesh),this.mountRegionLandmarkGlbs(),this.buildEvolvingHarborHub(),this.root.add(this.harborHubRoot),this.setRegion("SUNLIT_SHALLOWS"),this.setHarborHubState({visible:!0,stage:"INITIAL"})}syncArchipelagoIslands(e){let t=0,i=0,s=0,a=0;this.activeSpireClusterIds.clear();const o=N.m4a,r=N.v3a,n=N.qa,h=N.v3b,l=N.eulerA,c=N.colA;for(const d of e.values()){if(d.isGreatSpire&&this.activeSpireClusterIds.add(d.clusterId),!xe.hasFailed(jh[d.biome]))continue;de(d.q,d.r,this.worldScratch);const f=this.worldScratch.x,v=this.worldScratch.z,u=Ee.HEX_HEIGHT,p=(d.q*73856093^d.r*19349663^2654435769)>>>0,S=dt(p||1),M=d.rotationSteps*Math.PI/3,g=d.biome==="WIND_CLIFF"?4:2;for(let _=0;_<g&&s<me.MAX_BOULDERS;_++){const A=M+S.nextRange(0,Math.PI*2),C=Ee.HEX_SIZE*S.nextRange(.74,.92),w=S.nextRange(.55,1.05);r.set(f+Math.cos(A)*C,.08+S.nextRange(-.04,.14),v+Math.sin(A)*C),l.set(S.nextRange(-.3,.3),S.nextRange(0,Math.PI*2),S.nextRange(-.3,.3)),n.setFromEuler(l),h.set(w*1.15,w*.78,w),o.compose(r,n,h),this.basaltBoulderMesh.setMatrixAt(s++,o)}const x=d.biome==="EMERALD_GROVE"?5:d.biome==="AMBER_VILLAGE"||d.biome==="WIND_CLIFF"?2:0;for(let _=0;_<x&&t<me.MAX_PINES;_++){const A=M+_*Math.PI*2/Math.max(1,x)+S.nextRange(-.25,.25),C=Ee.HEX_SIZE*S.nextRange(.42,.68),w=S.nextRange(.72,1.12)*(d.isGreatSpire?1.15:1),R=f+Math.cos(A)*C,I=v+Math.sin(A)*C;r.set(R,u+.02,I),l.set(0,S.nextRange(0,Math.PI*2),0),n.setFromEuler(l),h.setScalar(w),o.compose(r,n,h),this.pineCrownMesh.setMatrixAt(t++,o),i<me.MAX_TIMBER_TRUNKS_AND_PILINGS&&(r.set(R,u+.24*w,I),h.set(w,w*.85,w),o.compose(r,n,h),this.timberTrunkAndPilingMesh.setMatrixAt(i++,o))}if(d.biome==="AMBER_VILLAGE")for(let _=0;_<4&&i<me.MAX_TIMBER_TRUNKS_AND_PILINGS;_++){const A=M+(_<2?0:Math.PI/3)+(_%2===0?-.14:.14),C=Ee.HEX_SIZE*.94;r.set(f+Math.cos(A)*C,.18,v+Math.sin(A)*C),l.set(0,A,0),n.setFromEuler(l),h.set(1.1,1.15,1.1),o.compose(r,n,h),this.timberTrunkAndPilingMesh.setMatrixAt(i++,o)}const y=d.biome==="CRYSTAL_REEF"?4:d.biome==="RUNIC_PLATEAU"?3:d.isGreatSpire?2:0;if(y>0){c.set(vo[d.biome].accentColor);for(let _=0;_<y&&a<me.MAX_RUNE_CRYSTALS;_++){const A=M+_*Math.PI*2/y+S.nextRange(-.22,.22),C=Ee.HEX_SIZE*S.nextRange(.45,.72),w=S.nextRange(.65,1.18)*(d.isGreatSpire?1.25:1);r.set(f+Math.cos(A)*C,u-.04,v+Math.sin(A)*C),l.set(S.nextRange(-.22,.22),S.nextRange(0,Math.PI*2),S.nextRange(-.22,.22)),n.setFromEuler(l),h.setScalar(w),o.compose(r,n,h),this.runeCrystalMesh.setMatrixAt(a,o),this.runeCrystalMesh.setColorAt(a,c),a++}}}this.pineCrownMesh.count=t,this.timberTrunkAndPilingMesh.count=i,this.basaltBoulderMesh.count=s,this.runeCrystalMesh.count=a,this.finalizeDynamicInstancedMesh(this.pineCrownMesh),this.finalizeDynamicInstancedMesh(this.timberTrunkAndPilingMesh),this.finalizeDynamicInstancedMesh(this.basaltBoulderMesh),this.finalizeDynamicInstancedMesh(this.runeCrystalMesh),this.runeCrystalMesh.instanceColor&&(this.runeCrystalMesh.instanceColor.needsUpdate=!0),this.greatSpireCount=this.activeSpireClusterIds.size}setRegion(e){const t=e in Ws?e:"SUNLIT_SHALLOWS";this.activeRegion=t;const i=t==="FROSTFANG_FJORD";this.frostfangIcebergMesh.visible=i&&!this.glbFrostfangLoaded,this.frostfangCrystalVeinMesh.visible=i&&!this.glbFrostfangLoaded,this.glbFrostfangGroup.visible=i&&this.glbFrostfangLoaded,this.frostfangWaterHaloMesh.visible=i;const s=t==="OBSIDIAN_CALDERA";this.calderaVentStoneMesh.visible=s&&!this.glbCalderaLoaded,this.calderaMagmaCrackMesh.visible=s&&!this.glbCalderaLoaded,this.glbCalderaGroup.visible=s&&this.glbCalderaLoaded;const a=t==="ASTRAL_HORIZON";this.glbAstralGroup.visible=a&&this.glbAstralLoaded,this.astralMonolithRingMesh.visible=a}setActAndSpireState(e,t,i=!1){this.currentActIndex=Math.max(1,Math.min(4,Math.floor(e))),this.greatSpireCount=Math.max(0,Math.floor(t)),this.campaignCompleted=i}setHarborHubState(e){this.harborHubRoot.visible=e.visible,this.harborStage=e.stage,this.harborStage1Group.visible=e.visible,this.harborStage2Group.visible=e.visible&&(e.stage==="DEVELOPED"||e.stage==="CITADEL"),this.harborStage3Group.visible=e.visible&&e.stage==="CITADEL"}syncHarborFromSave(e,t,i){const s=Ch(e,t);return this.setHarborHubState({visible:i,stage:s}),s}getHarborStage(){return this.harborStage}getActiveIcebergColliders(){return this.activeRegion==="FROSTFANG_FJORD"?this.icebergColliders:[]}getActiveCalderaVentColliders(){return this.activeRegion==="OBSIDIAN_CALDERA"?this.calderaVentColliders:[]}getActiveAstralRingColliders(){return this.activeRegion==="ASTRAL_HORIZON"?this.astralRingColliders:[]}appendOceanShorelineAnchors(e,t,i){let s=t;for(let a=0;a<this.seaStackAnchors.length&&s<i;a++){const o=this.seaStackAnchors[a];e[s++].set(o.x,o.z,2.25*o.scaleX,2)}if(this.activeRegion==="FROSTFANG_FJORD")for(let a=0;a<this.icebergAnchors.length&&s<i;a++){const o=this.icebergAnchors[a],r=Math.cos(o.orbitAngle)*o.orbitRadius,n=Math.sin(o.orbitAngle)*o.orbitRadius;e[s++].set(r,n,1.85*o.scale,2)}else if(this.activeRegion==="OBSIDIAN_CALDERA")for(let a=0;a<this.calderaVentAnchors.length&&s<i;a++){const o=this.calderaVentAnchors[a];e[s++].set(o.x,o.z,2.35*o.scale,2)}else if(this.activeRegion==="ASTRAL_HORIZON")for(let a=0;a<this.astralRingAnchors.length&&s<i;a++){const o=this.astralRingAnchors[a];e[s++].set(o.baseX,o.baseZ,1.85*o.scale,2)}return this.harborHubRoot.visible&&s<i&&e[s++].set(6.4,-5.4,1.85,2),s}setArchipelagoMaxRadius(e,t,i){const s=Math.max(0,e),a=N.m4a,o=N.v3a,r=N.qa,n=N.v3b,h=N.eulerA,l=(c,d)=>{if((!t||t.length===0)&&(!i||i.length===0))return c;let f=c;for(let v=0;v<5;v++){const u=Math.cos(f)*d,p=Math.sin(f)*d;let S=!1;if(t){for(let M=0;M<t.length;M++)if(de(t[M].q,t[M].r,this.worldScratch),Math.hypot(u-this.worldScratch.x,p-this.worldScratch.z)<3.6){S=!0;break}}if(!S&&i){for(let M=0;M<i.length;M++)if(Math.hypot(u-i[M].x,p-i[M].z)<5.65){S=!0;break}}if(!S)return f;f+=v%2===0?.34:-.68}return f};for(let c=0;c<this.icebergAnchors.length;c++){const d=Math.max(15.6,s+4.35+c%2*.95),f=this.icebergBaseAngles[c]??this.icebergAnchors[c].orbitAngle,v=l(f,d),u=this.icebergAnchors[c];u.orbitRadius=d,u.orbitAngle=v;const p=Math.cos(v)*d,S=Math.sin(v)*d;u.baseX=p,u.baseZ=S,this.icebergColliders[c]&&(this.icebergColliders[c].x=p,this.icebergColliders[c].z=S),this.glbFrostfangNodes[c]&&this.glbFrostfangNodes[c].position.set(p,u.baseY,S),o.set(p,u.baseY,S),h.set(0,u.yaw,0),r.setFromEuler(h),n.setScalar(u.scale),a.compose(o,r,n),this.frostfangIcebergMesh.setMatrixAt(c,a),this.frostfangCrystalVeinMesh.setMatrixAt(c,a),o.set(p,.035,S),a.compose(o,r,n),this.frostfangWaterHaloMesh.setMatrixAt(c,a)}this.frostfangIcebergMesh.instanceMatrix.needsUpdate=!0,this.frostfangCrystalVeinMesh.instanceMatrix.needsUpdate=!0,this.frostfangWaterHaloMesh.instanceMatrix.needsUpdate=!0;for(let c=0;c<this.calderaVentAnchors.length;c++){const d=Math.max(15.8,s+4.45+c%2*.95),f=this.calderaVentAnchors[c],v=l(f.baseAng,d),u=Math.cos(v)*d,p=Math.sin(v)*d;f.x=u,f.z=p,f.yaw=v+Math.PI*.5,this.calderaVentColliders[c]&&(this.calderaVentColliders[c].x=u,this.calderaVentColliders[c].z=p),this.glbCalderaNodes[c]&&(this.glbCalderaNodes[c].position.set(u,f.y,p),this.glbCalderaNodes[c].rotation.y=f.yaw),o.set(u,f.y,p),h.set(0,f.yaw,0),r.setFromEuler(h),n.setScalar(f.scale),a.compose(o,r,n),this.calderaVentStoneMesh.setMatrixAt(c,a),o.set(u,.14*f.scale,p),n.set(f.scale*.95,f.scale*.48,f.scale*.95),a.compose(o,r,n),this.calderaMagmaCrackMesh.setMatrixAt(c,a)}this.calderaVentStoneMesh.instanceMatrix.needsUpdate=!0,this.calderaMagmaCrackMesh.instanceMatrix.needsUpdate=!0;for(let c=0;c<this.astralRingAnchors.length;c++){const d=Math.max(15.7,s+4.4+c%2*.95),f=this.astralRingAnchors[c],v=this.astralBaseAngles[c]??f.orbitAngle,u=l(v,d),p=Math.cos(u)*d,S=Math.sin(u)*d;f.orbitRadius=d,f.orbitAngle=u,f.baseX=p,f.baseZ=S,f.yaw=u,this.astralRingColliders[c]&&(this.astralRingColliders[c].x=p,this.astralRingColliders[c].z=S),this.glbAstralNodes[c]&&(this.glbAstralNodes[c].position.set(p,-.18,S),this.glbAstralNodes[c].rotation.y=u+Math.PI),o.set(p,f.baseY,S),h.set(.6,u,.3),r.setFromEuler(h),n.setScalar(f.scale),a.compose(o,r,n),this.astralMonolithRingMesh.setMatrixAt(c,a)}this.astralMonolithRingMesh.instanceMatrix.needsUpdate=!0}getDrawCallEstimate(){let e=0;return this.pineCrownMesh.count>0&&e++,this.timberTrunkAndPilingMesh.count>0&&e++,this.basaltBoulderMesh.count>0&&e++,this.runeCrystalMesh.count>0&&e++,e+=9,this.frostfangIcebergMesh.visible&&(e+=3),this.calderaVentStoneMesh.visible&&(e+=2),this.astralMonolithRingMesh.visible&&e++,this.harborHubRoot.visible&&(e+=this.harborStage==="CITADEL"?5:this.harborStage==="DEVELOPED"?4:2),e}update(e,t,i){if(e<=0)return;this.surfTimeUniform.value=t;const s=i?N.updateCameraFrustum(i):null,a=N.m4a,o=N.v3a,r=N.qa,n=N.v3b,h=N.eulerA,l=N.sphereA,c=(this.currentActIndex-1)*.42+Math.min(1.1,this.greatSpireCount*.26),d=this.greatSpireCount>0?1.75+Math.min(.55,this.greatSpireCount*.18)+.16*Math.sin(t*2.8):this.currentActIndex>=2?1.35:1.05;this.obeliskLiftCurrent=Me(this.obeliskLiftCurrent,c,2.4,e),this.obeliskGlowCurrent=Me(this.obeliskGlowCurrent,d,3.5,e),this.obeliskRuneMaterial.emissiveIntensity=this.obeliskGlowCurrent;let f=!1;for(let u=0;u<this.obeliskAnchors.length;u++){const p=this.obeliskAnchors[u];if(l.center.set(p.baseX,p.baseY+2,p.baseZ),l.radius=4.2,s&&!s.intersectsSphere(l))continue;f=!0;const S=Math.sin(t*1.3+p.phase)*.06,M=p.baseY+this.obeliskLiftCurrent+S;o.set(p.baseX,M,p.baseZ),h.set(.06*Math.sin(p.phase),p.yaw,.05*Math.cos(p.phase)),r.setFromEuler(h),n.setScalar(p.scale),a.compose(o,r,n),this.obeliskStoneMesh.setMatrixAt(u,a),o.set(p.baseX,M+2.42*p.scale,p.baseZ),h.set(0,t*1.1+p.phase,0),r.setFromEuler(h),n.setScalar(p.scale*(this.greatSpireCount>0?1.15:.9)),a.compose(o,r,n),this.obeliskRuneCoreMesh.setMatrixAt(u,a)}f&&(this.obeliskStoneMesh.instanceMatrix.needsUpdate=!0,this.obeliskRuneCoreMesh.instanceMatrix.needsUpdate=!0);const v=this.campaignCompleted||this.currentActIndex>=4?1.85:1.15;if(this.horizonFlameCurrent=Me(this.horizonFlameCurrent,v,2.2,e),this.horizonFlameMaterial.emissiveIntensity=this.horizonFlameCurrent,this.frostfangWaterHaloMesh.visible){let u=!1;for(let p=0;p<this.icebergAnchors.length;p++){const S=this.icebergAnchors[p];S.orbitAngle+=S.orbitSpeed*e;const M=Math.cos(S.orbitAngle)*S.orbitRadius,g=Math.sin(S.orbitAngle)*S.orbitRadius;if(this.icebergColliders[p].x=M,this.icebergColliders[p].z=g,l.center.set(M,.7,g),l.radius=3.6,s&&!s.intersectsSphere(l))continue;const x=S.baseY+Math.sin(t*1.35+S.phase)*.045,y=S.yaw+S.orbitAngle*.5,_=Math.sin(t*.9+S.phase)*.035,A=Math.cos(t*.8+S.phase)*.03;if(this.glbFrostfangLoaded&&this.glbFrostfangNodes[p]){const C=this.glbFrostfangNodes[p];C.position.set(M,x,g),C.rotation.set(_,y,A)}else o.set(M,x,g),h.set(_,y,A),r.setFromEuler(h),n.setScalar(S.scale),a.compose(o,r,n),this.frostfangIcebergMesh.setMatrixAt(p,a),this.frostfangCrystalVeinMesh.setMatrixAt(p,a);o.set(M,.035,g),h.set(0,y,0),r.setFromEuler(h),n.setScalar(S.scale),a.compose(o,r,n),this.frostfangWaterHaloMesh.setMatrixAt(p,a),u=!0}u&&(this.glbFrostfangLoaded||(this.frostfangIcebergMesh.instanceMatrix.needsUpdate=!0,this.frostfangCrystalVeinMesh.instanceMatrix.needsUpdate=!0),this.frostfangWaterHaloMesh.instanceMatrix.needsUpdate=!0)}if(this.astralMonolithRingMesh.visible){let u=!1;for(let p=0;p<this.astralRingAnchors.length;p++){const S=this.astralRingAnchors[p];l.center.set(S.baseX,S.baseY,S.baseZ),l.radius=3.6,!(s&&!s.intersectsSphere(l))&&(o.set(S.baseX,S.baseY+Math.sin(t*.95+S.phase)*.28,S.baseZ),h.set(.55+Math.sin(t*.5+S.phase)*.35,t*.42+S.yaw,.35*Math.cos(t*.4+S.phase)),r.setFromEuler(h),n.setScalar(S.scale),a.compose(o,r,n),this.astralMonolithRingMesh.setMatrixAt(p,a),u=!0)}u&&(this.astralMonolithRingMesh.instanceMatrix.needsUpdate=!0)}if(this.harborHubRoot.visible&&(l.center.set(0,1.5,0),l.radius=8.5,!s||s.intersectsSphere(l))){this.harborStage2Group.visible&&this.harborCutterWheel&&(this.harborCutterWheel.rotation.y=t*1.35,this.harborCutterWheel.rotation.z=Math.sin(t*1.8)*.18),this.harborStage3Group.visible&&this.harborAstrolabeCrown&&(this.harborAstrolabeCrown.rotation.y=-t*.65,this.harborAstrolabeCrown.position.y=6.85+Math.sin(t*1.6)*.16);for(let u=0;u<this.harborSailboats.length;u++){const p=this.harborSailboats[u];p.node.position.y=p.baseY+Math.sin(t*2.1+p.phase)*.065,p.node.rotation.z=Math.sin(t*1.7+p.phase)*.055}}}dispose(){this.disposed=!0,this.root.traverse(e=>{e instanceof ee&&e.dispose()});for(let e=0;e<this.ownedGeometries.length;e++)this.ownedGeometries[e].dispose();this.ownedGeometries.length=0;for(let e=0;e<this.ownedMaterials.length;e++)this.ownedMaterials[e].dispose();this.ownedMaterials.length=0,this.root.clear()}trackGeo(e){return this.ownedGeometries.push(e),e}trackMat(e){return this.ownedMaterials.push(e),e}finalizeDynamicInstancedMesh(e){e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.count>0&&e.computeBoundingSphere()}buildShatteredTwinLighthouse(e,t,i,s){this.twinLighthouseGroup.position.set(-30.5,-.28,-26.5),this.twinLighthouseGroup.rotation.y=.58;const a=Ke(.95,1.95,2.35,6,.1,-.06,.22,-.14,.4),o=Ke(.09,.68,3.65,5,-.32,.18,-.42,.25,1.6),r=Ke(.11,.62,2.75,6,.28,.2,.36,.22,2.9),n=Ke(.14,.58,1.95,5,-.22,-.24,-.28,-.25,4.1),h=this.trackGeo(je([{geo:a,matrix:new Y().makeTranslation(0,-1.15,0),flatNormals:!0},{geo:o,matrix:new Y().makeRotationZ(.14).setPosition(-1.35,-.85,-.45),flatNormals:!0},{geo:r,matrix:new Y().makeRotationZ(-.16).setPosition(1.28,-.92,.52),flatNormals:!0},{geo:n,matrix:new Y().makeRotationX(.12).setPosition(-.85,-.95,1.15),flatNormals:!0}]));a.dispose(),o.dispose(),r.dispose(),n.dispose();const l=new le(h,t),c=[new K(.001,.4),new K(1.22,.4),new K(1.04,1.15),new K(.86,2.25),new K(.94,2.38),new K(.76,2.52),new K(.68,3.75),new K(.82,3.92),new K(.62,4.08),new K(.54,4.65),new K(.001,4.68)],d=new oi(c,10),f=d.attributes.position;for(let C=0;C<f.count;C++){const w=f.getY(C),R=f.getX(C);w>3.6&&f.setY(C,w-Math.max(0,R)*.48*((w-3.6)/1.1))}d.computeVertexNormals();const v=new Pi;v.moveTo(-.62,4.02),v.lineTo(-.36,4.02),v.lineTo(-.24,4.88),v.lineTo(.04,5.42),v.lineTo(-.08,5.72),v.lineTo(-.44,5.12),v.lineTo(-.6,4.48),v.closePath();const u=new Ti(v,{depth:.18,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:2});u.translate(0,0,-.09),u.computeVertexNormals();const p=new Y().makeRotationZ(.11),S=new Y().makeRotationZ(.11).multiply(new Y().makeRotationY(Math.PI*.55)),M=this.trackGeo(je([{geo:d,matrix:p,flatNormals:!1},{geo:u,matrix:p,flatNormals:!1},{geo:u,matrix:S,flatNormals:!1}]));d.dispose(),u.dispose();const g=new le(M,e);g.castShadow=!0;const x=this.trackGeo(new ts(.68,.055,6,16,Math.PI*1.28)),y=new le(x,i);y.position.set(-.42,4.95,.08),y.rotation.set(.85,.35,.45);const _=this.trackGeo(new It(.34,1)),A=new le(_,s);A.position.set(-.42,4.95,.08),this.twinLighthouseGroup.add(l,g,y,A)}bakeStaticOuterReefCarriers(e,t,i,s){const a=[],o=[],r=[],n=[],h=(d,f)=>{for(let v=0;v<d.count;v++){const u=new Y;d.getMatrixAt(v,u),f.push({geo:d.geometry,matrix:u,flatNormals:!1})}d.dispose()};h(this.sunkenArchesMesh,a),h(this.brokenAqueductsMesh,a),h(this.horizonBeaconsMesh,a),h(this.seaStacksMesh,o),h(this.ruinBrassAccentsMesh,r),h(this.ruinLanternFlamesMesh,n),this.twinLighthouseGroup.updateMatrixWorld(!0),this.twinLighthouseGroup.traverse(d=>{if(!(d instanceof le))return;const f=d.matrixWorld.clone();d.material===e?a.push({geo:d.geometry,matrix:f,flatNormals:!1}):d.material===t?o.push({geo:d.geometry,matrix:f,flatNormals:!1}):d.material===i?r.push({geo:d.geometry,matrix:f,flatNormals:!1}):d.material===s&&n.push({geo:d.geometry,matrix:f,flatNormals:!1})});const l=[],c=(d,f,v)=>{if(d.length===0)return;const u=this.trackGeo(je(d)),p=new le(u,f);p.castShadow=v,p.receiveShadow=v,l.push(p)};return c(a,e,!0),c(o,t,!0),c(r,i,!1),c(n,s,!1),l}populateOuterReefStorytelling(){const e=N.m4a,t=N.v3a,i=N.qa,s=N.v3b,a=N.eulerA;let o=0,r=0,n=0,h=0;const l=(M,g,x,y)=>{o>=me.SEA_STACK_SURF_COUNT||(t.set(M,.035,g),a.set(0,y,0),i.setFromEuler(a),s.setScalar(x),e.compose(t,i,s),this.seaStackSurfMesh.setMatrixAt(o++,e))},c=(M,g,x,y,_,A,C)=>{n>=me.RUIN_BRASS_ACCENT_COUNT||(t.set(M,g,x),a.set(_,A,C),i.setFromEuler(a),s.setScalar(y),e.compose(t,i,s),this.ruinBrassAccentsMesh.setMatrixAt(n++,e))},d=(M,g,x,y)=>{h>=me.RUIN_LANTERN_COUNT||(t.set(M,g,x),i.identity(),s.setScalar(y),e.compose(t,i,s),this.ruinLanternFlamesMesh.setMatrixAt(h++,e))},f=[{ang:-2.4,rad:43.2,reefScaleX:1.85,reefScaleY:.78,kind:"SHATTERED_LIGHTHOUSE"},{ang:-.78,rad:44,reefScaleX:1.82,reefScaleY:.76,kind:"AQUEDUCT"},{ang:.72,rad:45.8,reefScaleX:1.72,reefScaleY:.8,kind:"ARCH"},{ang:2.42,rad:45.2,reefScaleX:1.76,reefScaleY:.82,kind:"WATCHTOWER"}];let v=0,u=0,p=0,S=0;for(let M=0;M<f.length;M++){const g=f[M],x=Math.cos(g.ang)*g.rad,y=Math.sin(g.ang)*g.rad,_=-g.ang+Math.PI*.5;t.set(x,-.18,y),a.set(0,_*.7+M*.9,0),i.setFromEuler(a),s.set(g.reefScaleX,g.reefScaleY,g.reefScaleX),e.compose(t,i,s),this.seaStacksMesh.setMatrixAt(p++,e),this.seaStackAnchors.push({x,y:-.18,z:y,yaw:_*.7+M*.9,scaleX:g.reefScaleX,scaleY:g.reefScaleY}),l(x,y,g.reefScaleX*1.38,_),r<me.SEA_STACK_PINE_COUNT&&(t.set(x-1.1*g.reefScaleX,.95*g.reefScaleY,y+.6*g.reefScaleX),a.set(0,_,0),i.setFromEuler(a),s.setScalar(.88),e.compose(t,i,s),this.seaStackPinesMesh.setMatrixAt(r++,e)),g.kind==="ARCH"?(t.set(x,.22,y),a.set(0,_,0),i.setFromEuler(a),s.setScalar(1.12),e.compose(t,i,s),this.sunkenArchesMesh.setMatrixAt(v++,e),this.sunkenArchAnchors.push({x,y:.22,z:y,yaw:_,scale:1.12}),c(x,2.35*1.12,y,1.12*.85,.1,_,.06),d(x,2.35*1.12,y,1.12*.88)):g.kind==="AQUEDUCT"?(t.set(x,.24,y),a.set(0,_,0),i.setFromEuler(a),s.setScalar(1.08),e.compose(t,i,s),this.brokenAqueductsMesh.setMatrixAt(u++,e),this.brokenAqueductAnchors.push({x,y:.24,z:y,yaw:_,scale:1.08}),c(x,3.1*1.08,y,1.08*.8,Math.PI*.5,_,0),d(x,3.35*1.08,y,1.08*.85)):g.kind==="WATCHTOWER"?(t.set(x,.24,y),a.set(0,-g.ang,0),i.setFromEuler(a),s.setScalar(1.04),e.compose(t,i,s),this.horizonBeaconsMesh.setMatrixAt(S,e),this.horizonBeaconAnchors.push({x,y:.24,z:y,yaw:-g.ang,scale:1.04}),t.set(x,5.15,y),i.identity(),s.setScalar(.95),e.compose(t,i,s),this.horizonFlamesMesh.setMatrixAt(S,e),S++):this.twinLighthouseGroup.position.set(x+30.5,.18,y+26.5)}this.sunkenArchesMesh.count=v,this.finalizeDynamicInstancedMesh(this.sunkenArchesMesh),this.brokenAqueductsMesh.count=u,this.finalizeDynamicInstancedMesh(this.brokenAqueductsMesh),this.seaStacksMesh.count=p,this.finalizeDynamicInstancedMesh(this.seaStacksMesh),this.seaStackPinesMesh.count=r,this.finalizeDynamicInstancedMesh(this.seaStackPinesMesh),this.seaStackSurfMesh.count=o,this.finalizeDynamicInstancedMesh(this.seaStackSurfMesh),this.obeliskStoneMesh.count=0,this.obeliskStoneMesh.visible=!1,this.finalizeDynamicInstancedMesh(this.obeliskStoneMesh),this.obeliskRuneCoreMesh.count=0,this.obeliskRuneCoreMesh.visible=!1,this.finalizeDynamicInstancedMesh(this.obeliskRuneCoreMesh),this.ruinBrassAccentsMesh.count=n,this.finalizeDynamicInstancedMesh(this.ruinBrassAccentsMesh),this.ruinLanternFlamesMesh.count=h,this.finalizeDynamicInstancedMesh(this.ruinLanternFlamesMesh),this.horizonBeaconsMesh.count=S,this.finalizeDynamicInstancedMesh(this.horizonBeaconsMesh),this.horizonFlamesMesh.count=S,this.finalizeDynamicInstancedMesh(this.horizonFlamesMesh)}populateRegionLandmarks(){const e=N.m4a,t=N.v3a,i=N.qa,s=N.v3b,a=N.eulerA,o=[-2.68,-1.62,-.32,.56,1.54,2.58];for(let r=0;r<o.length;r++){const n=o[r],h=15.6+r%2*.95,l=.88+r%2*.14,c=Math.cos(n)*h,d=Math.sin(n)*h;this.icebergBaseAngles.push(n),this.icebergAnchors.push({baseX:c,baseY:-.06,baseZ:d,yaw:r*1.08,scale:l,phase:r*1.05,orbitRadius:h,orbitAngle:n,orbitSpeed:0}),this.icebergColliders.push({index:r,x:c,z:d,radius:1.55*l}),t.set(c,-.06,d),a.set(0,r*1.08,0),i.setFromEuler(a),s.setScalar(l),e.compose(t,i,s),this.frostfangIcebergMesh.setMatrixAt(r,e),this.frostfangCrystalVeinMesh.setMatrixAt(r,e),t.set(c,.035,d),e.compose(t,i,s),this.frostfangWaterHaloMesh.setMatrixAt(r,e)}this.frostfangIcebergMesh.count=o.length,this.frostfangCrystalVeinMesh.count=o.length,this.frostfangWaterHaloMesh.count=o.length,this.finalizeDynamicInstancedMesh(this.frostfangIcebergMesh),this.finalizeDynamicInstancedMesh(this.frostfangCrystalVeinMesh),this.finalizeDynamicInstancedMesh(this.frostfangWaterHaloMesh);for(let r=0;r<o.length;r++){const n=o[r],h=15.8+r%2*.95,l=Math.cos(n)*h,c=Math.sin(n)*h,d=.86+r%2*.16,f=n+Math.PI*.5;t.set(l,-.05,c),a.set(0,f,0),i.setFromEuler(a),s.setScalar(d),e.compose(t,i,s),this.calderaVentStoneMesh.setMatrixAt(r,e),this.calderaVentAnchors.push({x:l,y:-.05,z:c,yaw:f,scale:d,baseAng:n}),this.calderaVentColliders.push({index:r,x:l,z:c,radius:1.75*d}),t.set(l,.14*d,c),s.set(d*.95,d*.48,d*.95),e.compose(t,i,s),this.calderaMagmaCrackMesh.setMatrixAt(r,e)}this.calderaVentStoneMesh.count=o.length,this.calderaMagmaCrackMesh.count=o.length,this.finalizeDynamicInstancedMesh(this.calderaVentStoneMesh),this.finalizeDynamicInstancedMesh(this.calderaMagmaCrackMesh);for(let r=0;r<o.length;r++){const n=o[r],h=15.7+r%2*.95,l=Math.cos(n)*h,c=Math.sin(n)*h,d=.82+r%2*.14,f=2.55*d;this.astralBaseAngles.push(n),this.astralRingColliders.push({index:r,x:l,z:c,radius:1.85*d}),this.astralRingAnchors.push({baseX:l,baseY:f,baseZ:c,yaw:n,scale:d,phase:r*.9,orbitRadius:h,orbitAngle:n,orbitSpeed:0}),t.set(l,f,c),a.set(.6,n,.3),i.setFromEuler(a),s.setScalar(d),e.compose(t,i,s),this.astralMonolithRingMesh.setMatrixAt(r,e)}this.astralMonolithRingMesh.count=o.length,this.finalizeDynamicInstancedMesh(this.astralMonolithRingMesh)}buildEvolvingHarborHub(){const e=this.pbr.getWetTimber("#6b442a"),t=this.pbr.getWeatheredRock("LIMESTONE","#cbd5e1",!0),i=this.pbr.getMaritimeBrass("GILDED_GOLD","#fbbf24"),s=this.pbr.getEtherCore("#fbbf24",1.42),a=this.pbr.getEtherCore("#38bdf8",1.5),o=this.pbr.getWindBannerMaterial("#fff7ed","#d97706"),r=this.pbr.getWindBannerMaterial("#fef3c7","#b45309"),n=new Qe(.28,.2,.56,8),h=new Qe(.045,.06,.62,6),l=this.trackGeo(je([{geo:n,matrix:new Y().makeTranslation(4.85,.04,6.85)},{geo:h,matrix:new Y().makeTranslation(4.85,.52,6.85)},{geo:n,matrix:new Y().makeTranslation(-5.65,.04,6.45)},{geo:h,matrix:new Y().makeTranslation(-5.65,.52,6.45)}]));n.dispose(),h.dispose();const c=new le(l,e);c.castShadow=!0;const d=new It(.12,0),f=this.trackGeo(d.clone()),v=this.trackGeo(je([{geo:d,matrix:new Y().makeTranslation(4.85,.9,6.85)},{geo:d,matrix:new Y().makeTranslation(-5.65,.9,6.45)}]));d.dispose();const u=new le(v,s);this.harborStage1Group.add(c,u);const p=new Qe(.72,1.08,.88,7),S=new Qe(.42,.52,.78,6),M=this.trackGeo(je([{geo:p,matrix:new Y().makeTranslation(6.4,-.14,-5.4)},{geo:S,matrix:new Y().makeTranslation(6.4,.58,-5.4)}]));p.dispose(),S.dispose();const g=new le(M,t);g.castShadow=!0;const x=new pe;x.position.set(6.4,1.34,-5.4);const y=new le(this.trackGeo(new ts(.32,.04,6,16)),i),_=new le(this.trackGeo(new It(.18,0)),a);x.add(y,_),this.harborCutterWheel=x,this.harborStage2Group.add(g,x);const A=new pe;A.position.set(6.4,0,-5.4),this.harborStage1Group.add(A);const C=k=>{A.clear(),A.add(k),g.visible=!1,x.visible=!1},w=xe.getCachedClone("harbor_sanctum_pier");w?C(w):xe.loadInstance("harbor_sanctum_pier").then(k=>{k&&C(k)});const R=this.trackMat(e.clone());R.color.set("#ffffff"),R.vertexColors=!0,R.side=Pe,R.needsUpdate=!0;const I=[{x:5.95,z:6.35,yaw:-.48,scale:.86},{x:-6.25,z:5.85,yaw:.56,scale:.82}];for(let k=0;k<I.length;k++){const b=I[k],D=this.createHarborVessel(R,o,b.scale,!1);D.position.set(b.x,.26,b.z),D.rotation.y=b.yaw,this.harborStage2Group.add(D),this.harborSailboats.push({node:D,baseY:.26,phase:k*1.7})}const T=new pe;T.position.set(0,6.85,0);const E=new ts(1.45,.055,8,32),P=new ts(1.05,.04,8,24),B=this.trackGeo(je([{geo:E,matrix:new Y().makeRotationX(Math.PI/2)},{geo:P,matrix:new Y().makeRotationFromEuler(new Io(1.15,.4,0))}]));E.dispose(),P.dispose(),T.add(new le(B,i)),this.harborAstrolabeCrown=T;const H=this.trackGeo(new Qe(.14,.24,1.55,6)),L=new ee(H,t,me.HARBOR_PYLON_COUNT),F=new ee(f,a,me.HARBOR_PYLON_COUNT),O=N.m4a,q=N.v3a,re=N.qa,he=N.v3b;re.identity();for(let k=0;k<me.HARBOR_PYLON_COUNT;k++){const b=k*Math.PI*2/me.HARBOR_PYLON_COUNT+.34,D=Math.cos(b)*9.45,W=Math.sin(b)*9.45;q.set(D,.25,W),he.setScalar(1),O.compose(q,re,he),L.setMatrixAt(k,O),q.set(D,1.18,W),he.setScalar(1.25),O.compose(q,re,he),F.setMatrixAt(k,O)}this.finalizeDynamicInstancedMesh(L),this.finalizeDynamicInstancedMesh(F);const X=this.createHarborVessel(R,r,1.08,!0);X.position.set(.35,.26,9.15),X.rotation.y=.32,this.harborSailboats.push({node:X,baseY:.26,phase:3.1}),this.harborStage3Group.add(T,L,F,X),this.harborHubRoot.add(this.harborStage1Group,this.harborStage2Group,this.harborStage3Group)}createHarborVessel(e,t,i,s){const a=new pe;a.scale.setScalar(i);const o=new G("#6b442a"),r=new G("#d6a56a"),n=new G("#3f1a06"),h=[new K(.001,-.44),new K(.18,-.34),new K(.25,-.04),new K(.22,.24),new K(.1,.4),new K(.001,.5)],l=new oi(h,14,-Math.PI*.5,Math.PI);l.rotateX(Math.PI/2),l.scale(1.12,1.08,1),l.computeVertexNormals();const c=new ts(.215,.018,6,18);c.rotateX(Math.PI/2),c.scale(1.06,1,2.04);const d=new Qe(.16,.15,.03,10);d.scale(1.02,1,2.22);const f=new Kl(.17,.1,.2),v=new Pi;v.moveTo(-.11,0),v.lineTo(0,.075),v.lineTo(.11,0),v.closePath();const u=new Ti(v,{depth:.22,bevelEnabled:!1});u.translate(0,0,-.11);const p=new Qe(.016,.025,.72,6),S=[{geo:l,matrix:new Y().makeTranslation(0,.2,0),color:o},{geo:c,matrix:new Y().makeTranslation(0,.208,.02),color:r},{geo:d,matrix:new Y().makeTranslation(0,.182,.01),color:n},{geo:f,matrix:new Y().makeTranslation(0,.23,-.2),color:o},{geo:u,matrix:new Y().makeTranslation(0,.278,-.2),color:n},{geo:p,matrix:new Y().makeTranslation(0,.48,.03),color:n}];s&&S.push({geo:p,matrix:new Y().makeScale(.78,.78,.78).setPosition(0,.4,.28),color:n});const M=this.trackGeo(je(S));l.dispose(),c.dispose(),d.dispose(),f.dispose(),u.dispose(),p.dispose();const g=new le(M,e);g.castShadow=!0;const x=new $e(.44,.36,6,4),y=x.attributes.position;for(let E=0;E<y.count;E++){const P=y.getX(E),B=y.getY(E),H=P/.44+.5,L=B/.36+.5;y.setZ(E,Math.sin(H*Math.PI)*Math.sin(L*Math.PI)*.085)}x.computeVertexNormals();const _=[{geo:x,matrix:new Y().makeTranslation(0,.48,.05)}];s&&_.push({geo:x,matrix:new Y().makeScale(.72,.72,.72).setPosition(0,.44,.3)});const A=this.trackGeo(je(_));x.dispose();const C=new le(A,t);a.add(g,C);const w=s?"ship_survivor_brig":"ship_tiny_sailboat",R=new pe;s&&R.scale.setScalar(.54),a.add(R);const I=E=>{R.clear(),R.add(E),g.visible=!1,C.visible=!1},T=xe.getCachedClone(w);return T?I(T):xe.loadInstance(w).then(E=>{this.disposed||!E||I(E)}),a}mountRegionLandmarkGlbs(){xe.loadInstance("landmark_frostfang_iceberg").then(e=>{if(!(this.disposed||!e)){e.traverse(t=>{if(!(t instanceof le))return;const i=Array.isArray(t.material)?t.material:[t.material];for(let s=0;s<i.length;s++){const a=i[s];a instanceof Dt&&(a.color.set("#dff4ff"),a.emissive.set("#38bdf8"),a.emissiveIntensity=Math.max(a.emissiveIntensity,.2),a.roughness=Math.min(a.roughness,.34))}}),this.glbFrostfangNodes.length=0;for(let t=0;t<this.icebergAnchors.length;t++){const i=this.icebergAnchors[t],s=t===0?e:xe.getCachedClone("landmark_frostfang_iceberg");s&&(s.position.set(i.baseX,i.baseY,i.baseZ),s.rotation.y=i.yaw,s.scale.setScalar(i.scale),this.glbFrostfangGroup.add(s),this.glbFrostfangNodes.push(s))}this.glbFrostfangLoaded=!0,this.setRegion(this.activeRegion)}}),xe.loadInstance("landmark_caldera_vent").then(e=>{if(!(this.disposed||!e)){this.glbCalderaNodes.length=0;for(let t=0;t<this.calderaVentAnchors.length;t++){const i=this.calderaVentAnchors[t],s=t===0?e:xe.getCachedClone("landmark_caldera_vent");s&&(s.position.set(i.x,i.y,i.z),s.rotation.y=i.yaw,s.scale.setScalar(i.scale),this.glbCalderaGroup.add(s),this.glbCalderaNodes.push(s))}this.glbCalderaLoaded=!0,this.setRegion(this.activeRegion)}}),xe.loadInstance("node_mirror_monolith").then(e=>{if(!(this.disposed||!e)){this.glbAstralNodes.length=0;for(let t=0;t<this.astralRingAnchors.length;t++){const i=this.astralRingAnchors[t],s=t===0?e:xe.getCachedClone("node_mirror_monolith");s&&(s.position.set(i.baseX,-.18,i.baseZ),s.rotation.y=i.yaw+Math.PI,s.scale.setScalar(i.scale*1.08),this.glbAstralGroup.add(s),this.glbAstralNodes.push(s))}this.glbAstralLoaded=!0,this.setRegion(this.activeRegion)}})}mountDistantHorizonGlbRuins(){let e=0;const t=()=>{if(e++,e>=4)for(let i=0;i<this.staticOuterCarriers.length;i++)this.staticOuterCarriers[i].visible=!1};xe.loadInstance("ruin_sunken_arch").then(i=>{if(!(this.disposed||!i)){for(let s=0;s<this.sunkenArchAnchors.length;s++){const a=this.sunkenArchAnchors[s],o=s===0?i:xe.getCachedClone("ruin_sunken_arch");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.setScalar(a.scale),this.glbOuterRuinsGroup.add(o))}t()}}),xe.loadInstance("ruin_broken_aqueduct").then(i=>{if(!(this.disposed||!i)){for(let s=0;s<this.brokenAqueductAnchors.length;s++){const a=this.brokenAqueductAnchors[s],o=s===0?i:xe.getCachedClone("ruin_broken_aqueduct");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.setScalar(a.scale),this.glbOuterRuinsGroup.add(o))}t()}}),xe.loadInstance("ruin_sea_stack_islet").then(i=>{if(!(this.disposed||!i)){this.seaStackPinesMesh.visible=!1;for(let s=0;s<this.seaStackAnchors.length;s++){const a=this.seaStackAnchors[s],o=s===0?i:xe.getCachedClone("ruin_sea_stack_islet");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.set(a.scaleX,a.scaleY,a.scaleX),this.glbOuterRuinsGroup.add(o))}t()}}),xe.loadInstance("ruin_distant_watchtower").then(i=>{if(!(this.disposed||!i)){this.horizonFlamesMesh.visible=!1;for(let s=0;s<this.horizonBeaconAnchors.length;s++){const a=this.horizonBeaconAnchors[s],o=s===0?i:xe.getCachedClone("ruin_distant_watchtower");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.setScalar(a.scale),this.glbOuterRuinsGroup.add(o))}t()}}),xe.loadInstance("ruin_shattered_lighthouse").then(i=>{if(this.disposed||!i)return;const s=this.seaStackAnchors[0];i.position.set(s?s.x:-31.8,.22,s?s.z:-29.2),i.rotation.y=.58,this.glbOuterRuinsGroup.add(i)})}}const la=256,ha=.42,Iu=.9,Du=9.2,Ou=1/120,wn=.07,Nu=.14;class Bu{hitStop=new Vn;cameraShakeEnabled=!0;islandSprings=new Map;prismSnaps=new Map;recoilPos=new J;recoilVel=new J;enemyStatePool=Array.from({length:la},()=>({enemyId:-1,active:!1,flashRemainingSec:0,cooldownRemainingSec:0,joltX:0,joltZ:0,joltVelX:0,joltVelZ:0,squashTimerSec:0}));activeEnemySlots=new Int16Array(la);activeEnemySlotCount=0;nonBossHitStopCooldownSec=0;neutralEnemyOut={hitFlashRatio:0,joltX:0,joltZ:0,scaleX:1,scaleY:1,scaleZ:1};scratchEnemyOut={hitFlashRatio:0,joltX:0,joltZ:0,scaleX:1,scaleY:1,scaleZ:1};shakeDirX=0;shakeDirZ=1;shakeAmplitude=0;shakeVerticalThud=0;shakePhaseRad=0;cameraShakeOffset=new J;reducedMotionMql;slowMoRemainingSec=0;slowMoTotalSec=.42;slowMoMinScale=.34;fovPunchAgeSec=99;fovPunchInhaleSec=.13;fovPunchRecoverSec=.48;fovPunchDeltaDeg=0;fovOffsetDeg=0;stepOut;constructor(e=!0){this.cameraShakeEnabled=e,this.reducedMotionMql=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.stepOut={simDt:0,uiDt:0,timeScale:1,hitStopActive:!1,cameraShakeOffset:this.cameraShakeOffset,beaconRecoilOffset:this.recoilPos}}setCameraShakeEnabled(e){this.cameraShakeEnabled=e,e||(this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0))}isCameraShakeEnabled(){return this.cameraShakeEnabled&&!this.isReducedMotionPreferred()}setHitStopEnabled(e){this.hitStop.setEnabled(e)}isReducedMotionPreferred(){return!!this.reducedMotionMql?.matches}triggerIslandPlacement(e,t=[]){let i=this.islandSprings.get(e);i||(i={offsetY:0,velY:0,delaySec:0,pendingVelY:0,settled:!1},this.islandSprings.set(e,i)),i.offsetY=-.46,i.velY=7.4,i.delaySec=0,i.pendingVelY=0,i.settled=!1;for(let s=0;s<t.length;s++){const a=t[s];if(a===e)continue;let o=this.islandSprings.get(a);o||(o={offsetY:0,velY:0,delaySec:0,pendingVelY:0,settled:!1},this.islandSprings.set(a,o)),o.delaySec=.075+s%3*.018,o.pendingVelY=-1.65,o.settled=!1}}getIslandOffsetY(e){const t=this.islandSprings.get(e);return t?t.offsetY:0}hasActiveIslandSprings(){for(const e of this.islandSprings.values())if(!e.settled||Math.abs(e.offsetY)>.0015||e.delaySec>0)return!0;return!1}applyIslandOffsets(e,t=0){for(const[i,s]of e.entries()){const a=this.islandSprings.get(i);s.group.position.y=t+(s.baseElevY??0)+(a?a.offsetY:0)}}triggerPrismSnap(e,t="ROTATE"){let i=this.prismSnaps.get(e);i||(i={ageSec:0,durationSec:.24,peakOvershoot:.18,scaleMultiplier:1,flashIntensity:0,active:!0},this.prismSnaps.set(e,i)),i.ageSec=0,i.active=!0,i.peakOvershoot=t==="MERGE"?.26:t==="PLACE"?.2:t==="CRIT_IMPULSE"?.14:.18,i.durationSec=t==="MERGE"?.3:.22,i.scaleMultiplier=1.04,i.flashIntensity=1}getPrismScaleMultiplier(e){const t=this.prismSnaps.get(e);return t&&t.active?t.scaleMultiplier:1}getPrismFlashIntensity(e){const t=this.prismSnaps.get(e);return t&&t.active?t.flashIntensity:0}applyToOpticalModules(e){for(const[t,i]of e.entries()){const s=1+(Math.min(4,Math.max(1,i.level))-1)*.1,a=this.getPrismScaleMultiplier(t);i.rotatableBody.scale.setScalar(s*a)}}triggerEmitterRecoil(e,t,i=1){const s=Math.hypot(e,t),a=s>1e-4?e/s:1,o=s>1e-4?t/s:0,r=Math.max(.1,Math.min(2.2,i));this.recoilPos.x=Math.max(-.34,Math.min(.34,this.recoilPos.x-a*.14*r)),this.recoilPos.z=Math.max(-.34,Math.min(.34,this.recoilPos.z-o*.14*r)),this.recoilPos.y=Math.max(-.08,this.recoilPos.y-.03*r),this.recoilVel.x-=a*1.35*r,this.recoilVel.z-=o*1.35*r}getBeaconRecoilOffset(){return this.recoilPos}applyToBeaconRig(e,t=4.65){e.turretHead.position.set(this.recoilPos.x,t+this.recoilPos.y,this.recoilPos.z)}findEnemyStateSlot(e){for(let t=0;t<this.activeEnemySlotCount;t++){const i=this.enemyStatePool[this.activeEnemySlots[t]];if(i.enemyId===e)return i}return null}acquireEnemyStateSlot(e){const t=this.findEnemyStateSlot(e);if(t)return t;if(this.activeEnemySlotCount<la)for(let s=0;s<la;s++){const a=this.enemyStatePool[s];if(!a.active)return a.active=!0,a.enemyId=e,a.flashRemainingSec=0,a.cooldownRemainingSec=0,a.joltX=0,a.joltZ=0,a.joltVelX=0,a.joltVelZ=0,a.squashTimerSec=0,this.activeEnemySlots[this.activeEnemySlotCount++]=s,a}const i=this.enemyStatePool[this.activeEnemySlots[0]];return i.enemyId=e,i.flashRemainingSec=0,i.cooldownRemainingSec=0,i.joltX=0,i.joltZ=0,i.joltVelX=0,i.joltVelZ=0,i.squashTimerSec=0,i}triggerEnemyHit(e,t,i,s=!1){const a=this.acquireEnemyStateSlot(e);if(s||a.cooldownRemainingSec<=0){a.flashRemainingSec=wn,a.cooldownRemainingSec=Nu;const o=Math.hypot(t,i),r=o>1e-4?t/o:0,n=o>1e-4?i/o:0,h=s?2.15:1.18;a.joltVelX=Math.max(-4.5,Math.min(4.5,a.joltVelX+r*h)),a.joltVelZ=Math.max(-4.5,Math.min(4.5,a.joltVelZ+n*h)),a.squashTimerSec=s?.14:.095}}getEnemyKinestheticState(e){const t=this.findEnemyStateSlot(e);if(!t)return this.neutralEnemyOut;if(this.scratchEnemyOut.hitFlashRatio=Math.min(1,Math.max(0,t.flashRemainingSec/wn)),this.scratchEnemyOut.joltX=t.joltX,this.scratchEnemyOut.joltZ=t.joltZ,t.squashTimerSec>0){const i=Math.sin(Math.min(1,t.squashTimerSec/.14)*Math.PI)*.115;this.scratchEnemyOut.scaleX=1+i,this.scratchEnemyOut.scaleY=1-i*.85,this.scratchEnemyOut.scaleZ=1+i}else this.scratchEnemyOut.scaleX=1,this.scratchEnemyOut.scaleY=1,this.scratchEnemyOut.scaleZ=1;return this.scratchEnemyOut}pruneDeadEnemies(e){let t=0;for(let i=0;i<this.activeEnemySlotCount;i++){const s=this.activeEnemySlots[i],a=this.enemyStatePool[s];e.has(a.enemyId)?this.activeEnemySlots[t++]=s:(a.active=!1,a.enemyId=-1)}this.activeEnemySlotCount=t}getActivePooledEnemyCount(){return this.activeEnemySlotCount}triggerDirectionalShake(e,t,i=.35,s=.08){if(!this.cameraShakeEnabled||this.isReducedMotionPreferred()){this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0);return}const a=Math.hypot(e,t);a>1e-4?(this.shakeDirX=e/a,this.shakeDirZ=t/a):(this.shakeDirX=0,this.shakeDirZ=1);const o=Math.max(0,Math.min(1,i)),r=Math.pow(o,1.45)*.58;r>=this.shakeAmplitude*.75&&(this.shakePhaseRad=0),this.shakeAmplitude=Math.min(.68,Math.max(this.shakeAmplitude,r)),this.shakeVerticalThud=Math.min(.32,Math.max(this.shakeVerticalThud,s))}getCameraShakeOffset(){return this.cameraShakeOffset}triggerHitStop(e=35,t=.22,i=!1){if(!i){if(this.nonBossHitStopCooldownSec>0)return;this.nonBossHitStopCooldownSec=Iu}this.hitStop.triggerHitStop(e,t)}triggerBossKillHitStop(){this.triggerHitStop(38,.24,!0)}triggerEliteCritHitStop(){this.triggerHitStop(28,.16,!1)}triggerFinalKillSlowMo(e=.42,t=.34){this.isReducedMotionPreferred()||(this.slowMoTotalSec=Math.max(.15,e),this.slowMoRemainingSec=Math.max(this.slowMoRemainingSec,this.slowMoTotalSec),this.slowMoMinScale=Math.max(.18,Math.min(.85,t)))}triggerFovPunch(e=2.6,t=.13,i=.48){!this.cameraShakeEnabled||this.isReducedMotionPreferred()||(this.fovPunchAgeSec=0,this.fovPunchDeltaDeg=Math.min(5,Math.max(.5,e)),this.fovPunchInhaleSec=Math.max(.05,t),this.fovPunchRecoverSec=Math.max(.16,i))}getFovOffsetDeg(){return this.fovOffsetDeg}update(e){const t=this.hitStop.update(e),i=t.uiDt,s=di(e);if(s>0&&this.islandSprings.size>0){let n=s;for(;n>1e-6;){const h=Math.min(Ou,n);n-=h;for(const l of this.islandSprings.values()){if(l.settled)continue;if(l.delaySec>0){l.delaySec-=h,l.delaySec<=0&&(l.velY+=l.pendingVelY,l.pendingVelY=0);continue}const c=-122*l.offsetY-Du*l.velY;l.velY+=c*h,l.offsetY+=l.velY*h,Math.abs(l.offsetY)<8e-4&&Math.abs(l.velY)<.004&&(l.offsetY=0,l.velY=0,l.settled=!0)}}}for(const n of this.prismSnaps.values()){if(!n.active)continue;if(n.ageSec+=i,n.ageSec>=n.durationSec){n.active=!1,n.scaleMultiplier=1,n.flashIntensity=0;continue}const h=n.ageSec/n.durationSec;if(h<.26){const l=h/.26,c=1-(1-l)*(1-l);n.scaleMultiplier=1+n.peakOvershoot*c}else{const l=(h-.26)/.74,c=Math.cos(l*Math.PI*1.35)*Math.exp(-l*4.2);n.scaleMultiplier=1+n.peakOvershoot*c}n.flashIntensity=Math.max(0,1-n.ageSec/.14)}s>0&&(this.recoilVel.x+=(-85*this.recoilPos.x-17.5*this.recoilVel.x)*s,this.recoilVel.z+=(-85*this.recoilPos.z-17.5*this.recoilVel.z)*s,this.recoilPos.x+=this.recoilVel.x*s,this.recoilPos.z+=this.recoilVel.z*s,this.recoilPos.y=Me(this.recoilPos.y,0,14,s)),this.nonBossHitStopCooldownSec>0&&(this.nonBossHitStopCooldownSec=Math.max(0,this.nonBossHitStopCooldownSec-i));for(let n=0;n<this.activeEnemySlotCount;n++){const h=this.enemyStatePool[this.activeEnemySlots[n]];h.flashRemainingSec>0&&(h.flashRemainingSec=Math.max(0,h.flashRemainingSec-i)),h.cooldownRemainingSec>0&&(h.cooldownRemainingSec=Math.max(0,h.cooldownRemainingSec-i)),h.squashTimerSec>0&&(h.squashTimerSec=Math.max(0,h.squashTimerSec-i)),h.joltVelX+=(-145*h.joltX-18.5*h.joltVelX)*s,h.joltVelZ+=(-145*h.joltZ-18.5*h.joltVelZ)*s,h.joltX=Math.max(-ha,Math.min(ha,h.joltX+h.joltVelX*s)),h.joltZ=Math.max(-ha,Math.min(ha,h.joltZ+h.joltVelZ*s))}if(!this.cameraShakeEnabled||this.isReducedMotionPreferred())this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0);else if(this.shakeAmplitude>5e-4||this.shakeVerticalThud>5e-4){this.shakePhaseRad+=i*34,this.shakeAmplitude=Me(this.shakeAmplitude,0,8.8,i),this.shakeVerticalThud=Me(this.shakeVerticalThud,0,11,i);const n=Math.cos(this.shakePhaseRad),h=Math.sin(this.shakePhaseRad*1.35);this.cameraShakeOffset.set(this.shakeDirX*n*this.shakeAmplitude,h*this.shakeVerticalThud,this.shakeDirZ*n*this.shakeAmplitude)}else this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0);let a=t.timeScale,o=t.simDt;if(this.slowMoRemainingSec>0){this.slowMoRemainingSec=Math.max(0,this.slowMoRemainingSec-i);const n=1-this.slowMoRemainingSec/Math.max(.05,this.slowMoTotalSec),h=n<.35?0:(n-.35)/.65,l=h*h*(3-2*h),c=this.slowMoMinScale+(1-this.slowMoMinScale)*l;a*=c,o*=c}const r=this.fovPunchInhaleSec+this.fovPunchRecoverSec;if(!this.cameraShakeEnabled||this.isReducedMotionPreferred()||this.fovPunchAgeSec>=r)this.fovOffsetDeg=0;else if(this.fovPunchAgeSec+=i,this.fovPunchAgeSec<=this.fovPunchInhaleSec){const n=Math.min(1,this.fovPunchAgeSec/this.fovPunchInhaleSec);this.fovOffsetDeg=-this.fovPunchDeltaDeg*Math.sin(n*Math.PI*.5)}else{const n=Math.min(1,(this.fovPunchAgeSec-this.fovPunchInhaleSec)/this.fovPunchRecoverSec),h=Math.cos(n*Math.PI*1.15)*Math.exp(-n*4.2);this.fovOffsetDeg=-this.fovPunchDeltaDeg*h}return this.stepOut.simDt=o,this.stepOut.uiDt=t.uiDt,this.stepOut.timeScale=a,this.stepOut.hitStopActive=t.active,this.stepOut}resetAll(){this.hitStop.reset(),this.islandSprings.clear(),this.prismSnaps.clear();for(let e=0;e<this.activeEnemySlotCount;e++){const t=this.enemyStatePool[this.activeEnemySlots[e]];t.active=!1,t.enemyId=-1}this.activeEnemySlotCount=0,this.nonBossHitStopCooldownSec=0,this.recoilPos.set(0,0,0),this.recoilVel.set(0,0,0),this.shakeAmplitude=0,this.shakeVerticalThud=0,this.slowMoRemainingSec=0,this.fovPunchAgeSec=99,this.fovOffsetDeg=0,this.cameraShakeOffset.set(0,0,0)}}const Lu={RADIAL_STAR:0,NEBULA_SPARKS:1,DRAGON_SPIRAL:2,AURORA_CURTAIN:3,RUNIC_GLYPH:4,VOID_IMPLOSION:5},Hu={STEAM:0,FROST_MIST:1,EMBER_SMOKE:2},zu=-15.2,uo=.16,Je=new J,St=new J,ca=new J,Xt=new J,Cn=new J(1,0,0),Gu=new J(0,0,1),bn=new zi;function Fu(m){const e=Math.sin(m*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function Uu(){return new ve({transparent:!0,depthWrite:!1,blending:De,side:Pe,vertexShader:`
      attribute float aProgress;
      attribute float aVariant;

      varying vec2 vUv;
      varying float vProgress;
      varying float vVariant;
      varying vec3 vColor;

      void main() {
        vUv = uv;
        vProgress = aProgress;
        vVariant = aVariant;

        vec3 c = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vColor = c;

        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vProgress;
      varying float vVariant;
      varying vec3 vColor;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float rSq = dot(p, p);
        if (rSq >= 0.94) discard;
        float r = sqrt(rSq);

        float safeX = abs(p.x) < 1e-4 ? (p.x >= 0.0 ? 1e-4 : -1e-4) : p.x;
        float ang = atan(p.y, safeX);
        float edgeWindow = exp(-rSq * 3.4) * (1.0 - smoothstep(0.58, 0.96, r));
        float core = exp(-rSq * 18.0);

        // Shape-specific anisotropic optical flare modulation matching all 6 BeamImpactBurstShapes (0% border contact!)
        float spikes = 0.0;
        if (vVariant < 0.5) {
          // RADIAL_STAR: 6-ray anisotropic optical lens flare
          float s6 = pow(abs(cos(ang * 3.0)), 16.0);
          float anamorphic = exp(-p.y * p.y * 48.0) * exp(-abs(p.x) * 2.8) * 0.55;
          spikes = (s6 * exp(-r * 2.4) + anamorphic) * (1.0 - smoothstep(0.62, 0.96, r));
        } else if (vVariant < 1.5) {
          // NEBULA_SPARKS: 6-point stellar burst + secondary crown
          float s6 = pow(abs(cos(ang * 3.0)), 14.0);
          float s6Sub = pow(abs(sin(ang * 3.0)), 20.0) * 0.45;
          spikes = (s6 + s6Sub) * exp(-r * 2.2) * (1.0 - smoothstep(0.62, 0.96, r));
        } else if (vVariant < 2.5) {
          // DRAGON_SPIRAL: swirled pinwheel flare
          spikes = pow(0.5 + 0.5 * sin(ang * 3.0 - r * 7.5), 4.0) * edgeWindow * 1.25;
        } else if (vVariant < 3.5) {
          // AURORA_CURTAIN: sweeping crown arc with strict outer radial feather
          spikes = (0.5 + 0.5 * cos(ang * 3.0)) * exp(-rSq * 4.5) * (1.0 - smoothstep(0.60, 0.95, r));
        } else if (vVariant < 4.5) {
          // RUNIC_GLYPH: sacred iris ring + 6-ray flare
          float ring = (1.0 - smoothstep(0.025, 0.095, abs(r - 0.46))) * 0.72;
          spikes = max(pow(abs(cos(ang * 3.0)), 16.0) * exp(-r * 2.5), ring) * (1.0 - smoothstep(0.62, 0.96, r));
        } else {
          // VOID_IMPLOSION: dark event-horizon center + blazing shock rim
          float shockRim = (1.0 - smoothstep(0.035, 0.16, abs(r - (1.0 - vProgress) * 0.58))) * (1.0 - smoothstep(0.62, 0.96, r));
          core *= 0.22;
          spikes = shockRim * 1.25;
        }

        float fade = 1.0 - smoothstep(0.10, 1.0, vProgress);
        vec3 hotWhite = mix(vColor, vec3(1.0, 0.99, 0.95), 0.54);
        vec3 hdrRgb = clamp((hotWhite * core * 1.36 + vColor * (spikes * 1.28 + edgeWindow * 0.44)) * fade, vec3(0.0), vec3(2.35));
        float alpha = clamp((core * 0.78 + spikes * 0.64 + edgeWindow * 0.24) * fade * 0.64, 0.0, 0.88);
        if (alpha <= 0.003) discard;

        gl_FragColor = vec4(hdrRgb, alpha);
      }
    `})}function Wu(){return new ve({transparent:!0,depthWrite:!1,blending:De,side:Pe,vertexShader:`
      attribute float aProgress;

      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;

      void main() {
        vUv = uv;
        vProgress = aProgress;
        vec3 c = vec3(1.0, 0.85, 0.4);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vColor = c;

        vec4 lp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif

        gl_Position = projectionMatrix * modelViewMatrix * lp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;

      void main() {
        // Velocity-aligned incandescent droplet/needle streak: +Y = leading head, -Y = tapering tail
        vec2 p = (vUv - 0.5) * 2.0;
        float headTaper = mix(2.15, 0.88, smoothstep(-1.0, 0.55, p.y));
        vec2 q = vec2(p.x * headTaper, p.y);
        float rSq = dot(q, q);
        if (rSq >= 0.94 || abs(p.x) >= 0.96 || abs(p.y) >= 0.96) discard;

        // Soft Gaussian needle falloff -> strictly 0.0 well before quad edges (ZERO square/diamond pixels!)
        float streakGlow = exp(-rSq * 7.8) * (1.0 - smoothstep(0.58, 0.94, rSq));
        vec2 headDelta = vec2(p.x * 2.8, (p.y - 0.22) * 1.9);
        float hotHead = exp(-dot(headDelta, headDelta) * 5.2);

        float fade = 1.0 - smoothstep(0.28, 1.0, vProgress);
        vec3 hotWhite = mix(vColor * 1.35, vec3(1.45, 1.42, 1.34), 0.36 * (1.0 - vProgress * 0.65));
        vec3 rgb = clamp((hotWhite * hotHead * 2.35 + vColor * streakGlow * 2.15) * fade, vec3(0.0), vec3(4.5));
        float alpha = clamp((hotHead * 0.95 + streakGlow * 0.85) * fade, 0.0, 1.0);
        if (alpha <= 0.003) discard;

        gl_FragColor = vec4(rgb, alpha);
      }
    `})}function Vu(){return new ve({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:as,side:Pe,vertexShader:`
      attribute float aProgress;
      attribute float aVariant;

      varying vec2 vUv;
      varying float vProgress;
      varying float vVariant;
      varying vec3 vColor;

      void main() {
        vUv = uv;
        vProgress = aProgress;
        vVariant = aVariant;

        vec3 c = vec3(0.8, 0.9, 1.0);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vColor = c;

        vec4 lp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * lp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying float vProgress;
      varying float vVariant;
      varying vec3 vColor;

      float hash21(vec2 p) {
        p = mod(p, 289.0);
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float distSq = dot(centered, centered);
        if (distSq >= 0.94) discard;
        float dist = sqrt(distSq);

        // Soft billowing procedural curl wisp with Gaussian border feathering -> 0.0 at quad edges
        vec2 swirlUv = vUv * 3.2 + vec2(uTime * 0.25, -vProgress * 1.4);
        float n1 = noise2D(swirlUv);
        float n2 = noise2D(swirlUv * 2.1 + vec2(n1 * 0.8));
        float cloud = clamp(n1 * 0.62 + n2 * 0.38, 0.0, 1.0);

        float radialMask = exp(-distSq * 4.4) * (1.0 - smoothstep(0.65, 0.96, dist));
        float fadeIn = smoothstep(0.0, 0.14, vProgress);
        float fadeOut = 1.0 - smoothstep(0.32, 1.0, vProgress);

        // Variant 2 = EMBER_SMOKE gets warm inner ember glow early in its life
        vec3 col = vColor * (0.78 + 0.42 * cloud);
        if (vVariant > 1.5) {
          col += vec3(1.2, 0.45, 0.12) * (1.0 - smoothstep(0.0, 0.38, vProgress)) * cloud;
        }

        float alpha = radialMask * (0.35 + 0.65 * cloud) * fadeIn * fadeOut * 0.48;
        if (alpha <= 0.002) discard;
        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), clamp(alpha, 0.0, 0.72));
      }
    `})}function Xu(){return new ve({transparent:!0,depthWrite:!1,blending:De,side:Pe,vertexShader:`
      attribute float aProgress;
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;

      void main() {
        vUv = uv;
        vProgress = aProgress;
        vec3 c = vec3(1.0, 0.3, 0.5);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vColor = c;

        vec4 lp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * lp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;

      void main() {
        float d = (vUv.x - 0.5) * 2.0;
        if (abs(d) >= 0.96) discard;
        float crossCore = exp(-d * d * 16.0);
        float crossHalo = exp(-d * d * 6.8) * (1.0 - smoothstep(0.64, 0.95, abs(d)));
        float ends = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.68, vUv.y);
        float lifeFade = 1.0 - smoothstep(0.04, 1.0, vProgress);

        vec3 hot = mix(vColor, vec3(1.35, 1.3, 1.4), crossCore * 0.55);
        float alpha = clamp((crossCore * 0.45 + crossHalo * 0.65) * ends * lifeFade, 0.0, 1.0);
        if (alpha <= 0.003) discard;
        gl_FragColor = vec4(clamp(hot * 1.75 * lifeFade, vec3(0.0), vec3(8.5)), alpha);
      }
    `})}function Yu(){return new ve({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Pe,vertexShader:`
      attribute float aProgress;
      attribute float aVariant;

      varying vec2 vUv;
      varying float vProgress;
      varying float vVariant;

      void main() {
        vUv = uv;
        vProgress = aProgress;
        vVariant = aVariant;

        vec4 lp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * lp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vProgress;
      varying float vVariant;

      float hash21(vec2 p) {
        p = mod(p, 289.0);
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r >= 1.0) discard;

        float ang = atan(p.y, p.x);
        float n = noise2D(p * 4.5 + vec2(vVariant * 3.7));
        float fineN = noise2D(p * 10.5 - vec2(vVariant * 1.9));
        float fadeOut = 1.0 - smoothstep(0.58, 1.0, vProgress);
        float coolDown = 1.0 - smoothstep(0.0, 0.34, vProgress);

        vec3 rgb = vec3(0.0);
        float alpha = 0.0;

        if (vVariant < 0.5) {
          // 0: SCORCH — charred basalt blast crater + cooling molten ember cracks
          float organicR = r + (n - 0.5) * 0.24;
          float soot = (1.0 - smoothstep(0.32, 0.92, organicR));
          float cracks = pow(max(0.0, 1.0 - abs(sin(ang * 7.0 + n * 4.5)) * 1.8), 2.0) * (1.0 - smoothstep(0.1, 0.78, organicR));
          vec3 charCol = vec3(0.05, 0.04, 0.05);
          vec3 emberCol = vec3(2.2, 0.65, 0.14) * coolDown * (cracks * 0.9 + (1.0 - smoothstep(0.0, 0.36, organicR)) * 0.6);
          rgb = charCol + emberCol;
          alpha = soot * 0.72 * fadeOut;
        } else if (vVariant < 1.5) {
          // 1: FROST_RIME — crystalline 6-fold dendritic ice pattern
          float crystalRays = 0.5 + 0.5 * cos(ang * 6.0 + (n - 0.5) * 1.6);
          float rimeMask = (1.0 - smoothstep(0.28, 0.95, r - crystalRays * 0.18)) * (0.45 + 0.55 * fineN);
          float rimSparkle = (1.0 - smoothstep(0.04, 0.16, abs(r - 0.64 + (n - 0.5) * 0.15))) * crystalRays;
          rgb = mix(vec3(0.28, 0.78, 0.98), vec3(1.25, 1.55, 1.85), rimSparkle + coolDown * 0.35);
          alpha = clamp((rimeMask * 0.62 + rimSparkle * 0.35) * fadeOut, 0.0, 0.85);
        } else {
          // 2: LIGHTNING_SCAR — branching Lichtenberg fulgurite plasma veins
          float branchMain = 1.0 - smoothstep(0.02, 0.11, abs(sin(ang * 5.0 + r * 3.8 + (n - 0.5) * 3.2)) * r);
          float branchSub = 1.0 - smoothstep(0.015, 0.075, abs(cos(ang * 9.0 - r * 5.2 + fineN * 2.8)) * r);
          float scar = clamp(branchMain + branchSub * 0.75, 0.0, 1.0) * (1.0 - smoothstep(0.55, 0.98, r));
          vec3 plasmaGlow = mix(vec3(0.18, 0.85, 0.72), vec3(1.6, 2.2, 1.9), coolDown);
          rgb = mix(vec3(0.06, 0.10, 0.14), plasmaGlow, 0.45 + 0.55 * coolDown);
          alpha = scar * 0.78 * fadeOut;
        }

        float outerFeather = 1.0 - smoothstep(0.72, 0.97, r);
        alpha *= outerFeather;
        if (alpha <= 0.002) discard;

        gl_FragColor = vec4(clamp(rgb, vec3(0.0), vec3(8.5)), alpha);
      }
    `})}class qu{group=new pe;flashCap=64;flashMesh;flashGeo;flashMat;flashAttrProgress;flashAttrVariant;flashData;flashVariantSlot;flashCount=0;sparkCap=384;sparkMesh;sparkGeo;sparkMat;sparkAttrProgress;sparkData;sparkCount=0;smokeCap=192;smokeMesh;smokeGeo;smokeMat;smokeAttrProgress;smokeAttrVariant;smokeData;smokeVariantSlot;smokeCount=0;ribbonCap=256;ribbonMesh;ribbonGeo;ribbonMat;ribbonAttrProgress;ribbonData;ribbonCount=0;decalCap=96;decalMesh;decalGeo;decalMat;decalAttrProgress;decalAttrVariant;decalData;decalActiveCount=0;rngCounter=1;peakTotalActive=0;unregisterTelemetry;constructor(){const e=new G(1,1,1);this.flashGeo=new $e(1,1),this.flashAttrProgress=new we(new Float32Array(this.flashCap),1),this.flashAttrVariant=new we(new Float32Array(this.flashCap),1),this.flashAttrProgress.setUsage(te),this.flashAttrVariant.setUsage(te),this.flashGeo.setAttribute("aProgress",this.flashAttrProgress),this.flashGeo.setAttribute("aVariant",this.flashAttrVariant),this.flashMat=Uu(),this.flashMesh=new ee(this.flashGeo,this.flashMat,this.flashCap),this.flashMesh.instanceMatrix.setUsage(te),this.flashMesh.setColorAt(0,e),this.flashMesh.count=0,this.flashMesh.frustumCulled=!1,this.flashMesh.renderOrder=7,this.flashData=new Float32Array(this.flashCap*9),this.flashVariantSlot=new Float32Array(this.flashCap),this.sparkGeo=new $e(1,1),this.sparkAttrProgress=new we(new Float32Array(this.sparkCap),1),this.sparkAttrProgress.setUsage(te),this.sparkGeo.setAttribute("aProgress",this.sparkAttrProgress),this.sparkMat=Wu(),this.sparkMesh=new ee(this.sparkGeo,this.sparkMat,this.sparkCap),this.sparkMesh.instanceMatrix.setUsage(te),this.sparkMesh.setColorAt(0,e),this.sparkMesh.count=0,this.sparkMesh.frustumCulled=!1,this.sparkMesh.renderOrder=6,this.sparkData=new Float32Array(this.sparkCap*12),this.smokeGeo=new $e(1,1),this.smokeAttrProgress=new we(new Float32Array(this.smokeCap),1),this.smokeAttrVariant=new we(new Float32Array(this.smokeCap),1),this.smokeAttrProgress.setUsage(te),this.smokeAttrVariant.setUsage(te),this.smokeGeo.setAttribute("aProgress",this.smokeAttrProgress),this.smokeGeo.setAttribute("aVariant",this.smokeAttrVariant),this.smokeMat=Vu(),this.smokeMesh=new ee(this.smokeGeo,this.smokeMat,this.smokeCap),this.smokeMesh.instanceMatrix.setUsage(te),this.smokeMesh.setColorAt(0,e),this.smokeMesh.count=0,this.smokeMesh.frustumCulled=!1,this.smokeMesh.renderOrder=5,this.smokeData=new Float32Array(this.smokeCap*13),this.smokeVariantSlot=new Float32Array(this.smokeCap),this.ribbonGeo=new $e(1,1),this.ribbonAttrProgress=new we(new Float32Array(this.ribbonCap),1),this.ribbonAttrProgress.setUsage(te),this.ribbonGeo.setAttribute("aProgress",this.ribbonAttrProgress),this.ribbonMat=Xu(),this.ribbonMesh=new ee(this.ribbonGeo,this.ribbonMat,this.ribbonCap),this.ribbonMesh.instanceMatrix.setUsage(te),this.ribbonMesh.setColorAt(0,e),this.ribbonMesh.count=0,this.ribbonMesh.frustumCulled=!1,this.ribbonMesh.renderOrder=5,this.ribbonData=new Float32Array(this.ribbonCap*12),this.decalGeo=new $e(1,1),this.decalGeo.rotateX(-Math.PI/2),this.decalAttrProgress=new we(new Float32Array(this.decalCap),1),this.decalAttrVariant=new we(new Float32Array(this.decalCap),1),this.decalAttrProgress.setUsage(te),this.decalAttrVariant.setUsage(te),this.decalGeo.setAttribute("aProgress",this.decalAttrProgress),this.decalGeo.setAttribute("aVariant",this.decalAttrVariant),this.decalMat=Yu(),this.decalMesh=new ee(this.decalGeo,this.decalMat,this.decalCap),this.decalMesh.instanceMatrix.setUsage(te),this.decalMesh.count=0,this.decalMesh.frustumCulled=!1,this.decalMesh.renderOrder=2,this.decalData=new Float32Array(this.decalCap*8);for(let t=0;t<this.decalCap;t++)this.decalData[t*8+5]=-1;this.group.add(this.decalMesh,this.smokeMesh,this.ribbonMesh,this.sparkMesh,this.flashMesh),this.unregisterTelemetry=Gi({name:"vfx_multilayer_4pool",getStats:()=>{const t=this.flashCount+this.sparkCount+this.smokeCount+this.ribbonCount+this.decalActiveCount,i=this.flashCap+this.sparkCap+this.smokeCap+this.ribbonCap+this.decalCap;return{name:"vfx_multilayer_4pool",activeCount:t,freeCount:Math.max(0,i-t),capacity:i,peakActive:this.peakTotalActive,expansionCount:0}}})}nextRand(){return this.rngCounter=this.rngCounter+1&2147483647,Fu(this.rngCounter)}spawnStarFlash(e,t,i,s="#fbbf24",a=1.25,o="RADIAL_STAR",r=.068){const n=this.flashCount<this.flashCap?this.flashCount++:this.rngCounter%this.flashCap,h=n*9;N.colA.set(s),this.flashData[h]=e,this.flashData[h+1]=t,this.flashData[h+2]=i,this.flashData[h+3]=a,this.flashData[h+4]=0,this.flashData[h+5]=Math.max(.035,Math.min(.12,r)),this.flashData[h+6]=N.colA.r,this.flashData[h+7]=N.colA.g,this.flashData[h+8]=N.colA.b,this.flashVariantSlot[n]=Lu[o]}spawnDirectionalSparks(e,t,i,s,a,o=8,r="#fbbf24",n=1){N.colA.set(r);const h=Math.hypot(s,a),l=h>1e-4?s/h:0,c=h>1e-4?a/h:0,d=Math.max(1,Math.min(32,Math.floor(o)));for(let f=0;f<d;f++){const u=(this.sparkCount<this.sparkCap?this.sparkCount++:(this.rngCounter+f)%this.sparkCap)*12,p=this.nextRand()*Math.PI*2,S=(1.9+this.nextRand()*4.4)*n,M=Math.cos(p)*S+l*4.8*n,g=(3.2+this.nextRand()*5.4)*n,x=Math.sin(p)*S+c*4.8*n;this.sparkData[u]=e,this.sparkData[u+1]=Math.max(uo+.06,t),this.sparkData[u+2]=i,this.sparkData[u+3]=M,this.sparkData[u+4]=g,this.sparkData[u+5]=x,this.sparkData[u+6]=0,this.sparkData[u+7]=.14+this.nextRand()*.34,this.sparkData[u+8]=.95+this.nextRand()*.72,this.sparkData[u+9]=N.colA.r,this.sparkData[u+10]=N.colA.g,this.sparkData[u+11]=N.colA.b}}spawnSmokeWisps(e,t,i,s="STEAM",a=3,o=1){s==="STEAM"?N.colA.set("#e0f2fe"):s==="FROST_MIST"?N.colA.set("#67e8f9"):N.colA.set("#475569");const r=Math.max(1,Math.min(14,Math.floor(a)));for(let n=0;n<r;n++){const h=this.smokeCount<this.smokeCap?this.smokeCount++:(this.rngCounter+n)%this.smokeCap,l=h*13,c=this.nextRand()*Math.PI*2,d=.35+this.nextRand()*.95;this.smokeData[l]=e+Math.cos(c)*.25,this.smokeData[l+1]=t+.12,this.smokeData[l+2]=i+Math.sin(c)*.25,this.smokeData[l+3]=Math.cos(c)*d,this.smokeData[l+4]=.85+this.nextRand()*1.15,this.smokeData[l+5]=Math.sin(c)*d,this.smokeData[l+6]=0,this.smokeData[l+7]=.45+this.nextRand()*.85,this.smokeData[l+8]=(.48+this.nextRand()*.32)*o,this.smokeData[l+9]=(1.35+this.nextRand()*.75)*o,this.smokeData[l+10]=N.colA.r,this.smokeData[l+11]=N.colA.g,this.smokeData[l+12]=N.colA.b,this.smokeVariantSlot[h]=Hu[s]}}spawnProjectileTrailSegment(e,t,i,s,a,o,r="#fb7185",n=.26,h=.36){if((s-e)*(s-e)+(a-t)*(a-t)+(o-i)*(o-i)<4e-4)return;const d=(this.ribbonCount<this.ribbonCap?this.ribbonCount++:this.rngCounter%this.ribbonCap)*12;N.colA.set(r),this.ribbonData[d]=e,this.ribbonData[d+1]=t,this.ribbonData[d+2]=i,this.ribbonData[d+3]=s,this.ribbonData[d+4]=a,this.ribbonData[d+5]=o,this.ribbonData[d+6]=n,this.ribbonData[d+7]=0,this.ribbonData[d+8]=Math.max(.12,h),this.ribbonData[d+9]=N.colA.r,this.ribbonData[d+10]=N.colA.g,this.ribbonData[d+11]=N.colA.b}spawnSurfaceDecal(e,t,i,s,a=1.35,o){}spawnMultiLayerImpact(e){const t=e.y??.85,i=e.scale??1,s=e.colorHex??"#fbbf24";this.spawnStarFlash(e.x,t,e.z,s,1.35*i,e.burstShape??"RADIAL_STAR"),this.spawnDirectionalSparks(e.x,t,e.z,e.normalX??0,e.normalZ??0,e.sparkCount??10,s,i),this.spawnSmokeWisps(e.x,t,e.z,e.smokeKind??"STEAM",e.smokeCount??3,i)}spawnElementalReactionVfx(e,t,i,s){e==="SUPERCONDUCT"?this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#22d3ee",burstShape:"NEBULA_SPARKS",sparkCount:12,smokeKind:"FROST_MIST",smokeCount:2,decalKind:null,scale:.96}):e==="THERMAL_SHOCK"?this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#f97316",burstShape:"DRAGON_SPIRAL",sparkCount:14,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1}):e==="PLASMA_DETONATION"?this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#34d399",burstShape:"RADIAL_STAR",sparkCount:14,smokeKind:"EMBER_SMOKE",smokeCount:2,decalKind:null,scale:1.02}):this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#c084fc",burstShape:"VOID_IMPLOSION",sparkCount:14,smokeKind:"EMBER_SMOKE",smokeCount:2,decalKind:null,scale:1.02})}update(e,t,i){const s=di(e);this.smokeMat.uniforms.uTime.value=t;let a=0;for(;a<this.flashCount;){const c=a*9;this.flashData[c+4]+=s;const d=this.flashData[c+4],f=this.flashData[c+5];if(d>=f){const p=this.flashCount-1;a!==p&&(this.flashData.copyWithin(c,p*9,p*9+9),this.flashVariantSlot[a]=this.flashVariantSlot[p]),this.flashCount--;continue}const v=d/f,u=this.flashData[c+3]*(.55+Math.sin(v*Math.PI*.65)*.75);N.v3a.set(this.flashData[c],this.flashData[c+1],this.flashData[c+2]),bn.setFromAxisAngle(Gu,t*3.4+a*1.15),N.qa.copy(i.quaternion).multiply(bn),N.v3b.setScalar(u),N.m4a.compose(N.v3a,N.qa,N.v3b),this.flashMesh.setMatrixAt(a,N.m4a),N.colA.setRGB(this.flashData[c+6],this.flashData[c+7],this.flashData[c+8]),this.flashMesh.setColorAt(a,N.colA),this.flashAttrProgress.setX(a,v),this.flashAttrVariant.setX(a,this.flashVariantSlot[a]),a++}this.flashMesh.count=this.flashCount,this.flashMesh.visible=this.flashCount>0,this.flashCount>0&&(this.flashMesh.instanceMatrix.needsUpdate=!0,this.flashMesh.instanceColor&&(this.flashMesh.instanceColor.needsUpdate=!0),this.flashAttrProgress.needsUpdate=!0,this.flashAttrVariant.needsUpdate=!0);let o=0;for(;o<this.sparkCount;){const c=o*12;this.sparkData[c+6]+=s;const d=this.sparkData[c+6],f=this.sparkData[c+7];if(d>=f){const R=this.sparkCount-1;o!==R&&this.sparkData.copyWithin(c,R*12,R*12+12),this.sparkCount--;continue}let v=this.sparkData[c+3]*(1-1.6*s),u=this.sparkData[c+4]+zu*s,p=this.sparkData[c+5]*(1-1.6*s),S=this.sparkData[c]+v*s,M=this.sparkData[c+1]+u*s,g=this.sparkData[c+2]+p*s;M<uo&&u<0&&(M=uo,u=-u*.46,v*=.72,p*=.72),this.sparkData[c]=S,this.sparkData[c+1]=M,this.sparkData[c+2]=g,this.sparkData[c+3]=v,this.sparkData[c+4]=u,this.sparkData[c+5]=p;const x=d/f,y=Math.hypot(v,u,p);y>.001?St.set(v/y,u/y,p/y):St.set(0,1,0),Xt.set(i.position.x-S,i.position.y-M,i.position.z-g);const _=Xt.lengthSq();_>1e-6?Xt.multiplyScalar(1/Math.sqrt(_)):Xt.set(0,0,1),Je.crossVectors(St,Xt),Je.lengthSq()<1e-6&&(Je.crossVectors(St,Cn),Je.lengthSq()<1e-6&&Je.set(0,0,1)),Je.normalize(),ca.crossVectors(Je,St).normalize();const A=this.sparkData[c+8]*(1-x*.52),C=.25*A,w=(.52+Math.min(1.05,y*.092))*A;Je.multiplyScalar(C),St.multiplyScalar(w),N.m4a.makeBasis(Je,St,ca),N.m4a.setPosition(S,M,g),this.sparkMesh.setMatrixAt(o,N.m4a),N.colA.setRGB(this.sparkData[c+9],this.sparkData[c+10],this.sparkData[c+11]),this.sparkMesh.setColorAt(o,N.colA),this.sparkAttrProgress.setX(o,x),o++}this.sparkMesh.count=this.sparkCount,this.sparkMesh.visible=this.sparkCount>0,this.sparkCount>0&&(this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.sparkAttrProgress.needsUpdate=!0);let r=0;for(;r<this.smokeCount;){const c=r*13;this.smokeData[c+6]+=s;const d=this.smokeData[c+6],f=this.smokeData[c+7];if(d>=f){const S=this.smokeCount-1;r!==S&&(this.smokeData.copyWithin(c,S*13,S*13+13),this.smokeVariantSlot[r]=this.smokeVariantSlot[S]),this.smokeCount--;continue}const v=1-1.8*s;this.smokeData[c+3]*=v,this.smokeData[c+5]*=v,this.smokeData[c]+=this.smokeData[c+3]*s,this.smokeData[c+1]+=this.smokeData[c+4]*s,this.smokeData[c+2]+=this.smokeData[c+5]*s;const u=d/f,p=this.smokeData[c+8]+(this.smokeData[c+9]-this.smokeData[c+8])*u;N.v3a.set(this.smokeData[c],this.smokeData[c+1],this.smokeData[c+2]),N.qa.copy(i.quaternion),N.v3b.setScalar(p),N.m4a.compose(N.v3a,N.qa,N.v3b),this.smokeMesh.setMatrixAt(r,N.m4a),N.colA.setRGB(this.smokeData[c+10],this.smokeData[c+11],this.smokeData[c+12]),this.smokeMesh.setColorAt(r,N.colA),this.smokeAttrProgress.setX(r,u),this.smokeAttrVariant.setX(r,this.smokeVariantSlot[r]),r++}this.smokeMesh.count=this.smokeCount,this.smokeMesh.visible=this.smokeCount>0,this.smokeCount>0&&(this.smokeMesh.instanceMatrix.needsUpdate=!0,this.smokeMesh.instanceColor&&(this.smokeMesh.instanceColor.needsUpdate=!0),this.smokeAttrProgress.needsUpdate=!0,this.smokeAttrVariant.needsUpdate=!0);let n=0;for(;n<this.ribbonCount;){const c=n*12;this.ribbonData[c+7]+=s;const d=this.ribbonData[c+7],f=this.ribbonData[c+8];if(d>=f){const P=this.ribbonCount-1;n!==P&&this.ribbonData.copyWithin(c,P*12,P*12+12),this.ribbonCount--;continue}const v=this.ribbonData[c],u=this.ribbonData[c+1],p=this.ribbonData[c+2],S=this.ribbonData[c+3],M=this.ribbonData[c+4],g=this.ribbonData[c+5],x=S-v,y=M-u,_=g-p,A=Math.max(.05,Math.hypot(x,y,_)),C=(v+S)*.5,w=(u+M)*.5,R=(p+g)*.5,I=d/f,T=this.ribbonData[c+6]*1.35*(1-I*.55);St.set(x/A,y/A,_/A),Xt.set(i.position.x-C,i.position.y-w,i.position.z-R);const E=Xt.lengthSq();E>1e-6?Xt.multiplyScalar(1/Math.sqrt(E)):Xt.set(0,1,0),Je.crossVectors(St,Xt),Je.lengthSq()<1e-6&&(Je.crossVectors(St,Cn),Je.lengthSq()<1e-6&&Je.set(1,0,0)),Je.normalize(),ca.crossVectors(Je,St).normalize(),Je.multiplyScalar(T),St.multiplyScalar(A),N.m4a.makeBasis(Je,St,ca),N.m4a.setPosition(C,w,R),this.ribbonMesh.setMatrixAt(n,N.m4a),N.colA.setRGB(this.ribbonData[c+9],this.ribbonData[c+10],this.ribbonData[c+11]),this.ribbonMesh.setColorAt(n,N.colA),this.ribbonAttrProgress.setX(n,I),n++}this.ribbonMesh.count=this.ribbonCount,this.ribbonMesh.visible=this.ribbonCount>0,this.ribbonCount>0&&(this.ribbonMesh.instanceMatrix.needsUpdate=!0,this.ribbonMesh.instanceColor&&(this.ribbonMesh.instanceColor.needsUpdate=!0),this.ribbonAttrProgress.needsUpdate=!0);let h=0;for(let c=0;c<this.decalCap;c++){const d=c*8,f=this.decalData[d+5];if(f<0)continue;const v=f+s,u=this.decalData[d+6];if(v>=u){this.decalData[d+5]=-1;continue}this.decalData[d+5]=v;const p=v/u,S=this.decalData[d+3]*2;N.v3a.set(this.decalData[d],this.decalData[d+1],this.decalData[d+2]),N.eulerA.set(0,this.decalData[d+4],0),N.qa.setFromEuler(N.eulerA),N.v3b.set(S,1,S),N.m4a.compose(N.v3a,N.qa,N.v3b),this.decalMesh.setMatrixAt(h,N.m4a),this.decalAttrProgress.setX(h,p),this.decalAttrVariant.setX(h,this.decalData[d+7]),h++}this.decalActiveCount=h,this.decalMesh.count=h,this.decalMesh.visible=h>0,h>0&&(this.decalMesh.instanceMatrix.needsUpdate=!0,this.decalAttrProgress.needsUpdate=!0,this.decalAttrVariant.needsUpdate=!0);const l=this.flashCount+this.sparkCount+this.smokeCount+this.ribbonCount+this.decalActiveCount;l>this.peakTotalActive&&(this.peakTotalActive=l)}clearAll(){this.flashCount=0,this.sparkCount=0,this.smokeCount=0,this.ribbonCount=0,this.decalActiveCount=0,this.flashMesh.count=0,this.sparkMesh.count=0,this.smokeMesh.count=0,this.ribbonMesh.count=0,this.decalMesh.count=0,this.flashMesh.visible=!1,this.sparkMesh.visible=!1,this.smokeMesh.visible=!1,this.ribbonMesh.visible=!1,this.decalMesh.visible=!1;for(let e=0;e<this.decalCap;e++)this.decalData[e*8+5]=-1}getWarmupMaterials(){return[this.flashMat,this.sparkMat,this.smokeMat,this.ribbonMat,this.decalMat]}dispose(){this.unregisterTelemetry(),this.flashGeo.dispose(),this.flashMat.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose(),this.smokeGeo.dispose(),this.smokeMat.dispose(),this.ribbonGeo.dispose(),this.ribbonMat.dispose(),this.decalGeo.dispose(),this.decalMat.dispose()}}const xn=new G;function Zu(m,e,t){const i=Ws[e]??Ws.SUNLIT_SHALLOWS;m.uHorizonDayColor.value.set(i.palette.skyHorizonHex),xn.set(i.palette.nightShallowHex),m.uHorizonNightColor.value.set(i.palette.nightDeepHex).lerp(xn,.22),t&&(m.uNightMix.value=t.nightMix,m.uEclipseMix.value=t.eclipseMix,m.uCloudShadowOffset.value.copy(t.cloudShadowOffset),m.uCloudShadowStrength.value=t.cloudShadowStrength,m.uHorizonLightning.value=t.horizonLightningGlow)}function Ku(){const m=[];for(let d=0;d<st.MAX_ISLAND_FOAM_CENTERS;d++)m.push(new es(0,0,0,0));m[0].set(0,0,2.75,1);const e=[],t=[];for(let d=0;d<4;d++)e.push(new es(0,0,0,0)),t.push(new es(1,.85,.35,0));const i=[],s=[];for(let d=0;d<6;d++)i.push(new es(0,0,0,0)),s.push(new J(.45,.88,1));const a=[],o=[];for(let d=0;d<4;d++)a.push(new es(0,0,8,0)),o.push(new J(1,.72,.28));const r=[];for(let d=0;d<8;d++)r.push(new es(0,0,2.8,0));const n={uTime:{value:0},uNightMix:{value:0},uEclipseMix:{value:0},uSunDir:{value:new J(.64,.68,.36).normalize()},uDayDeep:{value:new G("#062c49")},uDayShallow:{value:new G("#0ea5b7")},uNightDeep:{value:new G("#061a36")},uNightShallow:{value:new G("#1382a3")},uPlanktonColor:{value:new G(st.PLANKTON_COLOR)},uFoamColor:{value:new G("#f0fdfa")},uHorizonDayColor:{value:new G("#38bdf8")},uHorizonNightColor:{value:new G("#082040")},uCloudShadowOffset:{value:new K(0,0)},uCloudShadowStrength:{value:.08},uHorizonLightning:{value:0},uCausticsTex:{value:Qh()},uBeaconBeamDir:{value:new K(1,0)},uBeaconBeamColor:{value:new G("#fbbf24")},uBeaconBeamStrength:{value:.85},uExtraBeams:{value:e},uExtraBeamColors:{value:t},uIslandCenters:{value:m},uIslandCount:{value:1},uShockwave:{value:new es(0,0,0,0)},uRipples:{value:i},uRippleColors:{value:s},uBurstLights:{value:a},uBurstLightColors:{value:o},uWhirlpools:{value:r},uMaxShoreBoundSq:{value:1444},uActiveExtraBeamCount:{value:4},uActiveRippleCount:{value:6},uActiveBurstLightCount:{value:4},uActiveWhirlpoolCount:{value:8}},h=`
    uniform float uTime;
    uniform float uNightMix;
    uniform float uEclipseMix;
    uniform vec4 uIslandCenters[${st.MAX_ISLAND_FOAM_CENTERS}];
    uniform int uIslandCount;
    uniform float uMaxShoreBoundSq;
    uniform int uActiveRippleCount;
    uniform int uActiveWhirlpoolCount;
    uniform vec4 uRipples[6];
    uniform vec4 uWhirlpools[8];
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWaveCrest;

    vec2 safeNormalize2(vec2 v) {
      float lenSq = dot(v, v);
      return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec2(1.0, 0.0);
    }

    vec3 safeNormalize3(vec3 v) {
      float lenSq = dot(v, v);
      return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
    }

    // Exact pointy-top hexagon SDF matching axialToWorld orientation
    float sdPointyHexVert(vec2 p, float circumRadius) {
      const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
      float inRadius = circumRadius * 0.866025404;
      vec2 q = abs(p).yx;
      q -= 2.0 * min(dot(k.xy, q), 0.0) * k.xy;
      q -= vec2(clamp(q.x, -k.z * inRadius, k.z * inRadius), inRadius);
      float ext = length(max(q, vec2(0.0)));
      float inside = min(max(q.x, q.y), 0.0);
      return ext + inside;
    }

    // Gerstner wave helper: waveParams = (dirX, dirZ, steepness, wavelength)
    vec3 gerstnerWave(vec4 wave, vec3 p, inout vec3 tangent, inout vec3 binormal) {
      float steepness = wave.z;
      float wavelength = max(wave.w, 0.05);
      float k = 6.2831853 / wavelength;
      float c = sqrt(max(9.8 / k, 0.0001));
      vec2 d = safeNormalize2(wave.xy);
      float f = k * (dot(d, p.xz) - c * uTime * 0.82);
      float a = steepness / k;

      tangent += vec3(
        -d.x * d.x * (steepness * sin(f)),
        d.x * (steepness * cos(f)),
        -d.x * d.y * (steepness * sin(f))
      );
      binormal += vec3(
        -d.x * d.y * (steepness * sin(f)),
        d.y * (steepness * cos(f)),
        -d.y * d.y * (steepness * sin(f))
      );

      return vec3(
        d.x * (a * cos(f)),
        a * sin(f),
        d.y * (a * cos(f))
      );
    }

    void main() {
      vec4 worldBase = modelMatrix * vec4(position, 1.0);
      vec3 p = worldBase.xyz;

      // Calm water slightly around center rock AND near every island, sea node & reef shoreline
      // so 3D Gerstner wave triangles NEVER slice razor-sharp sawtooth triangles across stone walls!
      float pRadSq = dot(p.xz, p.xz);
      float centerDamp = smoothstep(1.8, 7.5, sqrt(pRadSq));
      float minCoastalDist = 99.0;
      if (pRadSq < uMaxShoreBoundSq) {
        for (int i = 0; i < ${st.MAX_ISLAND_FOAM_CENTERS}; i++) {
          if (i >= uIslandCount) break;
          vec4 isl = uIslandCenters[i];
          if (isl.w < 0.5) continue;
          vec2 rel = p.xz - isl.xy;
          float relSq = dot(rel, rel);
          float cullR = isl.z + min(minCoastalDist, 2.5) + 0.5;
          if (relSq < cullR * cullR) {
            float dHex = isl.w > 1.5
              ? (sqrt(relSq) - isl.z * 0.94)
              : (sdPointyHexVert(rel, isl.z * 0.82) - isl.z * 0.14);
            minCoastalDist = min(minCoastalDist, dHex);
          }
        }
      }
      float shoreWaveDamp = mix(0.20, 1.0, smoothstep(-0.15, 1.85, minCoastalDist));
      float stormSwell = 1.0 + uNightMix * 0.16 + uEclipseMix * 0.16;

      vec3 tangent = vec3(1.0, 0.0, 0.0);
      vec3 binormal = vec3(0.0, 0.0, 1.0);
      vec3 offset = vec3(0.0);

      // 4 multi-directional long/mid Gerstner swells free of grid-Nyquist aliasing
      offset += gerstnerWave(vec4(0.92, 0.39, 0.135 * stormSwell, 11.4), p, tangent, binormal);
      offset += gerstnerWave(vec4(0.38, 0.92, 0.105 * stormSwell, 7.6), p, tangent, binormal);
      offset += gerstnerWave(vec4(-0.68, 0.73, 0.080 * stormSwell, 5.1), p, tangent, binormal);
      offset += gerstnerWave(vec4(-0.28, -0.96, 0.055 * stormSwell, 3.4), p, tangent, binormal);

      float dampFactor = mix(0.32, 1.0, centerDamp) * shoreWaveDamp;
      p += offset * dampFactor;

      // Physical vertex displacement from up to 6 expanding combat/island GPU ripples!
      float rippleDisp = 0.0;
      for (int ri = 0; ri < 6; ri++) {
        if (ri >= uActiveRippleCount) break;
        vec4 rip = uRipples[ri];
        if (rip.w <= 0.01) continue;
        float rd = length(p.xz - rip.xy) - rip.z;
        float env = exp(-abs(rd) * 0.72) * rip.w;
        rippleDisp += cos(rd * 2.6) * env * 0.32;
      }
      p.y += rippleDisp * shoreWaveDamp;

      // Smoothly depress ocean mesh inside active 3D whirlpool basins so storm waves NEVER poke a dark crest through the vortex throat!
      float wpBasin = 0.0;
      for (int wi = 0; wi < 8; wi++) {
        if (wi >= uActiveWhirlpoolCount) break;
        vec4 wp = uWhirlpools[wi];
        if (wp.w <= 0.01) continue;
        float wd = length(p.xz - wp.xy);
        float basinMask = (1.0 - smoothstep(wp.z * 0.68, wp.z * 1.18, wd)) * wp.w;
        wpBasin = max(wpBasin, basinMask);
      }
      p.y = mix(p.y, -0.72, wpBasin);

      vWaveCrest = (offset.y * dampFactor + max(0.0, rippleDisp * 0.85)) * (1.0 - wpBasin);
      vWorldPos = p;
      vNormalW = safeNormalize3(cross(binormal, tangent));

      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    }
  `,l=`
    uniform float uTime;
    uniform float uNightMix;
    uniform float uEclipseMix;
    uniform vec3 uSunDir;
    uniform vec3 uDayDeep;
    uniform vec3 uDayShallow;
    uniform vec3 uNightDeep;
    uniform vec3 uNightShallow;
    uniform vec3 uPlanktonColor;
    uniform vec3 uFoamColor;
    uniform vec3 uHorizonDayColor;
    uniform vec3 uHorizonNightColor;
    uniform vec2 uCloudShadowOffset;
    uniform float uCloudShadowStrength;
    uniform float uHorizonLightning;
    uniform sampler2D uCausticsTex;
    uniform vec2 uBeaconBeamDir;
    uniform vec3 uBeaconBeamColor;
    uniform float uBeaconBeamStrength;
    uniform vec4 uExtraBeams[4];
    uniform vec4 uExtraBeamColors[4];
    uniform vec4 uIslandCenters[${st.MAX_ISLAND_FOAM_CENTERS}];
    uniform int uIslandCount;
    uniform float uMaxShoreBoundSq;
    uniform int uActiveExtraBeamCount;
    uniform int uActiveRippleCount;
    uniform int uActiveBurstLightCount;
    uniform int uActiveWhirlpoolCount;
    uniform vec4 uShockwave;
    uniform vec4 uRipples[6];
    uniform vec3 uRippleColors[6];
    uniform vec4 uBurstLights[4];
    uniform vec3 uBurstLightColors[4];
    uniform vec4 uWhirlpools[8];

    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWaveCrest;

    vec2 safeNormalize2(vec2 v) {
      float lenSq = dot(v, v);
      return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec2(1.0, 0.0);
    }

    vec3 safeNormalize3(vec3 v) {
      float lenSq = dot(v, v);
      return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
    }

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    vec2 hash22(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.xx + p3.yz) * p3.zy);
    }

    float noise2D(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float cloudShadowFbm(vec2 p) {
      float sum = 0.0;
      float amp = 0.55;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 3; i++) {
        sum += amp * noise2D(p);
        p = rot * p * 2.04 + vec2(13.7, 29.3);
        amp *= 0.5;
      }
      return sum;
    }

    // Smooth polynomial minimum so adjacent hex islands fuse into continuous reef shelves
    float smin(float a, float b, float k) {
      float safeK = max(k, 0.001);
      float h = clamp(0.5 + 0.5 * (b - a) / safeK, 0.0, 1.0);
      return mix(b, a, h) - safeK * h * (1.0 - h);
    }

    // Exact pointy-top hexagon SDF matching axialToWorld orientation
    float sdPointyHex(vec2 p, float circumRadius) {
      const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
      float inRadius = circumRadius * 0.866025404;
      vec2 q = abs(p).yx;
      q -= 2.0 * min(dot(k.xy, q), 0.0) * k.xy;
      q -= vec2(clamp(q.x, -k.z * inRadius, k.z * inRadius), inRadius);
      float ext = length(max(q, vec2(0.0)));
      float inside = min(max(q.x, q.y), 0.0);
      return ext + inside;
    }

    /**
     * Cellular 2D Voronoi returning:
     *   x = F1 (distance to nearest cell center)
     *   y = F2 - F1 (distance to polygonal cell border ridge -> razor-crisp stylized sea foam!)
     */
    vec2 voronoi2D(vec2 x) {
      vec2 n = floor(x);
      vec2 f = fract(x);

      float f1 = 8.0;
      float f2 = 8.0;

      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 g = vec2(float(i), float(j));
          vec2 rnd = hash22(n + g);
          vec2 o = 0.5 + 0.36 * sin(uTime * 0.44 + 6.2831853 * rnd);
          vec2 r = g + o - f;
          float d = dot(r, r);

          if (d < f1) {
            f2 = f1;
            f1 = d;
          } else if (d < f2) {
            f2 = d;
          }
        }
      }

      float d1 = sqrt(max(f1, 0.00001));
      float d2 = sqrt(max(f2, 0.00001));
      return vec2(d1, d2 - d1);
    }

    float causticsPattern(vec2 p, float t) {
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      vec2 uvA = p * 1.42 + vec2(t * 0.24, -t * 0.18);
      vec2 uvB = (rot * p) * 2.05 - vec2(t * 0.19, t * 0.22);

      vec2 vA = voronoi2D(uvA);
      vec2 vB = voronoi2D(uvB);

      float ridgeA = pow(max(1.0 - smoothstep(0.0, 0.32, vA.y), 0.0001), 1.85);
      float ridgeB = pow(max(1.0 - smoothstep(0.0, 0.34, vB.y), 0.0001), 1.85);

      return clamp(ridgeA * 0.48 + ridgeB * 0.42 + ridgeA * ridgeB * 0.95, 0.0, 1.10);
    }

    /**
     * Multi-Directional Short-Crested Ocean Wave Field (Crisscrossing 3D Diamond Wavelets).
     * Combines 5 non-collinear wave vectors + 2D cellular swell modulation + counter-scrolling texture
     * perturbation so waves break into natural short-crested ocean diamonds — ZERO parallel zebra stripes!
     */
    float directionalWaveletHeight(vec2 p, float t, float microWeight) {
      // Organic 2D domain warp breaking up any long straight wave fronts into short natural ocean crests
      float warpX = noise2D(p * 0.22 + vec2(t * 0.08, -t * 0.06)) - 0.5;
      float warpZ = noise2D(p * 0.24 - vec2(t * 0.07, t * 0.09) + vec2(13.7, 29.3)) - 0.5;
      vec2 q = p + vec2(warpX, warpZ) * 2.35;

      // 5 intersecting wave trains at golden-angle azimuth spreads -> short diamond facets, zero parallel lines
      float wA = sin(dot(q, vec2(1.18, 0.54)) - t * 1.45);
      float wB = sin(dot(q, vec2(0.32, 1.34)) - t * 1.62);
      float wC = sin(dot(q, vec2(-1.06, 0.88)) - t * 1.78);
      float wD = sin(dot(p, vec2(2.15, -1.35)) + warpX * 2.2 - t * 2.35);
      float wE = sin(dot(p, vec2(-1.85, -1.95)) + warpZ * 2.2 + t * 2.60);

      // Intersecting wave product + harmonic sum forms natural short-crested diamond swells
      float macroChop = (wA + wB + wC) * 0.165 + (wA * wB - wB * wC) * 0.14;
      float midChop = (wD * 0.5 + wE * 0.5) * 0.18 * (0.45 + 0.55 * microWeight);
      float texA = texture2D(uCausticsTex, p * 0.085 + vec2(t * 0.018, -t * 0.014)).r - 0.5;
      float texB = texture2D(uCausticsTex, p * 0.145 - vec2(t * 0.015, t * 0.019)).g - 0.5;
      float texRipple = (texA + texB) * 0.22 * (0.40 + 0.60 * microWeight);

      return 0.5 + macroChop + midChop + texRipple;
    }

    void main() {
      vec3 toCam = cameraPosition - vWorldPos;
      vec3 V = safeNormalize3(toCam);
      float camDist = length(toCam);
      float radialDist = length(vWorldPos.xz);

      // --- 1. Reconstruct Short-Crested 3D Liquid Wave-Facet Normals (Alive at All Zooms, Zero Stripes!) ---
      float macroAtten = 1.0 - smoothstep(56.0, 102.0, camDist) * 0.42;
      float microWeight = 1.0 - smoothstep(26.0, 58.0, camDist) * 0.55;
      float eps = mix(0.08, 0.15, smoothstep(22.0, 56.0, camDist));
      float hCenter = directionalWaveletHeight(vWorldPos.xz, uTime, microWeight);
      float hDx = directionalWaveletHeight(vWorldPos.xz + vec2(eps, 0.0), uTime, microWeight) - hCenter;
      float hDz = directionalWaveletHeight(vWorldPos.xz + vec2(0.0, eps), uTime, microWeight) - hCenter;
      vec3 facetPerturb = vec3(-hDx / eps, 0.0, -hDz / eps) * (0.145 * macroAtten);
      vec3 N = safeNormalize3(vNormalW * vec3(0.42, 1.0, 0.42) + facetPerturb);
      float waveSlope = length(N.xz);

      // --- 2. Smooth Rounded-Hex Archipelago, Sea Nodes, Reefs & Landmarks SDF ---
      // isl.w encoding:
      //   1.0 = solid hex island / Sea Power Node (has solid interior deck -> participates in hexCoreDist)
      //   2.0 = circular/reef sea monument, distant reef islet, harbor pier, or sea event (no hex discard hole!)
      float minShoreDist = 999.0;
      float hexCoreDist = 999.0;
      float radialDistSq = radialDist * radialDist;
      if (radialDistSq < uMaxShoreBoundSq) {
        for (int i = 0; i < ${st.MAX_ISLAND_FOAM_CENTERS}; i++) {
          if (i >= uIslandCount) break;
          vec4 isl = uIslandCenters[i];
          if (isl.w < 0.5) continue;

          vec2 rel = vWorldPos.xz - isl.xy;
          float relSq = dot(rel, rel);
          float maxReach = isl.z + 10.6;
          if (relSq > maxReach * maxReach) continue;

          float rLen = sqrt(relSq);
          float d;
          if (i == 0) {
            float dHex = sdPointyHex(rel, isl.z * 0.86) - isl.z * 0.14;
            float dCirc = rLen - isl.z * 0.98;
            d = mix(dCirc, dHex, 0.52);
          } else if (isl.w > 1.5) {
            float dCirc = rLen - isl.z * 0.94;
            if (dCirc > 2.2) {
              d = dCirc;
            } else {
              float dHexSoft = sdPointyHex(rel, isl.z * 0.76) - isl.z * 0.18;
              d = mix(dCirc, dHexSoft, 0.32);
            }
          } else {
            float dCirc = rLen - isl.z * 0.94;
            if (dCirc > 2.2) {
              d = dCirc;
            } else {
              float dHexBase = sdPointyHex(rel, isl.z * 0.795);
              float dHexRounded = dHexBase - isl.z * 0.165;
              d = mix(dHexRounded, dCirc, 0.24);
              hexCoreDist = min(hexCoreDist, dHexBase - isl.z * 0.164);
            }
          }
          minShoreDist = smin(minShoreDist, d, 0.62);
        }
      }
      for (int wi = 0; wi < 8; wi++) {
        if (wi >= uActiveWhirlpoolCount) break;
        vec4 wp = uWhirlpools[wi];
        if (wp.w <= 0.01) continue;
        vec2 wpRel = vWorldPos.xz - wp.xy;
        float wpReach = wp.z + 10.6;
        float wpSq = dot(wpRel, wpRel);
        if (wpSq > wpReach * wpReach) continue;
        float dPortalRock = sqrt(wpSq) - wp.z * 0.98;
        minShoreDist = smin(minShoreDist, dPortalRock, 0.55);
      }

      // Discard flat ocean water deep inside solid 3D hex island footprints (beyond the -0.26m cliff tuck)
      // so rising islands and recessed central observatory prism sockets NEVER get sliced by water waves!
      if (hexCoreDist < -0.25) discard;

      // --- 3. Regal Depth-Graded Ocean Bathymetry (Pure Liquid Depth, Zero Stripes or Blobs!) ---
      float shorePosDist = max(minShoreDist, 0.0);
      float innerLagoon = 1.0 - smoothstep(0.0, 1.65, shorePosDist);
      float reefShelf = 1.0 - smoothstep(0.0, 3.8, shorePosDist);
      float outerShoal = 1.0 - smoothstep(1.6, 9.6, shorePosDist);
      float abyssTrench = smoothstep(14.0, 40.0, radialDist);

      vec3 baseDeepCol = mix(uDayDeep, uNightDeep, uNightMix);
      vec3 shallowCol = mix(uDayShallow, uNightShallow, uNightMix);

      baseDeepCol = mix(baseDeepCol, vec3(0.003, 0.002, 0.010), uEclipseMix * 0.45);
      shallowCol = mix(shallowCol, vec3(0.014, 0.052, 0.084), uEclipseMix * 0.28);

      // Smooth radial depth gradient: luminous cerulean shoal -> royal sapphire -> midnight abyss
      vec3 deepCol = mix(baseDeepCol * 1.18, baseDeepCol * 0.54, abyssTrench);
      vec3 shoalCol = mix(deepCol, shallowCol, 0.26);
      vec3 midReefCol = mix(deepCol, shallowCol, 0.64);

      vec3 waterCol = mix(deepCol, shoalCol, outerShoal * 0.78);
      waterCol = mix(waterCol, midReefCol, reefShelf * reefShelf * 0.94);
      waterCol = mix(waterCol, shallowCol * 1.10, innerLagoon * 0.90);

      // Subtle camera-yaw-invariant Subsurface Scattering (SSS) ONLY on steep short-crested diamond facets (ZERO glare when rotating camera!)
      float diamondPeak = smoothstep(0.62, 0.86, hCenter) * smoothstep(0.09, 0.23, waveSlope);
      float sssStrength = (diamondPeak * 0.22 + reefShelf * smoothstep(0.06, 0.18, waveSlope) * 0.16);
      vec3 sssColor = mix(uDayShallow * 1.06, uNightShallow * 1.12, uNightMix);
      waterCol += sssColor * sssStrength * mix(0.32, 0.24, uNightMix);

      // Gentle underwater cellular caustic shimmer across mid-depth sea so water feels deep & translucent
      float openSeaCausticMask = (1.0 - abyssTrench * 0.65) * (1.0 - smoothstep(34.0, 68.0, camDist) * 0.62);
      if (openSeaCausticMask > 0.01) {
        float deepTexA = texture2D(uCausticsTex, vWorldPos.xz * 0.095 + N.xz * 0.25 + vec2(uTime * 0.014, -uTime * 0.011)).g;
        float deepTexB = texture2D(uCausticsTex, vWorldPos.xz * 0.135 - N.xz * 0.25 - vec2(uTime * 0.012, uTime * 0.015)).b;
        float deepShimmer = smoothstep(0.42, 0.95, (deepTexA + deepTexB) * 0.76);
        waterCol += mix(uDayShallow, uNightShallow * 1.20, uNightMix) * (deepShimmer * openSeaCausticMask * mix(0.055, 0.13, uNightMix));
      }

      // --- 4. Daytime-Only Subtle Cloud Shadows (Strictly 0.0 at Night, Max 0.06 in Daytime!) ---
      float effectiveCloudStrength =
        min(uCloudShadowStrength, 0.06) * (1.0 - smoothstep(0.10, 0.45, uNightMix));
      if (effectiveCloudStrength > 0.002) {
        vec2 cloudUv =
          vWorldPos.xz * ${Wi.CLOUD_SHADOW_WORLD_SCALE.toFixed(4)} +
          uCloudShadowOffset * 0.06 +
          vec2(uTime * 0.012, -uTime * 0.008);
        float cloudDensity = smoothstep(0.48, 0.82, cloudShadowFbm(cloudUv));
        waterCol = mix(waterCol, deepCol * 0.88, cloudDensity * effectiveCloudStrength);
      }

      // --- 5. Underwater Reef Caustics (Luminous Archipelago Coral Shelf) ---
      float causticsMask =
        (1.0 - smoothstep(0.35, 3.9, minShoreDist)) *
        smoothstep(-0.45, 0.02, minShoreDist) *
        (1.0 - smoothstep(36.0, 70.0, camDist));

      if (causticsMask > 0.005) {
        vec2 refractedPos = vWorldPos.xz + N.xz * 0.28;
        float procCaustics = causticsPattern(refractedPos, uTime * 0.42);
        float texCausticA = texture2D(uCausticsTex, refractedPos * 0.17 + vec2(uTime * 0.011, -uTime * 0.009)).g;
        float texCausticB = texture2D(uCausticsTex, refractedPos * 0.24 - vec2(uTime * 0.010, uTime * 0.012)).b;
        float caustics = mix(procCaustics, (texCausticA + texCausticB) * 0.86, 0.42);
        vec3 dayCausticTint = uDayShallow * 1.18;
        vec3 nightCausticTint = mix(uNightShallow * 1.28, uPlanktonColor * 0.46, 0.30);
        vec3 causticCol = mix(dayCausticTint, nightCausticTint, uNightMix);
        waterCol += causticCol * caustics * causticsMask * mix(0.20, 0.18, uNightMix);
      }

      // --- 6. Calm Azimuth-Uniform Fresnel Sky Sheen (Zero Blinding Sun Glare on Camera Rotation!) ---
      float fresnel = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 4.4);
      float sunsetBand = sin(clamp(uNightMix, 0.0, 1.0) * 3.14159265);
      vec3 nightGlossSky = vec3(0.010, 0.042, 0.098);
      vec3 dayGlossSky = uHorizonDayColor * 0.48;
      vec3 skyReflect = mix(dayGlossSky, nightGlossSky, uNightMix);
      skyReflect = mix(skyReflect, vec3(0.040, 0.090, 0.175), sunsetBand * 0.34);
      skyReflect = mix(skyReflect, vec3(0.026, 0.008, 0.030), uEclipseMix * 0.45);
      waterCol = mix(waterCol, skyReflect, fresnel * 0.34);

      // --- 6b. Segment-Accurate 3D Wave-Crest Specular Beam Reflections (Zero Flat 2D Triangle Wedges!) ---
      if (uBeaconBeamStrength > 0.01 && radialDist > 1.35 && radialDist < 38.0) {
        // Soft ambient lantern scatter strictly near the Lighthouse rocks (never shoots past prisms!)
        if (radialDist < 8.5) {
          vec2 bDir = safeNormalize2(uBeaconBeamDir);
          float alongNear = dot(vWorldPos.xz, bDir);
          if (alongNear > 1.2) {
            vec2 bPerp = vec2(-bDir.y, bDir.x);
            float latNear = dot(vWorldPos.xz, bPerp) + dot(N.xz, bPerp) * 1.45;
            float spreadNear = 0.75 + alongNear * 0.14;
            float nearMask = exp(-(latNear * latNear) / (spreadNear * spreadNear));
            float nearFade = smoothstep(1.2, 2.6, alongNear) * (1.0 - smoothstep(4.2, 8.2, alongNear));
            vec3 nearHalf = safeNormalize3(vec3(-bDir.x * 0.55, 0.48, -bDir.y * 0.55) + V);
            float nearSpec = pow(max(dot(N, nearHalf), 0.0001), 24.0) * smoothstep(0.05, 0.22, waveSlope);
            waterCol += uBeaconBeamColor * (nearMask * nearFade * (0.06 + nearSpec * 0.85) * uBeaconBeamStrength * mix(0.22, 0.65, uNightMix));
          }
        }

        // Exact traced beam segments (main beam + refracted prism beams) dancing strictly across 3D angled wave crests!
        for (int bi = 0; bi < 4; bi++) {
          if (bi >= uActiveExtraBeamCount) break;
          vec4 bCol = uExtraBeamColors[bi];
          if (bCol.a <= 0.01) continue;
          vec4 seg = uExtraBeams[bi];
          vec2 ab = seg.zw - seg.xy;
          float abLenSq = dot(ab, ab);
          if (abLenSq < 0.25) continue;
          float tProj = clamp(dot(vWorldPos.xz - seg.xy, ab) / abLenSq, 0.0, 1.0);
          vec2 closest = seg.xy + ab * tProj;
          vec2 toSeg = (vWorldPos.xz - closest) + N.xz * 1.75;
          float dBeamSq = dot(toSeg, toSeg);
          if (dBeamSq > 16.5) continue;
          vec2 segDir = ab * inversesqrt(abLenSq);
          // Strong 3D wave-normal refraction + wide Gaussian lateral falloff (zero sharp band edges!)
          float endTaper = smoothstep(0.0, 0.08, tProj) * smoothstep(1.0, 0.90, tProj);
          float subGlow = exp(-dBeamSq / 2.45) * endTaper;
          vec3 segHalf = safeNormalize3(vec3(-segDir.x * 0.52, 0.52, -segDir.y * 0.52) + V);
          float slopeMask = smoothstep(0.08, 0.25, waveSlope);
          float facetGlint = pow(max(dot(N, segHalf), 0.0001), 15.0) * slopeMask;
          waterCol += bCol.rgb * (subGlow * (0.03 + slopeMask * 0.22 + facetGlint * 1.48) * bCol.a * mix(0.22, 0.66, uNightMix));
        }
      }

      // --- 7. Organic Living Shoreline Surf, Translucent Shallows & Breathing Lace Rollers ---
      // Pre-evaluate exact shoreline, whitecap, shockwave & ripple envelopes BEFORE running dual 9-cell Voronoi!
      float rockWaterline = smoothstep(-0.26, -0.01, minShoreDist);
      float hardShoreEnvelope = (1.0 - smoothstep(0.84, 1.26, minShoreDist)) * rockWaterline;
      float peakHeightGate = smoothstep(0.255, 0.345, vWaveCrest + (hCenter - 0.5) * 0.04);
      float peakSlopeGate = smoothstep(0.175, 0.275, waveSlope);
      float peakGate = peakHeightGate * peakSlopeGate;

      bool needShockFoam = false;
      float shockDist = 999.0;
      if (uShockwave.w > 0.01) {
        shockDist = abs(length(vWorldPos.xz - uShockwave.xy) - uShockwave.z);
        needShockFoam = shockDist < 1.92;
      }
      bool needRippleFoam = false;
      for (int ri = 0; ri < 6; ri++) {
        if (ri >= uActiveRippleCount) break;
        vec4 rip = uRipples[ri];
        if (rip.w <= 0.01) continue;
        float rDiff = abs(length(vWorldPos.xz - rip.xy) - rip.z);
        if (rDiff < 1.58) {
          needRippleFoam = true;
          break;
        }
      }

      float warpA = 0.5;
      float warpB = 0.5;
      float frothyBreakup = 0.5;
      float coarseRidge = 0.0;
      float fineRidge = 0.0;
      float vFineX = 1.0;
      float crispFoamLace = 0.0;

      if (hardShoreEnvelope > 0.001 || peakGate > 0.0001 || needShockFoam || needRippleFoam) {
        warpA = noise2D(vWorldPos.xz * 1.45 + vec2(uTime * 0.085, -uTime * 0.065));
        warpB = noise2D(vWorldPos.xz * 2.95 - vec2(uTime * 0.105, uTime * 0.075));
        float warpC = noise2D(vWorldPos.xz * 5.60 + vec2(uTime * 0.16, uTime * 0.12));
        vec2 warpedXZ = vWorldPos.xz + (vec2(warpA, warpB) - 0.5) * 0.28;

        vec2 vCoarse = voronoi2D(warpedXZ * 2.15 + vec2(uTime * 0.055, -uTime * 0.042));
        mat2 foamRot = mat2(0.78, -0.625, 0.625, 0.78);
        vec2 vFine = voronoi2D((foamRot * warpedXZ) * 3.85 - vec2(uTime * 0.072, uTime * 0.056));
        vFineX = vFine.x;

        float distAa = clamp(camDist * 0.0014, 0.0, 0.048);
        frothyBreakup = smoothstep(0.18, 0.76, warpA * 0.48 + warpB * 0.34 + warpC * 0.18);
        coarseRidge = (1.0 - smoothstep(0.018, 0.138 + distAa, vCoarse.y)) * (0.48 + 0.52 * frothyBreakup);
        fineRidge = (1.0 - smoothstep(0.016, 0.112 + distAa, vFine.y)) * frothyBreakup;
        float microFroth = smoothstep(0.36, 0.84, warpC) * (1.0 - smoothstep(0.0, 0.28, vFineX)) * 0.34;
        crispFoamLace = clamp(coarseRidge * 0.72 + fineRidge * 0.34 + microFroth, 0.0, 1.0);
      }

      float shorelineFoam = 0.0;
      if (hardShoreEnvelope > 0.001) {
        // Spatially varied wave run-up & backwash cycle along the coastline
        float coastalPhase = warpA * 3.6 + warpB * 1.8;
        float swashCycle = sin(uTime * 1.48 + coastalPhase);
        float dShore = minShoreDist + (warpA - 0.5) * 0.15 + swashCycle * 0.075;

        // Layer 1: Continuous frothy cliff-contact meniscus hugging the wet rock (0.0 .. 0.30m)
        float cliffContact =
          (1.0 - smoothstep(-0.02, 0.15, dShore)) * (0.56 + 0.44 * frothyBreakup);
        float innerCliffRing =
          (1.0 - smoothstep(0.04, 0.32, dShore)) *
          smoothstep(0.18, 0.68, 0.36 + 0.64 * crispFoamLace);

        // Layer 2: Inward-rolling surf crests (2 staggered wave trains approaching the rocks & dissolving!)
        float rollerT1 = fract(-uTime * 0.28 + warpA * 0.32);
        float rollerDist1 = mix(0.08, 1.04, rollerT1);
        float rollerEnv1 = sin(rollerT1 * 3.14159265);
        float rollerBand1 = (1.0 - smoothstep(0.025, 0.16, abs(dShore - rollerDist1))) * rollerEnv1;

        float rollerT2 = fract(-uTime * 0.28 + 0.5 + warpB * 0.28);
        float rollerDist2 = mix(0.08, 1.04, rollerT2);
        float rollerEnv2 = sin(rollerT2 * 3.14159265);
        float rollerBand2 = (1.0 - smoothstep(0.025, 0.16, abs(dShore - rollerDist2))) * rollerEnv2;

        float rollingSurfLace =
          max(rollerBand1, rollerBand2) * smoothstep(0.22, 0.78, 0.24 + 0.76 * crispFoamLace) * 0.88;

        // Layer 3: Delicate lacy foam web trailing between the breakers and the cliff
        float midWeb =
          (1.0 - smoothstep(0.14, 0.88, dShore)) *
          smoothstep(0.44, 0.88, coarseRidge * 0.75 + fineRidge * 0.35) *
          0.36;

        shorelineFoam = max(max(cliffContact * 0.86, innerCliffRing), max(rollingSurfLace, midWeb)) * hardShoreEnvelope;

        // Luminous shallow aquamarine subsurface glow right before the wave breaks on the submerged stone step
        float shallowRim = (1.0 - smoothstep(0.0, 0.95, max(minShoreDist, 0.0))) * rockWaterline;
        vec3 turquoiseRim = mix(uDayShallow * 1.24, uNightShallow * 1.34, uNightMix);
        waterCol = mix(waterCol, turquoiseRim, shallowRim * 0.28 * (1.0 - shorelineFoam * 0.65));
      }

      // Open-water storm whitecaps (< 2% of ocean area, strictly on sharpest rare wave peaks!)
      float crestWhitecaps = 0.0;
      if (peakGate > 0.0001) {
        float sparseStormPatch = smoothstep(
          0.73,
          0.89,
          noise2D(vWorldPos.xz * 0.22 + vec2(uTime * 0.05, -uTime * 0.04))
        );
        crestWhitecaps =
          peakGate *
          sparseStormPatch *
          smoothstep(0.20, 0.68, crispFoamLace) *
          mix(0.45, 0.68, uNightMix);
      }

      float totalFoam = clamp(shorelineFoam + crestWhitecaps, 0.0, 1.0);
      vec3 litFoamCol = uFoamColor * mix(vec3(0.97, 0.99, 1.0), vec3(0.62, 0.85, 0.98), uNightMix * 0.82);
      litFoamCol = mix(litFoamCol, vec3(0.78, 0.70, 0.90), uEclipseMix * 0.25);
      waterCol = mix(waterCol, litFoamCol, totalFoam * mix(0.84, 0.62, uNightMix));

      // --- 8. Crisp Bioluminescent Plankton Pinpoints (Strictly Inside Active Surf, Calm Night Balance!) ---
      if (uNightMix > 0.015 && totalFoam > 0.02) {
        float microSpore = pow(max(1.0 - smoothstep(0.0, 0.16, vFineX), 0.0001), 3.6);
        vec3 bioGlow = uPlanktonColor * (totalFoam * 0.10 + microSpore * totalFoam * 0.34);
        waterCol += bioGlow * uNightMix;
      }

      // --- 9. Active Skill / Boss Phase-Shift Shockwave Ring + 6 Multi-Origin Combat & Island Ripples ---
      if (uShockwave.w > 0.01 && shockDist < 1.92) {
        float ringCore = (1.0 - smoothstep(0.0, 1.25, shockDist)) * uShockwave.w;
        float ringFoam = crispFoamLace * (1.0 - smoothstep(0.15, 1.9, shockDist)) * uShockwave.w * 0.55;
        vec3 shockTint = mix(vec3(0.55, 0.88, 1.22), vec3(1.18, 0.34, 0.60), uEclipseMix);
        waterCol += shockTint * ringCore + litFoamCol * ringFoam;
      }
      for (int ri = 0; ri < 6; ri++) {
        if (ri >= uActiveRippleCount) break;
        vec4 rip = uRipples[ri];
        if (rip.w <= 0.01) continue;
        float rd = length(vWorldPos.xz - rip.xy) - rip.z;
        float absRd = abs(rd);
        if (absRd > 2.45) continue;
        float crestBand = (1.0 - smoothstep(0.0, 0.92, absRd)) * rip.w;
        float trailingWave = (1.0 - smoothstep(0.0, 1.35, abs(rd + 1.05))) * rip.w * 0.42;
        float foamEdge = crispFoamLace * (1.0 - smoothstep(0.08, 1.55, absRd)) * rip.w * 0.68;
        waterCol += uRippleColors[ri] * (crestBand * 0.95 + trailingWave * 0.65) + litFoamCol * foamEdge;
      }

      // --- 9b. PoE 2 / Diablo IV Real-Time Analytical Explosion & Ability Ocean Lighting ---
      for (int bi = 0; bi < 4; bi++) {
        if (bi >= uActiveBurstLightCount) break;
        vec4 bl = uBurstLights[bi];
        if (bl.w <= 0.01) continue;
        vec2 toLightXZ = bl.xy - vWorldPos.xz;
        float distSq = dot(toLightXZ, toLightXZ);
        float rad = max(1.0, bl.z);
        if (distSq > rad * rad * 2.25) continue;
        float dist = sqrt(distSq);
        float atten = pow(max(0.0, 1.0 - dist / (rad * 1.45)), 2.15) * bl.w;
        vec3 lightDir = normalize(vec3(toLightXZ.x, 3.8, toLightXZ.y));
        vec3 halfBurst = normalize(lightDir + V);
        float specGlint = pow(max(dot(N, halfBurst), 0.0), 26.0) * 1.65;
        float waveSheen = max(dot(N, lightDir), 0.0) * 0.55 + totalFoam * 0.48;
        waterCol += uBurstLightColors[bi] * atten * (waveSheen + specGlint);
      }

      // --- 10. Deep Royal Sapphire Horizon Blend (ZERO muddy grey/brown smog in screen corners!) ---
      float horizonFade = smoothstep(
        ${Wi.HORIZON_MIST_START_RADIUS.toFixed(1)},
        ${Wi.HORIZON_MIST_END_RADIUS.toFixed(1)},
        radialDist
      );
      vec3 horizonCol = mix(uDayDeep * 0.72, uHorizonNightColor * 0.85, max(uNightMix, sunsetBand * 0.42));
      horizonCol = mix(horizonCol, vec3(0.018, 0.005, 0.022), uEclipseMix * 0.45);
      waterCol = mix(waterCol, horizonCol, horizonFade);

      float horizonAlpha = mix(
        0.97,
        0.0,
        smoothstep(140.0, ${Wi.OCEAN_FEATHER_OUTER_RADIUS.toFixed(1)}, radialDist)
      );
      // Translucent shallow water feathering right against submerged stone shelves (minShoreDist -0.18 .. +0.34)
      // so underwater rock steps remain softly visible through clear turquoise water instead of an opaque plastic razor seam!
      float shoreWaterTranslucency = mix(
        0.58 + totalFoam * 0.40,
        1.0,
        smoothstep(-0.10, 0.34, minShoreDist)
      );
      float outerAlpha = horizonAlpha * clamp(shoreWaterTranslucency, 0.56, 1.0);
      gl_FragColor = vec4(clamp(waterCol, vec3(0.0), vec3(8.5)), clamp(outerAlpha, 0.0, 1.0));
    }
  `;return{material:new ve({uniforms:n,vertexShader:h,fragmentShader:l,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),uniforms:n}}function Ot(m){const e=Math.sin(m*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function An(m){const e=Math.max(1,Math.floor(m)),t=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(e);for(let d=0;d<e;d++){const f=Ot(d*3.17+1.1),v=Ot(d*7.31+2.7),u=Ot(d*11.53+4.3),p=Ot(d*17.89+8.9),S=Ot(d*23.41+5.2),M=f*Math.PI*2,g=2.2+Math.pow(v,.82)*19.3,x=.95+u*4.4;t[d*3]=Math.cos(M)*g,t[d*3+1]=x,t[d*3+2]=Math.sin(M)*g,i[d]=p*Math.PI*2,s[d]=.68+S*.82,a[d]=Ot(d*31.07+3.6)}const o=new Vs;o.setAttribute("position",new Ze(t,3)),o.setAttribute("aPhase",new Ze(i,1)),o.setAttribute("aScale",new Ze(s,1)),o.setAttribute("aColorMix",new Ze(a,1));const r=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1.5,n={uTime:{value:0},uNightMix:{value:0},uPixelRatio:{value:r}},h=new ve({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:De,vertexShader:`
      uniform float uTime;
      uniform float uNightMix;
      uniform float uPixelRatio;

      attribute float aPhase;
      attribute float aScale;
      attribute float aColorMix;

      varying float vPhase;
      varying float vColorMix;
      varying float vPulse;

      void main() {
        vPhase = aPhase;
        vColorMix = aColorMix;

        // Gentle multi-harmonic 3D figure-8 drift & vertical bobbing
        vec3 p = position;
        p.x += cos(uTime * 0.62 + aPhase * 1.3) * 0.38 + sin(uTime * 0.29 + aPhase) * 0.18;
        p.y += sin(uTime * 1.38 + aPhase) * 0.34 + cos(uTime * 0.74 + aPhase * 1.9) * 0.14;
        p.z += sin(uTime * 0.68 + aPhase * 1.1) * 0.38 - cos(uTime * 0.33 + aPhase) * 0.18;

        // Asynchronous firefly lantern breathing pulse
        float wave = 0.5 + 0.5 * sin(uTime * 2.35 + aPhase * 2.7);
        vPulse = 0.38 + 0.62 * smoothstep(0.08, 0.94, wave);

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        float nightSizeBoost = mix(0.82, 1.24, uNightMix);
        float baseSize = 28.0 * aScale * nightSizeBoost * (0.78 + 0.34 * vPulse);
        gl_PointSize = clamp((baseSize * uPixelRatio) / max(-mvPosition.z, 1.5), 3.0, 52.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uNightMix;

      varying float vPhase;
      varying float vColorMix;
      varying float vPulse;

      void main() {
        // Normalized radial coordinates in [-1, 1]; dist == 1.0 at inscribed circle tangent to quad
        vec2 centered = (gl_PointCoord - vec2(0.5)) * 2.0;
        float distSq = dot(centered, centered);
        if (distSq >= 1.0) discard;

        float dist = sqrt(distSq);
        // Smooth radial window guarantees strictly 0.0 at circle boundary -> ZERO square edges ever!
        float radialWindow = (1.0 - distSq) * (1.0 - smoothstep(0.45, 1.0, dist));

        // Bright pinpoint core + lush exponential soft aura
        float core = exp(-distSq * 12.5);
        float halo = exp(-distSq * 3.6) * radialWindow;

        // Daytime: warm golden sun-motes & soft seafoam mist sprites
        vec3 dayWarm = vec3(1.05, 0.88, 0.46);
        vec3 daySeafoam = vec3(0.38, 0.96, 0.86);
        vec3 dayTint = mix(dayWarm, daySeafoam, smoothstep(0.25, 0.85, vColorMix));

        // Nighttime: arcane cyan-emerald bioluminescent fireflies + warm amber lantern sprites
        vec3 nightCyanEmerald = mix(vec3(0.14, 0.98, 0.74), vec3(0.22, 0.88, 1.05), fract(vPhase * 0.3183));
        vec3 nightAmber = vec3(1.18, 0.84, 0.30);
        vec3 nightTint = mix(nightCyanEmerald, nightAmber, smoothstep(0.58, 0.92, vColorMix));

        vec3 tint = mix(dayTint, nightTint, uNightMix);
        vec3 hotCenter = mix(tint, vec3(1.25, 1.24, 1.18), 0.65);

        float visibilityGain = mix(0.52, 1.12, uNightMix) * vPulse;
        vec3 finalRgb = (hotCenter * core * 1.45 + tint * halo * 0.88) * visibilityGain;
        float alpha = clamp((core * 0.95 + halo * 0.72) * radialWindow * visibilityGain, 0.0, 1.0);

        gl_FragColor = vec4(finalRgb, alpha);
      }
    `}),l=new fo(o,h);l.frustumCulled=!1,l.renderOrder=3;let c=0;return{points:l,update(d,f,v){c+=((f?1:0)-c)*.05,n.uTime.value=d,n.uNightMix.value=c,typeof v=="number"&&v>0?n.uPixelRatio.value=Math.min(v,2):typeof window<"u"&&(n.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)),l.rotation.y=d*.042},dispose(){o.dispose(),h.dispose()}}}function ju(){const m=[],e=[],t=(y,_,A,C,w,R,I,T,E,P,B,H)=>{m.push(y,_,A,w,R,I,E,P,B),e.push(C[0],C[1],C[2],T[0],T[1],T[2],H[0],H[1],H[2])},i=(y,_,A,C,w,R,I,T)=>{t(y[0],y[1],y[2],_,A[0],A[1],A[2],C,w[0],w[1],w[2],R),t(y[0],y[1],y[2],_,w[0],w[1],w[2],R,I[0],I[1],I[2],T)},s=[.98,.99,1],a=[.91,.95,.99],o=[.76,.83,.91],r=[.58,.66,.77],n=[.13,.17,.24],h=[.96,.65,.14],l=[.85,.9,.96],c=[0,-.008,.31],d=[[0,.052,.19],[.042,.008,.19],[0,-.036,.19],[-.042,.008,.19]],f=[[0,.064,.03],[.062,.012,.03],[0,-.056,.03],[-.062,.012,.03]],v=[[0,.036,-.15],[.036,.008,-.15],[0,-.026,-.15],[-.036,.008,-.15]];for(let y=0;y<4;y++){const _=(y+1)%4,A=d[y],C=d[_];t(c[0],c[1],c[2],h,C[0],C[1],C[2],s,A[0],A[1],A[2],s)}const u=(y,_,A,C)=>{for(let w=0;w<4;w++){const R=(w+1)%4,I=w===2?a:_,T=w===2?a:C;i(y[w],I,y[R],I,A[R],T,A[w],T)}};u(d,s,f,o),u(f,o,v,s);const p=[-.095,.022,-.31],S=[0,.026,-.33],M=[.095,.022,-.31];t(v[0][0],v[0][1],v[0][2],s,v[3][0],v[3][1],v[3][2],s,p[0],p[1],p[2],l),t(v[0][0],v[0][1],v[0][2],s,p[0],p[1],p[2],l,S[0],S[1],S[2],l),t(v[0][0],v[0][1],v[0][2],s,S[0],S[1],S[2],l,M[0],M[1],M[2],l),t(v[0][0],v[0][1],v[0][2],s,M[0],M[1],M[2],l,v[1][0],v[1][1],v[1][2],s),t(v[2][0],v[2][1],v[2][2],a,p[0],p[1]-.008,p[2],l,v[3][0],v[3][1],v[3][2],a),t(v[2][0],v[2][1],v[2][2],a,S[0],S[1]-.008,S[2],l,p[0],p[1]-.008,p[2],l),t(v[2][0],v[2][1],v[2][2],a,M[0],M[1]-.008,M[2],l,S[0],S[1]-.008,S[2],l),t(v[2][0],v[2][1],v[2][2],a,v[1][0],v[1][1],v[1][2],a,M[0],M[1]-.008,M[2],l);const g=[{x:.05,yTop:.044,yBot:.012,zLead:.095,zTrail:-.095,colTop:s,colBot:a},{x:.24,yTop:.078,yBot:.052,zLead:.115,zTrail:-.048,colTop:o,colBot:s},{x:.45,yTop:.054,yBot:.036,zLead:.025,zTrail:-.115,colTop:r,colBot:a}];for(const y of[-1,1]){for(let T=0;T<g.length-1;T++){const E=g[T],P=g[T+1],B=[y*E.x,E.yTop,E.zLead],H=[y*E.x,E.yTop*.85,E.zTrail],L=[y*P.x,P.yTop,P.zLead],F=[y*P.x,P.yTop*.85,P.zTrail],O=[y*E.x,E.yBot,E.zLead],q=[y*E.x,E.yBot,E.zTrail],re=[y*P.x,P.yBot,P.zLead],he=[y*P.x,P.yBot,P.zTrail];y>0?(i(B,E.colTop,H,E.colTop,F,P.colTop,L,P.colTop),i(O,E.colBot,re,P.colBot,he,P.colBot,q,E.colBot),i(B,E.colTop,L,P.colTop,re,P.colBot,O,E.colBot)):(i(B,E.colTop,L,P.colTop,F,P.colTop,H,E.colTop),i(O,E.colBot,q,E.colBot,he,P.colBot,re,P.colBot),i(B,E.colTop,O,E.colBot,re,P.colBot,L,P.colTop))}const _=g[g.length-1],A=[y*.67,.016,-.185],C=[y*_.x,_.yTop,_.zLead],w=[y*_.x,_.yTop*.85,_.zTrail],R=[y*_.x,_.yBot,_.zLead],I=[y*_.x,_.yBot,_.zTrail];y>0?(t(C[0],C[1],C[2],_.colTop,w[0],w[1],w[2],_.colTop,A[0],A[1],A[2],n),t(R[0],R[1],R[2],_.colBot,A[0],A[1],A[2],n,I[0],I[1],I[2],_.colBot)):(t(C[0],C[1],C[2],_.colTop,A[0],A[1],A[2],n,w[0],w[1],w[2],_.colTop),t(R[0],R[1],R[2],_.colBot,I[0],I[1],I[2],_.colBot,A[0],A[1],A[2],n))}const x=new Vs;return x.setAttribute("position",new cs(m,3)),x.setAttribute("aFeatherColor",new cs(e,3)),x.computeVertexNormals(),x}function Qu(m){const e=Math.max(1,Math.floor(m)),t=ju(),i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),r=new Float32Array(e),n=new Float32Array(e),h=new Float32Array(e);for(let u=0;u<e;u++)i[u]=Ot(u*5.71+.9)*Math.PI*2,s[u]=.18+Ot(u*9.13+2.3)*.12,a[u]=21.5+Ot(u*13.37+4.1)*9.5,o[u]=4.6+Ot(u*19.73+1.7)*3.2,r[u]=u%3===0?-1:1,n[u]=(Ot(u*29.11+6.4)-.5)*2.2,h[u]=(Ot(u*37.49+3.2)-.5)*2.2;t.setAttribute("aPhase",new we(i,1));const l={uTime:{value:0},uSunDir:{value:new J(.55,.72,-.42).normalize()}},c=new ve({uniforms:l,side:Pe,vertexShader:`
      uniform float uTime;

      attribute vec3 aFeatherColor;
      attribute float aPhase;

      varying vec3 vFeatherColor;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vFeatherColor = aFeatherColor;

        vec3 p = position;
        vec3 n = normal;

        // Smooth articulated wing flapping along wingspan abs(position.x)
        float span = abs(p.x);
        float wingMask = smoothstep(0.045, 0.66, span);

        // Alternate rhythmic flapping bursts with serene thermal gliding
        float glideEnvelope = 0.42 + 0.58 * smoothstep(-0.35, 0.65, sin(uTime * 0.78 + aPhase * 1.9));
        float cycle = uTime * 6.2 + aPhase * 3.1;

        // Asymmetric seabird stroke + outer primary feather phase lag
        float shoulderStroke = sin(cycle) + 0.16 * cos(cycle * 2.0);
        float tipWhip = sin(cycle - span * 1.65);
        float verticalOffset = (shoulderStroke * wingMask * 0.19 + tipWhip * wingMask * wingMask * 0.14) * glideEnvelope;

        p.y += verticalOffset;
        // Slight wingspan foreshortening at peak stroke
        p.x *= 1.0 - abs(shoulderStroke) * wingMask * 0.065 * glideEnvelope;

        // Perturb wing normal dynamically so sunlight glints across flapping strokes
        float slopeApprox = (shoulderStroke * 0.32 + tipWhip * wingMask * 0.28) * glideEnvelope;
        n = normalize(n + vec3(-sign(p.x) * slopeApprox, 0.0, 0.0));

        vec4 instPos = vec4(p, 1.0);
        vec3 instNormal = n;
        #ifdef USE_INSTANCING
          instPos = instanceMatrix * instPos;
          instNormal = mat3(instanceMatrix) * instNormal;
        #endif

        vec4 worldPos = modelMatrix * instPos;
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * instNormal);

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;

      varying vec3 vFeatherColor;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vWorldNormal);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);

        float ndl = max(dot(N, uSunDir), 0.0);
        // Warm golden sun key light + luminous turquoise-ocean bounce from below + sky dome fill
        float skyHemi = N.y * 0.5 + 0.5;
        vec3 hemiCol = mix(vec3(0.32, 0.62, 0.78), vec3(0.78, 0.90, 1.02), skyHemi);
        vec3 sunCol = vec3(1.18, 1.08, 0.88) * ndl;

        // Subtle sunlit feather rim glow
        float rim = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 2.8) * 0.28;

        vec3 lit = vFeatherColor * (hemiCol * 0.68 + sunCol * 0.62) + vec3(1.0, 0.96, 0.86) * rim;
        gl_FragColor = vec4(lit, 1.0);
      }
    `}),d=new ee(t,c,e);d.frustumCulled=!1;const f=new Hn,v=u=>{for(let p=0;p<e;p++){const S=r[p],M=s[p],g=i[p],x=a[p]+Math.sin(u*.35+g)*1.15,y=u*M*S+g,_=n[p]+Math.cos(y)*x,A=h[p]+Math.sin(y)*x,C=Math.sin(u*1.15+g*1.7)*.42,w=o[p]+C,R=-Math.sin(y)*S,I=Math.cos(y)*S,T=Math.atan2(R,I),E=-Math.cos(u*1.15+g*1.7)*.11,P=S*(.24+.08*Math.sin(u*.9+g)),B=.3+p%4*.038;f.position.set(_,w,A),f.rotation.set(E,T,P,"YXZ"),f.scale.setScalar(B),f.updateMatrix(),d.setMatrixAt(p,f.matrix)}d.instanceMatrix.needsUpdate=!0};return v(0),{mesh:d,update(u,p,S){d.visible=p,p&&(l.uTime.value=u,S&&l.uSunDir.value.copy(S),v(u))},dispose(){t.dispose(),c.dispose()}}}const da=new J,Ht={x:0,z:0};function Eo(m){return m&&Dh(m)?m:"SOLAR_CLASSIC"}function $u(m,e){for(let t=0;t<e.tracedRays.length;t++){const i=e.tracedRays[t].spectrumMask;if((i&Vi.SINGULARITY)!==0)return"VOID_PURE";if((i&Vi.ARC)!==0)return"ELECTRIC";if((i&Vi.CRYO)!==0)return"CRYO";if((i&Vi.THERMAL)!==0)return"THERMAL"}return m==="#38bdf8"||m==="#22d3ee"?"CRYO":m==="#34d399"?"ELECTRIC":m==="#c084fc"?"VOID_PURE":"THERMAL"}const ua=2.65,Ju=5;class e0{activeProjectiles=[];activeTelegraphs=[];activeLavaPools=[];activeGeysers=[];activeSeaEvents=[];activeLightGunboats=[];latestArcs=[];latestSirenTethers=[];coherenceState=rr();waveTelemetry=nr();sparkThrottle={value:0};knownTelegraphIds=new Set;triggeredReactions=[];lastKillAtSec=-10;recentKillStreak=0;streakMilestonesClaimedThisWave=0;lastElapsedCombatSec=0;streakSnapshotOut={streak:0,remainingRatio01:0,tier:0};statusWispTimer=0;geyserSpawnTimer=-1;secondGeyserSpawnTimer=-1;nextGeyserId=1;totemSpawnTimer=-1;brigSpawnTimer=-1;extraBrigTimers=[];hasCustomBrigSchedule=!1;reliquarySpawnTimer=-1;nextSeaEventId=1;nextRaiderId=8e5;parryWindowSec=0;skillOrSnapWindowSec=0;trailEmitTimer=0;fireshipWakeTick=0;pendingCoherencePulse=!1;pendingCoherencePulseIsAuto=!1;coherenceFullHoldSec=0;coherenceWholeSecondsReported=0;lastReactionUltChargeAtSec=-10;waveElitesSlain=0;waveBossesSlain=0;waveBackstabHits=0;telemetryFlushedThisWave=!1;telemetryWaveCompletedFlushed=!1;lastBeamLockAccentSec=-10;lastBeaconHitSfxSec=-10;lastBurstLightSec=-10;lastRefractionWaveSec=-10;lastRoutineHitStopSec=-10;beamContactExpiryByEnemyId=new Map;announcedPredatorSpeciesThisWave=new Set;aegisShieldAccum=0;actualHullDamageTakenThisWave=0;constructor(){typeof window<"u"&&(window.__getCombatStreakState=()=>this.getCombatStreakSnapshot())}getCombatStreakSnapshot(){const e=this.lastElapsedCombatSec-this.lastKillAtSec;return this.recentKillStreak<2||e<0||e>ua?(this.streakSnapshotOut.streak=0,this.streakSnapshotOut.remainingRatio01=0,this.streakSnapshotOut.tier=0,this.streakSnapshotOut):(this.streakSnapshotOut.streak=this.recentKillStreak,this.streakSnapshotOut.remainingRatio01=Math.max(0,Math.min(1,1-e/ua)),this.streakSnapshotOut.tier=this.recentKillStreak>=30?4:this.recentKillStreak>=20?3:this.recentKillStreak>=12?2:this.recentKillStreak>=5?1:0,this.streakSnapshotOut)}resetForNewWave(e,t=1,i=1,s){this.lastBeaconHitSfxSec=-10,this.lastKillAtSec=-10,this.lastReactionUltChargeAtSec=-10,this.pendingCoherencePulse=!1,this.pendingCoherencePulseIsAuto=!1,this.recentKillStreak=0,this.streakMilestonesClaimedThisWave=0,typeof window<"u"&&(window.__getCombatStreakState=()=>this.getCombatStreakSnapshot()),Fa(void 0,this.activeProjectiles,this.activeTelegraphs,this.activeLavaPools,this.activeLightGunboats),this.activeGeysers.length=0,this.activeSeaEvents.length=0,this.latestArcs=[],this.latestSirenTethers=[],this.knownTelegraphIds.clear(),this.triggeredReactions.length=0,Object.assign(this.coherenceState,rr()),Object.assign(this.waveTelemetry,nr());const a=Z.getState().weather==="STARRY_CALM";if(this.geyserSpawnTimer=e>0?e*(a?.7:1):a&&t>=2?7.5:-1,this.secondGeyserSpawnTimer=a&&t>=2?this.geyserSpawnTimer>0?this.geyserSpawnTimer+8.5:14.5:-1,s&&s.length>0)this.hasCustomBrigSchedule=!0,this.totemSpawnTimer=-1,this.reliquarySpawnTimer=-1,this.brigSpawnTimer=s[0],this.extraBrigTimers=s.slice(1);else{this.hasCustomBrigSchedule=!1,this.extraBrigTimers=[];const o=dt((i^Math.imul(t,2246822519))>>>0||1),r=Z.getState(),n=ma(t,r.runMode,r.currentRegion),h=t===2||t===7||t===12,l=t===3||t===8||t===13,c=t===4||t===9||t===14;this.totemSpawnTimer=t>=3&&(l||!n&&o.next()<.48)?o.nextRange(6.5,9.5):-1,this.brigSpawnTimer=t>=2&&!n&&(h||o.next()<.52)?o.nextRange(10.5,14):-1,this.reliquarySpawnTimer=t>=4&&(c||!n&&o.next()<.48)?o.nextRange(14.5,18.5):-1}this.parryWindowSec=0,this.skillOrSnapWindowSec=0,this.trailEmitTimer=0,this.pendingCoherencePulse=!1,this.coherenceFullHoldSec=0,this.coherenceWholeSecondsReported=0,this.waveElitesSlain=0,this.waveBossesSlain=0,this.waveBackstabHits=0,this.lastBurstLightSec=-10,this.lastRefractionWaveSec=-10,this.lastRoutineHitStopSec=-10,this.telemetryFlushedThisWave=!1,this.telemetryWaveCompletedFlushed=!1,this.lastBeamLockAccentSec=-10,this.beamContactExpiryByEnemyId.clear(),this.announcedPredatorSpeciesThisWave.clear(),this.aegisShieldAccum=0,this.actualHullDamageTakenThisWave=0,$.setBossPhase2(!1),$.setCombatTension(.18)}clearAll(e){Fa(e,this.activeProjectiles,this.activeTelegraphs,this.activeLavaPools,this.activeLightGunboats),this.activeGeysers.length=0,this.activeSeaEvents.length=0,this.latestArcs=[],this.latestSirenTethers=[],this.knownTelegraphIds.clear(),this.coherenceState.charge01=0,this.coherenceState.lockActiveThisFrame=!1,this.pendingCoherencePulse=!1,this.coherenceFullHoldSec=0,this.lastBeamLockAccentSec=-10,this.lastKillAtSec=-10,this.recentKillStreak=0,this.streakMilestonesClaimedThisWave=0,this.beamContactExpiryByEnemyId.clear(),this.announcedPredatorSpeciesThisWave.clear(),this.aegisShieldAccum=0,this.actualHullDamageTakenThisWave=0,$.setBossPhase2(!1),$.setCombatTension(0)}onActiveSkillCast(e,t=!1,i){const s=Z.getState();if((e==="SOLAR_SUPERNOVA"||e==="STORM_SURGE")&&(this.parryWindowSec=bh.PERFECT_PARRY_WINDOW_SEC),i&&i.length>0){const a=xh({buildStats:s.aggregatedBuildStats,wave:s.wave,enemies:i,projectiles:this.activeProjectiles});a.ultimateChargeBonus>0&&s.ultimateActiveTimer<=0&&Z.setState(o=>({ultimateCharge:Math.min(100,o.ultimateCharge+a.ultimateChargeBonus)}))}if(e==="SOLAR_SUPERNOVA"){const a=s.modulesMap;for(const o of a.values())(o.dampeningMistTimer??0)>0&&(o.dampeningMistTimer=0);if(t){let o=0;for(const n of s.islandsMap.values()){de(n.q,n.r,Ht);const h=Math.hypot(Ht.x,Ht.z);h>o&&(o=h)}const r=Math.max(5.4,o+3.2);Ah(this.activeLavaPools,r,36,4)}}this.skillOrSnapWindowSec=3.6}onQuickSnapRotated(){this.skillOrSnapWindowSec=3.6}onSecondWindRevive(e,t,i){Fa(void 0,this.activeProjectiles);for(let s=0;s<e.length;s++){const a=e[s],o=Math.hypot(a.x,a.z);o<14&&o>.01&&(a.vx+=a.x/o*14,a.vz+=a.z/o*14,a.stunTimer=Math.max(a.stunTimer,1.5))}t.spawnShockwave({x:0,y:.4,z:0,startRadius:1.2,maxRadius:19.5,durationSec:.85,style:"DAWNBREAKER"}),i.triggerShieldRipple(da.set(0,1,0),1.6)}requestCoherenceImpulse(){if(this.coherenceState.charge01<.5)return!1;this.pendingCoherencePulse=!0,this.pendingCoherencePulseIsAuto=!1;const e=Z.getState();return e.heliosPrologueStage!=="NONE"&&e.recordHeliosSkillBit(wi.COHERENCE),!0}forceCoherenceReady(){this.coherenceState.charge01=1}stepNightCombat(e){const{dt:t,elapsedSec:i,state:s,enemies:a,pendingCount:o}=e;let r=0,n=0,h=0;this.parryWindowSec>0&&(this.parryWindowSec=Math.max(0,this.parryWindowSec-t)),this.skillOrSnapWindowSec>0&&(this.skillOrSnapWindowSec=Math.max(0,this.skillOrSnapWindowSec-t));const l=_h(s.islandsMap);if(this.geyserSpawnTimer>0&&(this.geyserSpawnTimer-=t,this.geyserSpawnTimer<=0&&this.activeGeysers.length===0)){const k=dt((s.runSeed^s.wave*48271)+this.nextGeyserId>>>0);this.activeGeysers.push(lr(this.nextGeyserId++,k,l)),$.playPrismChime(3,!1,this.activeGeysers[0].x)}if(this.secondGeyserSpawnTimer>0&&(this.secondGeyserSpawnTimer-=t,this.secondGeyserSpawnTimer<=0))if(this.activeGeysers.some(b=>b.active))this.secondGeyserSpawnTimer=1.2;else{this.activeGeysers.length=0;const b=dt((s.runSeed^s.wave*73939)+this.nextGeyserId>>>0);this.activeGeysers.push(lr(this.nextGeyserId++,b,l)),$.playPrismChime(3,!1,this.activeGeysers[0].x)}const c=this.activeGeysers.length>0&&this.activeGeysers[0].active?this.activeGeysers[0]:null;if(s.heliosPrologueStage==="NONE"){if(this.totemSpawnTimer>0&&(this.totemSpawnTimer-=t,this.totemSpawnTimer<=0)){const k=dt((s.runSeed^s.wave*91823)+this.nextSeaEventId>>>0),b=Rh(this.nextSeaEventId++,k,l,s.modulesMap);this.activeSeaEvents.push(b),$.playBossTelegraph(b.x),s.pushToast(xs.t("hud.seaEvents.totemSpawnToast"),"#e879f9"),$.playRadioCueIfIdle("comms_totem_spawn_0",78,{oncePerRun:!0})}if(this.brigSpawnTimer>0){const k=this.hasCustomBrigSchedule&&o===0&&a.length===0?t*3.5:t;if(this.brigSpawnTimer-=k,this.brigSpawnTimer<=0){const b=dt((s.runSeed^s.wave*63197)+this.nextSeaEventId>>>0),D=Ph(this.nextSeaEventId++,b,e.portals,l);this.activeSeaEvents.push(D),$.playPrismChime(4,!0,D.x),s.pushToast(xs.t("hud.seaEvents.brigSpottedToast"),"#fde047"),$.playRadioCueIfIdle("comms_brig_spotted_0",78,{cooldownMs:9e4});const W=Math.atan2(D.z,D.x);for(let ie=0;ie<3;ie++){const oe=W+(ie-1)*.2,ye={x:Math.cos(oe)*28.5,z:Math.sin(oe)*28.5},Te=Ns(this.nextRaiderId++,ie===1?"VOID_MINNOW_SWARM":"SHARD_RAY",s.wave,1,ye,b,{ascensionLevel:s.ascensionLevel,dailyMutators:s.dailyStormSetup?.combinedMechanics??ba,seaRegionId:s.currentRegion,runMode:s.runMode,targetSeaEventId:D.id});a.push(Te)}if(this.extraBrigTimers.length>0){const ie=this.extraBrigTimers.shift();this.brigSpawnTimer=Math.max(4,ie)}}}if(this.reliquarySpawnTimer>0&&(this.reliquarySpawnTimer-=t,this.reliquarySpawnTimer<=0)){const k=dt((s.runSeed^s.wave*37159)+this.nextSeaEventId>>>0),b=Th(this.nextSeaEventId++,k,l);this.activeSeaEvents.push(b),$.playPrismChime(2,!0,b.x),s.pushToast(xs.t("hud.seaEvents.reliquarySpawnToast"),"#38bdf8"),$.playRadioCueIfIdle("comms_reliquary_spawn_0",78,{oncePerRun:!0})}}if(!this.pendingCoherencePulse&&this.coherenceState.charge01>=.995&&a.length>0&&s.heliosPrologueStage==="NONE"&&s.tutorialStep===0){this.coherenceFullHoldSec+=t;const k=s.autoGyro?.28:1.45;this.coherenceFullHoldSec>=k&&(this.pendingCoherencePulse=!0,this.pendingCoherencePulseIsAuto=!0,this.coherenceFullHoldSec=0)}else this.coherenceState.charge01<.98&&(this.coherenceFullHoldSec=0);const d=this.pendingCoherencePulse,f=this.pendingCoherencePulseIsAuto;this.pendingCoherencePulse=!1,this.pendingCoherencePulseIsAuto=!1,d&&(this.coherenceFullHoldSec=0);const v=s.ultimateActiveTimer>0,u=Ci[Eo(s.save.equippedBeamEffect)].impactBurstShape;if(s.heliosPrologueStage==="NONE")for(let k=0;k<a.length;k++){const b=a[k];this.announcedPredatorSpeciesThisWave.has(b.type)||(b.type==="BARNACLE_DREADNOUGHT"?(this.announcedPredatorSpeciesThisWave.add(b.type),$.playCreatureAccent("BARNACLE_DREADNOUGHT",b.x),s.triggerAstralComm("DREADNOUGHT_SIEGE")):(b.type==="PRISM_JELLYFISH"||b.type==="GLACIAL_NARWHAL"||b.type==="VOLTAIC_EEL")&&(this.announcedPredatorSpeciesThisWave.add(b.type),$.playCreatureAccent(b.type,b.x),s.triggerAstralComm("NEW_PREDATORS")))}const p=kh({dt:t,elapsedTime:i,enemies:a,rays:s.tracedRays,frozenDamageBonus:s.aggregatedBuildStats.frozenTargetDamageBonus,islandObstacles:l,wave:s.wave,projectiles:this.activeProjectiles,bossTelegraphs:this.activeTelegraphs,aetherGeyser:c,seaEvents:this.activeSeaEvents,lavaPools:this.activeLavaPools,coherenceState:this.coherenceState,triggerCoherencePulseNow:d,coherencePulseIsAuto:f,telemetry:this.waveTelemetry,modulesMap:s.modulesMap,islandsMap:s.islandsMap,energizedModuleIds:s.energizedModuleIds,autoGyroActive:s.autoGyro,portals:e.portals,buildStats:s.aggregatedBuildStats,ascensionLevel:s.ascensionLevel,dailyMutatorMechanics:s.dailyStormSetup?.combinedMechanics??ba,seaRegionId:s.currentRegion,runMode:s.runMode,weather:s.weather,currentGold:s.gold,parryActiveWindowSec:this.parryWindowSec,hasCounterMirrorBlueprint:s.save.unlockedBlueprints.includes("COUNTER_MIRROR"),dawnbreakerActive:v,clearHorizonFastForward:o===0&&a.length===0,snappedModuleKey:s.snappedModuleKey,lightGunboats:this.activeLightGunboats,seaPowerNodes:s.seaPowerNodes,regionalIcebergs:e.icebergColliders,regionalCalderaVents:e.calderaVentColliders,regionalAstralRings:e.astralRingColliders,enemyKillCounts:s.save.enemyKillCounts,islandSiegeEnabled:s.heliosPrologueStage==="NONE"&&s.runMode!=="ARCHITECT_TRIALS"&&s.wave>=Eh.MIN_SIEGE_WAVE&&s.islandSiegeImmunityTimer<=0,isOnboardingWave1:s.heliosPrologueStage==="NONE"&&s.runMode==="CAMPAIGN"&&s.wave===1&&s.ascensionLevel===0&&!fa(s.save)},this.sparkThrottle);if(this.latestArcs=p.arcs,this.latestSirenTethers=p.sirenTethers,e.lightningPool&&p.arcs.length>0){const k=e.qualityTier==="LOW"?2:3,b=Math.min(k,p.arcs.length);for(let D=0;D<b;D++){const W=p.arcs[D],ie=W.colorHex||"#10b981";e.lightningPool.spawnBolt(W.fromX,.96,W.fromZ,W.toX,.94,W.toZ,ie,{durationSec:.19,width:.18,jitter:.58,forks:2});const oe=W.fromX-W.toX,ye=W.fromZ-W.toZ,Te=Math.hypot(oe,ye)||1;e.vfxPool.spawnMultiLayerImpact({x:W.toX,y:.92,z:W.toZ,normalX:oe/Te,normalZ:ye/Te,colorHex:ie,burstShape:"NEBULA_SPARKS",sparkCount:e.qualityTier==="LOW"?4:7,smokeKind:"STEAM",smokeCount:0,decalKind:null,scale:.88})}}this.statusWispTimer+=t;const S=e.qualityTier==="LOW"?.52:.28;if(e.blackbodySmoke&&this.statusWispTimer>=S){this.statusWispTimer=0;let k=0;const b=e.qualityTier==="LOW"?1:2;for(let D=0;D<a.length&&k<b;D++){const W=a[(D+Math.floor(i*5))%a.length];W.hp<=0||(W.burnTimer>.15?(e.blackbodySmoke.spawnPlume({x:W.x,y:.92,z:W.z,vx:(W.vx||0)*.15,vy:1.15,vz:(W.vz||0)*.15,startScale:.42,endScale:1.15,durationSec:.68,initialHeat:.85,maxOpacity:.36,style:"FIRE_SOOT"}),k++):W.status.frozenTimer>.15&&(e.blackbodySmoke.spawnPlume({x:W.x,y:.62,z:W.z,vx:0,vy:.45,vz:0,startScale:.55,endScale:1.32,durationSec:.72,initialHeat:.55,maxOpacity:.3,style:"FROST_MIST"}),k++))}if(e.portals.length>0&&e.qualityTier!=="LOW"){const D=Math.floor(i*3.7)%e.portals.length,W=e.portals[D],ie=i*2.3+D*2.1,oe=W.hasBoss?2.55:2.25;e.blackbodySmoke.spawnPlume({x:W.x+Math.cos(ie)*oe,y:.32,z:W.z+Math.sin(ie)*oe,vx:-Math.sin(ie)*.65,vy:W.hasBoss?1.15:.78,vz:Math.cos(ie)*.65,startScale:W.hasBoss?.85:.62,endScale:W.hasBoss?2.15:1.55,durationSec:1.05,initialHeat:W.isFlankBreach?.88:.48,maxOpacity:W.hasBoss?.34:.24,style:W.hasBoss?"DAWN_STORM":W.isFlankBreach?"FIRE_SOOT":"FROST_MIST"}),Math.floor(i*3.7)%3===0&&e.spawnOceanRipple?.(W.x,W.z,W.hasBoss?"#c084fc":W.isFlankBreach?"#fb7185":"#38bdf8",W.hasBoss?.72:.48,15)}}if(d){const k=Math.cos(s.beaconAngleRad),b=Math.sin(s.beaconAngleRad);e.kinesthetics.triggerEmitterRecoil(k,b,1.45),e.kinesthetics.triggerDirectionalShake(-k,-b,.42,.08),e.abilityVfxSuite.triggerCoherenceSurge(s.tracedRays,s.modulesMap,s.energizedModuleIds,s.beaconAngleRad),$.playCoherenceSurge(0)}for(let k=0;k<this.activeTelegraphs.length;k++){const b=this.activeTelegraphs[k];this.knownTelegraphIds.has(b.id)||(this.knownTelegraphIds.add(b.id),$.playBossTelegraph(b.originX))}if(this.trailEmitTimer+=t,this.trailEmitTimer>=.045){const k=this.trailEmitTimer;this.trailEmitTimer=0,this.fireshipWakeTick=(this.fireshipWakeTick+1)%5;for(let b=0;b<this.activeProjectiles.length;b++){const D=this.activeProjectiles[b];if(D.kind==="SPECTRAL_FIRESHIP"){const W=Math.max(.1,Math.hypot(D.vx,D.vz)),ie=D.vx/W,oe=D.vz/W,ye=-oe,Te=ie,ke=D.x-ie*.66,Ae=D.z-oe*.66,Ce=Math.max(.28,W*k*1.45),Ft=.026;e.vfxPool.spawnProjectileTrailSegment(ke-ie*Ce-ye*.19,Ft,Ae-oe*Ce-Te*.19,ke-ye*.06,Ft,Ae-Te*.06,"#bae6fd",.12,.34),e.vfxPool.spawnProjectileTrailSegment(ke-ie*Ce+ye*.19,Ft,Ae-oe*Ce+Te*.19,ke+ye*.06,Ft,Ae+Te*.06,"#bae6fd",.12,.34),this.fireshipWakeTick===0&&e.spawnOceanRipple?.(ke,Ae,"#7dd3fc",.28,8)}else if(D.kind==="ABYSSAL_TORPEDO"){const W=Math.max(.32,Math.hypot(D.vx,D.vz)*k*1.85),ie=Math.max(.1,Math.hypot(D.vx,D.vz)),oe=D.vx/ie,ye=D.vz/ie;e.vfxPool.spawnProjectileTrailSegment(D.x-oe*W,.18,D.z-ye*W,D.x-oe*.18,.18,D.z-ye*.18,D.isParried?"#fde047":"#fb7185",.22,.3)}else D.kind==="BOSS_METEOR"&&e.vfxPool.spawnProjectileTrailSegment(D.x-D.vx*k*1.95,1.06,D.z-D.vz*k*1.95,D.x,1.06,D.z,D.isParried?"#fde047":D.colorHex,.3,.32)}}(p.floatingHits.length>0||p.reactions.length>0||p.parryEvents.length>0||p.phaseShifts.length>0)&&window.__emitCombatFloatingEvents?.({floatingHits:p.floatingHits,reactions:p.reactions,parryEvents:p.parryEvents,phaseShifts:p.phaseShifts});for(const[k,b]of this.beamContactExpiryByEnemyId)i>b&&this.beamContactExpiryByEnemyId.delete(k);this.lastElapsedCombatSec=i,this.recentKillStreak>0&&i-this.lastKillAtSec>ua&&(this.recentKillStreak=0);let M=0;for(let k=0;k<p.floatingHits.length;k++){const b=p.floatingHits[k];e.kinesthetics.triggerEnemyHit(b.enemyId,b.dirX,b.dirZ,b.isCrit),(b.isCrit||b.isFlankingHit)&&(M++,b.isFlankingHit&&this.waveBackstabHits++)}if(p.floatingHits.length>0){const k=p.floatingHits[0],b=!this.beamContactExpiryByEnemyId.has(k.enemyId);for(let D=0;D<p.floatingHits.length;D++)this.beamContactExpiryByEnemyId.set(p.floatingHits[D].enemyId,i+.45);if((k.isCrit||b||i-this.lastBeamLockAccentSec>=.18)&&p.deaths.length===0){this.lastBeamLockAccentSec=i;const D=k.damageType==="THERMAL"||k.damageType==="CRYO"||k.damageType==="ELECTRIC"||k.damageType==="VOID_PURE"?k.damageType:"SOLAR",W=1+Math.min(.16,this.coherenceState.charge01*.08+Math.min(16,this.recentKillStreak)*.005);$.playHit(k.isCrit,k.x,D,W)}}M>0&&s.advanceMicroTaskProgress("ARMOR_CRIT_HITS",M);for(let k=0;k<p.sparks.length;k++){const b=p.sparks[k];let D=b.normalX??0,W=b.normalZ??0;const ie=Math.hypot(D,W);if(ie>.01)D/=ie,W/=ie;else{const Ce=Math.hypot(b.x,b.z);D=Ce>.01?-b.x/Ce:1,W=Ce>.01?-b.z/Ce:0}const oe=b.elementTag,ye=oe==="CRYO"||b.colorHex==="#38bdf8"||b.colorHex==="#22d3ee"||b.colorHex==="#06b6d4"?"FROST_MIST":oe==="THERMAL"||b.isCritResonance?"EMBER_SMOKE":"STEAM",Te=oe==="THERMAL"?"DRAGON_SPIRAL":oe==="CRYO"?"AURORA_CURTAIN":oe==="ELECTRIC"?"NEBULA_SPARKS":oe==="VOID"?"VOID_IMPLOSION":u,ke=oe==="THERMAL"?"#ff5a26":oe==="CRYO"?"#38bdf8":oe==="ELECTRIC"?"#10b981":oe==="VOID"?"#d946ef":b.isCritResonance?"#fde047":b.colorHex,Ae=e.qualityTier==="LOW";e.vfxPool.spawnMultiLayerImpact({x:b.x,y:.9,z:b.z,normalX:D,normalZ:W,colorHex:ke,burstShape:Te,sparkCount:Ae?b.isCritResonance?7:5:b.isCritResonance?14:9,smokeKind:ye,smokeCount:Ae?b.isCritResonance?1:0:b.isCritResonance?2:1,decalKind:null,scale:b.isCritResonance?1.24:.96}),b.isCritResonance&&i-this.lastBurstLightSec>=(s.heliosPrologueStage!=="NONE"?.45:.16)&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(b.x,b.z,b.colorHex,4.8,s.heliosPrologueStage!=="NONE"?.48:.78,.22))}const g=s.heliosPrologueStage!=="NONE";for(let k=0;k<p.reactions.length;k++){const b=p.reactions[k];e.vfxPool.spawnElementalReactionVfx(b.reactionId,b.x,.95,b.z);const D=e.qualityTier==="LOW",W=b.reactionId==="PLASMA_DETONATION"?"#e879f9":b.reactionId==="SUPERCONDUCT"?"#38bdf8":b.reactionId==="THERMAL_SHOCK"?"#fb7185":"#a78bfa";if(e.spawnOceanRipple?.(b.x,b.z,W,g?.85:1.12,17),i-this.lastBurstLightSec>=(g?.42:.16)&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(b.x,b.z,W,g?9.5:12,g?.72:1.28,g?.48:.68)),b.reactionId==="PLASMA_DETONATION")e.dissolvePool.spawn3dBurst({kind:"PLASMA_ARCANE_PILLAR",x:b.x,y:.16,z:b.z,scale:g?1.25:1.58,durationSec:.58}),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#c084fc",D||g?4:8),e.blackbodySmoke?.spawnRingBurst(b.x,.72,b.z,D||g?3:5,.85,4,"PLASMA_SOOT",{startScale:.88,endScale:2.45,durationSec:.95,initialHeat:.95,maxOpacity:.54,upwardSpeed:1.15}),!g&&i-this.lastRefractionWaveSec>=.35&&(this.lastRefractionWaveSec=i,e.refractionEffect?.triggerWave(b.x,.9,b.z,{maxRadius:.42,durationSec:.4,amplitude:.016,ringWidth:.065,tintHex:"#c084fc"}));else if(b.reactionId==="SUPERCONDUCT"){if(e.dissolvePool.spawn3dBurst({kind:"CRYO_SPIRE_CLUSTER",x:b.x,y:.16,z:b.z,scale:1.52,accentHex:"#38bdf8",durationSec:.64}),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#7dd3fc",D?4:8),e.lightningPool){let ie=0;for(let oe=0;oe<a.length&&ie<(D?2:3);oe++){const ye=a[oe];if(ye.hp<=0)continue;const Te=Math.hypot(ye.x-b.x,ye.z-b.z);Te>.65&&Te<=7.2&&(e.lightningPool.spawnBolt(b.x,1.05,b.z,ye.x,.95,ye.z,"#38bdf8",{durationSec:.2,width:.16,jitter:.62,forks:1}),ie++)}ie===0&&e.lightningPool.spawnBolt(b.x,3.4,b.z,b.x,.4,b.z,"#38bdf8",{durationSec:.2,width:.17,jitter:.58,forks:2})}}else b.reactionId==="THERMAL_SHOCK"?(e.dissolvePool.spawn3dBurst({kind:"THERMAL_STEAM_PLUME",x:b.x,y:.16,z:b.z,scale:1.64,durationSec:.56}),e.dissolvePool.spawn3dBurst({kind:"CRYO_SPIRE_CLUSTER",x:b.x,y:.14,z:b.z,scale:1.12,accentHex:"#7dd3fc",durationSec:.4}),e.blackbodySmoke?.spawnRingBurst(b.x,.72,b.z,D?3:5,.65,3.4,"STEAM_GEYSER",{startScale:.85,endScale:2.45,durationSec:.98,initialHeat:.9,maxOpacity:.52,upwardSpeed:1.75}),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#7dd3fc",D?5:9)):b.reactionId==="GRAVITY_COLLAPSE"&&(e.dissolvePool.spawn3dBurst({kind:"VOID_COLLAPSE_FUNNEL",x:b.x,y:.18,z:b.z,scale:1.68,durationSec:.6}),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#c084fc",D?4:7),e.blackbodySmoke?.spawnPlume({x:b.x,y:.88,z:b.z,vx:0,vy:.25,vz:0,startScale:1.75,endScale:.68,durationSec:.78,initialHeat:.92,maxOpacity:.64,style:"PLASMA_SOOT"}),e.refractionEffect?.triggerWave(b.x,.9,b.z,{maxRadius:.34,durationSec:.36,amplitude:.019,ringWidth:.058,tintHex:"#a78bfa"}));$.playElementalReaction(b.x),this.triggeredReactions.includes(b.reactionId)||this.triggeredReactions.push(b.reactionId)}p.reactions.length>0&&(s.advanceWaveBountyProgress("ELEMENTAL_REACTIONS",p.reactions.length),s.advanceMicroTaskProgress("ELEMENTAL_REACTIONS",p.reactions.length),i-this.lastReactionUltChargeAtSec>=.5&&(this.lastReactionUltChargeAtSec=i,s.addUltimateCharge("ELEMENTAL_REACTION",1)));for(let k=0;k<p.parryEvents.length;k++){const b=p.parryEvents[k];b.kind==="PERFECT_PARRY"?($.playParry(b.x),$.playComboChime(void 0,b.x),s.triggerAstralComm("PARRY_SUCCESS"),e.hexShield.triggerShieldRipple(da.set(b.x,.35,b.z),1.35),e.shockwavePool.spawnShockwave({x:b.x,y:.85,z:b.z,startRadius:.5,maxRadius:7.5,durationSec:.48,style:"PARRY_DEFLECT"}),e.spawnOceanRipple?.(b.x,b.z,"#38bdf8",1.15,18),e.kinesthetics.triggerHitStop(28,.16)):b.kind==="TORPEDO_DETONATED"?($.playTorpedoDetonation(b.x),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#fb7185",12),e.shockwavePool.spawnShockwave({x:b.x,y:.35,z:b.z,startRadius:.5,maxRadius:4.8,durationSec:.45,style:"SOLAR_SUPERNOVA"}),e.spawnOceanRipple?.(b.x,b.z,"#fb7185",.88,15)):b.kind==="AERIAL_SHATTER"?($.playAerialShatter(b.x),e.shardPhysics.spawnWaterSplash(b.x,b.z,"#38bdf8",1.45),e.shockwavePool.spawnShockwave({x:b.x,y:.45,z:b.z,startRadius:.4,maxRadius:3.6,durationSec:.38,style:"CRYO_SHATTER"}),e.spawnOceanRipple?.(b.x,b.z,"#38bdf8",.72,14)):b.kind==="BEAM_CLASH_WON"?($.playBeamClashWin(b.x),s.triggerAstralComm("BEAM_CLASH_WIN"),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#fde047",18),e.shockwavePool.spawnShockwave({x:b.x,y:1,z:b.z,startRadius:.8,maxRadius:11.5,durationSec:.65,style:"DAWNBREAKER"}),e.spawnOceanRipple?.(b.x,b.z,"#fde047",1.45,22),e.kinesthetics.triggerHitStop(36,.22)):b.kind==="AEGIS_INTERCEPT"?($.playAegisIntercept(b.x),e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#38bdf8",7)):b.kind==="MIST_EVAPORATED"||b.kind==="SIREN_CHORD_INTERRUPTED"?$.playComboChime(void 0,b.x):b.kind==="BOSS_CAST_INTERRUPTED"?$.playParry(b.x):$.playCoin(!0,b.x)}if(p.aegisDomeActivated&&s.triggerAstralComm("AEGIS_DOME_ACTIVE"),p.photonWallTriggered&&s.triggerAstralComm("PHOTON_WALL_LINKED"),p.disruptedPrismKeys.length>0&&$.playRotateTick(0),p.parryEvents.length>0){s.advanceWaveBountyProgress("PROJECTILES_INTERCEPTED",p.parryEvents.length),s.advanceMicroTaskProgress("PROJECTILES_INTERCEPTED",p.parryEvents.length);let k=0;for(let b=0;b<p.parryEvents.length;b++){const D=p.parryEvents[b].kind;D==="PERFECT_PARRY"?k+=1:D==="BEAM_CLASH_WON"?k+=1.5:D==="TORPEDO_DETONATED"||D==="BOSS_CAST_INTERRUPTED"?k+=.6:D==="LASER_VAPORIZE"?k+=.35:D==="AEGIS_INTERCEPT"&&(k+=.15)}k>0&&s.addUltimateCharge("PROJECTILE_INTERCEPTED",k)}if(p.focusSurgedPrismKeys.length>0)for(let k=0;k<p.focusSurgedPrismKeys.length;k++){const b=p.focusSurgedPrismKeys[k];e.kinesthetics.triggerPrismSnap(b,"CRIT_IMPULSE");const D=s.modulesMap.get(b);D&&k===0&&(de(D.q,D.r,Ht),$.playRotateTick(Ht.x))}if(p.overheatedPrismKeys.length>0)for(let k=0;k<p.overheatedPrismKeys.length;k++){const b=s.modulesMap.get(p.overheatedPrismKeys[k]);b&&(de(b.q,b.r,Ht),e.shockwavePool.spawnShockwave({x:Ht.x,y:.9,z:Ht.z,startRadius:.55,maxRadius:4.8,durationSec:.52,style:"SOLAR_SUPERNOVA"}),e.vfxPool.spawnMultiLayerImpact({x:Ht.x,y:1.25,z:Ht.z,colorHex:"#fb7185",burstShape:"RADIAL_STAR",sparkCount:10,smokeKind:"STEAM",smokeCount:4,decalKind:null,scale:1.25}),$.playSkill(0,Ht.x))}if(p.seaEventOutcomes.length>0)for(let k=0;k<p.seaEventOutcomes.length;k++){const b=p.seaEventOutcomes[k];b.outcome==="BRIG_RESCUED"?(e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#fde047",16),e.shockwavePool.spawnShockwave({x:b.x,y:.45,z:b.z,startRadius:.6,maxRadius:7.5,durationSec:.75,style:"DAWNBREAKER"}),$.playVictoryFanfare(),s.grantSeaEventOutcomeReward("BRIG_RESCUED"),s.pushToast(xs.t("hud.seaEvents.brigRescuedToast"),"#fde047"),$.playRadioCueIfIdle("comms_brig_rescued_0",78,{oncePerRun:!0})):b.outcome==="BRIG_SUNK"?(e.shardPhysics.spawnWaterSplash(b.x,b.z,"#94a3b8",2.2),$.playHit(!1,b.x),s.pushToast(xs.t("hud.seaEvents.brigSunkToast"),"#94a3b8")):b.outcome==="TOTEM_SHATTERED"?(e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#e879f9",22),e.shockwavePool.spawnShockwave({x:b.x,y:.7,z:b.z,startRadius:.9,maxRadius:9.2,durationSec:.78,style:"CRYO_SHATTER"}),$.playComboChime(void 0,b.x),s.pushToast(xs.t("hud.seaEvents.totemShatteredToast"),"#e879f9")):b.outcome==="RELIQUARY_CLAIMED"&&(e.shardPhysics.spawnCrystalBurst(b.x,b.z,"#38bdf8",18),e.shockwavePool.spawnShockwave({x:b.x,y:.5,z:b.z,startRadius:.7,maxRadius:8,durationSec:.7,style:"DAWNBREAKER"}),$.playPrismChime(4,!0,b.x),s.grantSeaEventOutcomeReward("RELIQUARY_CLAIMED"),s.pushToast(xs.t("hud.seaEvents.reliquaryClaimedToast"),"#38bdf8"))}p.geyserDetonatedThisTick&&c&&(e.shockwavePool.spawnShockwave({x:c.x,y:.35,z:c.z,startRadius:.8,maxRadius:8.2,durationSec:.62,style:"CRYO_SHATTER"}),e.spawnOceanRipple?.(c.x,c.z,"#38bdf8",1.42,20),e.kinesthetics.triggerHitStop(28,.16),e.kinesthetics.triggerDirectionalShake(-c.x,-c.z,.42,.1),$.playGeyserBlast(c.x),s.triggerAstralComm("GEYSER_DETONATED"),s.advanceMicroTaskProgress("GEYSERS_DETONATED",1));for(let k=0;k<p.phaseShifts.length;k++){const b=p.phaseShifts[k];e.atmosphere.setBossPhase2SkyTint(b.skyTintHex),$.setBossPhase2(!0),e.shardPhysics.spawnCrystalBurst(b.x,b.z,b.skyTintHex,b.shardBurstCount),e.shockwavePool.spawnShockwave({x:b.x,y:.9,z:b.z,startRadius:1.2,maxRadius:18,durationSec:.9,style:"BOSS_ROAR"}),n=1.2,h=1.4,r=Math.max(r,.0075),s.addUltimateCharge("BOSS_PHASE_OR_PYLON",1)}if(p.beaconDamageTaken>0){e.hexShield.triggerShieldRipple(da.set(p.directionalShakeX||1,.28,p.directionalShakeZ||0),1.25),g||e.kinesthetics.triggerDirectionalShake(p.directionalShakeX||0,p.directionalShakeZ||1,.58,.14);const k=p.beaconHitWorldX,b=p.beaconHitWorldZ;if(e.shockwavePool.spawnShockwave({x:k,y:.46,z:b,startRadius:.35,maxRadius:2.65,durationSec:.38,style:"BOSS_ROAR"}),e.shardPhysics.spawnWaterSplash(k,b,"#fb7185",1.35),i-this.lastBeaconHitSfxSec>=.24){this.lastBeaconHitSfxSec=i;const D=p.beaconDamageTaken>s.beaconShield+.05,ie=Math.max(0,s.beaconHp-Math.max(0,p.beaconDamageTaken-s.beaconShield))<=s.beaconMaxHp*.32;$.playBeaconHullImpact(D,ie,k)}g||(r=Math.max(r,.0055))}else!g&&p.directionalShakeStrength>.05&&e.kinesthetics.triggerDirectionalShake(p.directionalShakeX,p.directionalShakeZ,p.directionalShakeStrength,.08);!g&&p.hitStopRequestedMs>0&&(p.phaseShifts.length>0||i-this.lastRoutineHitStopSec>=1.35)&&(this.lastRoutineHitStopSec=i,e.kinesthetics.triggerHitStop(p.hitStopRequestedMs,.2,p.phaseShifts.length>0));let x=p.bonusGoldGained,y=p.bonusShardsGained,_=0,A=0,C=0,w=0,R=0,I=0;const T=[];for(let k=0;k<p.deaths.length;k++){const b=p.deaths[k];x+=b.gold,y+=b.shards,_+=b.score,T.push(b.type);const D=$u(b.colorHex,s),W=D==="CRYO"||D==="THERMAL"||D==="ELECTRIC"||D==="VOID_PURE"?D:"SOLAR";if($.playEnemyShatter(b.isBoss,b.x,b.isElite,W),i-this.lastKillAtSec<=ua?this.recentKillStreak+=1:this.recentKillStreak=1,this.lastKillAtSec=i,s.runMode!=="ARCHITECT_TRIALS"&&this.streakMilestonesClaimedThisWave<Ju&&(this.recentKillStreak===5||this.recentKillStreak===12||this.recentKillStreak===20||this.recentKillStreak>=30&&(this.recentKillStreak-30)%15===0)){this.streakMilestonesClaimedThisWave+=1;const ke=this.recentKillStreak>=30?4:this.recentKillStreak>=20?3:this.recentKillStreak>=12?2:1,Ae=ke===4?9:ke===3?7:ke===2?5:3,Ce=ke===4?300:ke===3?220:ke===2?140:75;y+=Ae,_+=Ce,$.playComboChime(Math.min(7,3+ke),b.x),window.__emitCombatFloatingEvents?.({kind:"STREAK",streak:this.recentKillStreak,tier:ke,x:b.x,y:2.25,z:b.z,shardsGranted:Ae})}else this.recentKillStreak>=2&&k===p.deaths.length-1&&$.playComboChime(Math.min(7,this.recentKillStreak-2),b.x);const oe=e.qualityTier==="LOW",ye=D==="CRYO"?"#7dd3fc":D==="THERMAL"?"#fb923c":D==="ELECTRIC"?"#34d399":D==="VOID_PURE"?"#c084fc":"#fde68a";if(e.shardPhysics.spawnCrystalBurst(b.x,b.z,ye,b.isBoss?10:b.isElite?8:oe?4:6),e.shardPhysics.spawnWaterSplash(b.x,b.z,"#e0f2fe",b.isBoss?1.85:b.isElite?1.15:.78),e.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:b.x,y:.14,z:b.z,scale:b.isBoss?2.15:b.isElite?1.38:.92,accentHex:ye,durationSec:b.isBoss?.56:.42}),D==="CRYO"&&e.dissolvePool.spawn3dBurst({kind:"CRYO_SPIRE_CLUSTER",x:b.x,y:.15,z:b.z,scale:b.isBoss?1.95:b.isElite?1.35:.95,accentHex:"#38bdf8",durationSec:.5}),e.spawnOceanRipple?.(b.x,b.z,D==="SOLAR"?"#7dd3fc":ye,b.isBoss?1.35:b.isElite?.82:.4,b.isBoss?19:b.isElite?14:11),e.vfxPool.spawnMultiLayerImpact({x:b.x,y:b.isBoss?.82:.52,z:b.z,colorHex:ye,burstShape:u,sparkCount:b.isBoss?14:b.isElite?9:oe?4:6,smokeKind:D==="CRYO"?"FROST_MIST":"STEAM",smokeCount:b.isBoss?3:b.isElite?2:1,decalKind:null,scale:b.isBoss?.96:b.isElite?.68:.48}),!b.isBoss&&!b.isElite&&(D==="CRYO"&&e.shockwavePool.spawnShockwave({x:b.x,y:.36,z:b.z,startRadius:.24,maxRadius:1.85,durationSec:.28,style:"CRYO_SHATTER"}),!g&&i-this.lastBurstLightSec>=.14&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(b.x,b.z,ye,5.2,.58,.26))),b.killRayDepth>=1&&R++,b.killRayDepth>=2&&w++,b.isElite&&(C++,this.waveElitesSlain++,!b.isBoss&&(g||(i-this.lastRoutineHitStopSec>=1.35&&(this.lastRoutineHitStopSec=i,e.kinesthetics.triggerHitStop(26,.15)),e.kinesthetics.triggerDirectionalShake(-b.x,-b.z,.34,.09),e.kinesthetics.triggerFovPunch(1.4,.07,.3),i-this.lastRefractionWaveSec>=.35&&(this.lastRefractionWaveSec=i,e.refractionEffect?.triggerWave(b.x,.82,b.z,{maxRadius:.44,durationSec:.42,amplitude:.016,ringWidth:.068,tintHex:ye}))),e.blackbodySmoke?.spawnRingBurst(b.x,.58,b.z,oe?3:4,.65,3,D==="CRYO"?"FROST_MIST":D==="VOID_PURE"?"PLASMA_SOOT":"FIRE_SOOT",{startScale:.7,endScale:1.62,durationSec:.66,initialHeat:.88,maxOpacity:.34,upwardSpeed:.95}),i-this.lastBurstLightSec>=(g?.42:.16)&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(b.x,b.z,ye,g?8.5:11,g?.68:1.12,.52)),e.lightningPool)))for(let ke=0;ke<(oe?2:3);ke++){const Ae=ke/3*Math.PI*2+i;e.lightningPool.spawnBolt(b.x,1.15,b.z,b.x+Math.cos(Ae)*2.9,.3,b.z+Math.sin(Ae)*2.9,ye,{durationSec:.2,width:.15,jitter:.58,forks:1})}if((b.role==="ARTILLERY"||b.role==="SUPPORT"||b.isElite||b.isBoss)&&I++,b.isBoss){if(A++,this.waveBossesSlain++,e.kinesthetics.triggerBossKillHitStop(),e.kinesthetics.triggerFinalKillSlowMo(.55,.32),e.kinesthetics.triggerFovPunch(2.6,.12,.58),e.kinesthetics.triggerDirectionalShake(-b.x,-b.z,.78,.2),e.shockwavePool.spawnShockwave({x:b.x,y:.75,z:b.z,startRadius:.9,maxRadius:16.5,durationSec:.88,style:"BOSS_ROAR"}),e.blackbodySmoke?.spawnRingBurst(b.x,.78,b.z,oe?5:8,1.1,4.8,D==="VOID_PURE"?"PLASMA_SOOT":"FIRE_SOOT",{startScale:1,endScale:2.5,durationSec:1.02,initialHeat:.92,maxOpacity:.42,upwardSpeed:1.25}),e.refractionEffect?.triggerWave(b.x,1,b.z,{maxRadius:.88,durationSec:.68,amplitude:.032,ringWidth:.095,tintHex:"#fde68a"}),e.refractionEffect?.triggerImpactFlash(.22,.1,"#fde68a"),e.spawnOceanBurstLight?.(b.x,b.z,"#fde68a",18,1.48,1.1),e.lightningPool){const ke=oe?3:5;for(let Ae=0;Ae<ke;Ae++){const Ce=Ae/ke*Math.PI*2+i*.5;e.lightningPool.spawnBolt(b.x,3.8,b.z,b.x+Math.cos(Ce)*5.2,.32,b.z+Math.sin(Ce)*5.2,Ae%2===0?"#fde68a":"#c084fc",{durationSec:.26,width:.18,jitter:.75,forks:2})}}n=1,h=1.3,r=Math.max(r,.0012)}const Te=s.crimsonMutationStacks?.CHAIN_SUPERNOVA??0;if(Te>0){e.shockwavePool.spawnShockwave({x:b.x,y:.45,z:b.z,startRadius:.5,maxRadius:4.4,durationSec:.42,style:"SOLAR_SUPERNOVA"});const ke=Math.max(46*Te,Math.round(s.aggregatedBuildStats.baseBeaconDps*.55*Te*(1+(s.crimsonGlobalDamageBonus??0))));for(let Ae=0;Ae<a.length;Ae++){const Ce=a[Ae];if(Ce.hp<=0)continue;Math.hypot(Ce.x-b.x,Ce.z-b.z)<=4.4&&(va(Ce,ke,1),ga(Ce.status,{damageTypes:["THERMAL"],dt:.1,isBoss:Ce.isBoss,instantHeatAdd:35,dotDps:18}))}}}if(p.deaths.length>0&&o===0&&a.length===0&&A===0&&s.runMode!=="CRIMSON_ECLIPSE"){const k=p.deaths[p.deaths.length-1];e.kinesthetics.triggerFinalKillSlowMo(.42,.34),e.spawnOceanRipple?.(k.x,k.z,"#fde047",1.38,20),e.shockwavePool.spawnShockwave({x:k.x,y:.65,z:k.z,startRadius:.5,maxRadius:11.5,durationSec:.62,style:"DAWNBREAKER"}),r=Math.max(r,.0052)}if(w>0&&s.advanceWaveBountyProgress("DEEP_REFRACTION_KILLS",w),R>0&&s.advanceMicroTaskProgress("REFRACTED_BEAM_KILLS",R),I>0&&s.advanceMicroTaskProgress("PRIORITY_TARGETS_SLAIN",I),p.deaths.length>0&&(this.skillOrSnapWindowSec>0||v)&&s.advanceMicroTaskProgress("SKILL_OR_SNAP_KILLS",p.deaths.length),C>0&&s.addUltimateCharge("ELITE_ENEMY_KILL",C),this.coherenceState.lockActiveThisFrame&&a.length>0){s.addUltimateCharge(s.energizedModuleIds.length>0?"REFRACTED_BEAM_CONTACT":"DIRECT_BEAM_CONTACT",t);const k=Math.floor(this.coherenceState.totalFocusedSecThisWave);k>this.coherenceWholeSecondsReported&&(s.advanceMicroTaskProgress("COHERENCE_FOCUS_SECONDS",k-this.coherenceWholeSecondsReported),this.coherenceWholeSecondsReported=k)}if(p.skillCooldownRefundSec>0){const k=Z.getState().skillCooldowns;Z.setState({skillCooldowns:{SOLAR_SUPERNOVA:Math.max(0,k.SOLAR_SUPERNOVA-p.skillCooldownRefundSec),STORM_SURGE:Math.max(0,k.STORM_SURGE-p.skillCooldownRefundSec),PRISM_OVERDRIVE:Math.max(0,k.PRISM_OVERDRIVE-p.skillCooldownRefundSec)}})}let E=26,P=null;for(let k=0;k<a.length;k++){const b=a[k],D=Math.hypot(b.x,b.z);D<E&&(E=D),b.isBoss&&!P&&(P={hp:Math.max(0,Math.ceil(b.hp)),maxHp:b.maxHp})}const B=Math.max(0,Math.min(1,(20-E)/16)),H=1-Math.max(0,Math.min(1,s.beaconHp/Math.max(1,s.beaconMaxHp)));$.setCombatTension(Math.min(1,.18+B*.55+Math.min(.25,a.length*.02)+H*.25)),p.aegisShieldGenerated>0&&(this.aegisShieldAccum+=p.aegisShieldGenerated);const L=Math.floor(this.aegisShieldAccum);if(L>=1&&(this.aegisShieldAccum-=L),p.beaconHullHealed>0){const k=Z.getState();k.beaconHp>0&&k.beaconHp<k.beaconMaxHp&&Z.setState({beaconHp:Math.min(k.beaconMaxHp,k.beaconHp+p.beaconHullHealed)})}if(p.islandDeltaEvents.length>0){const k=Z.getState().applyIslandCombatDeltas(p.islandDeltaEvents);for(let b=0;b<k.newlyRuinedKeys.length;b++){const D=k.newlyRuinedKeys[b],W=p.islandDeltaEvents.find(ie=>ie.hexKey===D);W&&(e.spawnOceanRipple?.(W.x,W.z,"#fb7185",1.45,18),e.vfxPool.spawnMultiLayerImpact({x:W.x,y:.72,z:W.z,colorHex:"#fb7185",burstShape:"RADIAL_STAR",sparkCount:18,smokeKind:"EMBER_SMOKE",smokeCount:4,decalKind:null,scale:1.32}),e.kinesthetics.triggerDirectionalShake(-W.x,-W.z,.45,.11))}for(let b=0;b<k.newlyRestoredKeys.length;b++){const D=k.newlyRestoredKeys[b],W=p.islandDeltaEvents.find(ie=>ie.hexKey===D);W&&(e.spawnOceanRipple?.(W.x,W.z,"#fde047",1.35,16),e.vfxPool.spawnMultiLayerImpact({x:W.x,y:.85,z:W.z,colorHex:"#fde047",burstShape:"RADIAL_STAR",sparkCount:16,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1.18}))}}const F=a.length;if(p.beaconDamageTaken>0||L>=1||p.deaths.length>0||x>0||y>0||F!==s.enemiesAlive||o!==s.enemiesPending||!!P!=!!s.bossHud||P&&s.bossHud&&Math.abs(P.hp-s.bossHud.hp)>=1){const k=Z.getState().beaconHp,b=Z.getState().applyCombatOutcome({beaconDamage:p.beaconDamageTaken,aegisShieldGained:L,goldGained:x,shardsGained:y,scoreGained:_,enemiesSlainCount:p.deaths.length,elitesSlainCount:C,bossesSlainCount:A,slainTypes:T,aliveCount:F,pendingCount:o,bossInfo:P}),D=Math.max(0,k-Z.getState().beaconHp);if(D>0&&(this.actualHullDamageTakenThisWave+=D),b){Ih(this.activeProjectiles,8.2);for(let W=0;W<a.length;W++){const ie=a[W];if(ie.hp<=0||ie.isAbyssalPylon)continue;const oe=Math.hypot(ie.x,ie.z);oe<=9.6&&oe>.01&&go(ie,ie.x/oe*10.5,ie.z/oe*10.5,1.35)}e.shockwavePool.spawnShockwave({x:0,y:.45,z:0,startRadius:1,maxRadius:11.8,durationSec:.65,style:"PARRY_DEFLECT"}),e.hexShield.triggerShieldRipple(da.set(0,1,0),1.55),n=Math.max(n,1.1),h=Math.max(h,1.25),$.playReactiveAegisNova(),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"REACTIVE_AEGIS_NOVA",x:0,y:2.1,z:0,colorHex:"#38bdf8"})}}let O=!1,q=!1;for(let k=0;k<this.activeSeaEvents.length;k++){const b=this.activeSeaEvents[k];b.active&&(b.kind==="SURVIVOR_BRIG_ESCORT"?O=!0:b.kind==="SUNKEN_RELIQUARY_BUOY"&&(b.focusProgressSec>.08||b.beingBeamedThisFrame)&&(q=!0))}const re=this.hasCustomBrigSchedule&&(this.brigSpawnTimer>0||this.extraBrigTimers.length>0),he=Z.getState(),X=he.heliosPrologueStage==="NONE"&&o===0&&F===0&&!O&&!q&&!re&&he.phase==="NIGHT_SIEGE";return X?this.flushWaveTelemetryToStore(he,!0):(he.phase==="GAME_OVER"||he.phase==="SECOND_CHANCE_REVIVE")&&this.flushWaveTelemetryToStore(he,!1),{chromaticBoost:r,oceanShockwaveRadius:n,oceanShockwaveIntensity:h,waveVictoryReady:X}}flushWaveTelemetryToStore(e,t){if(t){if(this.telemetryWaveCompletedFlushed)return;const i=this.telemetryFlushedThisWave;if(this.telemetryWaveCompletedFlushed=!0,this.telemetryFlushedThisWave=!0,i){e.recordCombatTelemetryAndCheckTrophies({waveCleared:e.wave,hullDamageTaken:Math.round(this.actualHullDamageTakenThisWave),repairedOrRerolledThisAct:(e.harborAlchemistPurchases.QUARTZ_PATCH??0)>0||(e.harborAlchemistPurchases.BASTION_REINFORCEMENT??0)>0||e.rerollCount>0});return}}else{if(this.telemetryFlushedThisWave)return;this.telemetryFlushedThisWave=!0}e.recordCombatTelemetryAndCheckTrophies({elitesSlain:this.waveElitesSlain,bossesSlain:this.waveBossesSlain,waveCleared:t?e.wave:void 0,hullDamageTaken:Math.round(this.actualHullDamageTakenThisWave),perfectParries:this.waveTelemetry.perfectParriesThisWave+this.waveTelemetry.projectilesInterceptedThisWave,parryKillsEliteOrBoss:this.waveTelemetry.parryKillsEliteOrBoss,deepRefractionKills:this.waveTelemetry.deepRefractionKillsThisWave,frozenEnemiesShattered:this.waveTelemetry.frozenEnemiesShatteredThisWave,reactionsTriggered:this.triggeredReactions,coherenceSurgeSeconds:Math.floor(this.coherenceState.totalFocusedSecThisWave),bruteBackstabHits:this.waveBackstabHits,repairedOrRerolledThisAct:(e.harborAlchemistPurchases.QUARTZ_PATCH??0)>0||(e.harborAlchemistPurchases.BASTION_REINFORCEMENT??0)>0||e.rerollCount>0})}}class t0{lastReport=null;getLastReport(){return this.lastReport}async warmupAll(e,t,i,s={}){const a=typeof performance<"u"?performance.now():Date.now(),o=new pe;o.name="__agy_shader_warmup_rig__",i.updateMatrixWorld();const r=new J(0,0,-1).applyQuaternion(i.quaternion);o.position.copy(i.position).addScaledVector(r,2.5),o.scale.setScalar(1e-4);const n=[],h=[],l=new It(.5,0),c=l.attributes.position.count,d=new Float32Array(c*3);d.fill(1),l.setAttribute("color",new cs(d,3)),l.setAttribute("aPartRole",new cs(new Float32Array(c),1)),l.setAttribute("aWindPhase",new cs(new Float32Array(c),1)),l.setAttribute("aSheet",new cs(new Float32Array(c),1));const f=new we(new Float32Array([.35]),1),v=new we(new Float32Array([0]),1),u=new we(new Float32Array([.2]),1),p=new we(new Float32Array([1,1,1]),3),S=new we(new Float32Array([.5,.7,3,1]),4),M=new we(new Float32Array([10,1]),2),g=new Float32Array(c).fill(1);l.setAttribute("aColor",new cs(d,3)),l.setAttribute("aAlpha",new cs(g,1)),l.setAttribute("aProgress",f),l.setAttribute("aVariant",v),l.setAttribute("aCoreColor",p),l.setAttribute("aHaloColor",p),l.setAttribute("aSecondaryColor",p),l.setAttribute("aBeamParams",M),l.setAttribute("aWakeParams",p),l.setAttribute("aFlareParams",p),l.setAttribute("aWakeOpacity",f),l.setAttribute("aCrescentA",S),l.setAttribute("aCrescentB",S),l.setAttribute("aSleeveMeta",S),l.setAttribute("aPlumeState",S),l.setAttribute("aDarkColor",p),l.setAttribute("aGlowColor",p),l.setAttribute("aShardFade",f),l.setAttribute("aRippleProgress",f),l.setAttribute("aArchetype",v),l.setAttribute("aFrostIntensity",f),n.push(l);const x=l.clone();x.setAttribute("aWindPhase",u),x.setAttribute("aProgress",f),x.setAttribute("aVariant",v),x.setAttribute("aCoreColor",p),x.setAttribute("aHaloColor",p),x.setAttribute("aSecondaryColor",p),x.setAttribute("aBeamParams",M),x.setAttribute("aWakeParams",p),x.setAttribute("aFlareParams",p),x.setAttribute("aWakeOpacity",f),x.setAttribute("aCrescentA",S),x.setAttribute("aCrescentB",S),x.setAttribute("aSleeveMeta",S),x.setAttribute("aPlumeState",S),x.setAttribute("aDarkColor",p),x.setAttribute("aGlowColor",p),x.setAttribute("aShardFade",f),x.setAttribute("aRippleProgress",f),x.setAttribute("aArchetype",v),x.setAttribute("aFrostIntensity",f),n.push(x);const y=[],_=[];if(s.pbrLibrary)for(const O of s.pbrLibrary.getWarmupMaterials())y.push(O),_.push(O);const A=$h(new Dt({color:"#1e1b4b",roughness:.25,metalness:.58}),"#fb7185");if(h.push(A.material),y.push(A.material),s.dissolvePool)y.push(s.dissolvePool.getWarmupMaterial());else{const O=Jh("THERMAL");h.push(O.material),y.push(O.material)}if(s.hexShield)y.push(s.hexShield.mesh.material);else{const O=ec("#38bdf8");h.push(O.material),y.push(O.material)}if(s.shockwavePool)y.push(s.shockwavePool.getWarmupMaterial());else{const O=tc();h.push(O.material),y.push(O.material)}const C=sc("SOLAR_CLASSIC"),w=ic("SOLAR_CLASSIC");if(h.push(C.material,w),y.push(C.material,w),_.push(C.material),s.vfxPool)for(const O of s.vfxPool.getWarmupMaterials())_.push(O);if(s.extraMaterials)for(const O of s.extraMaterials)y.push(O);if(s.extraInstancedMaterials)for(const O of s.extraInstancedMaterials)_.push(O);for(let O=0;O<y.length;O++){const q=new le(l,y[O]);q.frustumCulled=!1,o.add(q)}const R=new Y,I=new G(1,1,1);for(let O=0;O<_.length;O++){const q=new ee(x,_[O],1);q.setMatrixAt(0,R),q.setColorAt(0,I),q.count=1,q.frustumCulled=!1,o.add(q)}const T=new Gn;T.environment=t.environment;const E=new Ql(16777215,.5),P=new Fn(8965375,1122867,.6),B=new Un(16774358,1.4);B.position.set(12,24,10),T.add(E,P,B,o),T.updateMatrixWorld(!0);let H=!1;try{typeof e.compileAsync=="function"?(await e.compileAsync(T,i),H=!0):e.compile(T,i)}catch{e.compile(T,i)}finally{T.remove(o,E,P,B);for(const O of n)O.dispose();for(const O of h)O.dispose()}const L=typeof performance<"u"?performance.now():Date.now(),F={compiledStandardCount:y.length,compiledInstancedCount:_.length,durationMs:Math.max(0,Math.round((L-a)*100)/100),usedAsyncCompile:H};return this.lastReport=F,F}}async function s0(m,e,t,i){return new t0().warmupAll(m,e,t,i)}const $s=96,hs=48,i0=-15.8,_n=.14,Rn=Ee.HEX_SIZE*1.05,Pn=.88,Tn=.68,po={x:0,z:0},kn=new Io(0,0,0,"XYZ"),En=new J(0,1,0),pa=new J,In=new zi;function a0(){const m=new It(.086,0);return m.scale(.68,2.35,.68),m}function o0(){return new ve({transparent:!0,depthWrite:!1,blending:De,side:$l,vertexShader:`
      attribute float aShardFade;
      varying vec3 vColor;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying float vFade;

      void main() {
        vFade = aShardFade;
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(0.65, 0.92, 1.0);
        #endif

        vec4 wp = vec4(position, 1.0);
        vec3 wn = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          wn = mat3(instanceMatrix) * wn;
        #endif
        wp = modelMatrix * wp;
        wn = normalize(mat3(modelMatrix) * wn);

        vWorldPos = wp.xyz;
        vWorldNormal = wn;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying float vFade;

      void main() {
        float life = clamp(vFade, 0.0, 1.0);
        if (life <= 0.01) discard;

        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

        // Faceted crystalline gem shading: bright diamond spine + shimmering Fresnel bevels!
        float crystalCore = pow(ndotv, 1.8);
        float facetRim = pow(1.0 - ndotv, 2.2) * 0.75;
        float specGlint = pow(ndotv, 8.0);
        float alpha = clamp((crystalCore * 0.78 + facetRim * 0.48 + specGlint * 0.45) * life, 0.0, 0.94);
        if (alpha <= 0.004) discard;

        vec3 sprayCol = mix(vColor, vec3(0.95, 0.99, 1.0), 0.32 + specGlint * 0.52);
        gl_FragColor = vec4(clamp(sprayCol * (1.05 + specGlint * 0.55) * life, vec3(0.0), vec3(1.62)), alpha);
      }
    `})}function r0(){return new ve({transparent:!0,depthWrite:!1,blending:as,side:Pe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute float aRippleProgress;
      varying float vProgress;
      varying vec3 vColor;
      varying vec2 vLocalXZ;

      void main() {
        vProgress = aRippleProgress;
        vLocalXZ = position.xz;
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(0.75, 0.94, 1.0);
        #endif
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      varying float vProgress;
      varying vec3 vColor;
      varying vec2 vLocalXZ;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 q = vLocalXZ * 2.15;
        float r = length(q);
        if (r >= 0.98 || r < 0.08) discard;

        float p = clamp(vProgress, 0.0, 1.0);
        float lifeFade = pow(1.0 - p, 1.35);
        float ang = atan(q.y, q.x);

        // Organic broken sea-foam lace arcs (ZERO solid brown/cyan bullseye circles!)
        vec2 ringDir = vec2(cos(ang), sin(ang));
        float n1 = vnoise2(ringDir * 5.5 + q * 3.8 - vec2(p * 2.2));
        float n2 = vnoise2(ringDir * 11.0 - q * 7.2 + vec2(p * 3.4));
        float foamLace = smoothstep(0.36, 0.78, n1 * 0.62 + n2 * 0.38);

        float warpedR = r + (n1 - 0.5) * 0.14;
        float outerFront = 0.26 + p * 0.62;
        float innerFront = max(0.12, outerFront - 0.19);

        float crestBand = exp(-pow((warpedR - outerFront) * 16.0, 2.0)) * foamLace;
        float wakeFroth = exp(-pow((warpedR - innerFront) * 13.0, 2.0)) * smoothstep(0.45, 0.85, n2) * 0.65;
        float edgeFeather = 1.0 - smoothstep(0.82, 0.98, r);

        float alpha = clamp((crestBand * 0.88 + wakeFroth * 0.62) * lifeFade * edgeFeather, 0.0, 0.78);
        if (alpha <= 0.01) discard;

        // Crisp sea-foam whitewater with a subtle 22% bioluminescent elemental kiss (never muddy brown!)
        vec3 seaFoam = vec3(0.88, 0.96, 1.00);
        vec3 col = mix(seaFoam, clamp(vColor * 1.15, vec3(0.25), vec3(1.25)), 0.22);
        gl_FragColor = vec4(col, alpha);
      }
    `})}class n0{group=new pe;ready=!1;shardPool;activeShards=[];instancedShards;shardGeo;shardMat;shardFadeAttr;rippleSlots=[];rippleWriteCursor=0;activeRippleCount=0;peakRippleCount=0;instancedRipples;rippleGeo;rippleMat;rippleProgressAttr;islandColliders=[];unregisterRippleTelemetry;maxAllowedShards=48;dawnMagnetBoost=!1;magneticStormStacks=0;constructor(){this.shardPool=new Oh({name:"shard_physics_crystals",initialCapacity:$s,maxCapacity:$s,factory:()=>({px:0,py:0,pz:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,color:new G(1,1,1),scale:1,age:0,maxAge:.48,splashed:!1,bouncedRock:!1,magnetPhase:!1,swirlSign:1,zapCooldown:0}),reset:i=>{i.age=0,i.maxAge=.48,i.splashed=!1,i.bouncedRock=!1,i.magnetPhase=!1,i.zapCooldown=0}}),this.shardGeo=a0();const e=new Float32Array($s).fill(1);this.shardFadeAttr=new we(e,1),this.shardFadeAttr.setUsage(te),this.shardGeo.setAttribute("aShardFade",this.shardFadeAttr),this.shardMat=o0(),this.instancedShards=new ee(this.shardGeo,this.shardMat,$s),this.instancedShards.instanceMatrix.setUsage(te),this.instancedShards.setColorAt(0,N.colA.setRGB(1,1,1)),this.instancedShards.instanceColor&&this.instancedShards.instanceColor.setUsage(te),this.instancedShards.count=0,this.instancedShards.frustumCulled=!1,this.instancedShards.renderOrder=4,this.group.add(this.instancedShards),this.rippleGeo=new $e(.96,.96),this.rippleGeo.rotateX(-Math.PI/2);const t=new Float32Array(hs);this.rippleProgressAttr=new we(t,1),this.rippleProgressAttr.setUsage(te),this.rippleGeo.setAttribute("aRippleProgress",this.rippleProgressAttr),this.rippleMat=r0(),this.instancedRipples=new ee(this.rippleGeo,this.rippleMat,hs),this.instancedRipples.instanceMatrix.setUsage(te),this.instancedRipples.setColorAt(0,N.colA.setRGB(.85,.95,1)),this.instancedRipples.instanceColor&&this.instancedRipples.instanceColor.setUsage(te),this.instancedRipples.count=0,this.instancedRipples.frustumCulled=!1,this.instancedRipples.renderOrder=3,this.group.add(this.instancedRipples);for(let i=0;i<hs;i++)this.rippleSlots.push({x:0,z:0,r:.88,g:.95,b:1,age:1,maxAge:.85,baseScale:1});this.unregisterRippleTelemetry=Gi({name:"shard_water_ripples",getStats:()=>({name:"shard_water_ripples",activeCount:this.activeRippleCount,freeCount:hs-this.activeRippleCount,capacity:hs,peakActive:this.peakRippleCount,expansionCount:0})})}async init(){this.ready=!0}setMaxShards(e){this.maxAllowedShards=Math.max(4,Math.min($s,Math.floor(e)))}syncIslandColliders(e){const t=Ee.HEX_SIZE*.92;if(this.islandColliders.length=0,Array.isArray(e)){for(let s=0;s<e.length;s++){const a=e[s];this.islandColliders.push({x:a.x,z:a.z,radius:a.radius??t,topY:Tn})}return}const i=e;for(const[,s]of i)de(s.q,s.r,po),this.islandColliders.push({x:po.x,z:po.z,radius:t,topY:Tn})}spawnCrystalBurst(e,t,i,s){if(!this.ready||s<=0)return;const a=Math.min(Math.min(s,9),this.maxAllowedShards);N.colA.set(i);const o=Math.min(1.25,N.colA.r*1.05+.14),r=Math.min(1.25,N.colA.g*1.05+.16),n=Math.min(1.25,N.colA.b*1.05+.18);for(let h=0;h<a;h++){if(this.activeShards.length>=this.maxAllowedShards){let v=0,u=-1;for(let S=0;S<this.activeShards.length;S++)this.activeShards[S].age>u&&(u=this.activeShards[S].age,v=S);const p=Nh(this.activeShards,v);p&&this.shardPool.release(p)}const l=h/Math.max(1,a)*Math.PI*2+(Math.random()-.5)*.65,c=1.65+Math.random()*2.85,d=2.6+Math.random()*2.9,f=this.shardPool.acquire();f.px=e+(Math.random()-.5)*.36,f.py=.44+Math.random()*.34,f.pz=t+(Math.random()-.5)*.36,f.vx=Math.cos(l)*c,f.vy=d,f.vz=Math.sin(l)*c,f.rx=0,f.ry=l,f.rz=0,f.avx=(Math.random()-.5)*5,f.avy=(Math.random()-.5)*5,f.avz=(Math.random()-.5)*5,h%3===0?f.color.setRGB(.76,.94,1.04):f.color.setRGB(o,r,n),f.scale=.52+Math.random()*.46,f.age=0,f.maxAge=.36+Math.random()*.19,f.splashed=!1,f.bouncedRock=!1,f.magnetPhase=!1,f.swirlSign=h%2===0?1:-1,f.zapCooldown=.06,this.activeShards.push(f)}}spawnWaterSplash(e,t,i="#e0f2fe",s=1){const a=this.rippleSlots[this.rippleWriteCursor];this.rippleWriteCursor=(this.rippleWriteCursor+1)%hs,N.colB.set(i),a.x=e,a.z=t,a.r=N.colB.r,a.g=N.colB.g,a.b=N.colB.b,a.age=0,a.maxAge=.72,a.baseScale=Math.max(.25,s)}accelerateAllToBeacon(){this.dawnMagnetBoost=!0}setMagneticStormStacks(e){this.magneticStormStacks=Math.max(0,Math.floor(e))}step(e,t){const i=di(e);if(!this.ready||i<=0)return;const s=this.magneticStormStacks>0,a=Math.exp(-1.45*i);for(let l=this.activeShards.length-1;l>=0;l--){const c=this.activeShards[l];if(c.age+=i,c.zapCooldown>0&&(c.zapCooldown=Math.max(0,c.zapCooldown-i)),s&&c.age>=.14&&c.zapCooldown<=0&&t&&t(c.px,c.pz,26*this.magneticStormStacks)&&(c.zapCooldown=.24),c.age>=c.maxAge){this.shardPool.releaseSwapPop(this.activeShards,l);continue}c.vy+=i0*i,c.vx*=a,c.vz*=a,c.px+=c.vx*i,c.py+=c.vy*i,c.pz+=c.vz*i;let d=!1;if(c.px*c.px+c.pz*c.pz<=Rn*Rn&&c.py<=Pn&&c.vy<0)c.py=Pn,c.vy=Math.abs(c.vy)*.45,d=!0;else for(let v=0;v<this.islandColliders.length;v++){const u=this.islandColliders[v],p=c.px-u.x,S=c.pz-u.z;if(p*p+S*S<=u.radius*u.radius&&c.py<=u.topY&&c.vy<0){c.py=u.topY,c.vy=Math.abs(c.vy)*.42,d=!0;break}}d?c.bouncedRock=!0:c.py<=_n&&c.vy<0&&(c.py=_n,c.vy=Math.abs(c.vy)*.28,c.vx*=.55,c.vz*=.55,c.splashed||(c.splashed=!0,this.spawnWaterSplash(c.px,c.pz,"#7dd3fc",.48))),c.rx+=c.avx*i,c.ry+=c.avy*i,c.rz+=c.avz*i}const o=Math.min(this.activeShards.length,$s);o===0&&this.dawnMagnetBoost&&(this.dawnMagnetBoost=!1),this.instancedShards.count=o,this.instancedShards.visible=o>0;const r=this.shardFadeAttr.array;for(let l=0;l<o;l++){const c=this.activeShards[l],d=Math.min(1,c.age/Math.max(.1,c.maxAge)),f=Math.pow(1-d,1.45),v=1-.35*d;N.v3a.set(c.px,c.py,c.pz),pa.set(c.vx,c.vy,c.vz);const u=pa.length();u>.05?(pa.multiplyScalar(1/u),N.qa.setFromUnitVectors(En,pa),In.setFromAxisAngle(En,c.ry),N.qa.multiply(In)):(kn.set(c.rx,c.ry,c.rz),N.qa.setFromEuler(kn));const p=.85+Math.min(.65,u*.08);N.v3b.set(c.scale*v,c.scale*v*p,c.scale*v),N.m4a.compose(N.v3a,N.qa,N.v3b),this.instancedShards.setMatrixAt(l,N.m4a),this.instancedShards.setColorAt(l,c.color),r[l]=f}o>0&&(this.instancedShards.instanceMatrix.needsUpdate=!0,this.shardFadeAttr.needsUpdate=!0,this.instancedShards.instanceColor&&(this.instancedShards.instanceColor.needsUpdate=!0));let n=0;const h=this.rippleProgressAttr.array;N.qa.identity();for(let l=0;l<hs;l++){const c=this.rippleSlots[l];if(c.age>=c.maxAge||(c.age+=i,c.age>=c.maxAge))continue;const d=c.age/c.maxAge,f=(.5+d*3.4)*c.baseScale;N.v3a.set(c.x,.16,c.z),N.v3b.set(f,1,f),N.m4a.compose(N.v3a,N.qa,N.v3b),this.instancedRipples.setMatrixAt(n,N.m4a),N.colC.setRGB(c.r,c.g,c.b),this.instancedRipples.setColorAt(n,N.colC),h[n]=d,n++}this.activeRippleCount=n,n>this.peakRippleCount&&(this.peakRippleCount=n),this.instancedRipples.count=n,this.instancedRipples.visible=n>0,n>0&&(this.instancedRipples.instanceMatrix.needsUpdate=!0,this.rippleProgressAttr.needsUpdate=!0,this.instancedRipples.instanceColor&&(this.instancedRipples.instanceColor.needsUpdate=!0))}clearAll(){this.dawnMagnetBoost=!1,this.magneticStormStacks=0,this.shardPool.resetAll(this.activeShards),this.instancedShards.count=0,this.instancedShards.visible=!1;for(let e=0;e<hs;e++)this.rippleSlots[e].age=this.rippleSlots[e].maxAge;this.activeRippleCount=0,this.instancedRipples.count=0,this.instancedRipples.visible=!1}getWarmupMaterials(){return[this.shardMat,this.rippleMat]}dispose(){this.clearAll(),this.unregisterRippleTelemetry(),this.islandColliders.length=0,this.ready=!1,this.shardGeo.dispose(),this.shardMat.dispose(),this.rippleGeo.dispose(),this.rippleMat.dispose()}}const Dn=new G;function l0(m,e,t){const i=Ws[e]??Ws.SUNLIT_SHALLOWS;m.uRegionDayZenith.value.set(i.palette.skyZenithHex),m.uRegionDayHorizon.value.set(i.palette.skyHorizonHex),Dn.set(i.palette.nightShallowHex),m.uRegionNightHorizon.value.set(i.palette.nightDeepHex).lerp(Dn,.22),t?(m.uNightMix.value=t.nightMix,m.uEclipseMix.value=t.eclipseMix,m.uHorizonLightningGlow.value=t.horizonLightningGlow,m.uHorizonLightningAzimuth.value=t.horizonLightningAzimuthRad,m.uPostgameDawnMix.value=t.worldEvolution.distantHorizonBeaconsLit?1:e==="ASTRAL_HORIZON"?.78:0):m.uPostgameDawnMix.value=e==="ASTRAL_HORIZON"?.65:0}function h0(){const m={uTime:{value:0},uNightMix:{value:0},uEclipseMix:{value:0},uSunDir:{value:new J(.64,.68,.36).normalize()},uAuroraPrimary:{value:new G("#2dd4bf")},uAuroraSecondary:{value:new G("#38bdf8")},uRegionDayZenith:{value:new G("#0a3d62")},uRegionDayHorizon:{value:new G("#38bdf8")},uRegionNightHorizon:{value:new G("#041528")},uHorizonLightningGlow:{value:0},uHorizonLightningAzimuth:{value:1.1},uPostgameDawnMix:{value:0}},e=new Ln(260,48,32),t=new ve({side:Jl,depthWrite:!1,uniforms:m,vertexShader:`
      varying vec3 vDir;
      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }
      void main() {
        vDir = safeNormalize3(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uNightMix;
      uniform float uEclipseMix;
      uniform vec3 uSunDir;
      uniform vec3 uAuroraPrimary;
      uniform vec3 uAuroraSecondary;
      uniform vec3 uRegionDayZenith;
      uniform vec3 uRegionDayHorizon;
      uniform vec3 uRegionNightHorizon;
      uniform float uHorizonLightningGlow;
      uniform float uHorizonLightningAzimuth;
      uniform float uPostgameDawnMix;
      varying vec3 vDir;

      vec2 safeNormalize2(vec2 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec2(1.0, 0.0);
      }

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      vec3 hash33(vec3 p3) {
        p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yxz + 33.33);
        return fract((p3.xxy + p3.yxx) * p3.zyx);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm4(vec2 p) {
        float val = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          val += amp * noise2D(p);
          p = rot * p * 2.03 + vec2(17.1, 31.7);
          amp *= 0.5;
        }
        return val;
      }

      float cloudField(vec2 uv, float t) {
        vec2 flow = vec2(t * 0.018, -t * 0.011);
        float base = fbm4(uv * 0.85 + flow);
        float detail = fbm4(uv * 2.15 - flow * 1.6 + vec2(base * 0.55));
        float billow = 1.0 - abs(detail * 2.0 - 1.0);
        float combined = base * 0.68 + detail * 0.22 + billow * 0.18;
        return smoothstep(0.46, 0.86, combined);
      }

      vec3 starLayer3D(vec3 dir, float scale, float densityThreshold, float sharpness, float t) {
        vec3 p = dir * scale;
        vec3 id = floor(p);
        vec3 f = fract(p);
        vec3 rnd = hash33(id);

        if (rnd.x < densityThreshold) return vec3(0.0);

        vec3 center = vec3(0.24) + rnd * 0.52;
        float dist = length(f - center);
        float window = 1.0 - smoothstep(0.18, 0.34, dist);
        float core = exp(-dist * dist * sharpness) * window;
        float twinkle = 0.64 + 0.36 * sin(t * (2.1 + rnd.y * 3.8) + rnd.z * 62.83);

        vec3 warmStar = vec3(1.05, 0.90, 0.72);
        vec3 coolStar = vec3(0.76, 0.90, 1.12);
        vec3 tint = mix(warmStar, coolStar, rnd.z);
        return tint * core * twinkle;
      }

      void main() {
        vec3 d = safeNormalize3(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        float sunsetBand = sin(clamp(uNightMix, 0.0, 1.0) * 3.14159265);

        // --- 1. Region-Aware Sky Gradient (Day -> Amber Sunset -> Storm Night -> Boss Eclipse) ---
        vec3 dayHorizon = mix(vec3(0.52, 0.82, 0.95), uRegionDayHorizon, 0.45);
        vec3 dayZenith = mix(vec3(0.09, 0.35, 0.72), uRegionDayZenith, 0.48);
        vec3 dayMid = mix(dayHorizon, dayZenith, 0.55);
        vec3 daySky = mix(dayHorizon, dayMid, smoothstep(0.0, 0.38, h));
        daySky = mix(daySky, dayZenith, smoothstep(0.32, 0.95, h));

        vec3 nightHorizon = mix(vec3(0.0022, 0.0110, 0.0320), uRegionNightHorizon, 0.72);
        vec3 nightMid = vec3(0.0014, 0.0062, 0.0195);
        vec3 nightZenith = vec3(0.0007, 0.0028, 0.0105);
        vec3 nightSky = mix(nightHorizon, nightMid, smoothstep(0.0, 0.36, h));
        nightSky = mix(nightSky, nightZenith, smoothstep(0.32, 0.95, h));

        // Crimson Boss Eclipse sky shift (deep abyssal indigo-crimson, zero chalky haze)
        vec3 eclipseSky = mix(vec3(0.028, 0.004, 0.014), vec3(0.004, 0.001, 0.006), smoothstep(0.0, 0.68, h));
        nightSky = mix(nightSky, eclipseSky, uEclipseMix * 0.72);

        // Amber Sunset copper-rose horizon & violet twilight band
        vec3 sunsetHorizon = vec3(0.94, 0.45, 0.22) * (1.0 - smoothstep(0.0, 0.42, h));
        vec3 sunsetViolet = vec3(0.40, 0.20, 0.46) * smoothstep(0.08, 0.35, h) * (1.0 - smoothstep(0.35, 0.78, h));

        // Act IV Post-game Eternal Vigil celestial golden-aurora horizon glow
        vec3 postgameCrown = vec3(0.45, 0.32, 0.68) * (1.0 - smoothstep(0.0, 0.45, h)) * uPostgameDawnMix * 0.28;

        vec3 col = mix(daySky, nightSky, uNightMix) + (sunsetHorizon * 0.62 + sunsetViolet * 0.38) * sunsetBand + postgameCrown;

        if (d.y < 0.0) {
          vec3 abyssCol = mix(vec3(0.008, 0.055, 0.110), vec3(0.0012, 0.0050, 0.0155), uNightMix);
          abyssCol = mix(abyssCol, vec3(0.012, 0.002, 0.008), uEclipseMix);
          col = mix(col, abyssCol, 1.0 - smoothstep(-0.22, 0.0, d.y));
        }

        // --- 2. Sun, Moon & Crimson Boss Eclipse Corona Ring (Synchronized with Atmosphere uSunDir!) ---
        vec3 activeLightDir = safeNormalize3(uSunDir);
        vec3 sunDir = safeNormalize3(vec3(activeLightDir.x, mix(max(activeLightDir.y, 0.36), 0.16, sunsetBand), activeLightDir.z));
        vec3 moonDir = safeNormalize3(vec3(activeLightDir.x, clamp(activeLightDir.y, 0.20, 0.30), activeLightDir.z));
        float sunDot = clamp(dot(d, sunDir), 0.0, 1.0);
        float moonDot = clamp(dot(d, moonDir), 0.0, 1.0);

        float dayVis = (1.0 - uNightMix) * smoothstep(-0.02, 0.06, d.y);
        col += vec3(1.08, 0.88, 0.56) * pow(max(sunDot, 0.0001), 12.0) * 0.26 * dayVis;
        col += vec3(1.48, 1.32, 1.02) * smoothstep(0.9975, 0.9994, sunDot) * dayVis;

        float nightVis = uNightMix * smoothstep(-0.01, 0.06, d.y);
        // Standard lunar disc vs Boss Crimson Solar Eclipse (black occluded center + blazing corona ring!)
        float lunarDisc = smoothstep(0.9982, 0.9993, moonDot);
        float eclipseRing = smoothstep(0.9964, 0.9983, moonDot) * (1.0 - smoothstep(0.9984, 0.9991, moonDot));
        float eclipseOuterGlow = pow(max(moonDot, 0.0001), 22.0);

        vec3 normalMoon =
          vec3(0.36, 0.58, 0.88) * pow(max(moonDot, 0.0001), 18.0) * 0.24 +
          vec3(1.12, 1.22, 1.34) * lunarDisc * 0.82;
        vec3 bossEclipseCorona =
          vec3(0.88, 0.16, 0.34) * eclipseOuterGlow * 0.48 +
          vec3(1.78, 0.48, 0.28) * eclipseRing * 1.25;

        col = mix(col + normalMoon * nightVis, col * (1.0 - lunarDisc * 0.92 * nightVis) + bossEclipseCorona * nightVis, uEclipseMix);

        // --- 3. Stars, Astral Nebula & Multi-Curtain Shimmering Aurora ---
        vec3 auroraUnderlight = vec3(0.0);

        if (uNightMix > 0.02 && d.y > 0.005) {
          float starAltMask = smoothstep(0.03, 0.26, h);

          float bandAxis = d.x * 0.54 + d.y * 0.62 - d.z * 0.57;
          float bandMask = exp(-bandAxis * bandAxis * (5.5 - uPostgameDawnMix * 2.2)) * smoothstep(0.10, 0.45, h);
          vec2 nebUv = d.xz / (h + 0.35) * 1.8;
          float nebNoise = fbm4(nebUv * 1.6 + vec2(3.4, 7.1));
          vec3 nebulaCol = mix(uAuroraSecondary * 0.45, uAuroraPrimary * 0.35, nebNoise);
          col += nebulaCol * bandMask * smoothstep(0.32, 0.82, nebNoise) * (0.28 + uPostgameDawnMix * 0.24) * uNightMix;

          vec3 bigStars = starLayer3D(d, 44.0, 0.968, 72.0, uTime) * 1.35;
          vec3 fineStars = starLayer3D(d + vec3(0.37, 0.19, -0.23), 92.0, 0.952, 95.0, uTime * 0.8) * 0.72;
          col += (bigStars + fineStars) * starAltMask * uNightMix;

          vec2 domeUv = d.xz / (h + 0.24);

          float foldA = domeUv.x * 1.65 + domeUv.y * 0.75 + fbm4(domeUv * 0.85 + vec2(uTime * 0.04, -uTime * 0.03)) * 2.4;
          float waveSinA = sin(foldA + uTime * 0.16) * 1.65;
          float ribbonA = exp(-waveSinA * waveSinA);
          float striationCoordA = domeUv.x * 9.5 - domeUv.y * 6.2 + sin(foldA * 1.5) * 1.8;
          float raysA = 0.38 + 0.62 * smoothstep(0.15, 0.92, noise2D(vec2(striationCoordA * 2.4 + uTime * 0.45, h * 1.6 - uTime * 0.22)));

          float foldB = domeUv.y * 1.85 - domeUv.x * 0.92 + fbm4(domeUv * 1.15 - vec2(uTime * 0.035, uTime * 0.045)) * 2.2;
          float waveSinB = sin(foldB - uTime * 0.13 + 1.4) * 1.9;
          float ribbonB = exp(-waveSinB * waveSinB);
          float striationCoordB = domeUv.y * 11.0 + domeUv.x * 7.4;
          float raysB = 0.42 + 0.58 * smoothstep(0.18, 0.90, noise2D(vec2(striationCoordB * 2.1 - uTime * 0.38, h * 1.9 + uTime * 0.18)));

          float altCurtainA = smoothstep(0.06, 0.19, h) * (1.0 - smoothstep(0.32, 0.78, h));
          float altCurtainB = smoothstep(0.10, 0.26, h) * (1.0 - smoothstep(0.42, 0.86, h));

          float verticalGradA = smoothstep(0.10, 0.56, h);
          vec3 colCurtainA = mix(uAuroraPrimary * 1.25, uAuroraSecondary * 1.10, verticalGradA);
          vec3 colCurtainB = mix(uAuroraSecondary * 1.15, uAuroraPrimary * 0.95, 1.0 - verticalGradA);

          vec3 auroraTotal =
            colCurtainA * (ribbonA * raysA * altCurtainA * 0.78) +
            colCurtainB * (ribbonB * raysB * altCurtainB * 0.52);

          col += auroraTotal * uNightMix;
          auroraUnderlight = mix(uAuroraPrimary, uAuroraSecondary, 0.45) * (ribbonA * 0.6 + ribbonB * 0.4) * uNightMix;
        }

        // --- 4. Volumetric Cumulus & Storm Clouds + Subtle Distant Horizon Sheet Lightning ---
        if (d.y > 0.008) {
          vec2 cloudUv = d.xz / (h + 0.17) * 0.72;
          float density = cloudField(cloudUv, uTime);
          float cloudHorizonFade = smoothstep(0.012, 0.15, h) * (1.0 - smoothstep(0.78, 0.98, h) * 0.35);
          float cloudAlpha = density * cloudHorizonFade * 0.78;

          if (cloudAlpha > 0.004) {
            vec2 lightDir2D = safeNormalize2(mix(sunDir.xz, moonDir.xz, uNightMix));
            float occDensity = cloudField(cloudUv + lightDir2D * 0.085, uTime);
            float rimLight = clamp(density - occDensity * 0.82 + 0.35, 0.0, 1.0);
            float topCrown = smoothstep(0.32, 0.85, density);

            vec3 dayCloudShadow = vec3(0.42, 0.62, 0.82);
            vec3 dayCloudLit = vec3(1.02, 0.97, 0.90);
            vec3 dayCloud = mix(dayCloudShadow, dayCloudLit, clamp(rimLight * 0.68 + topCrown * 0.48, 0.0, 1.0));

            vec3 sunsetCloud = mix(vec3(0.28, 0.18, 0.38), vec3(1.06, 0.52, 0.25), rimLight);

            vec3 nightCloudShadow = mix(vec3(0.022, 0.048, 0.098), vec3(0.055, 0.012, 0.028), uEclipseMix);
            vec3 nightCloudMoon = mix(vec3(0.16, 0.28, 0.44), vec3(0.45, 0.12, 0.24), uEclipseMix);
            vec3 nightCloud =
              mix(nightCloudShadow, nightCloudMoon, rimLight * 0.65) +
              auroraUnderlight * (1.0 - topCrown * 0.5) * 0.44;

            if (uHorizonLightningGlow > 0.005) {
              vec2 stormAzDir = vec2(cos(uHorizonLightningAzimuth), sin(uHorizonLightningAzimuth));
              vec2 horizDir = safeNormalize2(d.xz);
              float azMask = pow(max(dot(horizDir, stormAzDir), 0.0001), 5.0);
              float lowBankMask = (1.0 - smoothstep(0.04, 0.26, h)) * smoothstep(0.35, 0.82, density);
              vec3 internalBoltTint = mix(vec3(0.42, 0.74, 0.98), vec3(0.88, 0.40, 0.68), uEclipseMix);
              nightCloud += internalBoltTint * azMask * lowBankMask * min(uHorizonLightningGlow, 0.25) * 0.5;
            }

            vec3 finalCloudCol = mix(dayCloud, nightCloud, uNightMix) + sunsetCloud * sunsetBand * 0.55;
            col = mix(col, finalCloudCol, cloudAlpha);
          }
        }

        // --- 5. Distant Silhouette Sea-Stacks & Act IV Ignited Sister Beacons ---
        if (d.y > -0.025 && d.y < 0.105) {
          vec2 ringDir = safeNormalize2(d.xz);

          float farChainMask = smoothstep(0.43, 0.68, noise2D(ringDir * 2.6 + vec2(4.2, 1.7)));
          float farJagged = max(1.0 - abs(noise2D(ringDir * 11.5 + vec2(8.1, 3.4)) * 2.0 - 1.0), 0.0001);
          float farFine = noise2D(ringDir * 26.0 - vec2(2.3, 6.9));
          float farHeight = farChainMask * (pow(max(farJagged, 0.0001), 1.45) * 0.068 + farFine * 0.020);

          if (farHeight > 0.004 && d.y < farHeight) {
            float farEdge = 1.0 - smoothstep(farHeight - 0.0045, farHeight, d.y);
            float baseMist = smoothstep(-0.005, 0.032, d.y);
            vec3 farDaySil = vec3(0.36, 0.66, 0.84);
            vec3 farNightSil = vec3(0.018, 0.044, 0.098) + uAuroraPrimary * 0.022 * uNightMix;
            vec3 farSilCol = mix(farDaySil, farNightSil, uNightMix) + vec3(0.55, 0.28, 0.18) * sunsetBand * 0.35;

            vec3 mistBase = mix(dayHorizon, nightHorizon, uNightMix) + sunsetHorizon * 0.55 * sunsetBand;
            vec3 farLayered = mix(mistBase, farSilCol, 0.52 * baseMist + 0.18);
            col = mix(col, farLayered, farEdge * smoothstep(-0.02, 0.002, d.y));
          }

          float nearCluster = smoothstep(0.50, 0.72, noise2D(ringDir * 4.1 - vec2(5.7, 9.2)));
          float spireRaw = max(1.0 - abs(noise2D(ringDir * 19.5 + vec2(1.9, 12.4)) * 2.0 - 1.0), 0.0001);
          float stackSpire = pow(max(spireRaw, 0.0001), 2.1);
          float stackShoulder = noise2D(ringDir * 9.2 + vec2(11.3, 4.8));
          float nearHeight = nearCluster * (stackSpire * 0.046 + stackShoulder * 0.016);

          if (nearHeight > 0.003 && d.y < nearHeight) {
            float nearEdge = 1.0 - smoothstep(nearHeight - 0.0032, nearHeight, d.y);
            float seaFogLift = smoothstep(-0.004, 0.024, d.y);
            vec3 nearDaySil = vec3(0.22, 0.48, 0.68);
            vec3 nearNightSil = vec3(0.011, 0.028, 0.068);
            vec3 nearSilCol = mix(nearDaySil, nearNightSil, uNightMix) + vec3(0.38, 0.18, 0.14) * sunsetBand * 0.32;

            vec3 mistBase = mix(dayHorizon, nightHorizon, uNightMix) + sunsetHorizon * 0.55 * sunsetBand;
            vec3 nearLayered = mix(mistBase, nearSilCol, 0.76 * seaFogLift + 0.14);
            col = mix(col, nearLayered, nearEdge * smoothstep(-0.02, 0.002, d.y));
          }

          // Act IV Post-game: 4 distant sister Lighthouses shining warmly along the far horizon!
          if (uPostgameDawnMix > 0.05 && d.y > 0.008 && d.y < 0.048) {
            float az = atan(ringDir.y, ringDir.x);
            float beaconAngles = abs(sin(az * 2.0 + 0.35));
            float dyPin = (d.y - 0.022) * 85.0;
            float pinMask = smoothstep(0.996, 0.9998, beaconAngles) * exp(-dyPin * dyPin);
            col += vec3(1.38, 1.12, 0.58) * pinMask * uPostgameDawnMix * (0.55 + 0.45 * uNightMix);
          }
        }

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(8.5)), 1.0);
      }
    `}),i=new le(e,t);return i.renderOrder=-10,i.frustumCulled=!1,{mesh:i,uniforms:m}}const U={x:0,z:0},On=new Map,Nn=[],Bn=new G("#fbbf24"),mo=new G("#38bdf8"),c0=new G("#34d399"),d0=new G("#10b981"),u0=new G("#d97706");class M0{container;renderer;scene;camera;composer;bloomEffect;shockwaveRefractionEffect;chromaticEffect;chromaticPass;vignetteEffect;smaaPass;envMap;sunLight;hemiLight;beaconPointLight;focusBeamLight;abilityFlashLight;baseCameraFov=46;oceanMesh;oceanUniforms;skyMesh;skyUniforms;beaconRig;beaconLightConeMesh=null;beaconLightConeMat=null;ambientMotesPoints=null;ambientMotesMat=null;oceanBeamColorScratch=new G;oceanRippleColorScratch=new G;oceanRipples=Array.from({length:6},()=>({x:0,z:0,radius:0,intensity:0,speed:15,r:.45,g:.88,b:1}));oceanRippleCursor=0;prevEnergizedPrismKeys=new Set;currentEnergizedPrismKeys=new Set;spawnOceanRippleBound=(e,t,i,s=1,a=15)=>{const o=this.oceanRipples[this.oceanRippleCursor%this.oceanRipples.length];this.oceanRippleCursor=(this.oceanRippleCursor+1)%this.oceanRipples.length,this.oceanRippleColorScratch.set(i||"#38bdf8"),o.x=e,o.z=t,o.radius=.65,o.intensity=Math.max(.15,Math.min(1.85,s)),o.speed=Math.max(8,Math.min(30,a)),o.r=this.oceanRippleColorScratch.r*1.25,o.g=this.oceanRippleColorScratch.g*1.25,o.b=this.oceanRippleColorScratch.b*1.25};oceanBurstLights=Array.from({length:4},()=>({x:0,z:0,radius:12,intensity:0,peakIntensity:0,ageSec:99,durationSec:1,r:1,g:.72,b:.25}));oceanBurstLightCursor=0;spawnOceanBurstLightBound=(e,t,i,s=14,a=1.8,o=.9)=>{const r=this.oceanBurstLights[this.oceanBurstLightCursor%this.oceanBurstLights.length];this.oceanBurstLightCursor=(this.oceanBurstLightCursor+1)%this.oceanBurstLights.length,this.oceanRippleColorScratch.set(i||"#fbbf24"),r.x=e,r.z=t,r.radius=Math.max(3,Math.min(36,s)),r.peakIntensity=Math.max(.2,Math.min(3.5,a)),r.intensity=r.peakIntensity,r.ageSec=0,r.durationSec=Math.max(.18,o),r.r=this.oceanRippleColorScratch.r,r.g=this.oceanRippleColorScratch.g,r.b=this.oceanRippleColorScratch.b};lightningPool;blackbodySmoke;pbrLibrary;dioramaBatcher;atmosphere=new Kd;dprScaler;fixedAccumulator=new ac(oc,rc,nc);hitStopController=new Vn;kinesthetics;smaaRelievedByDpr=!1;isWebglContextLost=!1;vfxPool;dissolvePool;hexShield;shockwavePool;abilityVfxSuite;arenaSubRenderers;combatBridge=new e0;menuDioramaGroup=new pe;menuIslandsMap=new Map;menuModulesMap=new Map;menuIslandHandles=[];menuBridgeMeshes=[];menuModuleHandle=null;menuSailboat=null;wasMenuDioramaActive=!1;lastHydratedRunSig="";suppressNextBoardHydrationVfx=!0;islandsGroup=new pe;islandMeshes=new Map;islandRotations=new Map;bridgesGroup=new pe;dockedBridgeMeshes=new Map;archipelagoBatchContainer=new pe;archipelagoStaticBatch=null;archipelagoBatchDirty=!0;unsubscribeModelLoaded=null;modulesGroup=new pe;moduleMeshes=new Map;orbitalMirrorMeshes=[];knownModuleMeta=new Map;seaNodesGroup=new pe;seaNodeMeshes=new Map;lastSeaNodesSig="";oceanStaticShoreCount=1;lastOceanShoreRegion="";lightGunboatsGroup=new pe;lightGunboatMeshes=new Map;prismCollectorGroup=new pe;prismCollectorInstanced;prismCollectorGeo;prismCollectorMat;prismCollectorAlphaAttr;prismCollectorIds=[];collectorDummyMat=new Y;slotRingsGroup=new pe;slotRingTimeUniform={value:0};hoverPreviewGroup=new pe;aimReticleGroup=new pe;aimReticleOuter;aimReticleInner;aimReticleShaderMat;aimReticleJewelMat;ftueHighlightGroup=new pe;ftueRingOuter;ftueChevron;ftueRingShaderMat;ftueJewelMat;signalCapsuleMesh=null;signalCapsulePos={x:10,z:3};lastSignalCapsuleSig="";sailboatsGroup=new pe;sailboatRoutes=[];seagulls;fireflies;laserRenderer;enemyRenderer;shardPhysics;activeWaveEnemies=[];spawnQueue=null;spawnPendingCursor=0;peakWaveChainRayDps=0;loneStragglerSec=0;nextEnemyId=1;waveCombatStarted=!1;waveCompletingGuard=!1;wasNarrativeFrozenInSiege=!1;siegeEchelon=1;siegeWaveElapsedSec=0;crimsonPortals=[];crimsonSpawnTimer=.8;lastCrimsonSectorIndex=-1;autoGyroEvalTimer=0;cachedAutoGyroAngle=null;autoGyroLockedEnemyId=null;camBasePos=new J(0,14,18);camLookTarget=new J(0,1.5,0);camDesiredPos=new J(0,14,18);camDesiredLook=new J(0,1.5,0);desiredOrbitYaw=0;visualOrbitYaw=0;desiredOrbitRadius=22;visualOrbitRadius=22;desiredOrbitHeight=22;visualOrbitHeight=22;useCylindricalTacticalOrbit=!1;orbitInertiaVelRad=0;ftuePosScratch=new J;aliveEnemyIdSet=new Set;camDampLambda=5.5;visualTurretYaw=0;menuOrbitAngle=.4;menuSwipeVel=0;lastSwipePointerX=0;chromaticPulse=0;chromaticAllowedByQuality=!0;oceanStaticMaxShoreBoundSq=1444;shockwaveRadius=0;shockwaveIntensity=0;currentQuality="HIGH";combatAimPlane=new Ha(new J(0,1,0),-.92);buildWaterPlane=new Ha(new J(0,1,0),-.24);panWaterPlane=new Ha(new J(0,1,0),-.5);raycaster=new eh;pointerNdc=new K;projScratch=new J;camSpaceScratch=new J;seaHitScratch=new J;panHitPrevScratch=new J;panHitCurrScratch=new J;pinchMidScratch={x:0,y:0};lastAimCursorWorld=new J(10,.92,0);hasAimCursorWorld=!1;projectFn;enemiesSnapshotFn;seaEventsSnapshotFn;coherenceStateFn;coherenceTriggerFn;memoryDiagFn;rotateWardrobeFn;energizedIdSet=new Set;loopSpireClusterIds=new Set;emptyShowcaseModulesMap=new Map;lastOceanBeamEffectId="";menuSweepRayMods={baseDps:45,baseRange:28,refractionDamageBonus:.25,splitterExtraPower:.2,cryoSlowBonus:0,thermalDotMultiplier:1,arcExtraChain:0,arcRangeBonus:0,overdriveMultiplier:1};menuSweepProbeOpts={isSimulationProbe:!0,arena:Bh};laserRenderOpts={beamEffectId:"SOLAR_CLASSIC",coherenceCharge01:0,dawnbreakerActive:!1,reduceFlashes:!1};arenaSyncParams;abilityUpdateParams;skillInfusionScratch={dominant:"SOLAR",hasCryo:!1,hasStorm:!1,hasPlasma:!1,hasVoid:!1,prismCount:0,primaryHex:"#f59e0b",secondaryHex:"#fef08a"};skillTargetScratch={targetX:0,targetZ:9.8,aimAngleRad:Math.PI*.5,targetDist:9.8,usedCursorAim:!1};autoGyroDecisionScratch={angleRad:null,lockedEnemyId:null,routedViaPrismKey:null,interceptingProjectile:!1};skillWaveFronts=Array.from({length:4},()=>({active:!1,skillId:"SOLAR_SUPERNOVA",ageSec:0,detonationDelaySec:.095,detonatedImpulseFired:!1,meteorTouchdownFired:!1,travelDurationSec:.85,startRadius:1.5,maxRadius:22,coneMaxRadius:22.5,targetX:0,targetZ:9.8,aimAngleRad:0,scaledDamage:100,pushbackForce:12,accentHex:"#38bdf8",burstShape:"RADIAL_STAR",hasCryo:!1,hasStorm:!1,hasPlasma:!1,rippleBudget:5,hitEnemyIds:new Set}));skillWaveFrontCursor=0;heliosLastSeenStage="NONE";heliosStageSec=0;heliosDialogueReadyElapsedSec=0;heliosInitialAimRad=0;heliosAimTravelAccum=0;heliosLastTrackedAimRad=0;heliosCataclysmSpawned=!1;heliosCataclysmBarrageTimer=1.1;heliosRealDt=0;heliosFocusTimeScale=1;heliosFocusTarget=1;heliosSceneMarkSec=-1;heliosSceneMark2Sec=-1;heliosPrismHoldSec=0;heliosEvacSec=0;heliosFinalSec=0;heliosFinalCastsBase=0;heliosFallSec=-1;heliosObjectivePushSec=0;heliosLordIntroDone=!1;heliosLordRefs=[];heliosCamOverrideActive=!1;heliosCamOverrideYaw=0;heliosCamOverrideZoom=1;lastPrismEnergizeVfxSec=new Map;isPointerDown=!1;pointerDownButton=0;pointerDownAltKey=!1;pointerDownPos={x:0,y:0};isPanningCamera=!1;isOrbitingCamera=!1;panSuppressedClick=!1;panLastClientX=0;panLastClientY=0;orbitLastClientX=0;activeTouchPointers=new Map;lastPinchDistance=0;lastPinchMidX=0;lastPinchMidY=0;lastPinchAngle=0;pinchTwistUnlocked=!1;pinchTwistAccumRad=0;pinchSuppressedClick=!1;nativeMultiTouchActive=!1;lastTouchPairSig="";lastPinchMoveTs=0;touchCombatAimCommitted=!1;pinchSuppressClearTimer=null;photoOrbitYaw=0;rafId=0;resizeObserver=null;lastResizeWidth=0;lastResizeHeight=0;lastResizeDpr=0;lastFrameMs=0;elapsedSec=0;disposed=!1;devManualStepActive=!1;unsubStore;unsubSystemPause;lastPhase="BOOT";lastIslandsRef=null;lastModulesRef=null;lastSelectedModuleHex=null;lastSlotsRef=null;lastPortalsRef=null;lastCameraZoom=1;lastCameraPanX=0;lastCameraPanZ=0;lastCameraYawRad=0;lastHoveredKey="";lastHandCardSig="";lastAppliedSkin="";lastHarborSig="";neighborKeysScratch=[];constructor(e){this.container=e}async init(){const e=Z.getState();this.currentQuality=e.save.settings.quality;const t=Gt[this.currentQuality];Mr(this.currentQuality),xe.setTextureAnisotropy(this.currentQuality==="PERFORMANCE"?2:this.currentQuality==="BALANCED"?4:8),this.renderer=new th({antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0});const i=Vl(),s=Math.min(i,t.maxDpr),a=Math.max(1,this.container.clientWidth),o=Math.max(1,this.container.clientHeight);this.renderer.setPixelRatio(s),this.renderer.setSize(a,o),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.lastResizeWidth=a,this.lastResizeHeight=o,this.lastResizeDpr=s,this.renderer.toneMapping=sh,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=t.enableShadows,this.renderer.shadowMap.type=ih,this.renderer.info.autoReset=!1,this.renderer.domElement.addEventListener("webglcontextlost",this.handleWebglContextLost,!1),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleWebglContextRestored,!1),this.container.appendChild(this.renderer.domElement),this.dprScaler=new Su({initialPreset:this.currentQuality,floorDpr:t.minDynamicDpr,onFeatureReliefChange:g=>this.handleDprReliefChange(g)}),this.scene=new Gn,this.scene.fog=new ah("#07142b",.0085),this.camera=new oh(46,Math.max(.2,this.container.clientWidth/Math.max(1,this.container.clientHeight)),.5,460),this.registerScreenProjectionHelper(),this.envMap=yr(this.renderer),this.scene.environment=this.envMap,this.pbrLibrary=new lc(this.currentQuality,this.envMap),this.dioramaBatcher=new Eu(this.pbrLibrary),this.scene.add(this.dioramaBatcher.root),this.kinesthetics=new Bu(e.save.settings.cameraShake),this.atmosphere.setReduceFlashes(!!e.save.settings.reduceFlashes),this.atmosphere.setRegion(e.preferredRegion??"SUNLIT_SHALLOWS",!0),this.atmosphere.setPhase("DAY",!0);const r=h0();this.skyMesh=r.mesh,this.skyUniforms=r.uniforms,this.scene.add(this.skyMesh),this.hemiLight=new Fn("#bae6fd","#0f172a",1.15),this.scene.add(this.hemiLight),this.sunLight=new Un("#fef3c7",2.08),this.sunLight.position.set(18,26,-16),this.sunLight.castShadow=t.enableShadows,this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=75;const n=24;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.035,this.scene.add(this.sunLight,this.sunLight.target),this.beaconPointLight=new za("#fbbf24",2.55,25,1.45),this.beaconPointLight.position.set(0,4.65,0),this.scene.add(this.beaconPointLight),this.focusBeamLight=new za("#fbbf24",0,17,1.5),this.focusBeamLight.position.set(3.5,2.2,0),this.scene.add(this.focusBeamLight),this.abilityFlashLight=new za("#fb923c",0,28,1.35),this.abilityFlashLight.position.set(0,4.2,0),this.scene.add(this.abilityFlashLight);const h=this.currentQuality==="PERFORMANCE"?56:108,l=new Float32Array(h*3),c=new Float32Array(h*3);for(let g=0;g<h;g++){const x=g*2.3999632%(Math.PI*2),y=2.4+Math.sqrt((g+.5)/h)*23.5;l[g*3]=Math.cos(x)*y,l[g*3+1]=.7+g*.6180339%1*5.8,l[g*3+2]=Math.sin(x)*y,c[g*3]=g*.371%1,c[g*3+1]=.55+g*.733%1*.95,c[g*3+2]=g*.917%1*6.283185}const d=new Vs;d.setAttribute("position",new Ze(l,3)),d.setAttribute("aSeed",new Ze(c,3)),this.ambientMotesMat=new ve({transparent:!0,depthWrite:!1,blending:De,uniforms:{uTime:{value:0},uNightMix:{value:0},uEclipseMix:{value:0},uPixelRatio:{value:Math.min(2,i)}},vertexShader:`
        attribute vec3 aSeed;
        uniform float uTime;
        uniform float uNightMix;
        uniform float uPixelRatio;
        varying float vPhase;
        varying float vKind;
        void main() {
          vec3 p = position;
          float t = uTime * (0.38 + uNightMix * 0.42) * aSeed.y + aSeed.z;
          p.x += sin(t * 0.9 + aSeed.x * 6.28) * (1.1 + uNightMix * 0.85);
          p.z += cos(t * 0.75 + aSeed.z) * (1.1 + uNightMix * 0.85);
          p.y = 0.65 + mod(p.y + uTime * (0.22 + uNightMix * 0.28) * aSeed.y, 6.2);
          vPhase = 0.5 + 0.5 * sin(uTime * (1.15 + aSeed.y * 0.85) + aSeed.z * 3.0);
          vKind = aSeed.x;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float baseSize = mix(15.0, 22.0, aSeed.y) * uPixelRatio;
          gl_PointSize = clamp(baseSize / max(-mv.z, 2.5), 1.5, 7.2);
        }
      `,fragmentShader:`
        uniform float uNightMix;
        uniform float uEclipseMix;
        varying float vPhase;
        varying float vKind;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float soft = pow(max(1.0 - d * 2.0, 0.0), 2.1);
          vec3 dayCol = mix(vec3(1.0, 0.92, 0.62), vec3(0.72, 0.96, 1.0), step(0.65, vKind));
          vec3 nightCol = mix(vec3(0.32, 0.88, 1.0), vec3(1.0, 0.78, 0.34), step(0.58, vKind));
          nightCol = mix(nightCol, vec3(0.95, 0.38, 0.72), uEclipseMix * 0.55);
          vec3 col = mix(dayCol, nightCol, uNightMix);
          float alpha = soft * (0.34 + 0.38 * vPhase) * mix(0.34, 0.74, uNightMix);
          gl_FragColor = vec4(col * mix(1.02, 1.28, uNightMix), alpha);
        }
      `}),this.ambientMotesPoints=new fo(d,this.ambientMotesMat),this.ambientMotesPoints.frustumCulled=!1,this.ambientMotesPoints.renderOrder=6,this.scene.add(this.ambientMotesPoints);const f=Ku();this.oceanUniforms=f.uniforms;const v=new $e(st.PLANE_SIZE,st.PLANE_SIZE,t.oceanSegments,t.oceanSegments);v.rotateX(-Math.PI/2),this.oceanMesh=new le(v,f.material),this.oceanMesh.position.y=0,this.oceanMesh.renderOrder=0,this.scene.add(this.oceanMesh),xe.setEnvMap(this.envMap),this.unsubscribeModelLoaded=xe.onTemplateLoaded(g=>{if(this.invalidateArchipelagoStaticBatch(),this.archipelagoBatchDirty=!0,g.startsWith("island_")&&this.dioramaBatcher){const x=Z.getState(),y=x.phase==="MAIN_MENU"?this.menuIslandsMap:x.islandsMap;this.dioramaBatcher.syncArchipelagoIslands(y)}if(g.startsWith("citadel_")){for(const x of this.islandMeshes.values())x.citadelId&&(x.citadelId=void 0);this.lastIslandsRef=null}else if(g.startsWith("archprism_")){for(const[x,y]of this.moduleMeshes.entries())y.archPrismId&&(this.modulesGroup.remove(y.group),this.disposeTransientObjectTree(y.group),this.moduleMeshes.delete(x));this.lastModulesRef=null}else g.startsWith("node_")?(this.clearAndDisposeGroup(this.seaNodesGroup),this.seaNodeMeshes.clear(),this.lastSeaNodesSig="__reload__"):g==="ship_light_gunboat"&&(this.clearAndDisposeGroup(this.lightGunboatsGroup),this.lightGunboatMeshes.clear())});const u=hc[e.save.equippedSkin]??"beacon_classic",p=Ac.filter(g=>g!=="beacon_classic"&&g!==u);if(xe.preloadKeysStaggered(p,[],4),await xe.preloadKeysAsync([u],850),this.disposed)return;this.beaconRig=cc(this.envMap),this.beaconRig.shieldSphere.visible=!1,this.scene.add(this.beaconRig.root);const S=new Qe(.32,2.75,16,24,1,!0);S.rotateZ(Math.PI/2),S.translate(1.42+8,0,0),this.beaconLightConeMat=new ve({transparent:!0,depthWrite:!1,blending:De,side:Pe,uniforms:{uColor:{value:new G("#fde68a")},uOpacity:{value:.12},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          vNormalV = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewPos;
        void main() {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          // High-order soft Gaussian rim falloff -> zero sharp geometric cone outline!
          float edgeSoft = pow(abs(dot(N, V)), 2.75);
          float axial = smoothstep(0.0, 0.14, vUv.y) * pow(max(1.0 - vUv.y, 0.0), 2.15);
          float dust = 0.88 + 0.12 * sin(vUv.y * 14.0 - uTime * 1.8 + vUv.x * 12.566);
          float alpha = edgeSoft * axial * dust * uOpacity;
          if (alpha < 0.0015) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),this.beaconLightConeMesh=new le(S,this.beaconLightConeMat),this.beaconLightConeMesh.position.set(0,0,0),this.beaconLightConeMesh.rotation.z=-.15,this.beaconLightConeMesh.renderOrder=4,this.beaconLightConeMesh.frustumCulled=!1,this.beaconRig.turretHead.add(this.beaconLightConeMesh),this.hexShield=new dc(2.85,"#38bdf8"),this.hexShield.mesh.position.set(0,2.35,0),this.hexShield.setShieldState(0),this.scene.add(this.hexShield.mesh),this.buildPrismCollectorInstanced(),this.buildMenuDiorama(),this.buildAimReticle(),this.buildFtueHighlightRing(),this.signalCapsuleMesh=uc(this.envMap),this.signalCapsuleMesh.visible=!1,this.scene.add(this.menuDioramaGroup,this.islandsGroup,this.seaNodesGroup,this.bridgesGroup,this.archipelagoBatchContainer,this.modulesGroup,this.prismCollectorGroup,this.slotRingsGroup,this.hoverPreviewGroup,this.aimReticleGroup,this.ftueHighlightGroup,this.signalCapsuleMesh,this.sailboatsGroup,this.lightGunboatsGroup),this.buildAmbientWildlife(t.ambientParticleCount),this.laserRenderer=new pc,this.enemyRenderer=new mc,this.enemyRenderer.bindOceanUniforms(this.oceanUniforms),this.arenaSubRenderers=this.enemyRenderer.arenaSubRenderers,this.dissolvePool=new fc(28),this.shockwavePool=new vc(14),this.abilityVfxSuite=new fs,this.vfxPool=new qu,this.lightningPool=new iu,this.blackbodySmoke=new $d,this.scene.add(this.laserRenderer.group,this.enemyRenderer.group,this.dissolvePool.group,this.shockwavePool.group,this.abilityVfxSuite.group,this.vfxPool.group,this.lightningPool.mesh,this.blackbodySmoke.mesh),this.shardPhysics=new n0,await this.shardPhysics.init(),this.shardPhysics.setMaxShards(t.maxPhysicsShards),this.shardPhysics.syncIslandColliders(this.menuIslandsMap),this.scene.add(this.shardPhysics.group),this.setupPostprocessing(t.bloomIntensity,t.enableSmaa,t.enableChromaticAberration),this.syncArchipelagoMeshes(),this.syncCameraForPhase("MAIN_MENU",!0),this.camera.position.copy(this.camBasePos),this.camera.lookAt(this.camLookTarget),this.camera.updateMatrixWorld();const M=[this.enemyRenderer.group,this.dissolvePool.group,this.shockwavePool.group,this.abilityVfxSuite.group,this.vfxPool.group,this.lightningPool.mesh,this.blackbodySmoke.mesh,this.shardPhysics.group];for(let g=0;g<M.length;g++)M[g].visible=!1;this.renderer.compile(this.scene,this.camera);for(let g=0;g<M.length;g++)M[g].visible=!0;this.bindEvents(),this.unsubSystemPause=Cs.subscribeSystemPause(g=>{g||(this.lastFrameMs=performance.now())}),this.unsubStore=Z.subscribe((g,x)=>{if(g.save.settings.quality!==this.currentQuality&&this.applyQualityPreset(g.save.settings.quality),g.save.settings.cameraShake!==x.save.settings.cameraShake&&this.kinesthetics.setCameraShakeEnabled(g.save.settings.cameraShake),g.save.settings.reduceFlashes!==x.save.settings.reduceFlashes&&this.atmosphere.setReduceFlashes(!!g.save.settings.reduceFlashes),g.phase!==this.lastPhase){const _=this.lastPhase;this.lastPhase=g.phase,(_==="MAIN_MENU"||_==="BOOT"||_==="COLD_OPEN")&&g.phase!=="MAIN_MENU"&&g.phase!=="BOOT"&&g.phase!=="COLD_OPEN"&&(this.suppressNextBoardHydrationVfx=!0),this.onPhaseChanged(g.phase,_)}g.runSeed!==x.runSeed&&(this.suppressNextBoardHydrationVfx=!0,this.lastIslandsRef=null,this.lastPortalsRef=null,g.phase==="NIGHT_SIEGE"&&g.phase===x.phase?this.onPhaseChanged("NIGHT_SIEGE","MAIN_MENU"):g.phase!=="NIGHT_SIEGE"&&this.clearCombatRuntime()),g.phase==="NIGHT_SIEGE"&&x.phase==="NIGHT_SIEGE"&&g.runSeed===x.runSeed&&(g.skillCooldowns.SOLAR_SUPERNOVA>x.skillCooldowns.SOLAR_SUPERNOVA+1&&this.executeActiveSkillEffect("SOLAR_SUPERNOVA"),g.skillCooldowns.STORM_SURGE>x.skillCooldowns.STORM_SURGE+1&&this.executeActiveSkillEffect("STORM_SURGE"),g.skillCooldowns.PRISM_OVERDRIVE>x.skillCooldowns.PRISM_OVERDRIVE+1&&this.executeActiveSkillEffect("PRISM_OVERDRIVE"),g.ultimateActiveTimer>0&&x.ultimateActiveTimer<=0&&this.executeDawnbreakerCastEffect()),g.reviveUsed&&!x.reviveUsed&&g.runSeed===x.runSeed&&(x.phase==="SECOND_CHANCE_REVIVE"||x.phase==="NIGHT_SIEGE"||x.phase==="GAME_OVER")&&(this.combatBridge.onSecondWindRevive(this.activeWaveEnemies,this.shockwavePool,this.hexShield),this.shockwaveRadius=1.4,this.shockwaveIntensity=1.45)}),this.lastFrameMs=performance.now(),this.loop(this.lastFrameMs),window.setTimeout(()=>{this.disposed||this.isWebglContextLost||s0(this.renderer,this.scene,this.camera,{pbrLibrary:this.pbrLibrary,vfxPool:this.vfxPool,dissolvePool:this.dissolvePool,hexShield:this.hexShield,shockwavePool:this.shockwavePool,extraMaterials:[...this.enemyRenderer.getWarmupMaterials(),...this.abilityVfxSuite.getWarmupMaterials(),...this.lightningPool.getWarmupMaterials()],extraInstancedMaterials:[...this.enemyRenderer.getInstancedWarmupMaterials(),...this.abilityVfxSuite.getInstancedWarmupMaterials(),...this.blackbodySmoke.getWarmupMaterials(),...this.shardPhysics.getWarmupMaterials()]}).finally(()=>{this.disposed||xe.preloadKeysStaggered(gc,Object.keys(Sc),3)})},140)}syncPostprocessingRenderToScreen(){if(!this.composer)return;const e=this.composer.passes;let t=-1;for(let i=e.length-1;i>=0;i--)if(e[i]?.enabled){t=i;break}for(let i=0;i<e.length;i++)e[i].renderToScreen=i===t}handleDprReliefChange(e){if(this.disposed)return;this.smaaRelievedByDpr=e.disableSmaa;const t=Gt[this.currentQuality];this.smaaPass&&(this.smaaPass.enabled=t.enableSmaa&&!e.disableSmaa),this.syncPostprocessingRenderToScreen();const i=t.enableShadows&&!e.disableShadows;this.renderer.shadowMap.enabled!==i&&(this.renderer.shadowMap.enabled=i,this.sunLight.castShadow=i)}setupPostprocessing(e,t,i=!0){this.chromaticAllowedByQuality=i;const s=this.currentQuality==="PERFORMANCE"?3:this.currentQuality==="BALANCED"?4:5;if(this.composer){this.bloomEffect.intensity=e,this.bloomEffect.mipmapBlurPass.levels!==s&&(this.bloomEffect.mipmapBlurPass.levels=s,this.composer.setSize(Math.max(1,this.container.clientWidth),Math.max(1,this.container.clientHeight))),this.chromaticPass&&(this.chromaticPass.enabled=i&&this.chromaticPulse>_t.CHROMATIC_REST+18e-5),this.smaaPass&&(this.smaaPass.enabled=t),this.syncPostprocessingRenderToScreen();return}this.composer=new ph(this.renderer,{frameBufferType:rh});const a=new mh(this.scene,this.camera);this.composer.addPass(a),this.bloomEffect=new fh({mipmapBlur:!0,levels:s,luminanceThreshold:_t.BLOOM_LUMINANCE_THRESHOLD,luminanceSmoothing:_t.BLOOM_LUMINANCE_SMOOTHING,intensity:e,radius:.72}),this.chromaticEffect=new vh({offset:new K(_t.CHROMATIC_REST,_t.CHROMATIC_REST),radialModulation:!0,modulationOffset:.2}),this.shockwaveRefractionEffect=new gu,this.vignetteEffect=new gh({offset:_t.VIGNETTE_OFFSET,darkness:_t.VIGNETTE_DARKNESS}),this.composer.addPass(new Ga(this.camera,this.shockwaveRefractionEffect,this.bloomEffect,this.vignetteEffect)),this.chromaticPass=new Ga(this.camera,this.chromaticEffect),this.chromaticPass.enabled=!1,this.composer.addPass(this.chromaticPass);const o=new Sh;this.smaaPass=new Ga(this.camera,o),this.smaaPass.enabled=t,this.composer.addPass(this.smaaPass),this.syncPostprocessingRenderToScreen(),this.composer.setSize(Math.max(1,this.container.clientWidth),Math.max(1,this.container.clientHeight))}disposeTransientObjectTree(e){const t=new Set,i=new Set;e.traverse(s=>{if(s instanceof ee&&s.dispose(),s instanceof le||s instanceof nh||s instanceof fo||s instanceof lh){const a=s.geometry;a&&!a.userData?.sharedCachedGeometry&&!t.has(a)&&(t.add(a),a.dispose());const o=s.material,r=Array.isArray(o)?o:[o];for(const n of r)n&&!n.userData?.sharedCachedMaterial&&!i.has(n)&&(i.add(n),n.dispose())}})}clearAndDisposeGroup(e){e.children.length!==0&&(this.disposeTransientObjectTree(e),e.clear())}applyQualityPreset(e){this.currentQuality=e,this.smaaRelievedByDpr=!1;const t=Gt[e];if(Mr(e),xe.setTextureAnisotropy(e==="PERFORMANCE"?2:e==="BALANCED"?4:8),this.pbrLibrary?.setQualityPreset(e),this.renderer.shadowMap.enabled=t.enableShadows,this.sunLight.castShadow=t.enableShadows,(this.sunLight.shadow.mapSize.x!==t.shadowMapSize||this.sunLight.shadow.mapSize.y!==t.shadowMapSize)&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null)),this.oceanMesh){const i=this.oceanMesh.geometry,s=new $e(st.PLANE_SIZE,st.PLANE_SIZE,t.oceanSegments,t.oceanSegments);s.rotateX(-Math.PI/2),this.oceanMesh.geometry=s,i.dispose()}this.invalidateArchipelagoStaticBatch();for(const i of this.islandMeshes.values())this.islandsGroup.remove(i.group),this.disposeTransientObjectTree(i.group);this.islandMeshes.clear(),this.islandRotations.clear(),this.lastIslandsRef=null;for(const i of this.moduleMeshes.values())this.modulesGroup.remove(i.group),this.disposeTransientObjectTree(i.group);if(this.moduleMeshes.clear(),this.lastModulesRef=null,this.menuModuleHandle){this.menuDioramaGroup.remove(this.menuModuleHandle.group),this.disposeTransientObjectTree(this.menuModuleHandle.group);const i=Ye(1,0),s=Zi("SPLITTER",3,0,!1,this.envMap);s.group.position.set(i.x,.66,i.z),this.menuDioramaGroup.add(s.group),this.menuModuleHandle=s}this.shardPhysics.setMaxShards(t.maxPhysicsShards),this.fireflies&&(this.scene.remove(this.fireflies.points),this.fireflies.dispose()),this.fireflies=An(t.ambientParticleCount),this.scene.add(this.fireflies.points),this.setupPostprocessing(t.bloomIntensity,t.enableSmaa&&!this.smaaRelievedByDpr,t.enableChromaticAberration),this.dprScaler?.setQualityPreset(e,this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight),this.handleResize()}buildAmbientWildlife(e){this.seagulls=Qu(14),this.scene.add(this.seagulls.mesh),this.fireflies=An(e),this.scene.add(this.fireflies.points)}buildPrismCollectorInstanced(){this.prismCollectorGeo=new zn(Ca.MODULE_HIT_RADIUS*.95,Ca.MODULE_HIT_RADIUS*.99,36),this.prismCollectorGeo.rotateX(-Math.PI/2),this.prismCollectorAlphaAttr=new we(new Float32Array(48).fill(.34),1),this.prismCollectorAlphaAttr.setUsage(te),this.prismCollectorGeo.setAttribute("aRingAlpha",this.prismCollectorAlphaAttr),this.prismCollectorMat=new ve({transparent:!0,depthWrite:!1,blending:as,side:Pe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`
        attribute float aRingAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          #ifdef USE_INSTANCING_COLOR
            vColor = instanceColor;
          #else
            vColor = vec3(0.22, 0.74, 0.97);
          #endif
          vAlpha = aRingAlpha;
          vec4 wp = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          gl_Position = projectionMatrix * modelViewMatrix * wp;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.004) discard;
          gl_FragColor = vec4(vColor, vAlpha);
        }
      `}),this.prismCollectorInstanced=new ee(this.prismCollectorGeo,this.prismCollectorMat,48),this.prismCollectorInstanced.instanceMatrix.setUsage(te),this.prismCollectorInstanced.setColorAt(0,mo),this.prismCollectorInstanced.count=0,this.prismCollectorInstanced.visible=!1,this.prismCollectorInstanced.frustumCulled=!1,this.prismCollectorInstanced.renderOrder=7,this.prismCollectorGroup.add(this.prismCollectorInstanced)}buildMenuDiorama(){const e=[{q:1,r:0,biome:"RUNIC_PLATEAU",rotationSteps:0},{q:0,r:1,biome:"AMBER_VILLAGE",rotationSteps:4},{q:-1,r:1,biome:"AMBER_VILLAGE",rotationSteps:5},{q:-1,r:0,biome:"EMERALD_GROVE",rotationSteps:1},{q:0,r:-1,biome:"CRYSTAL_REEF",rotationSteps:2}];this.menuIslandsMap.clear(),this.menuModulesMap.clear(),this.menuIslandHandles.length=0;let t=1;for(const h of e){const l=at(h.q,h.r);this.menuIslandsMap.set(l,{q:h.q,r:h.r,biome:h.biome,rotationSteps:h.rotationSteps,isGreatSpire:!1,clusterId:t++,placedAtWave:0});const c=Ya(h.biome,h.rotationSteps,!1,this.envMap),d=Ye(h.q,h.r);c.group.position.set(d.x,0,d.z);for(const f of c.villageWindows)f.color.setRGB(1.08,.74,.28);this.menuDioramaGroup.add(c.group),this.menuIslandHandles.push(c)}for(const h of e){const l=this.menuIslandHandles.find((c,d)=>e[d]===h);l&&this.syncIslandHarborPierVisibility(l,h.q,h.r,this.menuIslandsMap)}const i=Ye(1,0),s={id:"menu_splitter_1_0",hexKey:at(1,0),q:1,r:0,type:"SPLITTER",level:3,rotationRad:0};this.menuModulesMap.set(s.hexKey,s);const a=Zi(s.type,s.level,s.rotationRad,!1,this.envMap);a.group.position.set(i.x,.66,i.z),this.menuDioramaGroup.add(a.group),this.menuModuleHandle=a,this.menuBridgeMeshes.length=0;const o=hr(this.menuIslandsMap);for(let h=0;h<o.length;h++){const l=Ki(o[h].biomeA,o[h].biomeB,this.envMap);mi(l,o[h],0),this.menuDioramaGroup.add(l),this.menuBridgeMeshes.push(l)}const r=wr(),n=Ye(0,1);r.position.set(0,.24,n.z+3.28),this.menuDioramaGroup.add(r),this.menuSailboat=r}syncIslandHarborPierVisibility(e,t,i,s){if(!e.harborPierGroup||e.harborPierWorldDirIndex===void 0)return;const a=bs[e.harborPierWorldDirIndex];if(!a)return;const o=t+a.q,r=i+a.r,n=o===0&&r===0||s.has(at(o,r));e.harborPierGroup.visible=!n}computeOceanShoreBoundSq(e,t){let i=16;for(let s=0;s<t;s++){const a=e[s];if(!a)continue;const o=Math.hypot(a.x,a.y)+Math.max(.5,a.z)+11.8;o>i&&(i=o)}return i*i}applyMenuOceanFoamCenters(){const e=this.oceanUniforms.uIslandCenters.value;e[0].set(0,0,2.75,1);let t=1;for(const i of this.menuIslandsMap.values()){if(t>=st.MAX_ISLAND_FOAM_CENTERS)break;const s=Ye(i.q,i.r);e[t].set(s.x,s.z,Ee.HEX_SIZE*.96,1),t++}this.dioramaBatcher&&(t=this.dioramaBatcher.appendOceanShorelineAnchors(e,t,st.MAX_ISLAND_FOAM_CENTERS)),this.oceanStaticShoreCount=t,this.oceanStaticMaxShoreBoundSq=this.computeOceanShoreBoundSq(e,t),this.oceanUniforms.uIslandCount.value=t,this.oceanUniforms.uMaxShoreBoundSq.value=this.oceanStaticMaxShoreBoundSq}rebuildGameplayOceanShoreCenters(e,t){const i=this.oceanUniforms.uIslandCenters.value;i[0].set(0,0,2.75,1);let s=1;const a=st.MAX_ISLAND_FOAM_CENTERS-18;for(const o of e.values()){if(s>=a)break;let r=!1;for(let n=0;n<bs.length;n++){const h=bs[n],l=o.q+h.q,c=o.r+h.r;if((l!==0||c!==0)&&!e.has(at(l,c))){r=!0;break}}r&&(de(o.q,o.r,U),i[s].set(U.x,U.z,Ee.HEX_SIZE*.96,1),s++)}if(s<a)for(const o of e.values()){if(s>=a)break;let r=!1;for(let n=0;n<bs.length;n++){const h=bs[n],l=o.q+h.q,c=o.r+h.r;if((l!==0||c!==0)&&!e.has(at(l,c))){r=!0;break}}r||(de(o.q,o.r,U),i[s].set(U.x,U.z,Ee.HEX_SIZE*.96,1),s++)}for(let o=0;o<t.length&&s<st.MAX_ISLAND_FOAM_CENTERS-10;o++){const r=t[o];de(r.q,r.r,U),i[s++].set(U.x,U.z,1.88,1)}this.dioramaBatcher&&(s=this.dioramaBatcher.appendOceanShorelineAnchors(i,s,st.MAX_ISLAND_FOAM_CENTERS-5)),this.oceanStaticShoreCount=s,this.oceanStaticMaxShoreBoundSq=this.computeOceanShoreBoundSq(i,s),this.oceanUniforms.uIslandCount.value=s,this.oceanUniforms.uMaxShoreBoundSq.value=this.oceanStaticMaxShoreBoundSq}buildAimReticle(){this.aimReticleShaderMat=new ve({transparent:!0,depthWrite:!1,blending:as,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uTime:{value:0},uColor:{value:new G("#fbbf24")},uLocked:{value:0}},vertexShader:`
        varying vec2 vLocalXZ;
        void main() {
          vLocalXZ = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uLocked;
        varying vec2 vLocalXZ;

        void main() {
          float r = length(vLocalXZ);
          if (r > 0.98 || r < 0.08) discard;
          float safeX = abs(vLocalXZ.x) < 1e-4 ? (vLocalXZ.x >= 0.0 ? 1e-4 : -1e-4) : vLocalXZ.x;
          float ang = atan(vLocalXZ.y, safeX);

          // Razor-thin outer & inner engraved astrolabe compass hairlines (zero thick yellow donut!)
          float outerR = 0.78;
          float innerR = 0.42;
          float outerLine = exp(-pow((r - outerR) * 82.0, 2.0));
          float innerLine = exp(-pow((r - innerR) * 88.0, 2.0));

          // 12 degree notches + 4 open-center cardinal sight hairs
          float tick12 = pow(max(0.0, cos(ang * 12.0 + uTime * 0.8)), 30.0)
            * smoothstep(outerR - 0.055, outerR - 0.01, r)
            * (1.0 - smoothstep(outerR + 0.01, outerR + 0.055, r));
          float cross4 = pow(max(0.0, cos(ang * 4.0)), 46.0)
            * smoothstep(0.18, 0.26, r)
            * (1.0 - smoothstep(outerR + 0.04, outerR + 0.12, r));

          float softGlow = exp(-pow((r - outerR) * 14.0, 2.0)) * (0.14 + 0.10 * uLocked);
          float alpha = clamp(outerLine * 0.72 + innerLine * 0.48 + tick12 * 0.62 + cross4 * 0.68 + softGlow, 0.0, 0.86);
          if (alpha <= 0.006) discard;

          vec3 col = clamp(mix(uColor, vec3(1.0, 0.96, 0.84), outerLine * 0.35), vec3(0.0), vec3(1.08));
          gl_FragColor = vec4(col, alpha);
        }
      `});const e=new $e(2,2);e.rotateX(-Math.PI/2),this.aimReticleOuter=new le(e,this.aimReticleShaderMat),this.aimReticleOuter.renderOrder=9;const t=new It(.16,0);t.scale(.85,1.35,.85);const i=t.toNonIndexed();t.dispose(),i.computeVertexNormals(),this.aimReticleJewelMat=new Dt({color:"#fef3c7",emissive:"#d97706",emissiveIntensity:.62,roughness:.14,metalness:.24,flatShading:!0}),this.aimReticleInner=new le(i,this.aimReticleJewelMat),this.aimReticleInner.position.y=.28,this.aimReticleInner.renderOrder=9;const s=new Dt({color:"#fbbf24",emissive:"#92400e",emissiveIntensity:.2,roughness:.25,metalness:.78}),a=new le(new ts(.22,.018,6,20),s);a.rotation.x=Math.PI/2,this.aimReticleInner.add(a),this.aimReticleGroup.add(this.aimReticleOuter,this.aimReticleInner),this.aimReticleGroup.position.y=.22,this.aimReticleGroup.visible=!1}buildFtueHighlightRing(){this.ftueRingShaderMat=new ve({transparent:!0,depthWrite:!1,blending:as,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uTime:{value:0},uColor:{value:new G("#fbbf24")}},vertexShader:`
        varying vec2 vLocalXZ;
        void main() {
          vLocalXZ = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vLocalXZ;

        void main() {
          float r = length(vLocalXZ);
          if (r > 0.99 || r < 0.20) discard;
          float safeX = abs(vLocalXZ.x) < 1e-4 ? (vLocalXZ.x >= 0.0 ? 1e-4 : -1e-4) : vLocalXZ.x;
          float ang = atan(vLocalXZ.y, safeX);

          float rimR = 0.84;
          float innerR = 0.64;
          float rimLine = exp(-pow((r - rimR) * 76.0, 2.0));
          float innerLine = exp(-pow((r - innerR) * 86.0, 2.0)) * (0.55 + 0.45 * sin(ang * 6.0 - uTime * 3.0));
          float ticks = pow(max(0.0, cos(ang * 8.0 + uTime * 1.2)), 26.0)
            * smoothstep(rimR - 0.06, rimR - 0.01, r)
            * (1.0 - smoothstep(rimR + 0.01, rimR + 0.06, r));
          float pulseWave = exp(-pow((fract(r * 2.0 - uTime * 0.65) - 0.5) * 9.0, 2.0))
            * smoothstep(0.35, 0.55, r) * (1.0 - smoothstep(0.78, 0.96, r));

          float alpha = clamp(rimLine * 0.76 + innerLine * 0.36 + ticks * 0.66 + pulseWave * 0.22, 0.0, 0.88);
          if (alpha <= 0.006) discard;

          vec3 col = clamp(mix(uColor, vec3(1.0, 0.96, 0.85), rimLine * 0.3), vec3(0.0), vec3(1.08));
          gl_FragColor = vec4(col, alpha);
        }
      `});const e=new $e(3.1,3.1);e.rotateX(-Math.PI/2),this.ftueRingOuter=new le(e,this.ftueRingShaderMat),this.ftueRingOuter.renderOrder=10,this.ftueChevron=new pe,this.ftueChevron.position.y=1.58;const t=new Ls(.24,.56,6);t.rotateX(Math.PI);const i=t.toNonIndexed();t.dispose(),i.computeVertexNormals();const s=new Ls(.24,.22,6),a=s.toNonIndexed();s.dispose(),a.computeVertexNormals(),this.ftueJewelMat=new Dt({color:"#fef08a",emissive:"#d97706",emissiveIntensity:.68,roughness:.14,metalness:.2,flatShading:!0});const o=new Dt({color:"#fbbf24",emissive:"#92400e",emissiveIntensity:.22,roughness:.25,metalness:.78}),r=new le(i,this.ftueJewelMat),n=new le(a,this.ftueJewelMat);n.position.y=.39;const h=new le(new ts(.28,.024,6,20),o);h.rotation.x=Math.PI/2,h.position.y=.28,r.renderOrder=10,n.renderOrder=10,h.renderOrder=10,this.ftueChevron.add(r,n,h),this.ftueHighlightGroup.add(this.ftueRingOuter,this.ftueChevron),this.ftueHighlightGroup.visible=!1}registerScreenProjectionHelper(){const e=(n,h,l)=>{if(this.disposed||!this.camera||!this.renderer)return{x:window.innerWidth*.5,y:window.innerHeight*.5,visible:!1};this.camera.updateMatrixWorld();const c=this.renderer.domElement.getBoundingClientRect(),d=c.width||window.innerWidth||1,f=c.height||window.innerHeight||1;if(this.camSpaceScratch.set(n,h,l).applyMatrix4(this.camera.matrixWorldInverse),this.camSpaceScratch.z>-.35){const S=c.left+d*.5,M=c.top+f*.5,g=Math.hypot(this.camSpaceScratch.x,this.camSpaceScratch.y),x=g>1e-4?this.camSpaceScratch.x/g:0,y=g>1e-4?-this.camSpaceScratch.y/g:1;return{x:S+x*2400,y:M+y*2400,visible:!1}}this.projScratch.set(n,h,l).project(this.camera);const v=c.left+(this.projScratch.x*.5+.5)*d,u=c.top+(-this.projScratch.y*.5+.5)*f,p=this.projScratch.z>=-1&&this.projScratch.z<=1&&this.projScratch.x>=-1.04&&this.projScratch.x<=1.04&&this.projScratch.y>=-1.04&&this.projScratch.y<=1.04;return{x:v,y:u,visible:p}};this.projectFn=e,window.__projectWorldToScreen=e;const t=()=>this.activeWaveEnemies;this.enemiesSnapshotFn=t,window.__getActiveEnemiesSnapshot=t;const i=()=>this.combatBridge.activeSeaEvents;this.seaEventsSnapshotFn=i,window.__getActiveSeaEventsSnapshot=i;const s=()=>this.combatBridge.coherenceState;this.coherenceStateFn=s,window.__getCoherenceState=s;const a=n=>{const h=Math.max(320,window.innerWidth||800),l=-(n/h)*Math.PI*1.65;this.menuOrbitAngle+=l,this.menuSwipeVel=l*38};this.rotateWardrobeFn=a,window.__rotateWardrobeCamera=a;const o=()=>{if(!this.combatBridge.requestCoherenceImpulse())return!1;const h=Z.getState();this.abilityVfxSuite?.triggerCoherenceSurge(h.tracedRays,h.modulesMap,h.energizedModuleIds,h.beaconAngleRad);const l=h.heliosPrologueStage!=="NONE";if(this.spawnOceanRippleBound(0,0,"#fde047",1.38,22),this.spawnOceanBurstLightBound(0,0,"#fde047",18,l?.85:2.05,.85),l||(this.shockwaveRefractionEffect?.triggerAnticipationDip(.5,.11),this.shockwaveRefractionEffect?.triggerWave(0,1.4,0,{maxRadius:.92,durationSec:.62,amplitude:.036,ringWidth:.095,tintHex:"#67e8f9"}),this.shockwaveRefractionEffect?.triggerImpactFlash(.55,.09,"#fde047"),this.kinesthetics.triggerFovPunch(1.9,.09,.36)),this.lightningPool){let c=0;for(let d=0;d<h.tracedRays.length&&c<8;d++){const f=h.tracedRays[d];if(f.isSpireCelestialBeam||f.isTeslaSeaFence)continue;const v=f.depth===0&&Math.hypot(f.startX,f.startZ)<1.8;this.lightningPool.spawnBolt(v?0:f.startX,v?4.55:1.72,v?0:f.startZ,f.endX,f.hitModuleId?1.72:.55,f.endZ,f.haloHex||"#67e8f9",{durationSec:.34,width:.28,jitter:.88,forks:2}),c++}}this.shockwavePool.spawnShockwave({x:0,y:.42,z:0,startRadius:.9,maxRadius:15.5,durationSec:.65,style:"PARRY_DEFLECT"}),l||(this.kinesthetics.triggerHitStop(24,.16),this.kinesthetics.triggerDirectionalShake(Math.cos(h.beaconAngleRad),Math.sin(h.beaconAngleRad),.34,.09)),this.chromaticPulse=Math.max(this.chromaticPulse,8e-4);for(const c of h.modulesMap.values()){if(h.energizedModuleIds.length>0&&!h.energizedModuleIds.includes(c.id))continue;de(c.q,c.r,U);const d=zt[c.type].beamHaloHex;this.spawnOceanRippleBound(U.x,U.z,d,.92,16),this.vfxPool.spawnMultiLayerImpact({x:U.x,y:1.42,z:U.z,colorHex:d,burstShape:"RADIAL_STAR",sparkCount:12,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1.15})}return h.heliosPrologueStage!=="NONE"&&h.recordHeliosSkillBit(wi.COHERENCE),!0};this.coherenceTriggerFn=o,window.__triggerCoherenceImpulse=o;const r=()=>{const n=this.dprScaler?.getTelemetry();return{avgFps:n?n.fps:60,p95FrameMs:n?n.p95FrameMs:16.67,activeQualityPreset:this.currentQuality,geometries:this.renderer?.info.memory.geometries??0,textures:this.renderer?.info.memory.textures??0,programs:this.renderer?.info.programs?.length??0,drawCalls:this.renderer?.info.render.calls??0,triangles:this.renderer?.info.render.triangles??0,currentDpr:this.dprScaler?this.dprScaler.getCurrentDpr():this.renderer?.getPixelRatio()??1,islandMeshes:this.islandMeshes.size,moduleMeshes:this.moduleMeshes.size,collectorRings:this.prismCollectorIds.length,activeEnemies:this.activeWaveEnemies.length}};this.memoryDiagFn=r,window.__getEngineMemoryDiagnostics=r}onPhaseChanged(e,t){if((t==="MAIN_MENU"||t==="COLD_OPEN")&&e!=="MAIN_MENU"&&e!=="COLD_OPEN"&&(this.lastIslandsRef=null,this.lastPortalsRef=null),e==="COLD_OPEN"){this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null),this.atmosphere.setPhase("STORM_NIGHT",!1),this.syncCameraForPhase("COLD_OPEN",!1);return}if(e==="MAIN_MENU"){this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null),this.syncCameraForPhase("MAIN_MENU",!1);return}if(e!=="NIGHT_SIEGE"&&(this.heliosLastSeenStage="NONE"),e==="DAY_BUILD"){this.clearCombatRuntime(),this.lastPortalsRef=null,this.orbitInertiaVelRad=0,this.isPanningCamera=!1,this.isOrbitingCamera=!1,t==="NIGHT_SIEGE"&&Z.getState().bossHud!==null&&Z.setState({bossHud:null,enemiesAlive:0}),this.atmosphere.setBossPhase2SkyTint(null),this.syncCameraForPhase("DAY_BUILD",!1);return}if(e==="OPTICS_SETUP"){t!=="DAY_BUILD"&&(this.orbitInertiaVelRad=0,this.isPanningCamera=!1,this.isOrbitingCamera=!1),(t==="MAIN_MENU"||t==="COLD_OPEN"||t==="BOOT")&&(this.clearCombatRuntime(),this.lastPortalsRef=null),this.atmosphere.setBossPhase2SkyTint(null),this.syncCameraForPhase("OPTICS_SETUP",!1);return}if(e==="NIGHT_SIEGE"){this.syncCameraForPhase("NIGHT_SIEGE",!1),t!=="GAME_OVER"&&t!=="SECOND_CHANCE_REVIVE"&&this.startWaveCombatRuntime();return}if(e==="CAMPAIGN_VICTORY"){this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null),this.atmosphere.setActNumber(4),this.atmosphere.setPhase("DAY",!1),this.shockwavePool.spawnShockwave({x:0,y:.34,z:0,startRadius:1.5,maxRadius:30,durationSec:1.45,style:"DAWNBREAKER"}),this.shockwaveRadius=1.5,this.shockwaveIntensity=1.55,this.syncCameraForPhase("CAMPAIGN_VICTORY",!1);return}e==="RELIC_DRAFT"&&(this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null))}isPortraitViewport(){const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);return e<t}getPortraitScaleFactor(){const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),i=e/t;return i>=1?1:Math.min(1.68,1/Math.pow(i,.55))}computeMenuCameraPose(e,t,i,s=!1){if(i){const r=window.__wardrobeShowcaseShift;if(s&&!r){const l=(t?16:14.9)*e,c=Math.cos(this.menuOrbitAngle),d=-Math.sin(this.menuOrbitAngle),f=t?1.95:3.05;return{tx:Math.sin(this.menuOrbitAngle)*l+c*(f*.48),ty:t?8*Math.min(1.35,e):6.85,tz:Math.cos(this.menuOrbitAngle)*l+d*(f*.48),lx:c*f,ly:t?1.95:2.85,lz:d*f}}const n=(t?13.8:13.2)*e,h={tx:Math.sin(this.menuOrbitAngle)*n,ty:t?8.2*Math.min(1.35,e):7.4,tz:Math.cos(this.menuOrbitAngle)*n,lx:0,ly:t?1.8:2.8,lz:0};return r?this.applyWardrobeShowcaseShift(h,r):h}const a=!t&&Math.max(1,this.container.clientHeight)<=520,o=(t?17.8:a?17.6:17.2)*e;return{tx:Math.sin(this.menuOrbitAngle)*o,ty:t?11.4*e:a?10.2:10.4,tz:Math.cos(this.menuOrbitAngle)*o,lx:0,ly:t?1.95:a?1.85:2.05,lz:0}}applyWardrobeShowcaseShift(e,t){const i=Math.max(.55,Math.min(1.4,t.zoom||1)),s=e.lx+(e.tx-e.lx)*i,a=e.ly+(e.ty-e.ly)*i,o=e.lz+(e.tz-e.lz)*i,r=e.lx-s,n=e.ly-a,h=e.lz-o,l=Math.hypot(r,n,h)||1,c=r/l,d=n/l,f=h/l;let v=-f,u=c;const p=Math.hypot(v,u)||1;v/=p,u/=p;const S=-u*d,M=u*c-v*f,g=v*d,x=Math.max(1,this.container.clientHeight),y=(this.camera.fov||45)*Math.PI/180,_=2*l*Math.tan(y/2)/x,A=-t.dx*_,C=t.dy*_,w=v*A+S*C,R=M*C,I=u*A+g*C;return{tx:s+w,ty:a+R,tz:o+I,lx:e.lx+w,ly:e.ly+R,lz:e.lz+I}}computePrologueCameraPose(e,t){const i=Math.sin(this.elapsedSec*.35)*1.4;return e<=0?{tx:-14.5*t+i,ty:6.4*t,tz:-11.5*t,lx:-2.5,ly:2.6,lz:-2}:e===1?{tx:10.5*t+i*.6,ty:8.2*t,tz:12.8*t,lx:0,ly:3.4,lz:0}:{tx:i*.5,ty:13.8*t,tz:17.5*t,lx:0,ly:2.3,lz:0}}getArchipelagoCameraPullback(){const e=Z.getState();let t=4;for(const a of e.islandsMap.values()){de(a.q,a.r,U);const o=Math.hypot(U.x,U.z);o>t&&(t=o)}const i=Math.max(0,t-5),s=Math.min(this.container.clientWidth||9999,this.container.clientHeight||9999);return Math.min(s<=540?4.4:7.8,i)}syncCameraForPhase(e,t,i=1.15){const s=this.getPortraitScaleFactor(),a=this.isPortraitViewport(),o=!a&&Math.max(1,this.container.clientHeight)<=520,r=o?1.12:1,n=Z.getState(),h=this.heliosCamOverrideActive&&n.heliosPrologueStage!=="NONE",l=(h?this.heliosCamOverrideZoom:n.cameraZoom)*r,c=this.getArchipelagoCameraPullback(),d=a?1.6:o?.65:0,f=h?this.heliosCamOverrideYaw:n.cameraYawRad,v=Math.sin(f),u=Math.cos(f);this.baseCameraFov=s>1.08?53:46,this.camera.fov=this.baseCameraFov+(this.kinesthetics?.getFovOffsetDeg()??0),this.camera.updateProjectionMatrix();let p=0,S=22*s,M=23*s,g=0,x=1,y=d,_=!1,A=22;if(e==="COLD_OPEN"){const C=this.computePrologueCameraPose(n.prologueFrameIndex,s);p=C.tx,S=C.ty,M=C.tz,g=C.lx,x=C.ly,y=C.lz}else if(e==="MAIN_MENU"||e==="BOOT"){const C=n.activeModal==="SKINS"||n.activeModal==="WARDROBE",w=this.computeMenuCameraPose(s,a,C);p=w.tx,S=w.ty,M=w.tz,g=w.lx,x=w.ly,y=w.lz}else if(e==="CAMPAIGN_VICTORY"){const C=19.5*s;p=Math.sin(this.menuOrbitAngle)*C,S=13.5*s,M=Math.cos(this.menuOrbitAngle)*C,x=1.8,y=0}else if(e==="DAY_BUILD"){_=!0;const C=o?1.07:1,w=1.15+d,R=(19.6+c*.45)*s*l*C;A=Math.max(4,R-w),S=(19.2+c*.45)*s*l*C,x=.72,g=n.cameraPanX+v*w,y=n.cameraPanZ+u*w,p=g+v*A,M=y+u*A}else if(e==="OPTICS_SETUP"){_=!0;const C=.8+d,w=(18.4+c*.45)*s*l;A=Math.max(4,w-C),S=(21.6+c*.45)*s*l,x=.78,g=n.cameraPanX+v*C,y=n.cameraPanZ+u*C,p=g+v*A,M=y+u*A}else{_=!0;const C=a?1.08:1,w=1+d,R=(23.8+c*.5)*s*l*C;A=Math.max(4,R-w),S=(25.2+c*.5)*s*l*C,x=.72,g=n.cameraPanX+v*w,y=n.cameraPanZ+u*w,p=g+v*A,M=y+u*A}if(_){if(!this.useCylindricalTacticalOrbit){const C=this.camBasePos.x-this.camLookTarget.x,w=this.camBasePos.z-this.camLookTarget.z,R=Math.hypot(C,w);this.visualOrbitYaw=R>.1?Math.atan2(C,w):f,this.visualOrbitRadius=R>.5?R:A,this.visualOrbitHeight=this.camBasePos.y}this.desiredOrbitYaw=f,this.desiredOrbitRadius=A,this.desiredOrbitHeight=S}this.useCylindricalTacticalOrbit=_,this.camDesiredPos.set(p,S,M),this.camDesiredLook.set(g,x,y),this.camDampLambda=i<=.08?28:i<=.35?12.5:3.6/Math.max(.25,i),t&&(this.camBasePos.copy(this.camDesiredPos),this.camLookTarget.copy(this.camDesiredLook),this.visualOrbitYaw=this.desiredOrbitYaw,this.visualOrbitRadius=this.desiredOrbitRadius,this.visualOrbitHeight=this.desiredOrbitHeight)}startWaveCombatRuntime(){const e=Z.getState(),t=Cs.getFlagNumber("DIFFICULTY_SCALE",1),i=e.dailyStormSetup?.combinedMechanics??ba,s=e.runMode==="DAILY_STORM"?e.dailySeedCode+e.wave*7919>>>0:(e.runSeed^Math.imul(e.wave,2654435761))>>>0||1,a=dt(s);this.combatBridge.clearAll(this.activeWaveEnemies);const o=e.upcomingWaveQueue??Lh(e.wave,t,a,e.islandsMap,{mode:e.runMode,ascensionLevel:e.ascensionLevel,dailyMutators:i,preferredRegion:e.currentRegion,includeCapsuleChallengeWarlord:e.pendingCapsuleChallenge});this.spawnQueue={pending:o.pending,spawnTimer:o.spawnTimer,spawnInterval:o.spawnInterval,whirlpools:[...o.whirlpools],scheduledGeyserSpawnSec:o.scheduledGeyserSpawnSec,echelon1EndIndex:o.echelon1EndIndex,echelon2EndIndex:o.echelon2EndIndex,echelon1TargetSec:o.echelon1TargetSec,echelon2TargetSec:o.echelon2TargetSec,rewardScale:o.rewardScale,flankBreachPortal:o.flankBreachPortal?{...o.flankBreachPortal}:void 0},this.spawnPendingCursor=0,this.peakWaveChainRayDps=0,this.loneStragglerSec=0,this.siegeEchelon=1,this.siegeWaveElapsedSec=0,this.crimsonSpawnTimer=.85,this.lastCrimsonSectorIndex=-1,this.crimsonPortals=[...this.spawnQueue.whirlpools],e.setSiegeEscalationState(1,this.spawnQueue.pending.length,!1);const r=e.runMode==="ARCHITECT_TRIALS"&&Hh(e.activeTrialId)?zh[e.activeTrialId].customBrigScheduleSec:void 0;this.combatBridge.resetForNewWave(o.scheduledGeyserSpawnSec??0,e.wave,e.runSeed,r),this.atmosphere.setBossPhase2SkyTint(null),this.enemyRenderer.setWhirlpools(this.spawnQueue.whirlpools,!1,e.currentRegion),this.lastPortalsRef=this.spawnQueue.whirlpools;let n=0;for(const h of e.islandsMap.values()){de(h.q,h.r,U);const l=Math.hypot(U.x,U.z);l>n&&(n=l)}this.dioramaBatcher.setArchipelagoMaxRadius(n,e.seaPowerNodes,this.spawnQueue.whirlpools),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes),this.waveCombatStarted=!0,this.waveCompletingGuard=!1,this.wasNarrativeFrozenInSiege=Ua(e),this.autoGyroEvalTimer=0,this.cachedAutoGyroAngle=null,this.autoGyroLockedEnemyId=null}clearCombatRuntime(){this.combatBridge.clearAll(this.activeWaveEnemies),this.arenaSubRenderers?.clearAll(),this.dissolvePool?.clearAll(),this.abilityVfxSuite?.clearAll(),this.lightningPool?.clearAll(),this.blackbodySmoke?.clearAll(),this.shockwaveRefractionEffect?.clearAll(),this.shockwavePool?.clearAll(),this.vfxPool?.clearAll();for(let e=0;e<this.skillWaveFronts.length;e++)this.skillWaveFronts[e].active=!1,this.skillWaveFronts[e].hitEnemyIds.clear();this.shockwaveRadius=0,this.shockwaveIntensity=0,this.chromaticPulse=0;for(let e=0;e<this.oceanRipples.length;e++)this.oceanRipples[e].intensity=0,this.oceanRipples[e].radius=0;for(let e=0;e<this.oceanBurstLights.length;e++)this.oceanBurstLights[e].intensity=0,this.oceanBurstLights[e].ageSec=99;this.spawnQueue=null,this.spawnPendingCursor=0,this.peakWaveChainRayDps=0,this.crimsonPortals.length=0,this.lastCrimsonSectorIndex=-1,this.waveCombatStarted=!1,this.waveCompletingGuard=!1,this.lastPortalsRef=null,this.enemyRenderer?.clearAll()}executeActiveSkillEffect(e){const t=Z.getState(),i=Os[e],s=Eo(t.previewBeamEffectId??t.save.equippedBeamEffect),a=Ci[s].impactBurstShape,o=fs.summarizeBuildInfusion(t.modulesMap,this.skillInfusionScratch);this.combatBridge.onActiveSkillCast(e,!!t.aggregatedBuildStats.hasSupernovaEchoRing,this.activeWaveEnemies),this.chromaticPulse=7e-4;let r=0;for(const p of t.islandsMap.values()){de(p.q,p.r,U);const S=Math.hypot(U.x,U.z);S>r&&(r=S)}const n=r>0?r+Ee.HEX_SIZE:0,h=e==="SOLAR_SUPERNOVA"?Math.min(15.2,Math.max(et.SUPERNOVA_BEACON_MIN_RADIUS,n+2.8)):Math.min(15.5,Math.max(et.TSUNAMI_INNER_REEF_MIN_RADIUS,n+3.2)),l=Yd({castSource:t.lastSkillCastSource??"HUD_BUTTON",autoGyro:t.autoGyro,isHeliosPrologue:t.heliosPrologueStage!=="NONE",hasCursorWorld:this.hasAimCursorWorld,cursorWorldX:this.lastAimCursorWorld.x,cursorWorldZ:this.lastAimCursorWorld.z,beaconAngleRad:t.beaconAngleRad,beaconAimDistance:t.beaconAimDistance,enemies:this.activeWaveEnemies,projectiles:this.combatBridge.activeProjectiles},this.skillTargetScratch),c=Math.cos(l.aimAngleRad),d=Math.sin(l.aimAngleRad);this.kinesthetics.triggerEmitterRecoil(c,d,1.38);const f=Math.max(1,t.aggregatedBuildStats.overdriveMultiplier??1),v=cr(t.tracedRays,t.aggregatedBuildStats.baseBeaconDps,f);v>this.peakWaveChainRayDps&&(this.peakWaveChainRayDps=v);const u=t.heliosPrologueStage!=="NONE";if(e==="SOLAR_SUPERNOVA"){const p=this.abilityVfxSuite.triggerSolarSupernova({effectiveRadius:h,aimRad:l.aimAngleRad,targetEpicenterXZ:{x:l.targetX,z:l.targetZ},modulesMap:t.modulesMap,enemyPositionsXZ:this.activeWaveEnemies});u||this.shockwaveRefractionEffect?.triggerAnticipationDip(.46,.1),$.playSkillInfusionLayer(0,p,o.dominant,o.prismCount),this.queueSkillWaveFront("SOLAR_SUPERNOVA",h,h,l.targetX,l.targetZ,l.aimAngleRad,dr("SOLAR_SUPERNOVA",t.aggregatedBuildStats.baseBeaconDps,this.peakWaveChainRayDps),i.pushbackForce,o.dominant==="VOID"?"#c084fc":i.accentHex,a,o)}else if(e==="STORM_SURGE"){const p=Math.max(h+4.5,et.TSUNAMI_CONE_MAX_RADIUS),S=this.abilityVfxSuite.triggerTidalTsunami({effectiveRadius:h,coneMaxRadius:p,aimRad:l.aimAngleRad,modulesMap:t.modulesMap});u||this.shockwaveRefractionEffect?.triggerAnticipationDip(.36,.1),this.shockwaveRefractionEffect?.triggerWaterEdgeRipple(u?.42:.68),$.playSkillInfusionLayer(1,S,o.dominant,o.prismCount),this.queueSkillWaveFront("STORM_SURGE",h,p,l.targetX,l.targetZ,l.aimAngleRad,dr("STORM_SURGE",t.aggregatedBuildStats.baseBeaconDps,this.peakWaveChainRayDps),i.pushbackForce,o.hasCryo?"#7dd3fc":i.accentHex,a,o)}else if(e==="PRISM_OVERDRIVE"){const p=this.abilityVfxSuite.triggerPrismOverdriveCast(t.modulesMap,t.beaconAngleRad);if($.playSkillInfusionLayer(2,p,o.dominant,o.prismCount),this.shockwaveRadius=1.4,this.shockwaveIntensity=u?.85:1.15,this.hexShield.triggerShieldRipple(this.ftuePosScratch.set(0,1,0),.98),this.spawnOceanRippleBound(0,0,o.primaryHex,1.05,19),this.spawnOceanBurstLightBound(0,0,o.primaryHex,16,u?.78:1.28,.98),u||(this.shockwaveRefractionEffect?.triggerWave(0,2.2,0,{maxRadius:.78,durationSec:.52,amplitude:.022,ringWidth:.082,tintHex:o.primaryHex}),this.shockwaveRefractionEffect?.triggerImpactFlash(.16,.08,o.secondaryHex),this.kinesthetics.triggerFovPunch(1.6,.09,.38),this.kinesthetics.triggerDirectionalShake(-c,-d,.36,.1)),this.lightningPool){let S=0;for(const M of t.modulesMap.values()){if(S>=12)break;de(M.q,M.r,U);const g=zt[M.type]?.beamHaloHex??"#c084fc",x=Math.atan2(U.z,U.x);this.lightningPool.spawnBolt(Math.cos(x)*1.32,4.54,Math.sin(x)*1.32,U.x,1.72,U.z,g,{durationSec:.25,width:.16,jitter:.58,forks:2}),S++}}}}queueSkillWaveFront(e,t,i,s,a,o,r,n,h,l,c){const d=this.skillWaveFronts[this.skillWaveFrontCursor];this.skillWaveFrontCursor=(this.skillWaveFrontCursor+1)%this.skillWaveFronts.length,d.active=!0,d.skillId=e,d.ageSec=0,d.detonationDelaySec=.095,d.detonatedImpulseFired=!1,d.meteorTouchdownFired=!1,d.travelDurationSec=e==="SOLAR_SUPERNOVA"?.72:.9,d.startRadius=e==="SOLAR_SUPERNOVA"?1.45:1.65,d.maxRadius=t,d.coneMaxRadius=i,d.targetX=s,d.targetZ=a,d.aimAngleRad=o,d.scaledDamage=Math.max(1,Math.round(r)),d.pushbackForce=n,d.accentHex=h,d.burstShape=l,d.hasCryo=c.hasCryo,d.hasStorm=c.hasStorm,d.hasPlasma=c.hasPlasma,d.rippleBudget=6,d.hitEnemyIds.clear()}stepActiveSkillWaveFronts(e){for(let t=0;t<this.skillWaveFronts.length;t++){const i=this.skillWaveFronts[t];if(!i.active||(i.ageSec+=e,i.ageSec<i.detonationDelaySec))continue;const s=i.skillId==="STORM_SURGE",a=Math.cos(i.aimAngleRad),o=Math.sin(i.aimAngleRad);if(!i.detonatedImpulseFired){i.detonatedImpulseFired=!0,this.shockwaveRadius=1.45,this.shockwaveIntensity=s?1.42:1.25;const f=Wa(this.combatBridge.activeProjectiles,0,0,Math.min(10.5,i.maxRadius*.85));f.count>0&&(Z.getState().applyCombatOutcome({beaconDamage:0,aegisShieldGained:0,goldGained:0,shardsGained:f.count*4,scoreGained:f.count*35,enemiesSlainCount:0,elitesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:Z.getState().enemiesPending,bossInfo:Z.getState().bossHud}),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"PERFECT_PARRY",x:f.lastX,y:1.9,z:f.lastZ,shardsGranted:f.count*4,colorHex:s?"#38bdf8":"#fde047"})),Z.getState().heliosPrologueStage!=="NONE"||(s?(this.shockwaveRefractionEffect?.triggerWave(0,.9,0,{maxRadius:1.12,durationSec:.84,amplitude:.026,ringWidth:.1,tintHex:i.accentHex}),this.kinesthetics.triggerFovPunch(2,.1,.46),this.kinesthetics.triggerDirectionalShake(-a,-o,.44,.12)):(this.kinesthetics.triggerFovPunch(2.3,.11,.48),this.kinesthetics.triggerHitStop(26,.16),this.kinesthetics.triggerDirectionalShake(-a,-o,.46,.13)))}if(!s&&!i.meteorTouchdownFired&&i.ageSec>=et.SUPERNOVA_METEOR_TOUCHDOWN_SEC){i.meteorTouchdownFired=!0;const f=i.targetX,v=i.targetZ,u=et.SUPERNOVA_METEOR_RADIUS,p=u*u;this.shockwavePool.spawnShockwave({x:f,y:.36,z:v,startRadius:.65,maxRadius:u+1.4,durationSec:.56,style:"SOLAR_SUPERNOVA"}),this.shardPhysics.spawnCrystalBurst(f,v,i.accentHex,14),this.spawnOceanRippleBound(f,v,i.accentHex,1.32,u+2.5),this.spawnOceanBurstLightBound(f,v,i.accentHex,16.5,1.35,.85),this.vfxPool.spawnMultiLayerImpact({x:f,y:.88,z:v,normalX:0,normalZ:1,colorHex:i.accentHex,burstShape:i.burstShape,sparkCount:18,smokeKind:"EMBER_SMOKE",smokeCount:4,decalKind:null,scale:1.55}),Gh(this.combatBridge.activeLavaPools,f,v,et.SUPERNOVA_CRATER_RADIUS,Math.max(32,Math.round(i.scaledDamage*.34)),et.SUPERNOVA_CRATER_DURATION_SEC);const S=Wa(this.combatBridge.activeProjectiles,f,v,u+.5);S.count>0&&(Z.getState().applyCombatOutcome({beaconDamage:0,aegisShieldGained:0,goldGained:0,shardsGained:S.count*4,scoreGained:S.count*35,enemiesSlainCount:0,elitesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:Z.getState().enemiesPending,bossInfo:Z.getState().bossHud}),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"PERFECT_PARRY",x:S.lastX,y:1.9,z:S.lastZ,shardsGranted:S.count*4,colorHex:"#fde047"}));const M=Math.round(i.scaledDamage*et.SUPERNOVA_METEOR_DAMAGE_MULT);for(let g=0;g<this.activeWaveEnemies.length;g++){const x=this.activeWaveEnemies[g];if(x.hp<=0||i.hitEnemyIds.has(x.id))continue;const y=x.x-f,_=x.z-v;if(y*y+_*_>p)continue;i.hitEnemyIds.add(x.id);const C=Math.max(1,Math.round(M*(1-Math.max(0,x.baseArmor)*.4))),w=va(x,C,-1/0,!1),R=Math.hypot(x.x,x.z),I=R>.05?x.x/R:a,T=R>.05?x.z/R:o;w>0&&ur(x,w,"THERMAL",!0,!1,I,T),ga(x.status,{damageTypes:["THERMAL"],dt:.1,isBoss:x.isBoss,instantHeatAdd:et.SUPERNOVA_METEOR_HEAT_STACKS,dotDps:Math.max(28,Math.round(i.scaledDamage*.34))}),go(x,I*i.pushbackForce*1.15,T*i.pushbackForce*1.15),this.kinesthetics.triggerEnemyHit(x.id,I,T,!0),$.playSkillWaveEnemyImpact(!1,x.x,i.hasStorm,i.hasCryo)}}const r=(i.ageSec-i.detonationDelaySec)/i.travelDurationSec,n=r>=1,h=Math.min(1,Math.max(0,r)),l=s?2.35:2.55,c=1-Math.pow(1-h,l),d=n?i.maxRadius+.35:i.startRadius+(i.maxRadius-i.startRadius)*c;if(s&&this.combatBridge.activeProjectiles.length>0){let f=0,v=0,u=0;for(let p=this.combatBridge.activeProjectiles.length-1;p>=0;p--){const S=this.combatBridge.activeProjectiles[p];if(S.isPlayerOwned)continue;Ur(S.x,S.z,n?1:c,i.maxRadius,i.coneMaxRadius,i.aimAngleRad).hit&&(v=S.x,u=S.z,f++,this.shardPhysics.spawnWaterSplash(S.x,S.z,"#7dd3fc",1.1),Wa(this.combatBridge.activeProjectiles,S.x,S.z,.45))}f>0&&(Z.getState().applyCombatOutcome({beaconDamage:0,aegisShieldGained:0,goldGained:0,shardsGained:f*4,scoreGained:f*35,enemiesSlainCount:0,elitesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:Z.getState().enemiesPending,bossInfo:Z.getState().bossHud}),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"PERFECT_PARRY",x:v,y:1.85,z:u,shardsGranted:f*4,colorHex:"#38bdf8"}))}for(let f=0;f<this.activeWaveEnemies.length;f++){const v=this.activeWaveEnemies[f];if(v.hp<=0||i.hitEnemyIds.has(v.id))continue;const u=Math.hypot(v.x,v.z);let p=!1;if(s){const C=Ur(v.x,v.z,n?1:c,i.maxRadius,i.coneMaxRadius,i.aimAngleRad);if(!C.hit)continue;p=C.inDirectionalBreakerCone}else if(u>d)continue;i.hitEnemyIds.add(v.id);const S=s&&p?et.TSUNAMI_CONE_DAMAGE_MULT:1,M=Math.max(1,Math.round(i.scaledDamage*S*(1-Math.max(0,v.baseArmor)*.45))),g=va(v,M,-1/0,!1),x=u>.01?v.x/u:a,y=u>.01?v.z/u:o;g>0&&ur(v,g,s?"CRYO":"THERMAL",!0,!1,x,y);const _=s&&p?et.TSUNAMI_CONE_STAGGER_SEC:0;s?ga(v.status,{damageTypes:["CRYO"],dt:.1,isBoss:v.isBoss,instantChillAdd:p?et.TSUNAMI_CONE_CHILL_STACKS:50}):ga(v.status,{damageTypes:["THERMAL"],dt:.1,isBoss:v.isBoss,instantHeatAdd:60,dotDps:Math.max(24,Math.round(i.scaledDamage*.28))});const A=s&&p?et.TSUNAMI_CONE_PUSHBACK_MULT:1;go(v,x*i.pushbackForce*A,y*i.pushbackForce*A,_),this.kinesthetics.triggerEnemyHit(v.id,x,y,!0),s?(this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:v.x,y:.14,z:v.z,scale:v.isBoss?1.55:v.isElite?1.24:.96,accentHex:i.hasCryo?"#bae6fd":"#38bdf8",durationSec:.48}),this.shardPhysics.spawnWaterSplash(v.x,v.z,"#e0f2fe",v.isBoss?1.5:1.08),i.rippleBudget>0&&(i.rippleBudget--,this.spawnOceanRippleBound(v.x,v.z,i.accentHex,.78,4.8))):i.rippleBudget>0&&(i.rippleBudget--,this.spawnOceanBurstLightBound(v.x,v.z,i.accentHex,5.5,1.05,.42)),i.hasStorm&&this.lightningPool&&this.lightningPool.spawnBolt(v.x-x*1.4,2.15,v.z-y*1.4,v.x,.75,v.z,s?"#7dd3fc":"#fde047",{durationSec:.16,width:.14,jitter:.48,forks:1}),this.vfxPool.spawnMultiLayerImpact({x:v.x,y:.92,z:v.z,normalX:x,normalZ:y,colorHex:i.accentHex,burstShape:i.burstShape,sparkCount:v.isBoss?16:11,smokeKind:s?i.hasPlasma?"STEAM":"FROST_MIST":"EMBER_SMOKE",smokeCount:2,decalKind:null,scale:v.isBoss?1.45:1.12}),$.playSkillWaveEnemyImpact(s,v.x,i.hasStorm,i.hasCryo)}n&&(i.active=!1,i.hitEnemyIds.clear())}}executeDawnbreakerCastEffect(){const e=Z.getState(),t=e.heliosPrologueStage!=="NONE",i=fs.summarizeBuildInfusion(e.modulesMap,this.skillInfusionScratch),s=Math.cos(e.beaconAngleRad),a=Math.sin(e.beaconAngleRad);this.kinesthetics.triggerEmitterRecoil(s,a,t?1.15:1.78),t||(this.kinesthetics.triggerDirectionalShake(-s,-a,.68,.18),this.hitStopController.triggerHitStop(32,.18)),this.shockwaveRadius=1.6,this.shockwaveIntensity=t?.95:1.35,this.chromaticPulse=t?4e-4:8e-4;const o=this.abilityVfxSuite.triggerDawnbreakerCast(e.modulesMap);$.playSkillInfusionLayer(3,o,i.dominant,i.prismCount),t||(this.shockwaveRefractionEffect?.triggerAnticipationDip(.44,.12),this.kinesthetics.triggerFovPunch(2.5,.14,.56)),this.spawnOceanRippleBound(0,0,"#fde68a",1.35,25),this.shockwavePool.spawnShockwave({x:0,y:.34,z:0,startRadius:1.4,maxRadius:23,durationSec:1.05,style:"DAWNBREAKER"})}computeTotalMetaRanks(e){let t=e.paragonLevels.might+e.paragonLevels.aegis+e.paragonLevels.wealth;for(const i of Object.values(e.talentRanks))t+=i;if(!e.legacyWorkshopRefunded)for(const i of Object.values(e.workshopLevels))t+=i;return t}resolveSignalCapsulePosition(e,t){let i=0;for(const o of t.values()){de(o.q,o.r,U);const r=Math.hypot(U.x,U.z);r>i&&(i=r)}const s=Math.max(9.2,i+3.4),a=e*2.3999632%(Math.PI*2)+.45;for(let o=0;o<12;o++){const r=a+o*.52,n=s+o%3*1.15,h=Math.cos(r)*n,l=Math.sin(r)*n;let c=!0;for(const d of t.values())if(de(d.q,d.r,U),Math.hypot(h-U.x,l-U.z)<3.4){c=!1;break}if(c){this.signalCapsulePos.x=h,this.signalCapsulePos.z=l;return}}this.signalCapsulePos.x=Math.cos(a)*(s+1.2),this.signalCapsulePos.z=Math.sin(a)*(s+1.2)}syncDockedEdgeBridges(e){const t=hr(e),i=new Set;for(let s=0;s<t.length;s++)i.add(t[s].id);for(const[s,a]of this.dockedBridgeMeshes.entries())i.has(s)||(this.bridgesGroup.remove(a),this.disposeTransientObjectTree(a),this.dockedBridgeMeshes.delete(s));for(let s=0;s<t.length;s++){const a=t[s],o=0;let r=this.dockedBridgeMeshes.get(a.id);r?mi(r,a,o):(r=Ki(a.biomeA,a.biomeB,this.envMap),mi(r,a,o),r.scale.set(.1,.1,.1),wa.to(r.scale,{x:1,y:1,z:1,duration:.55,ease:"elastic.out(1, 0.55)"}),this.bridgesGroup.add(r),this.dockedBridgeMeshes.set(a.id,r))}}invalidateArchipelagoStaticBatch(){this.archipelagoStaticBatch&&(this.archipelagoBatchContainer.remove(this.archipelagoStaticBatch.group),this.archipelagoStaticBatch.restoreAndDispose(),this.archipelagoStaticBatch=null),this.archipelagoBatchDirty=!0}syncArchipelagoMeshes(){const e=Z.getState(),t=e.previewSkinId??e.save.equippedSkin;t!==this.lastAppliedSkin&&(this.beaconRig.applySkin(t),this.lastAppliedSkin=t);const i=e.phase==="MAIN_MENU"||e.phase==="BOOT"||e.phase==="COLD_OPEN",s=e.phase==="MAIN_MENU"||e.phase==="BOOT",a=this.computeTotalMetaRanks(e.save),o=`${s?1:0}_${e.save.unlockedBlueprints.length}_${a}`;if(o!==this.lastHarborSig&&(this.lastHarborSig=o,this.dioramaBatcher.syncHarborFromSave(e.save.unlockedBlueprints,a,s)),i){this.wasMenuDioramaActive?this.menuDioramaGroup.visible=e.phase!=="COLD_OPEN":(this.wasMenuDioramaActive=!0,this.invalidateArchipelagoStaticBatch(),this.archipelagoBatchContainer.visible=!1,this.menuDioramaGroup.visible=e.phase!=="COLD_OPEN",this.islandsGroup.visible=!1,this.seaNodesGroup.visible=!1,this.bridgesGroup.visible=!1,this.modulesGroup.visible=!1,this.prismCollectorGroup.visible=!1,this.slotRingsGroup.visible=!1,this.hoverPreviewGroup.visible=!1,this.aimReticleGroup.visible=!1,this.ftueHighlightGroup.visible=!1,this.sailboatsGroup.visible=!1,this.lightGunboatsGroup.visible=!1,this.signalCapsuleMesh&&(this.signalCapsuleMesh.visible=!1),this.dioramaBatcher.syncArchipelagoIslands(On),this.dioramaBatcher.setArchipelagoMaxRadius(5),this.shardPhysics.syncIslandColliders(this.menuIslandsMap),this.applyMenuOceanFoamCenters());return}this.wasMenuDioramaActive&&(this.wasMenuDioramaActive=!1,this.suppressNextBoardHydrationVfx=!0,this.invalidateArchipelagoStaticBatch(),this.archipelagoBatchContainer.visible=!0,this.menuDioramaGroup.visible=!1,this.islandsGroup.visible=!0,this.seaNodesGroup.visible=!0,this.bridgesGroup.visible=!0,this.modulesGroup.visible=!0,this.prismCollectorGroup.visible=!0,this.slotRingsGroup.visible=!0,this.hoverPreviewGroup.visible=!0,this.lastIslandsRef=null,this.lastModulesRef=null,this.lastSeaNodesSig="__force__",this.lastSlotsRef=null,this.lastPortalsRef=null,this.lastSignalCapsuleSig="__force__",this.lastHoveredKey="__force_refresh__");const r=`${e.runMode}_${e.runSeed}`;if(r!==this.lastHydratedRunSig){this.lastHydratedRunSig=r,this.suppressNextBoardHydrationVfx=!0,this.lastIslandsRef=null,this.lastModulesRef=null,this.prevEnergizedPrismKeys.clear();for(let A=0;A<e.energizedModuleIds.length;A++)this.prevEnergizedPrismKeys.add(e.energizedModuleIds[A])}const n=this.suppressNextBoardHydrationVfx;if((e.cameraZoom!==this.lastCameraZoom||e.cameraPanX!==this.lastCameraPanX||e.cameraPanZ!==this.lastCameraPanZ||e.cameraYawRad!==this.lastCameraYawRad)&&(e.cameraYawRad===0&&Math.abs(this.lastCameraYawRad)>.01&&!this.isOrbitingCamera&&(this.orbitInertiaVelRad=0),this.lastCameraZoom=e.cameraZoom,this.lastCameraPanX=e.cameraPanX,this.lastCameraPanZ=e.cameraPanZ,this.lastCameraYawRad=e.cameraYawRad,this.syncCameraForPhase(e.phase,!1,this.isPanningCamera||this.isOrbitingCamera||this.nativeMultiTouchActive?.05:.22)),(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP")&&e.upcomingPortals!==this.lastPortalsRef){this.lastPortalsRef=e.upcomingPortals,this.enemyRenderer.setWhirlpools(e.upcomingPortals,!0,e.currentRegion);let A=0;for(const C of e.islandsMap.values()){de(C.q,C.r,U);const w=Math.hypot(U.x,U.z);w>A&&(A=w)}this.dioramaBatcher.setArchipelagoMaxRadius(A,e.seaPowerNodes,e.upcomingPortals),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes)}const h=(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP")&&e.activeSignalCapsule?`${e.wave}_${e.activeSignalCapsule}_${e.islandsMap.size}`:"";h!==this.lastSignalCapsuleSig&&this.signalCapsuleMesh&&(this.lastSignalCapsuleSig=h,h?(this.resolveSignalCapsulePosition(e.wave,e.islandsMap),this.signalCapsuleMesh.position.set(this.signalCapsulePos.x,0,this.signalCapsulePos.z),this.signalCapsuleMesh.visible=!0):this.signalCapsuleMesh.visible=!1);let l=!1;const c=e.seaPowerNodes.map(A=>{const C=e.islandsMap.get(A.hexKey),w=e.modulesMap.has(A.hexKey)?1:0;return`${A.hexKey}:${A.kind}:${A.captured?1:0}:${C?C.tier??1:0}:${C?.ruined?1:0}:${w}`}).join("|");if(c!==this.lastSeaNodesSig){this.lastSeaNodesSig=c,l=!0,(e.seaPowerNodes.length>0||e.wave>=4)&&xe.preloadKeys(["node_satellite_beacon","node_mirror_monolith","node_astral_fountain","citadel_sky_shipyard","citadel_celestial_observatory","citadel_emerald_sanctuary","citadel_golden_treasury","ship_light_gunboat"]);const A=new Set(e.seaPowerNodes.map(C=>C.hexKey));for(const[C,w]of this.seaNodeMeshes.entries())A.has(C)||(this.seaNodesGroup.remove(w.group),this.disposeTransientObjectTree(w.group),this.seaNodeMeshes.delete(C));for(const C of e.seaPowerNodes){const w=e.islandsMap.get(C.hexKey),R=!!w,I=e.modulesMap.has(C.hexKey),T=w?w.tier??1:0,E=C.captured&&!w?.ruined,P=this.seaNodeMeshes.get(C.hexKey);if(P&&P.kind===C.kind&&P.captured===E&&P.onIsland===R&&P.tier===T&&P.hasPrism===I)continue;P&&(this.seaNodesGroup.remove(P.group),this.disposeTransientObjectTree(P.group),this.seaNodeMeshes.delete(C.hexKey));const B=Mc(C.kind,E,this.envMap,R),H=Ye(C.q,C.r);let L=H.x,F=H.z;if(I){const re=Math.hypot(L,F);re>.1&&(L+=L/re*1.14,F+=F/re*1.14),B.scale.setScalar(.76)}const O=R?.66+(Math.max(1,T)-1)*Ee.ISLAND_TIER_Y_STEP+(w?.ruined?-.18:0):0;if(B.position.set(L,O,F),this.seaNodesGroup.add(B),this.seaNodeMeshes.set(C.hexKey,{group:B,kind:C.kind,captured:E,onIsland:R,tier:T,hasPrism:I}),E&&(!P||!P.captured)&&!n){const re=C.kind==="SATELLITE_BEACON"?"#fde047":C.kind==="MIRROR_MONOLITH"?"#38bdf8":"#34d399";this.spawnOceanRippleBound(H.x,H.z,re,1.55,20),this.vfxPool.spawnMultiLayerImpact({x:H.x,y:O+1.45,z:H.z,colorHex:re,burstShape:"RADIAL_STAR",sparkCount:22,smokeKind:"STEAM",smokeCount:4,decalKind:null,scale:1.42})}}}let d=!1;if(e.islandsMap!==this.lastIslandsRef){this.lastIslandsRef=e.islandsMap,this.invalidateArchipelagoStaticBatch();for(const[C,w]of this.islandMeshes.entries()){const R=e.islandsMap.get(C);(!R||this.islandRotations.get(C)!==R.rotationSteps)&&(this.islandsGroup.remove(w.group),this.disposeTransientObjectTree(w.group),this.islandMeshes.delete(C),this.islandRotations.delete(C))}for(const[C,w]of e.islandsMap.entries()){const R=this.islandMeshes.get(C),I=w.tier??1,T=(I-1)*Ee.ISLAND_TIER_Y_STEP,E=w.stackedLayers?w.stackedLayers.map(P=>`${P.biome}:${P.rotationSteps}`).join("|"):"";if(R){if((R.tier??1)!==I||(R.stackedLayersSig??"")!==E||R.citadelId!==w.citadelId){if(d=!0,R.tier=I,R.citadelId=w.citadelId,R.stackedLayersSig=E,R.baseElevY=0,R.group.position.y=0,R.tierTerraceGroup&&(R.group.remove(R.tierTerraceGroup),this.disposeTransientObjectTree(R.tierTerraceGroup),R.tierTerraceGroup=null),I>=2){const P=Cr(I,w.biome,w.rotationSteps,w.stackedLayers,this.envMap,w.citadelId);n||(P.scale.set(.75,.35,.75),wa.to(P.scale,{x:1,y:1,z:1,duration:.46,ease:"back.out(1.65)"})),R.group.add(P),R.tierTerraceGroup=P}if(R.spireCrown&&(R.spireCrown.position.y=.66+T),!n){const P=Ye(w.q,w.r);this.kinesthetics.triggerIslandPlacement(C,[]),this.spawnOceanRippleBound(P.x,P.z,I===3?"#fde047":"#38bdf8",1.32,16),this.shardPhysics.spawnWaterSplash(P.x,P.z,"#e0f2fe",1.65),this.vfxPool.spawnMultiLayerImpact({x:P.x,y:.72+T,z:P.z,normalX:0,normalZ:1,colorHex:I===3?"#fde047":"#38bdf8",burstShape:"RADIAL_STAR",sparkCount:14,smokeKind:"STEAM",smokeCount:3,decalKind:null,scale:1.35})}}if(w.isGreatSpire&&!R.isGreatSpire){R.isGreatSpire=!0;const P=yc(vo[w.biome].accentColor,this.envMap);P.position.y=.66+T,P.rotation.y=w.rotationSteps*Math.PI/3,n||(P.scale.setScalar(.05),wa.to(P.scale,{x:1,y:1,z:1,duration:.85,ease:"elastic.out(1.1, 0.5)"})),R.group.add(P),R.spireCrown=P}}else{const P=Ya(w.biome,w.rotationSteps,w.isGreatSpire,this.envMap);if(P.tier=I,P.citadelId=w.citadelId,P.stackedLayersSig=E,P.baseElevY=0,I>=2){const H=Cr(I,w.biome,w.rotationSteps,w.stackedLayers,this.envMap,w.citadelId);P.group.add(H),P.tierTerraceGroup=H}P.spireCrown&&(P.spireCrown.position.y=.66+T);const B=Ye(w.q,w.r);if(P.group.position.set(B.x,0,B.z),!n){this.neighborKeysScratch.length=0;for(const F of Xi(w.q,w.r)){const O=at(F.q,F.r);e.islandsMap.has(O)&&this.neighborKeysScratch.push(O)}this.kinesthetics.triggerIslandPlacement(C,this.neighborKeysScratch),this.spawnOceanRippleBound(B.x,B.z,e.phase==="NIGHT_SIEGE"?"#38bdf8":"#7dd3fc",1.15,13),e.phase==="DAY_BUILD"&&this.kinesthetics.triggerDirectionalShake(0,1,.18,.07);const H=e.phase==="NIGHT_SIEGE"?"#7dd3fc":"#e0f2fe",L=Ee.HEX_SIZE*.86;for(let F=0;F<bs.length;F++){const O=bs[F],q=w.q+O.q,re=w.r+O.r;if(q===0&&re===0||e.islandsMap.has(at(q,re)))continue;de(q,re,U);let he=U.x-B.x,X=U.z-B.z;const k=Math.hypot(he,X)||1;he/=k,X/=k;const b=B.x+he*L,D=B.z+X*L;this.vfxPool.spawnDirectionalSparks(b,.24,D,he,X,4,H,.82),F%2===0&&(this.vfxPool.spawnSmokeWisps(b,.22,D,"STEAM",1,.85),this.shardPhysics.spawnWaterSplash(b,D,"#e0f2fe",.85))}this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:B.x,y:.12,z:B.z,scale:Ee.HEX_SIZE*.92,accentHex:H,durationSec:.46})}this.islandsGroup.add(P.group),this.islandMeshes.set(C,P),this.islandRotations.set(C,w.rotationSteps)}}for(const[C,w]of this.islandMeshes.entries()){const R=e.islandsMap.get(C);if(R){this.syncIslandHarborPierVisibility(w,R.q,R.r,e.islandsMap);const I=R.ruined?-.18:0;w.baseElevY!==I&&(w.baseElevY=I,w.group.position.y=I,d=!0)}}this.dioramaBatcher.syncArchipelagoIslands(On);let A=0;for(const C of e.islandsMap.values()){de(C.q,C.r,U);const w=Math.hypot(U.x,U.z);w>A&&(A=w)}this.dioramaBatcher.setArchipelagoMaxRadius(A,e.seaPowerNodes,e.upcomingPortals),this.shardPhysics.syncIslandColliders(e.islandsMap),this.syncDockedEdgeBridges(e.islandsMap),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes),this.rebuildSailboatRoutes(e.islandsMap),(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE")&&this.syncCameraForPhase(e.phase,!1,.65)}else if(l){let A=0;for(const C of e.islandsMap.values()){de(C.q,C.r,U);const w=Math.hypot(U.x,U.z);w>A&&(A=w)}this.dioramaBatcher.setArchipelagoMaxRadius(A,e.seaPowerNodes,e.upcomingPortals),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes)}const f=Math.min(4,(e.crimsonMutationStacks?.ORBITAL_MIRRORS??0)*2);for(;this.orbitalMirrorMeshes.length>f;){const A=this.orbitalMirrorMeshes.pop();A&&(this.modulesGroup.remove(A.group),this.disposeTransientObjectTree(A.group))}for(;this.orbitalMirrorMeshes.length<f;){const A=this.orbitalMirrorMeshes.length,C=Zi(A%2===0?"SPLITTER":"ARC_TESLA",3,0,!1,this.envMap,!1);C.group.scale.setScalar(.76),this.modulesGroup.add(C.group),this.orbitalMirrorMeshes.push(C)}for(let A=0;A<this.orbitalMirrorMeshes.length;A++){const C=this.orbitalMirrorMeshes[A],w=this.elapsedSec*.78+A/this.orbitalMirrorMeshes.length*Math.PI*2;C.group.position.set(Math.cos(w)*2.38,.88+.12*Math.sin(this.elapsedSec*3.4+A*1.5),Math.sin(w)*2.38),C.rotatableBody.rotation.y=-w,C.azimuthRing.rotation.y=-w,C.updateEnergyState(.016,this.elapsedSec,!0,!0,.45,!0,!1)}if(e.modulesMap!==this.lastModulesRef||e.selectedPlacedHexKey!==this.lastSelectedModuleHex||d){this.lastModulesRef=e.modulesMap,this.lastSelectedModuleHex=e.selectedPlacedHexKey;for(const C of this.knownModuleMeta.keys())e.modulesMap.has(C)||this.knownModuleMeta.delete(C);for(const[C,w]of this.moduleMeshes.entries()){const R=e.modulesMap.get(C),I=!!(R?.isMythicFacet||R?.mythicTier5||R?.archPrismId),T=R?.fusedType??null,E=R?.specialization??null,P=R?.archPrismId??null;(!R||w.type!==R.type||w.level!==R.level||w.mythicCrown.visible!==I||(w.fusedType??null)!==T||(w.specialization??null)!==E||(w.archPrismId??null)!==P)&&(this.invalidateArchipelagoStaticBatch(),this.modulesGroup.remove(w.group),this.disposeTransientObjectTree(w.group),this.moduleMeshes.delete(C))}this.prismCollectorIds.length=0;for(const[C,w]of e.modulesMap.entries()){const R=C===e.selectedPlacedHexKey,I=!!(w.isMythicFacet||w.mythicTier5),T=w.fusedType??null,E=w.specialization??null,P=w.archPrismId??null,B=e.islandsMap.get(C),H=B?.tier??1,L=(H-1)*Ee.ISLAND_TIER_Y_STEP+(B?.ruined?-.18:0),F=this.knownModuleMeta.get(C);if(!n)if(F)if(F.level!==w.level||F.mythic!==I||F.fusedType!==T||F.specialization!==E||F.archPrismId!==P){this.kinesthetics.triggerPrismSnap(C,"MERGE");const X=Ye(w.q,w.r),k=T?zt[T].beamHaloHex:zt[w.type].beamHaloHex;this.spawnOceanRippleBound(X.x,X.z,k,1.18,17),this.vfxPool.spawnMultiLayerImpact({x:X.x,y:1.48+L,z:X.z,colorHex:k,burstShape:"RADIAL_STAR",sparkCount:18,smokeKind:"EMBER_SMOKE",smokeCount:3,decalKind:null,scale:1.35})}else Math.abs(F.rot-w.rotationRad)>.01&&this.kinesthetics.triggerPrismSnap(C,"ROTATE");else{this.kinesthetics.triggerPrismSnap(C,"PLACE");const X=Ye(w.q,w.r),k=zt[w.type].beamHaloHex;this.spawnOceanRippleBound(X.x,X.z,k,.85,14),this.vfxPool.spawnMultiLayerImpact({x:X.x,y:1.72+L,z:X.z,colorHex:k,burstShape:"RADIAL_STAR",sparkCount:12,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1.05})}this.knownModuleMeta.set(C,{level:w.level,rot:w.rotationRad,mythic:I,fusedType:T,specialization:E,archPrismId:P});let O=this.moduleMeshes.get(C);if(O)O.group.position.y=.66+L,O.rotatableBody.rotation.y=-w.rotationRad,O.azimuthRing.rotation.y=-w.rotationRad,O.azimuthVisualGroup.visible=R,O.selectionRing.visible=R,O.selectionRing.material.opacity=R?.92:0;else{this.invalidateArchipelagoStaticBatch(),O=Zi(w.type,w.level,w.rotationRad,R,this.envMap,I,T,E,P);const X=Ye(w.q,w.r);O.group.position.set(X.x,.66+L,X.z),this.modulesGroup.add(O.group),this.moduleMeshes.set(C,O)}const q=H>=4?.5:H===3?.58:H===2?.76:1,re=H>=4?.72:H===3?.8:H===2?.92:1;O.observatorySocketGroup.scale.set(q,H>=4?.84:H===3?.88:H===2?.94:1,q);const he=O.rotatableBody.getObjectByName(`GlbPrismMount_${P??w.type}`);if(he&&he.scale.set(re,1,re),O.selectionRing.scale.set(q,q,1),this.prismCollectorIds.length<48){const X=this.prismCollectorIds.length;this.prismCollectorIds.push(w.id),de(w.q,w.r,U),this.collectorDummyMat.makeScale(q,1,q),this.collectorDummyMat.setPosition(U.x,.695+L,U.z),this.prismCollectorInstanced.setMatrixAt(X,this.collectorDummyMat),this.prismCollectorInstanced.setColorAt(X,mo),this.prismCollectorAlphaAttr.setX(X,.34)}}const A=this.prismCollectorIds.length;this.prismCollectorInstanced.count=A,this.prismCollectorInstanced.visible=A>0,A>0&&(this.prismCollectorInstanced.instanceMatrix.needsUpdate=!0,this.prismCollectorInstanced.instanceColor&&(this.prismCollectorInstanced.instanceColor.needsUpdate=!0),this.prismCollectorAlphaAttr.needsUpdate=!0)}this.suppressNextBoardHydrationVfx=!1;const v=e.phase==="DAY_BUILD"&&e.selectedHandIdx>=0&&e.selectedHandIdx<e.islandHand.length?e.islandHand[e.selectedHandIdx]:void 0,u=!!v,p=e.phase==="OPTICS_SETUP";let S=0;for(const A of e.islandsMap.values())S=S*31+(A.tier??1)|0;const M=`${e.phase}_${u}_${e.islandsMap.size}_${S}_${e.modulesMap.size}_${v?.biome??""}_${v?.rotationSteps??0}`;if(e.availableSlots!==this.lastSlotsRef||this.slotRingsGroup.userData.mode!==M){this.lastSlotsRef=e.availableSlots,this.slotRingsGroup.userData.mode=M,this.clearAndDisposeGroup(this.slotRingsGroup);const A=this.slotRingTimeUniform,C=(w,R,I,T,E,P=!1)=>new ve({transparent:!0,depthWrite:!1,blending:as,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uColor:{value:new G(w)},uAccent:{value:new G(R)},uInradius:{value:I},uOpacity:{value:T},uSynergy:{value:E?1:0},uRimOnly:{value:P?1:0},uTime:A},vertexShader:`
            varying vec2 vLocalXZ;
            varying vec2 vWorldXZ;
            void main() {
              vLocalXZ = position.xz;
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldXZ = wp.xz;
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,fragmentShader:`
            uniform vec3 uColor;
            uniform vec3 uAccent;
            uniform float uInradius;
            uniform float uOpacity;
            uniform float uSynergy;
            uniform float uRimOnly;
            uniform float uTime;
            varying vec2 vLocalXZ;
            varying vec2 vWorldXZ;

            void main() {
              float scale = clamp(uInradius / 1.79, 0.52, 1.15);
              vec2 p = abs(vLocalXZ);
              // Pointy-top hex SDF aligned with placed island cliffs:
              // flat E/W edges at |x| = uInradius, diagonal edges at 0.5*|x| + (sqrt(3)/2)*|z| = uInradius
              float hexDist = max(p.x, p.x * 0.5 + p.y * 0.8660254);
              float edgeDelta = hexDist - uInradius;
              if (edgeDelta > 0.20 * scale) discard;

              // Distance to the 6 pointy hex vertices (folded into quadrant I)
              vec2 vTop = vec2(0.0, uInradius * 1.1547005);
              vec2 vSide = vec2(uInradius, uInradius * 0.5773503);
              float cornerDist = min(length(p - vTop), length(p - vSide));
              float cornerGlow = 1.0 - smoothstep(0.08 * scale, 0.36 * scale, cornerDist);

              // Subtle abyssal contrast outline + central medallion disc (disabled in rimOnly elevation rings)
              float centerVis = 1.0 - uRimOnly;
              float darkOutline = 1.0 - smoothstep(0.048 * scale, 0.145 * scale, abs(edgeDelta));
              float rCenter = length(vLocalXZ);
              float centerDiscDark = (1.0 - smoothstep(0.32 * scale, 0.42 * scale, rCenter)) * 0.48 * centerVis;
              float darkAlpha = clamp(max(darkOutline * 0.56, centerDiscDark), 0.0, 1.0);

              // Crisp luminous Solar Gold -> Ivory hex border + 6 architectural corner brackets
              float mainRim = 1.0 - smoothstep(0.026 * scale, 0.076 * scale, abs(edgeDelta + 0.020 * scale));
              float bracketRim = (1.0 - smoothstep(0.046 * scale, 0.118 * scale, abs(edgeDelta + 0.024 * scale))) * cornerGlow;
              float innerFiligree = (1.0 - smoothstep(0.012 * scale, 0.036 * scale, abs(edgeDelta + 0.18 * scale))) * (0.34 + 0.32 * uSynergy);

              // Crisp central '+' build/mount emblem encircled by a compass ring (hidden on existing elevated island rims)
              float centerRing = (1.0 - smoothstep(0.015 * scale, 0.042 * scale, abs(rCenter - 0.34 * scale))) * centerVis;
              float plusH = (1.0 - smoothstep(0.028 * scale, 0.052 * scale, p.y)) * (1.0 - smoothstep(0.17 * scale, 0.21 * scale, p.x));
              float plusV = (1.0 - smoothstep(0.028 * scale, 0.052 * scale, p.x)) * (1.0 - smoothstep(0.17 * scale, 0.21 * scale, p.y));
              float plusGlyph = max(plusH, plusV) * centerVis;

              float goldMask = clamp(
                max(max(mainRim, bracketRim), max(innerFiligree, max(centerRing * 0.88, plusGlyph))),
                0.0,
                1.0
              );

              // Ultra-clean translucent ocean interior tint (no opaque beige tiles over the sea!)
              float insideMask = (1.0 - smoothstep(-0.03 * scale, 0.02 * scale, edgeDelta)) * centerVis;
              float rimGrad = smoothstep(0.32, 1.0, clamp(hexDist / max(uInradius, 0.01), 0.0, 1.0));
              float fillAlpha = insideMask * mix(0.028 + 0.035 * uSynergy, 0.105 + 0.065 * uSynergy, rimGrad);

              float phase = (vWorldXZ.x + vWorldXZ.y) * 0.32;
              float pulse = 0.88 + 0.12 * sin(uTime * 2.8 - phase);

              // Pre-multiplied Porter-Duff over compositing
              vec3 pmCol = vec3(0.008, 0.024, 0.09) * darkAlpha;
              float outA = darkAlpha;

              vec3 fillCol = mix(uColor, uAccent, 0.22 + 0.14 * uSynergy) * 1.08;
              pmCol = fillCol * fillAlpha + pmCol * (1.0 - fillAlpha);
              outA = fillAlpha + outA * (1.0 - fillAlpha);

              vec3 rimCol = mix(
                uColor,
                uAccent,
                clamp(0.42 + 0.58 * max(cornerGlow, plusGlyph) + 0.20 * uSynergy, 0.0, 1.0)
              ) * (1.32 + 0.20 * uSynergy);
              pmCol = rimCol * goldMask + pmCol * (1.0 - goldMask);
              outA = goldMask + outA * (1.0 - goldMask);

              float finalAlpha = clamp(outA * uOpacity * pulse, 0.0, 0.96);
              if (finalAlpha < 0.015) discard;
              vec3 finalRgb = pmCol / max(outA, 0.0001);
              gl_FragColor = vec4(finalRgb, finalAlpha);
            }
          `});if(u&&v){const w=Ee.HEX_SIZE*(Math.sqrt(3)/2)*.88,R=Ee.HEX_SIZE*(Math.sqrt(3)/2)*.94,I=Ee.HEX_SIZE*2.26,T=new $e(I,I);T.rotateX(-Math.PI/2);let E=null,P=null,B=null,H=null;for(const F of e.availableSlots){let O=!1;for(const X of Xi(F.q,F.r)){const k=e.islandsMap.get(at(X.q,X.r));if(k&&k.biome===v.biome){O=!0;break}}O||Yi(F.q,F.r,v.biome,v.rotationSteps,e.islandsMap).length>0&&(O=!0);let q;O?(P||(P=C("#fde047","#ffffff",w,.96,!0,!1)),q=P):(E||(E=C("#38bdf8","#fef3c7",w,.94,!1,!1)),q=E);const re=Ye(F.q,F.r),he=new le(T,q);he.position.set(re.x,.31,re.z),he.renderOrder=5,this.slotRingsGroup.add(he)}const L=e.wave>=4||fa(e.save);if(Va(e.islandsMap,e.availableSlots.length,L)){const F=pr(e.wave,e.islandsMap);for(const O of e.islandsMap.values()){const q=O.tier??1;if(q>=Ee.MAX_ISLAND_TIER||q===3&&!F)continue;const re=Yi(O.q,O.r,v.biome,v.rotationSteps,e.islandsMap).length>0,he=O.biome===v.biome||q===3||re;let X;he?(H||(H=C("#fde047","#ffffff",R,.94,!0,!0)),X=H):(B||(B=C("#38bdf8","#e0f2fe",R,.82,!1,!0)),X=B);const k=Ye(O.q,O.r),b=(q-1)*Ee.ISLAND_TIER_Y_STEP,D=q>=3?fi[3].scaleXZ:q===2?fi[2].scaleXZ:1,W=new le(T,X);W.position.set(k.x,.674+b,k.z),W.scale.set(D,1,D),W.renderOrder=6,this.slotRingsGroup.add(W)}}this.slotRingsGroup.children.length===0&&T.dispose()}else if(p){const w=new $e(1.44,1.44);w.rotateX(-Math.PI/2);let R=null;for(const[I,T]of e.islandsMap.entries()){if(e.modulesMap.has(I))continue;R||(R=C("#fde047","#fffbeb",.49,.92,!0,!1));const E=Ye(T.q,T.r),P=T.tier??1,B=(P-1)*Ee.ISLAND_TIER_Y_STEP,H=P>=4?.54:P===3?.62:P===2?.78:1,L=new le(w,R);L.position.set(E.x,.678+B,E.z),L.scale.set(H,1,H),L.renderOrder=6,this.slotRingsGroup.add(L)}this.slotRingsGroup.children.length===0&&w.dispose()}}for(const[A,C]of this.islandMeshes.entries())if(C.spireCrown){const R=!!e.islandsMap.get(A)?.pinnedGreatSpire;C.spireCrown.visible=!e.modulesMap.has(A)&&!p&&R}const g=e.selectedHandIdx>=0&&e.selectedHandIdx<e.islandHand.length?e.islandHand[e.selectedHandIdx]:void 0,x=Va(e.islandsMap,e.availableSlots.length,e.wave>=4||fa(e.save)),y=e.hoveredWaterHex?e.islandsMap.get(at(e.hoveredWaterHex.q,e.hoveredWaterHex.r))?.tier??0:0,_=e.phase==="DAY_BUILD"&&e.hoveredWaterHex&&g?`${e.hoveredWaterHex.q},${e.hoveredWaterHex.r}_${g.biome}_${g.rotationSteps}_${x?1:0}_${y}`:"";if((_!==this.lastHoveredKey||this.lastHandCardSig!==(g?.uid??""))&&(this.lastHoveredKey=_,this.lastHandCardSig=g?.uid??"",this.clearAndDisposeGroup(this.hoverPreviewGroup),e.phase==="DAY_BUILD"&&e.hoveredWaterHex&&g)){const{q:A,r:C}=e.hoveredWaterHex,w=at(A,C),R=e.islandsMap.get(w),I=e.availableSlots.some(T=>T.q===A&&T.r===C);if(R&&x&&(R.tier??1)<Ee.MAX_ISLAND_TIER&&((R.tier??1)<3||pr(e.wave,e.islandsMap))){const T=Ye(A,C),E=(R.tier??1)+1,P=R.biome===g.biome||E===4,B=E===4?Fh(R,g.biome):void 0,H=wc(E,g.biome,g.rotationSteps,P,B);H.position.set(T.x,0,T.z),this.hoverPreviewGroup.add(H);const L=Yi(A,C,g.biome,g.rotationSteps,e.islandsMap);for(let F=0;F<L.length;F++){const O=L[F],q=Ki(O.biomeA,O.biomeB,this.envMap);mi(q,O,.08),this.hoverPreviewGroup.add(q)}}else if(I){const T=Ye(A,C);vo[g.biome];const E=Ya(g.biome,g.rotationSteps,!1,this.envMap);E.group.position.set(T.x,.14,T.z),E.group.scale.setScalar(.95),this.hoverPreviewGroup.add(E.group);for(const B of Xi(A,C)){const H=e.islandsMap.get(at(B.q,B.r));if(H&&H.biome===g.biome){const L=Ye(B.q,B.r),F=new hh(new J(T.x,.9,T.z),new J((T.x+L.x)*.5,2.6,(T.z+L.z)*.5),new J(L.x,.9,L.z)),O=new ch(F,16,.07,6,!1),q=new Js({color:new G(2.2,1.9,.6),transparent:!0,opacity:.9,blending:De});this.hoverPreviewGroup.add(new le(O,q))}}const P=Yi(A,C,g.biome,g.rotationSteps,e.islandsMap);for(let B=0;B<P.length;B++){const H=P[B],L=Ki(H.biomeA,H.biomeB,this.envMap);mi(L,H,.08),this.hoverPreviewGroup.add(L)}}}}rebuildSailboatRoutes(e){this.clearAndDisposeGroup(this.sailboatsGroup),this.sailboatRoutes=[];const t=(s,a)=>{if(Math.hypot(s,a)<3.15)return!1;for(const o of e.values()){const r=Ye(o.q,o.r);if(Math.hypot(s-r.x,a-r.z)<2.82)return!1}return!0},i=this.currentQuality==="PERFORMANCE"?2:6;for(const s of e.values()){if(s.biome!=="AMBER_VILLAGE")continue;if(this.sailboatRoutes.length>=i)break;const a=Ye(s.q,s.r);for(const o of Xi(s.q,s.r)){if(o.q===0&&o.r===0||e.has(at(o.q,o.r)))continue;const r=Ye(o.q,o.r),n=r.x-a.x,h=r.z-a.z,l=Math.hypot(n,h)||1,c=n/l,d=h/l,f=-d,v=c,u=a.x+c*3.35,p=a.z+d*3.35,S=u-f*1.15,M=p-v*1.15,g=u+f*1.15,x=p+v*1.15;if(t(u,p)&&t(S,M)&&t(g,x)){const y=wr();this.sailboatsGroup.add(y),this.sailboatRoutes.push({mesh:y,ax:S,az:M,bx:g,bz:x,phase:(s.q*1.7+s.r*2.3)%(Math.PI*2)});break}}}}computeAutoGyroSuggestion(e){let t=null;if(this.autoGyroLockedEnemyId){for(let o=0;o<this.activeWaveEnemies.length;o++){const r=this.activeWaveEnemies[o];if(r.id===this.autoGyroLockedEnemyId){r.hp>0&&!r.isAbyssalPylon&&r.emergenceTimer<=0&&(t=r);break}}t||(this.autoGyroLockedEnemyId=null)}this.autoGyroEvalTimer-=e;const i=this.combatBridge.activeProjectiles.some(o=>!o.isPlayerOwned);if(this.autoGyroEvalTimer>0&&t&&!i&&this.cachedAutoGyroAngle!==null)return this.autoGyroDecisionScratch.routedViaPrismKey||(this.cachedAutoGyroAngle=Math.atan2(t.z,t.x)),this.cachedAutoGyroAngle;this.autoGyroEvalTimer=.2;const s=Z.getState(),a=qd({enemies:this.activeWaveEnemies,projectiles:this.combatBridge.activeProjectiles,geysers:this.combatBridge.activeGeysers,modulesMap:s.modulesMap,islandsMap:s.islandsMap,lockedEnemyId:this.autoGyroLockedEnemyId},this.autoGyroDecisionScratch);return this.autoGyroLockedEnemyId=a.lockedEnemyId,this.cachedAutoGyroAngle=a.angleRad,this.cachedAutoGyroAngle}heliosSpawnPack(e,t,i,s,a,o,r,n,h=!1){const l=dt((n^r)>>>0),c=h?["SHARD_RAY","VOID_MINNOW_SWARM","VOLTAIC_EEL"]:["SHARD_RAY","VOID_MINNOW_SWARM","OBSIDIAN_CRAB","VOLTAIC_EEL"];for(let d=0;d<e;d++){const f=e<=1?.5:d/e,v=s+f*a+(l.next()-.5)*.12,u=t+d%3*(i/3)+l.next()*.4,p=Ns(this.nextEnemyId++,c[d%c.length],h?2:6,1,{x:Math.cos(v)*u,z:Math.sin(v)*u},l,{isElite:!h&&d%5===0,seaRegionId:"OBSIDIAN_CALDERA",rewardScale:0});p.hp*=o,p.maxHp=p.hp,this.activeWaveEnemies.push(p)}}pushHeliosObjective(e,t=!1){!t&&this.heliosStageSec-this.heliosObjectivePushSec<.1||(this.heliosObjectivePushSec=this.heliosStageSec,Z.getState().setHeliosDirectorState({heliosObjectiveProgress:e}))}stepHeliosPrologueDirector(e,t){const i=t.heliosPrologueStage;if(i==="NONE"){this.heliosLastSeenStage="NONE",this.heliosDialogueReadyElapsedSec=0,this.heliosFocusTarget=1;return}if(i==="PHASE4_FALL_CINEMATIC"){this.heliosFocusTarget=1;return}const s=Math.max(0,Math.min(.25,this.heliosRealDt));if(i!==this.heliosLastSeenStage){const c=this.heliosLastSeenStage;if(this.heliosLastSeenStage=i,this.heliosStageSec=0,this.heliosDialogueReadyElapsedSec=0,this.heliosSceneMarkSec=-1,this.heliosSceneMark2Sec=-1,this.heliosPrismHoldSec=0,this.heliosObjectivePushSec=-1,this.heliosFocusTarget=1,c==="NONE"&&(this.heliosInitialAimRad=t.beaconAngleRad,this.heliosLastTrackedAimRad=t.beaconAngleRad,this.heliosAimTravelAccum=0,this.heliosCataclysmSpawned=!1,this.heliosCataclysmBarrageTimer=1.25,this.heliosLordIntroDone=!1,this.heliosLordRefs=[],this.heliosEvacSec=0,this.heliosFinalSec=0,this.heliosFallSec=-1,this.heliosCamOverrideActive=!0,this.heliosCamOverrideYaw=-.95,this.heliosCamOverrideZoom=.8,xe.preloadKeysStaggered(["beacon_eternal_sun_crown","citadel_sky_shipyard","citadel_celestial_observatory","citadel_emerald_sanctuary","citadel_golden_treasury","archprism_solar_crown","archprism_tempest_core","archprism_aurora_star","archprism_black_sun","archprism_plasma_furnace","archprism_aegis_bastion","node_satellite_beacon","node_mirror_monolith","node_astral_fountain","ship_light_gunboat","boss_eclipse_leviathan","boss_arch_siren","boss_solar_archon"],[],1),this.heliosSpawnPack(7,14.5,2.2,this.heliosInitialAimRad-1.1,2.2,.38,30481,t.runSeed,!0),this.atmosphere.setBossPhase2SkyTint("#9a3412")),i==="PHASE1_BEAM"){this.heliosCamOverrideActive=!1,this.heliosAimTravelAccum=0,this.heliosLastTrackedAimRad=t.beaconAngleRad;for(let d=0;d<this.activeWaveEnemies.length;d++){const f=this.activeWaveEnemies[d];!f.isBoss&&f.hp>115&&(f.hp=115,f.maxHp=Math.min(f.maxHp,115))}this.activeWaveEnemies.length<8&&this.heliosSpawnPack(5,10.2,2.4,this.heliosInitialAimRad-.95,1.9,.38,30482,t.runSeed,!0)}if(i==="PHASE1_PRISM"&&(this.shockwavePool.spawnShockwave({x:0,y:.72,z:0,startRadius:1.2,maxRadius:9.5,durationSec:.75,style:"PARRY_DEFLECT"}),this.spawnOceanBurstLightBound(0,0,"#fde68a",9.5,.65,.65)),i==="PHASE2_SKILLS_AB"&&this.heliosSpawnPack(14,7.4,2.2,.15,Math.PI*2,.5,8705,t.runSeed),i==="PHASE2_SKILLS_CD"){const d=this.heliosInitialAimRad+Math.PI*.35;this.heliosSpawnPack(12,9,2.6,d-.9,1.8,.55,8706,t.runSeed)}if(i==="PHASE3_CATACLYSM"&&!this.heliosCataclysmSpawned){this.heliosCataclysmSpawned=!0,this.heliosLordIntroDone=!1,this.heliosLordRefs=[],this.heliosEvacSec=0,this.heliosFinalSec=0,this.heliosFallSec=-1,this.atmosphere.setBossPhase2SkyTint("#9f1239"),this.shockwavePool.spawnShockwave({x:0,y:.6,z:0,startRadius:2,maxRadius:24,durationSec:1.1,style:"BOSS_ROAR"}),this.spawnOceanBurstLightBound(0,0,"#fb7185",18,.85,.95),this.kinesthetics.triggerDirectionalShake(0,1,.28,.14);const d=[.18,2.26,-1.94],f=15,v=d.map(S=>({x:Math.cos(S)*f,z:Math.sin(S)*f,angle:S,enemyCount:10,hasArmored:!0,hasBoss:!0,isFlankBreach:!0,openedAtElapsedSec:this.elapsedSec}));this.spawnQueue&&(this.spawnQueue.whirlpools=v),this.enemyRenderer.setWhirlpools(v,!1,"OBSIDIAN_CALDERA"),this.lastPortalsRef=v,Z.setState({upcomingPortals:[...v]});const u=[{type:"ECLIPSE_LEVIATHAN",wave:5},{type:"ARCH_SIREN_BOSS",wave:10},{type:"SOLAR_ARCHON_BOSS",wave:15}],p=dt((t.runSeed^39321)>>>0);for(let S=0;S<u.length;S++){const M=v[S],g=Ns(this.nextEnemyId++,u[S].type,u[S].wave,1,M,p,{seaRegionId:"OBSIDIAN_CALDERA",rewardScale:0});g.hp=35e5,g.maxHp=35e5,g.immortalMinHpRatio=.35,g.bossPhase=2,g.speed*=1.35,this.activeWaveEnemies.push(g),this.heliosLordRefs.push(g),this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:M.x,y:.14,z:M.z,scale:2.35,accentHex:"#fb7185",durationSec:.65}),this.spawnOceanRippleBound(M.x,M.z,"#fb7185",1.45,21)}}}this.heliosStageSec+=s;const a=t.heliosDialogueReadyForStage===i;a&&(this.heliosDialogueReadyElapsedSec+=s);const o=Math.atan2(Math.sin(t.beaconAngleRad-this.heliosLastTrackedAimRad),Math.cos(t.beaconAngleRad-this.heliosLastTrackedAimRad));this.heliosAimTravelAccum+=Math.abs(o),this.heliosLastTrackedAimRad=t.beaconAngleRad;const r=i==="PHASE0_INTRO"||i==="PHASE1_BEAM",n=i==="PHASE3_CATACLYSM",h=n?24:r?9:14;if(this.activeWaveEnemies.length<h){const c=["SHARD_RAY","VOLTAIC_EEL","OBSIDIAN_CRAB","PRISM_JELLYFISH","GLACIAL_NARWHAL","BARNACLE_DREADNOUGHT"],d=n?4:3;let f=0;for(;this.activeWaveEnemies.length<h&&f<d;){f++;const v=dt((this.nextEnemyId*2654435761^t.runSeed)>>>0);let u=0,p=0;if(n){const g=this.spawnQueue?.whirlpools,x=g&&g.length>0?g[this.nextEnemyId%g.length]:null,y=Math.min(1,this.heliosEvacSec/Math.max(1,mr)),_=x?Math.atan2(x.z,x.x)+(v.next()-.5)*.72:this.nextEnemyId*2.1%(Math.PI*2),A=14.8-y*3.4+(v.next()-.5)*1.8;u=Math.cos(_)*A,p=Math.sin(_)*A}else{const g=r?this.heliosInitialAimRad+(this.nextEnemyId*.618%1*2-1)*1.15:this.nextEnemyId*2.1%(Math.PI*2),x=r?12.8:16;u=Math.cos(g)*x,p=Math.sin(g)*x}const S=n?c[this.nextEnemyId%c.length]:this.nextEnemyId%2===0?"SHARD_RAY":"VOLTAIC_EEL",M=Ns(this.nextEnemyId++,S,r?2:n?9:5,1,{x:u,z:p},v,{isElite:n&&this.nextEnemyId%4===0,seaRegionId:"OBSIDIAN_CALDERA",rewardScale:0});M.hp*=r?.36:n?.85:.45,M.maxHp=M.hp,n&&(M.speed*=1.22),this.activeWaveEnemies.push(M)}}const l=t.heliosSkillsUsedMask;if(i==="PHASE0_INTRO"){const c=Math.min(1,this.heliosStageSec/7.5),d=c*c*(3-2*c);this.heliosCamOverrideActive=!0,this.heliosCamOverrideYaw=-.95*(1-d),this.heliosCamOverrideZoom=.8+.28*d,this.syncCameraForPhase("NIGHT_SIEGE",!1,.12),(a&&this.heliosDialogueReadyElapsedSec>=.45&&this.heliosStageSec>=2.2||this.heliosStageSec>=11.5)&&(this.heliosCamOverrideActive=!1,t.advanceHeliosPrologueStage("PHASE1_BEAM"))}else if(i==="PHASE1_BEAM")this.heliosSceneMarkSec<0?(t.heliosKillCount>=Uh&&this.heliosAimTravelAccum>=.45&&(a||this.heliosStageSec>=7.5)||this.heliosStageSec>=24)&&(this.heliosSceneMarkSec=this.heliosStageSec):this.heliosStageSec-this.heliosSceneMarkSec>=.55&&t.advanceHeliosPrologueStage("PHASE1_PRISM");else if(i==="PHASE1_PRISM")if(this.heliosSceneMarkSec<0){(t.energizedModuleIds.length>0||t.tracedRays.length>1)&&(this.heliosPrismHoldSec+=s);const c=Math.min(1,this.heliosPrismHoldSec/Wh);this.pushHeliosObjective(c),(c>=1&&(a||this.heliosStageSec>=7.5)||this.heliosStageSec>=18)&&(this.heliosSceneMarkSec=this.heliosStageSec,this.pushHeliosObjective(1,!0),this.spawnOceanBurstLightBound(0,0,"#fde047",12,.65,.75))}else this.heliosStageSec-this.heliosSceneMarkSec>=.65&&t.advanceHeliosPrologueStage("PHASE2_SKILLS_AB");else if(i==="PHASE2_SKILLS_AB"){const c=(l&wi.SUPERNOVA)!==0;this.heliosFocusTarget=c?1:.2,c&&this.heliosSceneMarkSec<0&&(this.heliosSceneMarkSec=this.heliosStageSec),this.heliosSceneMarkSec>=0&&this.heliosStageSec-this.heliosSceneMarkSec>=1.35&&t.advanceHeliosPrologueStage("PHASE2_SKILLS_CD")}else if(i==="PHASE2_SKILLS_CD"){const c=(l&wi.TSUNAMI)!==0,d=(l&wi.DAWNBREAKER)!==0;c&&this.heliosSceneMarkSec<0&&(this.heliosSceneMarkSec=this.heliosStageSec,this.heliosSpawnPack(14,10.5,3,this.heliosInitialAimRad-.7,1.4,.55,8707,t.runSeed)),d&&this.heliosSceneMark2Sec<0&&(this.heliosSceneMark2Sec=this.heliosStageSec),c?d?this.heliosFocusTarget=1:this.heliosFocusTarget=this.heliosStageSec-this.heliosSceneMarkSec<1.1?1:.3:this.heliosFocusTarget=.25,this.heliosSceneMark2Sec>=0&&this.heliosStageSec-this.heliosSceneMark2Sec>=1.5&&t.advanceHeliosPrologueStage("PHASE3_CATACLYSM")}else if(i==="PHASE3_CATACLYSM"){const c=fr*3;if(this.heliosStageSec<c){const d=Math.min(2,Math.floor(this.heliosStageSec/fr)),f=Math.min(1,this.heliosStageSec/Math.max(.5,c*.55)),v=f*f*(3-2*f);this.heliosCamOverrideActive=!0,this.heliosCamOverrideYaw=0,this.heliosCamOverrideZoom=1.08+.16*v,this.syncCameraForPhase("NIGHT_SIEGE",!1,.18),t.heliosLordIntroIdx!==d&&t.setHeliosDirectorState({heliosLordIntroIdx:d}),this.heliosFocusTarget=.65}else this.heliosLordIntroDone||(this.heliosLordIntroDone=!0,this.heliosCamOverrideActive=!1,this.heliosFocusTarget=1,Z.setState({cameraPanX:0,cameraPanZ:0,cameraZoom:1.16,cameraYawRad:0}),t.setHeliosDirectorState({heliosLordIntroIdx:-1}));for(let d=0;d<this.heliosLordRefs.length;d++){const f=this.heliosLordRefs[d];f.immortalMinHpRatio=.35;const v=Math.ceil(f.maxHp*.35);f.hp<v&&(f.hp=v),this.activeWaveEnemies.includes(f)||this.activeWaveEnemies.push(f)}if(this.combatBridge.forceCoherenceReady(),!t.heliosFinalVolley&&t.ultimateActiveTimer<=0&&t.ultimateCharge<100){const d=Math.min(100,t.ultimateCharge+s*14);(d>=100||d-t.ultimateCharge>=1)&&Z.setState({ultimateCharge:d})}if(this.heliosLordIntroDone&&!t.heliosFinalVolley&&this.heliosFallSec<0){this.heliosEvacSec+=s;const d=Math.min(1,this.heliosEvacSec/mr);this.pushHeliosObjective(d),d>=1&&(this.pushHeliosObjective(1,!0),this.heliosFinalCastsBase=t.heliosDawnbreakerCasts,this.heliosFinalSec=0,t.setHeliosDirectorState({heliosFinalVolley:!0}))}if(t.heliosFinalVolley&&this.heliosFallSec<0&&(this.heliosFinalSec+=s,this.heliosFocusTarget=.35,(t.heliosDawnbreakerCasts>this.heliosFinalCastsBase||t.heliosFinalVolleyReady&&this.heliosFinalSec>=10||this.heliosFinalSec>=15)&&(this.heliosFallSec=0,this.heliosFocusTarget=1,this.atmosphere.setBossPhase2SkyTint(null),this.kinesthetics.triggerFinalKillSlowMo(1.5,.24),this.shockwavePool.spawnShockwave({x:0,y:.85,z:0,startRadius:1.4,maxRadius:26,durationSec:1.15,style:"DAWNBREAKER"}),this.spawnOceanBurstLightBound(0,0,"#fde047",24,1.65,1.25))),this.heliosFallSec>=0){this.heliosFallSec+=s;const d=!$.isVoiceoverPlaying()||this.heliosFallSec>=4.8;if(this.heliosFallSec>=2.2&&d){Z.getState().advanceHeliosPrologueStage("PHASE4_FALL_CINEMATIC");return}}if(this.heliosLordIntroDone&&this.heliosFallSec<0&&(this.heliosCataclysmBarrageTimer-=s,this.heliosCataclysmBarrageTimer<=0)){this.heliosCataclysmBarrageTimer=1.32;let d=10,f=0;const v=this.heliosLordRefs.filter(u=>u.hp>0);if(v.length>0){const u=v[Math.floor(this.heliosStageSec*2)%v.length];d=u.x,f=u.z}this.lightningPool.spawnBolt(d,2.6,f,0,3.4,0,"#fb7185",{durationSec:.34,width:.32,jitter:.92,forks:2}),this.hexShield.triggerShieldRipple(this.ftuePosScratch.set(d*.1,1.2,f*.1),.72),this.spawnOceanRippleBound(0,0,"#fb7185",.78,16),Z.getState().applyCombatOutcome({beaconDamage:230,goldGained:0,shardsGained:0,scoreGained:0,enemiesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:0,bossInfo:{hp:95e4,maxHp:95e4}})}}}stepNightCombat(e){const t=Z.getState();if(t.heliosPrologueStage==="NONE"&&this.heliosLastSeenStage!=="NONE"&&(this.heliosLastSeenStage="NONE",this.heliosCamOverrideActive=!1,this.atmosphere.setBossPhase2SkyTint(null)),!this.waveCombatStarted||Lt(t))return;if(this.siegeWaveElapsedSec+=e,this.stepActiveSkillWaveFronts(e),t.heliosPrologueStage!=="NONE"&&this.stepHeliosPrologueDirector(e,t),t.runMode==="CRIMSON_ECLIPSE"){const a=Vh(t.crimsonElapsedSec);if(a.sectorIndex!==this.lastCrimsonSectorIndex){this.lastCrimsonSectorIndex=a.sectorIndex;const d=[],f=a.sectorIndex*.92+.35;let v=0;for(const p of t.islandsMap.values()){de(p.q,p.r,U);const S=Math.hypot(U.x,U.z);S>v&&(v=S)}const u=Math.max(gr.SPAWN_RADIUS_MIN+2.2,v+7.4);for(let p=0;p<a.portalCount;p++){const S=f+p/a.portalCount*Math.PI*2;d.push({angle:S,x:Math.cos(S)*u,z:Math.sin(S)*u,enemyCount:10+a.sectorIndex*2,hasArmored:a.sectorIndex>=1,hasBoss:a.sectorIndex===5||a.sectorIndex===10||a.sectorIndex>=15,openedAtElapsedSec:a.sectorIndex>0?this.elapsedSec:0})}this.crimsonPortals=d,this.enemyRenderer.setWhirlpools(this.crimsonPortals,!1,t.currentRegion),this.lastPortalsRef=this.crimsonPortals,Z.setState({upcomingPortals:[...this.crimsonPortals]})}const o=Cs.getFlagNumber("DIFFICULTY_SCALE",1);for(let d=0;d<qi.length;d++){const f=qi[d];if(t.crimsonElapsedSec>=f.triggerSec&&!t.crimsonSpawnedBossMilestones.includes(f.triggerSec)){t.markCrimsonBossMilestoneSpawned(f.triggerSec),$.playNightHorn(!0),this.kinesthetics.triggerDirectionalShake(0,1,.65,.18);const v=this.crimsonPortals[0]??{x:20,z:0},u=dt((t.runSeed^f.triggerSec*7919)>>>0),p=f.bossType==="ECLIPSE_LEVIATHAN"?5:f.bossType==="ARCH_SIREN_BOSS"?10:15,S=Ns(this.nextEnemyId++,f.bossType,p,o,v,u,{ascensionLevel:t.ascensionLevel,seaRegionId:t.currentRegion,runMode:"CRIMSON_ECLIPSE"});this.activeWaveEnemies.push(S)}}if(t.crimsonElapsedSec<vr.TOTAL_DURATION_SEC&&(this.crimsonSpawnTimer-=e,this.crimsonSpawnTimer<=0&&this.activeWaveEnemies.length<28)){this.crimsonSpawnTimer=a.baseSpawnIntervalSec;const d=dt(this.nextEnemyId*1664525+t.runSeed>>>0),f=a.enemyPool[Math.floor(d.next()*a.enemyPool.length)%a.enemyPool.length],v=this.crimsonPortals[this.nextEnemyId%Math.max(1,this.crimsonPortals.length)]??{x:20,z:0},u=d.next()<a.eliteChance,p=!u&&(Math.abs(t.crimsonElapsedSec-105)<2||Math.abs(t.crimsonElapsedSec-250)<2)&&!this.activeWaveEnemies.some(x=>x.isWarlord),S=Math.max(1,Math.floor(a.waveEquivalent));let M=u?Xa[Math.floor(d.next()*Xa.length)%Xa.length]:void 0;M==="MIRROR_CARAPACE"&&t.crimsonElapsedSec<120&&(M="SPLITTING_CORE");const g=Ns(this.nextEnemyId++,f,a.waveEquivalent,o,v,d,{isElite:u,isWarlord:p,warlordTitleId:p?Kh(f,S):void 0,eliteAffixes:M?[M]:void 0,ascensionLevel:t.ascensionLevel,seaRegionId:t.currentRegion,runMode:"CRIMSON_ECLIPSE"});if(this.activeWaveEnemies.push(g),g.isBoss||g.isElite||this.nextEnemyId%2===0){const x=g.isBoss?"#c084fc":v.isFlankBreach?"#fb7185":"#7dd3fc";this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:g.x,y:.12,z:g.z,scale:g.isBoss?1.95:g.isElite?1.25:.78,accentHex:x,durationSec:g.isBoss?.52:.38}),this.shardPhysics.spawnCrystalBurst(g.x,g.z,"#bae6fd",g.isBoss?7:g.isElite?5:3)}}const r=qi[qi.length-1]?.triggerSec??450,n=Z.getState().crimsonSpawnedBossMilestones.includes(r);let h=!1;for(let d=0;d<this.activeWaveEnemies.length;d++)if(this.activeWaveEnemies[d].isBoss&&this.activeWaveEnemies[d].hp>0){h=!0;break}const l=n&&!h?0:99,c=this.combatBridge.stepNightCombat({dt:e,elapsedSec:this.elapsedSec,state:t,enemies:this.activeWaveEnemies,pendingCount:l,portals:this.crimsonPortals,enableDecals:Gt[this.currentQuality].enableSurfaceDecals,vfxPool:this.vfxPool,dissolvePool:this.dissolvePool,hexShield:this.hexShield,shockwavePool:this.shockwavePool,abilityVfxSuite:this.abilityVfxSuite,kinesthetics:this.kinesthetics,shardPhysics:this.shardPhysics,atmosphere:this.atmosphere,spawnOceanRipple:this.spawnOceanRippleBound,spawnOceanBurstLight:this.spawnOceanBurstLightBound,lightningPool:this.lightningPool,blackbodySmoke:this.blackbodySmoke,refractionEffect:this.shockwaveRefractionEffect,icebergColliders:this.dioramaBatcher.getActiveIcebergColliders(),calderaVentColliders:this.dioramaBatcher.getActiveCalderaVentColliders(),astralRingColliders:this.dioramaBatcher.getActiveAstralRingColliders(),qualityTier:this.currentQuality==="PERFORMANCE"?"LOW":this.currentQuality==="BALANCED"?"MEDIUM":"HIGH"});c.chromaticBoost>0&&(this.chromaticPulse=Math.max(this.chromaticPulse,Math.min(.0012,c.chromaticBoost))),c.oceanShockwaveIntensity>0&&(this.shockwaveRadius=c.oceanShockwaveRadius,this.shockwaveIntensity=Math.max(this.shockwaveIntensity,c.oceanShockwaveIntensity)),n&&!h&&!this.waveCompletingGuard&&t.beaconHp>0&&(this.waveCompletingGuard=!0,this.shardPhysics.accelerateAllToBeacon(),this.combatBridge.flushWaveTelemetryToStore(Z.getState(),!0),Z.getState().completeCrimsonEclipseVictory());return}if(this.spawnQueue){const a=this.spawnQueue.pending.length,o=this.spawnQueue.echelon1EndIndex??a,r=this.spawnQueue.echelon2EndIndex??a;let n=0,h=1,l=!1;for(let S=0;S<this.activeWaveEnemies.length;S++){const M=this.activeWaveEnemies[S];M.hp<=0||M.isAbyssalPylon||(n++,M.isBoss&&M.maxHp>0&&(l=!0,h=Math.min(h,M.hp/M.maxHp)))}const c=ma(t.wave,t.runMode,t.currentRegion),d=this.spawnQueue.echelon1TargetSec??(c?15:13),f=this.spawnQueue.echelon2TargetSec??(c?19:15);if(this.siegeEchelon===1&&o<a){const S=this.spawnPendingCursor>=o,M=t.wave<=3,g=M?Math.max(3,d*.45):Math.max(4.8,d*.62),x=M?Math.max(4.2,d*.6):Math.max(6,d*.78),y=S&&(n===0&&this.siegeWaveElapsedSec>=g||n<=Math.max(1,Math.floor(o*.22))&&this.siegeWaveElapsedSec>=x);if(this.siegeWaveElapsedSec>=d+4.5||y){this.siegeEchelon=2,this.loneStragglerSec=0,this.spawnQueue.spawnTimer=n===0?.9:1.35;const _=this.spawnQueue.flankBreachPortal;if(_){if(t.runMode!=="ARCHITECT_TRIALS"&&t.modulesMap.size>0){let C=0,w=0;for(const L of t.modulesMap.values())de(L.q,L.r,U),C+=U.x,w+=U.z;const R=Math.atan2(w/t.modulesMap.size,C/t.modulesMap.size),I=t.wave%2===0?-1:1,E=t.runMode==="CAMPAIGN"&&t.wave===1&&t.ascensionLevel===0||t.wave===1&&t.modulesMap.size<=1?Math.PI*36/180:Math.PI*(105+t.wave*17%40)/180,P=R+E*I;let B=0;for(const L of t.islandsMap.values()){de(L.q,L.r,U);const F=Math.hypot(U.x,U.z);F>B&&(B=F)}const H=Math.max(gr.SPAWN_RADIUS_MIN+1,B+7.4,Math.hypot(_.x,_.z));_.angle=P,_.x=Math.cos(P)*H,_.z=Math.sin(P)*H}_.openedAtElapsedSec=this.elapsedSec,this.spawnQueue.whirlpools.push(_),this.enemyRenderer.setWhirlpools(this.spawnQueue.whirlpools,!1,t.currentRegion),this.lastPortalsRef=this.spawnQueue.whirlpools;let A=0;for(const C of t.islandsMap.values()){de(C.q,C.r,U);const w=Math.hypot(U.x,U.z);w>A&&(A=w)}this.dioramaBatcher.setArchipelagoMaxRadius(A,t.seaPowerNodes,this.spawnQueue.whirlpools),this.rebuildGameplayOceanShoreCenters(t.islandsMap,t.seaPowerNodes),Z.setState({upcomingPortals:[...this.spawnQueue.whirlpools]}),$.playParry(_.x),this.kinesthetics.triggerDirectionalShake(_.x,_.z,.42,.12)}t.setSiegeEscalationState(2,a,!0)}}if(this.siegeEchelon===2&&r<a){const S=Math.max(1,r-o),M=Math.max(0,this.spawnPendingCursor-o)/S,x=this.spawnPendingCursor>=r&&(n===0&&this.siegeWaveElapsedSec>=d+f*.58||n<=Math.max(1,Math.floor(S*.22))&&this.siegeWaveElapsedSec>=d+f*.76),y=l&&h<=.34&&M>=.65;(this.siegeWaveElapsedSec>=d+f+5||x||y)&&(this.siegeEchelon=3,this.loneStragglerSec=0,this.spawnQueue.spawnTimer=n===0?.9:1.35,$.playNightHorn(!0),this.kinesthetics.triggerDirectionalShake(0,1,.48,.14),t.setSiegeEscalationState(3,a,!1))}const v=this.siegeEchelon===1?o:this.siegeEchelon===2?r:a,u=Math.max(1,t.aggregatedBuildStats.overdriveMultiplier??1),p=cr(t.tracedRays,t.aggregatedBuildStats.baseBeaconDps,u);if(p>this.peakWaveChainRayDps?this.peakWaveChainRayDps=p:this.peakWaveChainRayDps=Math.max(p,this.peakWaveChainRayDps*Math.max(.9,1-e*.08)),n===1&&!l?this.loneStragglerSec+=e:this.loneStragglerSec=0,this.spawnPendingCursor<v&&(!l&&t.heliosPrologueStage==="NONE"&&t.runMode!=="ARCHITECT_TRIALS"&&(n===0||n===1&&this.loneStragglerSec>=2.2)&&this.spawnQueue.spawnTimer>.82&&(this.spawnQueue.spawnTimer=.82,this.loneStragglerSec=0),this.spawnQueue.spawnTimer-=e,this.spawnQueue.spawnTimer<=0)){const S=this.spawnQueue.pending[this.spawnPendingCursor++];this.spawnQueue.spawnTimer=S.spawnDelayAfterPrevSec??this.spawnQueue.spawnInterval;const M=this.spawnQueue.whirlpools[S.portalIndex%Math.max(1,this.spawnQueue.whirlpools.length)]??{x:18,z:0},g=Cs.getFlagNumber("DIFFICULTY_SCALE",1),x=t.dailyStormSetup?.combinedMechanics??ba,y=dt(this.nextEnemyId*1103515245+t.wave>>>0),_=t.heliosPrologueStage!=="NONE",A=t.heliosPrologueStage==="PHASE0_INTRO"||t.heliosPrologueStage==="PHASE1_BEAM",C=A&&(S.type==="OBSIDIAN_CRAB"||S.type==="GLACIAL_NARWHAL"||S.type==="PRISM_JELLYFISH")?"SHARD_RAY":S.type,w=A?2:_?6:t.wave,R=Ns(this.nextEnemyId++,C,w,g,M,y,{isElite:A?!1:S.isElite,isWarlord:_?!1:S.isWarlord,warlordTitleId:S.warlordTitleId,eliteAffixes:S.eliteAffixes,ascensionLevel:t.ascensionLevel,dailyMutators:x,seaRegionId:t.currentRegion,runMode:t.runMode,isTrialMode:t.runMode==="ARCHITECT_TRIALS",isOpeningCampaignWave1:!_&&t.runMode==="CAMPAIGN"&&t.wave===1&&t.ascensionLevel===0,rewardScale:t.runMode==="ARCHITECT_TRIALS"?1:this.spawnQueue.rewardScale??1,hpMultiplier:S.hpMultiplier});if(A?(R.hp*=.38,R.maxHp=R.hp):_&&(R.hp*=.65,R.maxHp=R.hp),this.activeWaveEnemies.push(R),R.isBoss||R.isElite||this.nextEnemyId%2===0){const I=R.isBoss?"#c084fc":M.isFlankBreach?"#fb7185":"#7dd3fc";this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:R.x,y:.12,z:R.z,scale:R.isBoss?1.95:R.isElite?1.25:.78,accentHex:I,durationSec:R.isBoss?.52:.38}),this.shardPhysics.spawnCrystalBurst(R.x,R.z,"#bae6fd",R.isBoss?7:R.isElite?5:3)}}}const i=this.spawnQueue?Math.max(0,this.spawnQueue.pending.length-this.spawnPendingCursor):0,s=this.combatBridge.stepNightCombat({dt:e,elapsedSec:this.elapsedSec,state:t,enemies:this.activeWaveEnemies,pendingCount:i,portals:this.spawnQueue?.whirlpools??[],enableDecals:Gt[this.currentQuality].enableSurfaceDecals,vfxPool:this.vfxPool,dissolvePool:this.dissolvePool,hexShield:this.hexShield,shockwavePool:this.shockwavePool,abilityVfxSuite:this.abilityVfxSuite,kinesthetics:this.kinesthetics,shardPhysics:this.shardPhysics,atmosphere:this.atmosphere,spawnOceanRipple:this.spawnOceanRippleBound,spawnOceanBurstLight:this.spawnOceanBurstLightBound,lightningPool:this.lightningPool,blackbodySmoke:this.blackbodySmoke,refractionEffect:this.shockwaveRefractionEffect,icebergColliders:this.dioramaBatcher.getActiveIcebergColliders(),calderaVentColliders:this.dioramaBatcher.getActiveCalderaVentColliders(),astralRingColliders:this.dioramaBatcher.getActiveAstralRingColliders(),qualityTier:this.currentQuality==="PERFORMANCE"?"LOW":this.currentQuality==="BALANCED"?"MEDIUM":"HIGH"});s.chromaticBoost>0&&(this.chromaticPulse=Math.max(this.chromaticPulse,Math.min(.0012,s.chromaticBoost))),s.oceanShockwaveIntensity>0&&(this.shockwaveRadius=s.oceanShockwaveRadius,this.shockwaveIntensity=Math.max(this.shockwaveIntensity,s.oceanShockwaveIntensity)),s.waveVictoryReady&&!this.waveCompletingGuard&&t.heliosPrologueStage==="NONE"&&(this.waveCompletingGuard=!0,this.shardPhysics.accelerateAllToBeacon(),Z.getState().beginDawnAftermath())}updateFtueHighlight(e){if(!(!e.save.tutorialCompleted&&e.tutorialStep>0&&!e.photoMode&&e.activeModal==="NONE"&&(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE"))){this.ftueHighlightGroup.visible=!1;return}let i=!1;const s=this.ftuePosScratch;let a="#fbbf24";if(e.tutorialStep===1&&e.phase==="DAY_BUILD"){const o=e.availableSlots.find(r=>r.q===1&&r.r===0)??e.availableSlots[0];o&&(de(o.q,o.r,U),s.set(U.x,.24,U.z),a="#38bdf8",i=!0)}else if(e.tutorialStep===2){for(const[o,r]of e.islandsMap.entries())if(!e.modulesMap.has(o)){de(r.q,r.r,U),s.set(U.x,.72,U.z),a="#fbbf24",i=!0;break}}else if(e.tutorialStep===3)if(e.phase==="NIGHT_SIEGE"&&this.activeWaveEnemies.length>0){let o=this.activeWaveEnemies[0],r=Math.hypot(o.x,o.z);for(let n=1;n<this.activeWaveEnemies.length;n++){const h=this.activeWaveEnemies[n],l=Math.hypot(h.x,h.z);l<r&&(r=l,o=h)}s.set(o.x,.24,o.z),a="#fb7185",i=!0}else{const o=e.modulesMap.values().next().value;o&&(de(o.q,o.r,U),s.set(U.x,.74,U.z),a="#fbbf24",i=!0)}this.ftueHighlightGroup.visible=i,i&&(this.ftueHighlightGroup.position.copy(s),this.ftueRingShaderMat.uniforms.uTime.value=this.elapsedSec,this.ftueRingShaderMat.uniforms.uColor.value.set(a),this.ftueJewelMat.emissive.set(a),this.ftueRingOuter.scale.setScalar(1+.05*Math.sin(this.elapsedSec*4.5)),this.ftueChevron.position.y=1.55+Math.sin(this.elapsedSec*4.2)*.18,this.ftueChevron.rotation.y=this.elapsedSec*2.1)}loop=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.max(5e-4,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,!document.hidden&&this.stepFrame(t,!1)};stepFrame(e,t){t||this.dprScaler.applyPendingChanges(this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight);const i=di(e),s=Z.getState(),a=!t&&Cs.isSystemSuspended(),r=s.phase!=="MAIN_MENU"&&s.phase!=="BOOT"&&(Lt(s)||a);r&&(this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.hasAimCursorWorld=!1,this.orbitInertiaVelRad=0);const n=a||r||s.activeModal==="PAUSE"||s.activeModal==="SETTINGS"||s.activeModal==="HANDBOOK"||s.activeModal==="REVIVE_PROMPT",h=this.kinesthetics.update(r?0:i),l=t?{timeScale:1}:this.hitStopController.update(r?0:i),c=Ua(s);c&&s.tacticalSimSpeed>1.05&&s.resetTacticalSimSpeedForAlert();const d=s.runMode==="CRIMSON_ECLIPSE"&&s.phase==="NIGHT_SIEGE"&&s.crimsonDraftChoices.length>0,f=d?vr.BULLET_TIME_SCALE:1,v=d||c||s.phase!=="NIGHT_SIEGE"?1:s.tacticalSimSpeed;this.heliosRealDt=r||n?0:Math.min(.25,e);const u=s.heliosPrologueStage==="NONE"?1:this.heliosFocusTarget;this.heliosFocusTimeScale+=(u-this.heliosFocusTimeScale)*Math.min(1,i*7),Math.abs(u-this.heliosFocusTimeScale)<.002&&(this.heliosFocusTimeScale=u);const p=n?0:Math.min(h.timeScale,l.timeScale)*f*v*this.heliosFocusTimeScale,S=i*p;if(this.elapsedSec+=r?0:n?i*.15:S,this.shardPhysics.setMagneticStormStacks(s.crimsonMutationStacks?.MAGNETIC_SHARD_STORM??0),!n){const z=this.fixedAccumulator.advance(i,p);for(let V=0;V<z.steps;V++)this.shardPhysics.step(z.stepDt,(j,fe,_e)=>{for(let Be=0;Be<this.activeWaveEnemies.length;Be++){const se=this.activeWaveEnemies[Be];if(se.hp<=0)continue;if(Math.hypot(se.x-j,se.z-fe)<=3.3)return va(se,_e,1),se.burnDps=Math.max(se.burnDps,Math.max(16,_e*.45)),se.burnTimer=Math.max(se.burnTimer,.35),se.status.shockedTimer=Math.max(se.status.shockedTimer,1.4),this.combatBridge.latestArcs.push({fromX:j,fromZ:fe,toX:se.x,toZ:se.z,colorHex:"#38bdf8"}),!0}return!1})}this.syncArchipelagoMeshes();const M=s.phase==="MAIN_MENU"||s.phase==="BOOT"||s.phase==="COLD_OPEN",g=M?s.preferredRegion??"SUNLIT_SHALLOWS":s.currentRegion,x=s.activeModal==="WARDROBE"&&s.previewBeamEffectId!==null,y=ma(s.wave,s.runMode,s.currentRegion)||!!s.bossHud,_=s.phase==="CAMPAIGN_VICTORY"||s.dawnAftermathRemaining>0||s.postVictoryPendingTransition!==null,A=x?"STORM_NIGHT":_?"DAY":Zd(s.phase,y,s.weather);this.atmosphere.setRegion(g,!1),this.atmosphere.setWaveAndAct(s.phase==="CAMPAIGN_VICTORY"?16:s.wave),this.atmosphere.setWeather(s.weather),this.atmosphere.setPhase(A,!1);const C=this.atmosphere.update(i,{sunLight:this.sunLight,hemiLight:this.hemiLight,beaconPointLight:this.beaconPointLight,fog:this.scene.fog,oceanUniforms:this.oceanUniforms,skyUniforms:this.skyUniforms,windUniforms:this.pbrLibrary.windUniforms,renderer:this.renderer,shadowFocusTarget:this.camLookTarget});Zu(this.oceanUniforms,g,C),l0(this.skyUniforms,g,C),Cc(i,this.elapsedSec,C.windGust,C.windAngleRad),this.pbrLibrary.updateWind(i,this.elapsedSec,C.windGust,C.windAngleRad),this.oceanUniforms.uTime.value=this.elapsedSec,this.skyUniforms.uTime.value=this.elapsedSec,this.slotRingTimeUniform.value=this.elapsedSec,this.ambientMotesMat&&(this.ambientMotesMat.uniforms.uTime.value=this.elapsedSec,this.ambientMotesMat.uniforms.uNightMix.value=C.nightMix,this.ambientMotesMat.uniforms.uEclipseMix.value=C.eclipseMix);const w=this.oceanUniforms.uRipples.value,R=this.oceanUniforms.uRippleColors.value;let I=0;for(let z=0;z<this.oceanRipples.length;z++){const V=this.oceanRipples[z];V.intensity>.01?(V.radius+=i*V.speed,V.intensity=Math.max(0,V.intensity-i*1.18),w[z].set(V.x,V.z,V.radius,V.intensity),R[z].set(V.r,V.g,V.b),V.intensity>.01&&(I=z+1)):w[z].set(0,0,0,0)}this.oceanUniforms.uActiveRippleCount.value=I;const T=this.oceanUniforms.uBurstLights.value,E=this.oceanUniforms.uBurstLightColors.value;let P=0,B=-1,H=0;const L=s.save.settings.reduceFlashes?.35:1;for(let z=0;z<this.oceanBurstLights.length;z++){const V=this.oceanBurstLights[z];if(V.ageSec<V.durationSec&&V.peakIntensity>.01){V.ageSec+=i;const j=Math.min(1,V.ageSec/V.durationSec),fe=(j<.08?.65+j/.08*.35:Math.pow(1-(j-.08)/.92,1.75))*L;V.intensity=V.peakIntensity*fe,T[z].set(V.x,V.z,V.radius*(.78+.35*j),V.intensity),E[z].set(V.r,V.g,V.b),V.intensity>.01&&(H=z+1),V.intensity>P&&(P=V.intensity,B=z)}else V.intensity=0,T[z].set(0,0,8,0)}this.oceanUniforms.uActiveBurstLightCount.value=H;const F=!!s.save.settings.reduceFlashes||s.heliosPrologueStage!=="NONE";if(B>=0&&P>.02){const z=this.oceanBurstLights[B];this.abilityFlashLight.position.set(z.x,4.4,z.z),this.abilityFlashLight.color.setRGB(z.r,z.g,z.b),this.abilityFlashLight.distance=Math.max(18,z.radius*1.35),this.abilityFlashLight.intensity=Math.min(F?1.15:2.35,P*(F?1.05:2.05))}else this.abilityFlashLight.intensity=0;this.shockwaveIntensity>.005?(this.shockwaveRadius+=i*24,this.shockwaveIntensity=Math.max(0,this.shockwaveIntensity-i*1.15),this.oceanUniforms.uShockwave.value.set(0,0,this.shockwaveRadius,this.shockwaveIntensity)):this.oceanUniforms.uShockwave.value.set(0,0,0,0),this.loopSpireClusterIds.clear();for(const z of s.islandsMap.values())z.isGreatSpire&&this.loopSpireClusterIds.add(z.clusterId);this.dioramaBatcher.setRegion(g),g!==this.lastOceanShoreRegion&&(this.lastOceanShoreRegion=g,M?this.applyMenuOceanFoamCenters():this.rebuildGameplayOceanShoreCenters(s.islandsMap,s.seaPowerNodes)),this.dioramaBatcher.setActAndSpireState(C.actNumber,this.loopSpireClusterIds.size,s.save.campaignCompleted||s.phase==="CAMPAIGN_VICTORY"),this.dioramaBatcher.update(i,this.elapsedSec,this.camera);const O=s.phase==="NIGHT_SIEGE"&&s.dawnAftermathRemaining<=0&&s.postVictoryPendingTransition===null,q=O&&(s.overdriveRemaining>0||s.ultimateActiveTimer>0),re=q?2.6:1;this.beaconRig.astrolabeRingOuter.rotation.x=this.elapsedSec*.48*re,this.beaconRig.astrolabeRingInner.rotation.x=-this.elapsedSec*.78*re,this.beaconRig.coreCrystal.rotation.y=this.elapsedSec*1.2*re;const he=x?-this.menuOrbitAngle+.06*Math.sin(this.elapsedSec*.65):-.24+this.elapsedSec*.3,X=M||s.phase==="CAMPAIGN_VICTORY"?-he:-s.beaconAngleRad,k=s.autoGyro&&s.phase==="NIGHT_SIEGE"?12:26;this.visualTurretYaw=br(this.visualTurretYaw,X,k,i),this.beaconRig.turretHead.rotation.y=this.visualTurretYaw,this.kinesthetics.applyToBeaconRig(this.beaconRig,4.55),s.invulnerabilityTimer>0?this.hexShield.setShieldState(.62,"#fde047"):s.beaconShield>0?this.hexShield.setShieldState(.34+.06*Math.sin(this.elapsedSec*5),"#38bdf8"):this.hexShield.setShieldState(0),this.hexShield.update(i,this.elapsedSec);for(let z=0;z<this.menuBridgeMeshes.length;z++)this.menuBridgeMeshes[z].updatePulse(this.elapsedSec);for(const z of this.dockedBridgeMeshes.values())z.updatePulse(this.elapsedSec);this.signalCapsuleMesh&&this.signalCapsuleMesh.visible&&this.signalCapsuleMesh.updateBob(this.elapsedSec),this.updateFtueHighlight(s);const b=C.cottageWindowHdrIntensity;if(M){for(let z=0;z<this.menuIslandHandles.length;z++){const V=this.menuIslandHandles[z];for(let j=0;j<V.windmillBlades.length;j++)V.windmillBlades[j].rotation.z=-this.elapsedSec*2.2;for(let j=0;j<V.swayingTrees.length;j++)V.swayingTrees[j].rotation.z=Math.sin(this.elapsedSec*1.8+j)*.045;if(V.mooredBoats)for(let j=0;j<V.mooredBoats.length;j++){const fe=V.mooredBoats[j];fe.position.y=-.42+Math.sin(this.elapsedSec*2.5+z+j)*.032,fe.rotation.z=Math.sin(this.elapsedSec*1.9+z+j)*.048}}if(this.menuSailboat&&s.phase!=="COLD_OPEN"){de(0,1,U);const z=U.x*.78,V=U.z+3.28;de(-1,1,U);const j=U.x*.78,fe=U.z+3.28,_e=this.elapsedSec*.62,Be=.5+.44*Math.sin(_e),se=.44*.62*Math.cos(_e),Q=z+(j-z)*Be,Xe=V+(fe-V)*Be+Math.sin(Be*Math.PI)*.36,jt=(j-z)*se,qs=(fe-V+Math.cos(Be*Math.PI)*Math.PI*.36)*se;this.menuSailboat.position.set(Q,.24+Math.sin(this.elapsedSec*3.1)*.038,Xe),Math.hypot(jt,qs)>.001&&(this.menuSailboat.rotation.y=Math.atan2(jt,qs))}this.sailboatsGroup.visible=!1}else{this.kinesthetics.applyIslandOffsets(this.islandMeshes,0),this.kinesthetics.applyToOpticalModules(this.moduleMeshes),this.kinesthetics.hasActiveIslandSprings()?this.archipelagoStaticBatch&&this.invalidateArchipelagoStaticBatch():(this.archipelagoBatchDirty||!this.archipelagoStaticBatch)&&this.islandMeshes.size>0&&(this.invalidateArchipelagoStaticBatch(),this.archipelagoStaticBatch=bc(this.islandMeshes.values(),this.dockedBridgeMeshes.values(),this.moduleMeshes.values()),this.archipelagoBatchContainer.visible=!0,this.archipelagoBatchContainer.add(this.archipelagoStaticBatch.group),this.archipelagoBatchDirty=!1);const V=this.currentQuality!=="PERFORMANCE"||!this.archipelagoStaticBatch;let j=0;for(const se of this.islandMeshes.values()){for(let Q=0;Q<se.windmillBlades.length;Q++)se.windmillBlades[Q].rotation.z=-this.elapsedSec*2.2;for(let Q=0;Q<se.swayingTrees.length;Q++)se.swayingTrees[Q].rotation.z=Math.sin(this.elapsedSec*1.8+Q)*.045;if(V&&se.mooredBoats)for(let Q=0;Q<se.mooredBoats.length;Q++){const Xe=se.mooredBoats[Q];Xe.position.y=-.42+Math.sin(this.elapsedSec*2.5+j+Q)*.032,Xe.rotation.z=Math.sin(this.elapsedSec*1.9+j+Q)*.048}for(let Q=0;Q<se.villageWindows.length;Q++)se.villageWindows[Q].color.setRGB(b*.94,b*.64,b*.24);if(V&&se.spireCrown){const Q=se.spireCrown.userData?.haloPivot??se.spireCrown;Q.rotation.y=this.elapsedSec*.85}j++}const fe=s.phase!=="NIGHT_SIEGE"&&s.phase!=="SECOND_CHANCE_REVIVE";if(this.sailboatsGroup.visible=fe,fe)for(let se=0;se<this.sailboatRoutes.length;se++){const Q=this.sailboatRoutes[se],Xe=.5+.42*Math.sin(this.elapsedSec*.65+Q.phase),jt=Math.cos(this.elapsedSec*.65+Q.phase)>=0?1:-1,qs=Q.ax+(Q.bx-Q.ax)*Xe,ql=Q.az+(Q.bz-Q.az)*Xe;Q.mesh.position.set(qs,.24+Math.sin(this.elapsedSec*3+Q.phase)*.038,ql);const Zl=Math.atan2((Q.bz-Q.az)*jt,(Q.bx-Q.ax)*jt);Q.mesh.rotation.y=-Zl+Math.PI/2}for(const se of this.seaNodeMeshes.values()){const Q=se.group.userData?.heartCrystal;Q&&(Q.rotation.y=this.elapsedSec*(se.captured?1.85:.65),Q.position.y=1.75+Math.sin(this.elapsedSec*(se.captured?3.2:1.6))*.08)}const _e=s.phase==="NIGHT_SIEGE"?this.combatBridge.activeLightGunboats:[];this.lightGunboatsGroup.visible=_e.length>0;const Be=new Set;for(let se=0;se<_e.length;se++){const Q=_e[se];Be.add(Q.id);let Xe=this.lightGunboatMeshes.get(Q.id);Xe||(Xe=xc(this.envMap),this.lightGunboatsGroup.add(Xe),this.lightGunboatMeshes.set(Q.id,Xe));const jt=.06+Math.sin(this.elapsedSec*3.8+Q.id*1.7)*.048;Xe.position.set(Q.x,jt,Q.z),Xe.rotation.set(Math.sin(this.elapsedSec*3.1+Q.id)*.04,-Q.facingRad,Math.cos(this.elapsedSec*2.6+Q.id)*.055)}for(const[se,Q]of this.lightGunboatMeshes.entries())Be.has(se)||(this.lightGunboatsGroup.remove(Q),this.disposeTransientObjectTree(Q),this.lightGunboatMeshes.delete(se))}const D=s.phase==="NIGHT_SIEGE"||s.phase==="SECOND_CHANCE_REVIVE";this.seagulls.update(this.elapsedSec,!D&&s.phase!=="COLD_OPEN",this.oceanUniforms.uSunDir.value),this.fireflies.update(this.elapsedSec,D||s.phase==="COLD_OPEN",this.renderer.getPixelRatio()),s.toasts.length>0&&s.pruneToasts(),s.activeAstralComm&&s.phase!=="NIGHT_SIEGE"&&s.tickTimers(0);const W=Ua(s);if(s.phase==="NIGHT_SIEGE"?W?this.wasNarrativeFrozenInSiege=!0:this.wasNarrativeFrozenInSiege&&s.dawnAftermathRemaining<=0&&!s.postVictoryPendingTransition&&(this.wasNarrativeFrozenInSiege=!1,$.playNightHorn(ma(s.wave,s.runMode,s.currentRegion))):this.wasNarrativeFrozenInSiege=!1,s.phase==="NIGHT_SIEGE"&&!r)if(s.dawnAftermathRemaining>0&&!n&&!W&&s.tickDawnAftermath(i),!W&&s.dawnAftermathRemaining<=0&&!s.postVictoryPendingTransition&&S>0){const z=s.autoGyro?this.computeAutoGyroSuggestion(S):null;s.stepBeaconAim(S,z,this.activeWaveEnemies),s.tickTimers(S),this.stepNightCombat(S),this.aliveEnemyIdSet.clear();for(let V=0;V<this.activeWaveEnemies.length;V++)this.aliveEnemyIdSet.add(this.activeWaveEnemies[V].id);this.kinesthetics.pruneDeadEnemies(this.aliveEnemyIdSet)}else!n&&!s.postVictoryPendingTransition&&(s.stepBeaconAim(i,null,this.activeWaveEnemies),s.activeAstralComm&&s.tickTimers(0));const ie=this.prismCollectorIds.length,oe=ie>0&&!r&&(s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE");if(this.prismCollectorGroup.visible=oe,oe&&this.prismCollectorInstanced){this.energizedIdSet.clear();for(let j=0;j<s.energizedModuleIds.length;j++)this.energizedIdSet.add(s.energizedModuleIds[j]);const z=.34+.1*Math.sin(this.elapsedSec*7.5),V=s.phase==="OPTICS_SETUP"?.11:0;for(let j=0;j<ie;j++){const fe=this.prismCollectorIds[j];this.energizedIdSet.has(fe)?(this.prismCollectorInstanced.setColorAt(j,Bn),this.prismCollectorAlphaAttr.setX(j,z)):(this.prismCollectorInstanced.setColorAt(j,mo),this.prismCollectorAlphaAttr.setX(j,V))}this.prismCollectorInstanced.instanceColor&&(this.prismCollectorInstanced.instanceColor.needsUpdate=!0),this.prismCollectorAlphaAttr.needsUpdate=!0}const ye=!M&&!r&&!s.photoMode&&(s.phase==="NIGHT_SIEGE"&&!s.autoGyro&&this.hasAimCursorWorld||s.phase==="OPTICS_SETUP"&&this.isPointerDown&&this.hasAimCursorWorld);if(this.aimReticleGroup.visible=ye,ye){this.aimReticleShaderMat.uniforms.uTime.value=this.elapsedSec;const z=this.aimReticleShaderMat.uniforms.uColor.value,V=s.snappedModuleKey?s.modulesMap.get(s.snappedModuleKey):void 0;V?(de(V.q,V.r,U),this.aimReticleGroup.position.set(U.x,.72,U.z),this.aimReticleGroup.scale.setScalar(1.16+.05*Math.sin(this.elapsedSec*9)),z.copy(c0),this.aimReticleShaderMat.uniforms.uLocked.value=1,this.aimReticleJewelMat.emissive.copy(d0)):(this.aimReticleGroup.position.set(this.lastAimCursorWorld.x,.22,this.lastAimCursorWorld.z),this.aimReticleGroup.scale.setScalar(.96+.03*Math.sin(this.elapsedSec*6)),z.copy(Bn),this.aimReticleShaderMat.uniforms.uLocked.value=0,this.aimReticleJewelMat.emissive.copy(u0)),this.aimReticleOuter.rotation.y=this.elapsedSec*.65,this.aimReticleInner.position.y=.28+Math.sin(this.elapsedSec*4.2)*.04,this.aimReticleInner.rotation.y=-this.elapsedSec*2.4}const Te=Eo(s.previewBeamEffectId??s.save.equippedBeamEffect),ke=s.heliosPrologueStage==="PHASE4_FALL_CINEMATIC"||s.phase==="SECOND_CHANCE_REVIVE"||s.phase==="GAME_OVER"||s.phase==="RELIC_DRAFT"||s.phase==="CAMPAIGN_VICTORY"||s.pendingDawnSupplyCache&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP")||s.astralBlessingChoices.length>0,Ae=s.phase==="MAIN_MENU"||s.phase==="BOOT"||s.phase==="COLD_OPEN"&&s.prologueFrameIndex>=2,Ce=!ke&&(s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE"||Ae),Ft=-this.visualTurretYaw;if(this.oceanUniforms.uBeaconBeamDir.value.set(Math.cos(Ft),Math.sin(Ft)),Te!==this.lastOceanBeamEffectId&&(this.lastOceanBeamEffectId=Te,this.oceanUniforms.uBeaconBeamColor.value.set(Ci[Te].haloColorHex)),this.oceanUniforms.uBeaconBeamStrength.value=Ce?O&&s.ultimateActiveTimer>0?1.22:.92:.08,this.beaconLightConeMesh&&this.beaconLightConeMat){const z=Ce&&!s.photoMode;if(this.beaconLightConeMesh.visible=z,z){this.beaconLightConeMat.uniforms.uTime.value=this.elapsedSec,this.beaconLightConeMat.uniforms.uColor.value.copy(this.oceanUniforms.uBeaconBeamColor.value);const V=s.phase==="NIGHT_SIEGE"?O&&s.ultimateActiveTimer>0?.22:.145:s.phase==="OPTICS_SETUP"?.115:.08,j=Te==="SOLAR_CLASSIC"?.85:.16;this.beaconLightConeMat.uniforms.uOpacity.value=V*j}}const Xl=this.oceanUniforms.uExtraBeams.value,$o=this.oceanUniforms.uExtraBeamColors.value;let Ys=0;if(Ce&&!Ae){const z=s.tracedRays;for(let V=0;V<z.length&&Ys<4;V++){const j=z[V];Xl[Ys].set(j.startX,j.startZ,j.endX,j.endZ);const fe=j.depth===0&&j.synergyId==="SOLAR_PURE"?Ci[Te].haloColorHex:j.haloHex||j.coreHex||"#fbbf24";this.oceanBeamColorScratch.set(fe),$o[Ys].set(this.oceanBeamColorScratch.r,this.oceanBeamColorScratch.g,this.oceanBeamColorScratch.b,.95),Ys++}}for(let z=Ys;z<4;z++)$o[z].w=0;if(this.oceanUniforms.uActiveExtraBeamCount.value=Ys,this.currentEnergizedPrismKeys.clear(),Ce&&!Ae){let z=Math.cos(Ft)*8.5,V=Math.sin(Ft)*8.5,j=Ci[Te].haloColorHex,fe=!1;for(let Be=0;Be<s.energizedModuleIds.length;Be++){const se=s.energizedModuleIds[Be];for(const[Q,Xe]of s.modulesMap.entries())if(Xe.id===se){if(this.currentEnergizedPrismKeys.add(Q),de(Xe.q,Xe.r,U),fe||(z=U.x,V=U.z,j=zt[Xe.type].beamHaloHex,fe=!0),!this.prevEnergizedPrismKeys.has(Q)&&s.phase==="NIGHT_SIEGE"){const jt=this.lastPrismEnergizeVfxSec.get(Q)??-10,qs=s.heliosPrologueStage!=="NONE"?1.4:.45;this.elapsedSec-jt>=qs&&(this.lastPrismEnergizeVfxSec.set(Q,this.elapsedSec),s.heliosPrologueStage==="NONE"&&this.kinesthetics.triggerPrismSnap(Q,"CRIT_IMPULSE"),this.vfxPool.spawnMultiLayerImpact({x:U.x,y:1.45,z:U.z,colorHex:zt[Xe.type].beamHaloHex,burstShape:"RADIAL_STAR",sparkCount:s.heliosPrologueStage!=="NONE"?4:7,smokeKind:"STEAM",smokeCount:0,decalKind:null,scale:s.heliosPrologueStage!=="NONE"?.52:.72}))}break}}this.focusBeamLight.position.x=Me(this.focusBeamLight.position.x,z,14,i),this.focusBeamLight.position.y=fe?2.15:1.75,this.focusBeamLight.position.z=Me(this.focusBeamLight.position.z,V,14,i),this.oceanBeamColorScratch.set(j),this.focusBeamLight.color.lerp(this.oceanBeamColorScratch,Math.min(1,i*12));const _e=s.phase==="NIGHT_SIEGE"?fe?4.6:2.9:2.2;this.focusBeamLight.intensity=Me(this.focusBeamLight.intensity,_e,10,i)}else this.focusBeamLight.intensity=Me(this.focusBeamLight.intensity,0,10,i);this.prevEnergizedPrismKeys.clear();for(const z of this.currentEnergizedPrismKeys)this.prevEnergizedPrismKeys.add(z);if(Ae){this.menuSweepRayMods.baseRange=x?9.4:28;const z=Xh(he,x?this.emptyShowcaseModulesMap:s.phase==="CAMPAIGN_VICTORY"?s.modulesMap:this.menuModulesMap,s.phase==="CAMPAIGN_VICTORY"?s.islandsMap:this.menuIslandsMap,this.menuSweepRayMods,void 0,this.menuSweepProbeOpts);this.energizedIdSet.clear();for(let V=0;V<z.energizedModuleIds.length;V++)this.energizedIdSet.add(z.energizedModuleIds[V]);if(s.phase==="CAMPAIGN_VICTORY")for(const[V,j]of this.moduleMeshes.entries()){const fe=s.modulesMap.get(V),_e=!!(fe&&this.energizedIdSet.has(fe.id));j.updateEnergyState(i,this.elapsedSec,_e,!0)}else this.menuModuleHandle&&this.menuModuleHandle.updateEnergyState(i,this.elapsedSec,this.energizedIdSet.has("menu_splitter_1_0"),!1);this.laserRenderOpts.beamEffectId=Te,this.laserRenderOpts.coherenceCharge01=s.phase==="CAMPAIGN_VICTORY"?1:0,this.laserRenderOpts.dawnbreakerActive=s.phase==="CAMPAIGN_VICTORY",this.laserRenderOpts.reduceFlashes=!!s.save.settings.reduceFlashes,this.laserRenderer.update(z.segments,Nn,this.elapsedSec,!0,this.laserRenderOpts)}else{if(this.energizedIdSet.clear(),Ce)for(let z=0;z<s.energizedModuleIds.length;z++)this.energizedIdSet.add(s.energizedModuleIds[z]);for(const[z,V]of this.moduleMeshes.entries()){const j=s.modulesMap.get(z),fe=!!(j&&Ce&&this.energizedIdSet.has(j.id));V.updateEnergyState(i,this.elapsedSec,fe,q,j?.prismHeat01??0,!!j?.prismResonant,(j?.prismOverheatTimer??0)>0)}this.laserRenderOpts.beamEffectId=Te,this.laserRenderOpts.coherenceCharge01=D?this.combatBridge.coherenceState.charge01:0,this.laserRenderOpts.dawnbreakerActive=O&&s.ultimateActiveTimer>0,this.laserRenderOpts.reduceFlashes=F,this.laserRenderer.update(s.tracedRays,D?this.combatBridge.latestArcs:Nn,this.elapsedSec,Ce,this.laserRenderOpts)}this.enemyRenderer.syncEnemies(this.activeWaveEnemies,this.camera,this.elapsedSec,void 0,n?0:i,this.kinesthetics);const Jo=D||s.phase==="OPTICS_SETUP";this.arenaSubRenderers.group.visible=Jo,Jo&&(this.arenaSyncParams?(this.arenaSyncParams.telegraphs=D?this.combatBridge.activeTelegraphs:void 0,this.arenaSyncParams.projectiles=D?this.combatBridge.activeProjectiles:void 0,this.arenaSyncParams.modules=s.modulesMap,this.arenaSyncParams.geysers=D?this.combatBridge.activeGeysers:void 0,this.arenaSyncParams.seaEvents=D?this.combatBridge.activeSeaEvents:void 0,this.arenaSyncParams.lavaPools=D?this.combatBridge.activeLavaPools:void 0,this.arenaSyncParams.sirenTethers=D?this.combatBridge.latestSirenTethers:void 0,this.arenaSyncParams.raySegments=s.tracedRays,this.arenaSyncParams.enemies=D?this.activeWaveEnemies:void 0,this.arenaSyncParams.camera=this.camera,this.arenaSyncParams.elapsedTime=this.elapsedSec):this.arenaSyncParams={telegraphs:D?this.combatBridge.activeTelegraphs:void 0,projectiles:D?this.combatBridge.activeProjectiles:void 0,modules:s.modulesMap,geysers:D?this.combatBridge.activeGeysers:void 0,seaEvents:D?this.combatBridge.activeSeaEvents:void 0,lavaPools:D?this.combatBridge.activeLavaPools:void 0,sirenTethers:D?this.combatBridge.latestSirenTethers:void 0,raySegments:s.tracedRays,enemies:D?this.activeWaveEnemies:void 0,camera:this.camera,elapsedTime:this.elapsedSec},this.arenaSubRenderers.syncAll(this.arenaSyncParams));let ui=this.oceanStaticShoreCount,pi=this.oceanStaticMaxShoreBoundSq;if(D){const z=this.oceanUniforms.uIslandCenters.value,V=this.combatBridge.activeGeysers;for(let fe=0;fe<V.length&&ui<st.MAX_ISLAND_FOAM_CENTERS;fe++){const _e=V[fe];if(!_e.active||_e.detonated)continue;z[ui++].set(_e.x,_e.z,1.32,2);const Be=Math.hypot(_e.x,_e.z)+1.32+11.8;Be*Be>pi&&(pi=Be*Be)}const j=this.combatBridge.activeSeaEvents;for(let fe=0;fe<j.length&&ui<st.MAX_ISLAND_FOAM_CENTERS;fe++){const _e=j[fe];if(!_e.active||_e.kind==="SURVIVOR_BRIG_ESCORT")continue;const Be=_e.kind==="SPECTRUM_ECLIPSE_TOTEM"?1.24:.96;z[ui++].set(_e.x,_e.z,Be,2);const se=Math.hypot(_e.x,_e.z)+Be+11.8;se*se>pi&&(pi=se*se)}}this.oceanUniforms.uIslandCount.value=ui,this.oceanUniforms.uMaxShoreBoundSq.value=pi,this.dissolvePool.update(S,this.elapsedSec),this.shockwavePool.update(i,this.elapsedSec);const er=this.currentQuality==="PERFORMANCE"?"LOW":this.currentQuality==="BALANCED"?"MEDIUM":"HIGH";this.abilityUpdateParams?(this.abilityUpdateParams.dt=i,this.abilityUpdateParams.elapsedSec=this.elapsedSec,this.abilityUpdateParams.visible=!M,this.abilityUpdateParams.overdriveRemaining=O?s.overdriveRemaining:0,this.abilityUpdateParams.ultimateActiveTimer=O?s.ultimateActiveTimer:0,this.abilityUpdateParams.reduceFlashes=F,this.abilityUpdateParams.qualityTier=er,this.abilityUpdateParams.modulesMap=s.modulesMap,this.abilityUpdateParams.raySegments=s.tracedRays,this.abilityUpdateParams.lightningPool=this.lightningPool,this.abilityUpdateParams.blackbodySmoke=this.blackbodySmoke,this.abilityUpdateParams.refractionEffect=this.shockwaveRefractionEffect,this.abilityUpdateParams.onSpawnOceanBurstLight=this.spawnOceanBurstLightBound,this.abilityUpdateParams.onSpawnOceanRipple=this.spawnOceanRippleBound):this.abilityUpdateParams={dt:i,elapsedSec:this.elapsedSec,visible:!M,overdriveRemaining:O?s.overdriveRemaining:0,ultimateActiveTimer:O?s.ultimateActiveTimer:0,reduceFlashes:F,qualityTier:er,modulesMap:s.modulesMap,raySegments:s.tracedRays,lightningPool:this.lightningPool,blackbodySmoke:this.blackbodySmoke,refractionEffect:this.shockwaveRefractionEffect,onSpawnOceanBurstLight:this.spawnOceanBurstLightBound,onSpawnOceanRipple:this.spawnOceanRippleBound},this.abilityVfxSuite.update(this.abilityUpdateParams);const tr=this.abilityVfxSuite.getTransientLightBoost(F);Math.abs(tr)>.001&&(this.beaconPointLight.intensity=Math.max(.15,this.beaconPointLight.intensity+tr)),this.vfxPool.update(S,this.elapsedSec,this.camera),this.lightningPool.update(r?0:i,this.elapsedSec,F),this.blackbodySmoke.update(S,this.elapsedSec,this.camera);const Ui=this.getPortraitScaleFactor(),Yl=this.isPortraitViewport();if(s.phase==="COLD_OPEN"){const z=this.computePrologueCameraPose(s.prologueFrameIndex,Ui);this.camDesiredPos.set(z.tx,z.ty,z.tz),this.camDesiredLook.set(z.lx,z.ly,z.lz),this.camDampLambda=3.2}else if(s.phase==="MAIN_MENU"||s.phase==="BOOT"||s.activeModal==="SKINS"||s.activeModal==="WARDROBE"){Math.abs(this.menuSwipeVel)>.005?(this.menuOrbitAngle+=this.menuSwipeVel*i,this.menuSwipeVel*=Math.exp(-4.2*i)):(this.menuSwipeVel=0,this.menuOrbitAngle+=i*.18);const z=this.computeMenuCameraPose(Ui,Yl,s.activeModal==="SKINS"||s.activeModal==="WARDROBE",x);this.camDesiredPos.set(z.tx,z.ty,z.tz),this.camDesiredLook.set(z.lx,z.ly,z.lz),this.camDampLambda=this.isPointerDown?14:5.5}else if(s.phase==="CAMPAIGN_VICTORY"){r||(this.menuOrbitAngle+=i*.24);const z=19.5*Ui;this.camDesiredPos.set(Math.sin(this.menuOrbitAngle)*z,13.5*Ui,Math.cos(this.menuOrbitAngle)*z),this.camDesiredLook.set(0,1.8,0)}else if(s.photoMode){this.photoOrbitYaw+=i*.28;const z=Math.hypot(this.camBasePos.x-this.camLookTarget.x,this.camBasePos.z-this.camLookTarget.z)||22;this.camera.position.set(this.camLookTarget.x+Math.sin(this.photoOrbitYaw)*z,this.camBasePos.y*.72,this.camLookTarget.z+Math.cos(this.photoOrbitYaw)*z),this.camera.lookAt(this.camLookTarget),this.composer.render(i),this.dprScaler.recordFrame(e,this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight,n);return}if(this.useCylindricalTacticalOrbit&&!M&&s.phase!=="CAMPAIGN_VICTORY"){const z=this.nativeMultiTouchActive||this.activeTouchPointers.size>=2;!this.isOrbitingCamera&&!z&&!r&&!s.photoMode&&Math.abs(this.orbitInertiaVelRad)>.008&&(s.rotateCameraBy(this.orbitInertiaVelRad*i),this.orbitInertiaVelRad*=Math.exp(-7.5*i),Math.abs(this.orbitInertiaVelRad)<=.008&&(this.orbitInertiaVelRad=0)),qa(this.camLookTarget,this.camDesiredLook,this.camDampLambda,i);const V=this.isOrbitingCamera||z?32:Math.max(this.camDampLambda,14);this.visualOrbitYaw=br(this.visualOrbitYaw,this.desiredOrbitYaw,V,i),this.visualOrbitRadius=Me(this.visualOrbitRadius,this.desiredOrbitRadius,this.camDampLambda,i),this.visualOrbitHeight=Me(this.visualOrbitHeight,this.desiredOrbitHeight,this.camDampLambda,i),this.camBasePos.set(this.camLookTarget.x+Math.sin(this.visualOrbitYaw)*this.visualOrbitRadius,this.visualOrbitHeight,this.camLookTarget.z+Math.cos(this.visualOrbitYaw)*this.visualOrbitRadius)}else qa(this.camBasePos,this.camDesiredPos,this.camDampLambda,i),qa(this.camLookTarget,this.camDesiredLook,this.camDampLambda,i);this.camera.position.set(this.camBasePos.x+h.cameraShakeOffset.x,this.camBasePos.y+h.cameraShakeOffset.y,this.camBasePos.z+h.cameraShakeOffset.z);const sr=this.baseCameraFov+this.kinesthetics.getFovOffsetDeg();if(Math.abs(this.camera.fov-sr)>.01&&(this.camera.fov=sr,this.camera.updateProjectionMatrix()),this.camera.lookAt(this.camLookTarget),this.shockwaveRefractionEffect?.tick(i,this.camera,this.currentQuality!=="PERFORMANCE",!!s.save.settings.reduceFlashes),this.chromaticPulse>_t.CHROMATIC_REST+1e-6&&(this.chromaticPulse=Me(this.chromaticPulse,_t.CHROMATIC_REST,6.5,i),this.chromaticPulse<=_t.CHROMATIC_REST+1e-5&&(this.chromaticPulse=_t.CHROMATIC_REST)),this.chromaticPass){const z=this.chromaticAllowedByQuality&&this.chromaticPulse>_t.CHROMATIC_REST+18e-5&&this.dprScaler.getTelemetry().emaFrameMs<16.2;this.chromaticPass.enabled!==z&&(this.chromaticPass.enabled=z,this.syncPostprocessingRenderToScreen()),z&&this.chromaticEffect.offset.set(this.chromaticPulse,this.chromaticPulse)}this.isWebglContextLost||(this.renderer.info.reset(),this.composer.render(i),t||this.dprScaler.recordFrame(e,this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight,n))}handleWebglContextLost=e=>{e.preventDefault(),this.isWebglContextLost=!0};handleWebglContextRestored=()=>{this.isWebglContextLost=!1,this.renderer&&(this.envMap&&this.envMap.dispose(),this.envMap=yr(this.renderer),this.scene.environment=this.envMap,this.pbrLibrary?.setEnvMap(this.envMap)),this.handleResize();const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.renderer?.setSize(e,t,!1),this.composer?.setSize(e,t)};screenToSeaWorld(e,t,i){const s=this.renderer.domElement.getBoundingClientRect();if(s.width<=0||s.height<=0)return null;this.pointerNdc.x=(e-s.left)/s.width*2-1,this.pointerNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const a=i?this.combatAimPlane:this.buildWaterPlane;return this.raycaster.ray.intersectPlane(a,this.seaHitScratch)?this.seaHitScratch:null}resolvePointerAxialHex(e,t){const i=this.raycaster.ray,s=i.direction.y;if(Math.abs(s)>1e-4&&t.islandsMap.size>0){let a=1/0,o=0,r=0;const n=Ee.HEX_SIZE*.8660254;for(const[h,l]of t.islandsMap.entries()){const c=l.tier??1,d=(c-1)*Ee.ISLAND_TIER_Y_STEP,f=Ee.HEX_SIZE*(1.7320508*l.q+.8660254*l.r),v=Ee.HEX_SIZE*(1.5*l.r);if(t.modulesMap.has(h)){const S=(.66+d+.72-i.origin.y)/s;if(S>0&&S<a){const M=i.origin.x+i.direction.x*S-f,g=i.origin.z+i.direction.z*S-v;M*M+g*g<=.96*.96&&(a=S,o=l.q,r=l.r)}}if(c>=2){const S=(.66+d-i.origin.y)/s;if(S>0&&S<a){const M=Math.abs(i.origin.x+i.direction.x*S-f),g=Math.abs(i.origin.z+i.direction.z*S-v),x=c>=4?fi[4].scaleXZ:c===3?fi[3].scaleXZ:fi[2].scaleXZ;Math.max(M,M*.5+g*.8660254)<=n*(x+.06)&&(a=S,o=l.q,r=l.r)}}const u=(.66-i.origin.y)/s;if(u>0&&u<a){const p=Math.abs(i.origin.x+i.direction.x*u-f),S=Math.abs(i.origin.z+i.direction.z*u-v);Math.max(p,p*.5+S*.8660254)<=n*1.005&&(a=u,o=l.q,r=l.r)}}if(a<1/0)return{q:o,r}}return Yh(e.x,e.z)}tryCollectSignalCapsuleAt(e,t,i,s){if(s.phase!=="DAY_BUILD"&&s.phase!=="OPTICS_SETUP"||!s.activeSignalCapsule||!this.signalCapsuleMesh||!this.signalCapsuleMesh.visible)return!1;const a=this.renderer.domElement.getBoundingClientRect();let o=!1;if(a.width>0&&a.height>0&&(this.pointerNdc.x=(e-a.left)/a.width*2-1,this.pointerNdc.y=-((t-a.top)/a.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),o=this.raycaster.intersectObject(this.signalCapsuleMesh.hitCollider,!1).length>0),!o&&i&&Math.hypot(i.x-this.signalCapsulePos.x,i.z-this.signalCapsulePos.z)<=1.45&&(o=!0),!o)return!1;const r=s.activeSignalCapsule;return s.collectSignalCapsule(r),this.shardPhysics.spawnWaterSplash(this.signalCapsulePos.x,this.signalCapsulePos.z,"#38bdf8",1.75),this.vfxPool.spawnMultiLayerImpact({x:this.signalCapsulePos.x,y:.55,z:this.signalCapsulePos.z,normalX:0,normalZ:1,colorHex:"#38bdf8",burstShape:"RADIAL_STAR",sparkCount:12,smokeKind:"STEAM",smokeCount:3,decalKind:null,scale:1.15}),$.playPrismChime(4,!0,this.signalCapsulePos.x),!0}tryCombatQuickSnapAt(e,t=1){if(!e)return!1;const i=Z.getState();if(i.phase!=="NIGHT_SIEGE"||Lt(i))return!1;const s=i.modulesMap.get(e);if(!s)return!1;const a=i.save.unlockedBlueprints.includes("GYRO_DRIVE"),o=qh(s,a,t);if(!o)return!1;const r=new Map(i.modulesMap);return r.set(e,o),Z.setState({modulesMap:r,selectedPlacedHexKey:e}),Z.getState().stepBeaconAim(.07,null,this.activeWaveEnemies),de(s.q,s.r,U),this.kinesthetics.triggerPrismSnap(e,"ROTATE"),this.combatBridge.onQuickSnapRotated(),$.playRotateTick(U.x),!0}getCurrentPinchDistance(){if(this.activeTouchPointers.size<2)return 0;const e=this.activeTouchPointers.values(),t=e.next().value,i=e.next().value;return!t||!i?0:Math.hypot(i.x-t.x,i.y-t.y)}getCurrentPinchMidpoint(){const e=this.activeTouchPointers.values(),t=e.next().value,i=e.next().value;return!t||!i?(this.pinchMidScratch.x=0,this.pinchMidScratch.y=0,this.pinchMidScratch):(this.pinchMidScratch.x=(t.x+i.x)*.5,this.pinchMidScratch.y=(t.y+i.y)*.5,this.pinchMidScratch)}getCurrentPinchAngle(){if(this.activeTouchPointers.size<2)return 0;const e=this.activeTouchPointers.values(),t=e.next().value,i=e.next().value;return!t||!i?0:Math.atan2(i.y-t.y,i.x-t.x)}intersectPanPlane(e,t,i){const s=this.renderer.domElement.getBoundingClientRect();return s.width<=0||s.height<=0?!1:(this.pointerNdc.x=(e-s.left)/s.width*2-1,this.pointerNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.ray.direction.y>-.14&&(this.raycaster.ray.direction.y=-.14,this.raycaster.ray.direction.normalize()),this.raycaster.ray.intersectPlane(this.panWaterPlane,i)!==null)}applyScreenPanDelta(e,t,i,s){if(!this.intersectPanPlane(e,t,this.panHitPrevScratch)||!this.intersectPanPlane(i,s,this.panHitCurrScratch))return;const a=this.panHitPrevScratch.x-this.panHitCurrScratch.x,o=this.panHitPrevScratch.z-this.panHitCurrScratch.z;(Math.abs(a)>1e-4||Math.abs(o)>1e-4)&&Z.getState().panCameraBy(a,o)}zoomCameraTowardScreenPoint(e,t,i){const s=Z.getState(),a=s.cameraZoom,o=Math.max(.42,Math.min(1.65,Number((a+e).toFixed(3))));if(Math.abs(o-a)<1e-4)return;const r=this.renderer.domElement.getBoundingClientRect();if(r.width>0&&r.height>0){const n=r.left+r.width*.5,h=r.top+r.height*.5;if(this.intersectPanPlane(t,i,this.panHitCurrScratch)&&this.intersectPanPlane(n,h,this.panHitPrevScratch)){const l=o/a,c=(this.panHitCurrScratch.x-this.panHitPrevScratch.x)*(1-l),d=(this.panHitCurrScratch.z-this.panHitPrevScratch.z)*(1-l);s.focusCameraOnWorld(s.cameraPanX+c,s.cameraPanZ+d,o);return}}s.adjustCameraZoom(o-a)}shouldOrbitWithPointerDrag(e){return e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE"?this.pointerDownButton===2||this.pointerDownButton===0&&this.pointerDownAltKey:!1}shouldPanWithPointerDrag(e){return!(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE")||this.shouldOrbitWithPointerDrag(e)?!1:this.pointerDownButton===1||e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"?!0:e.phase==="NIGHT_SIEGE"&&(e.combatCameraPanMode||e.autoGyro)}handleContextMenu=e=>{e.preventDefault()};handlePreventSafariGesture=e=>{e.cancelable&&e.preventDefault()};isInteractiveUiTouchTarget(e){const t=e;return!t||t===this.renderer?.domElement||typeof t.closest!="function"?!1:!!t.closest('button, a, input, select, textarea, [role="dialog"]')}extractBattlefieldTouches(e){let t=null;for(let i=0;i<e.length;i++){const s=e[i];if(!this.isInteractiveUiTouchTarget(s.target))if(!t)t=s;else return[t,s]}return null}applyMultiTouchCameraStep(e,t,i,s,a){if(a.phase==="MAIN_MENU"&&a.activeModal==="NONE"||a.activeModal==="SKINS"||a.activeModal==="WARDROBE"){if(this.lastPinchMidX!==0||this.lastPinchMidY!==0){const r=t-this.lastPinchMidX,n=s-this.lastPinchAngle,h=Math.atan2(Math.sin(n),Math.cos(n)),l=Math.max(320,window.innerWidth||800),c=-(r/l)*Math.PI*1.45+(Math.abs(h)<.85?h*.85:0);Math.abs(c)>1e-4&&(this.menuOrbitAngle+=c,this.menuSwipeVel=c*34)}return}if(!(a.phase!=="DAY_BUILD"&&a.phase!=="OPTICS_SETUP"&&a.phase!=="NIGHT_SIEGE")){if(this.isPanningCamera=!0,a.phase==="DAY_BUILD"&&a.hoveredWaterHex&&a.setHoveredWaterHex(null),(this.lastPinchMidX!==0||this.lastPinchMidY!==0)&&this.applyScreenPanDelta(this.lastPinchMidX,this.lastPinchMidY,t,i),this.lastPinchDistance>8&&e>8){const r=this.lastPinchDistance/e;if(Math.abs(r-1)>.002){const n=Z.getState().cameraZoom,h=n*r;this.zoomCameraTowardScreenPoint(h-n,t,i)}}if(e>22){const r=s-this.lastPinchAngle,n=Math.atan2(Math.sin(r),Math.cos(r));if(Math.abs(n)<.85&&(this.pinchTwistUnlocked||(this.pinchTwistAccumRad+=n,Math.abs(this.pinchTwistAccumRad)>=.026&&(this.pinchTwistUnlocked=!0)),this.pinchTwistUnlocked&&Math.abs(n)>1e-4)){const h=performance.now(),l=this.lastPinchMoveTs>0?Math.max(.008,Math.min(.06,(h-this.lastPinchMoveTs)*.001)):.016;this.lastPinchMoveTs=h;const c=Math.max(-4.5,Math.min(4.5,n/l));this.orbitInertiaVelRad=this.orbitInertiaVelRad*.5+c*.5,Z.getState().rotateCameraBy(n)}}}}commitCombatBeamAimAt(e,t,i){const s=this.screenToSeaWorld(e,t,!0);if(!s)return;const a=this.resolvePointerAxialHex(s,i),o=at(a.q,a.r),r=i.modulesMap.has(o)||i.seaPowerNodes.some(h=>h.hexKey===o)||!!i.islandsMap.get(o)?.ruined,n=Math.hypot(s.x,s.z);this.lastAimCursorWorld.copy(s),this.hasAimCursorWorld=!0,r||(i.autoGyro&&i.toggleAutoGyro(),n>.65&&i.setTargetBeaconAngle(Math.atan2(s.z,s.x),n))}handleTouchStart=e=>{$.unlock(),this.pinchSuppressClearTimer!==null&&(window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=null);const t=Z.getState();if(!(t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE")&&(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Lt(t)))return;const a=this.extractBattlefieldTouches(e.touches);if(!a)return;const[o,r]=a;this.nativeMultiTouchActive=!0,this.pinchSuppressedClick=!0,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1,this.orbitInertiaVelRad=0,this.lastTouchPairSig=`${o.identifier}_${r.identifier}`,this.lastPinchDistance=Math.hypot(r.clientX-o.clientX,r.clientY-o.clientY),this.lastPinchMidX=(o.clientX+r.clientX)*.5,this.lastPinchMidY=(o.clientY+r.clientY)*.5,this.lastPinchAngle=Math.atan2(r.clientY-o.clientY,r.clientX-o.clientX),this.lastPinchMoveTs=performance.now(),this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0,t.phase==="DAY_BUILD"&&t.hoveredWaterHex&&t.setHoveredWaterHex(null)};handleTouchMove=e=>{if(e.touches.length<2)return;const t=Z.getState();if(!(t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE")&&(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Lt(t)))return;const a=this.extractBattlefieldTouches(e.touches);if(!a)return;e.cancelable&&e.preventDefault();const[o,r]=a,n=`${o.identifier}_${r.identifier}`,h=Math.hypot(r.clientX-o.clientX,r.clientY-o.clientY),l=(o.clientX+r.clientX)*.5,c=(o.clientY+r.clientY)*.5,d=Math.atan2(r.clientY-o.clientY,r.clientX-o.clientX);if(this.nativeMultiTouchActive=!0,this.pinchSuppressedClick=!0,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1,n!==this.lastTouchPairSig||this.lastPinchDistance<=0){this.lastTouchPairSig=n,this.lastPinchDistance=h,this.lastPinchMidX=l,this.lastPinchMidY=c,this.lastPinchAngle=d,this.lastPinchMoveTs=performance.now(),this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0;return}this.applyMultiTouchCameraStep(h,l,c,d,t),this.lastPinchDistance=h,this.lastPinchMidX=l,this.lastPinchMidY=c,this.lastPinchAngle=d};handleTouchEnd=e=>{this.lastPinchMoveTs>0&&performance.now()-this.lastPinchMoveTs>75&&(this.orbitInertiaVelRad=0);const t=e.touches.length>=2?this.extractBattlefieldTouches(e.touches):null;if(t){const[i,s]=t;this.lastTouchPairSig=`${i.identifier}_${s.identifier}`,this.lastPinchDistance=Math.hypot(s.clientX-i.clientX,s.clientY-i.clientY),this.lastPinchMidX=(i.clientX+s.clientX)*.5,this.lastPinchMidY=(i.clientY+s.clientY)*.5,this.lastPinchAngle=Math.atan2(s.clientY-i.clientY,s.clientX-i.clientX),this.lastPinchMoveTs=performance.now();return}this.lastTouchPairSig="",this.lastPinchDistance=0,this.lastPinchMidX=0,this.lastPinchMidY=0,this.lastPinchAngle=0,this.lastPinchMoveTs=0,this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0,this.isPanningCamera=!1,e.touches.length===0&&(this.activeTouchPointers.clear(),this.nativeMultiTouchActive=!1,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1,this.pinchSuppressedClick&&(this.pinchSuppressClearTimer!==null&&window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=window.setTimeout(()=>{this.pinchSuppressClearTimer=null,this.activeTouchPointers.size===0&&!this.nativeMultiTouchActive&&(this.pinchSuppressedClick=!1)},32)))};handlePointerMove=e=>{const t=Z.getState();if((t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE")&&this.isPointerDown&&!this.nativeMultiTouchActive&&this.activeTouchPointers.size<2){const r=e.clientX-this.lastSwipePointerX;if(this.lastSwipePointerX=e.clientX,Math.abs(r)>.2){const n=Math.max(320,window.innerWidth||800),h=-(r/n)*Math.PI*1.65;this.menuOrbitAngle+=h,this.menuSwipeVel=h*38}return}if(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Lt(t))return;const s=e.target;if(!this.isPointerDown&&s&&s!==this.renderer.domElement&&typeof s.closest=="function"&&s.closest('button, a, input, select, textarea, [role="dialog"]'))return;if(e.pointerType==="touch"&&this.activeTouchPointers.has(e.pointerId)){const r=this.activeTouchPointers.get(e.pointerId);if(r.x=e.clientX,r.y=e.clientY,this.nativeMultiTouchActive)return;if(this.activeTouchPointers.size>=2){const n=this.getCurrentPinchDistance(),h=this.getCurrentPinchMidpoint(),l=this.getCurrentPinchAngle();this.applyMultiTouchCameraStep(n,h.x,h.y,l,t),this.lastPinchDistance=n,this.lastPinchMidX=h.x,this.lastPinchMidY=h.y,this.lastPinchAngle=l;return}}if(this.nativeMultiTouchActive||this.pinchSuppressedClick)return;if(this.isPointerDown&&this.shouldOrbitWithPointerDrag(t)){const r=Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y);if(this.isOrbitingCamera||r>5){if(!this.isOrbitingCamera){this.isOrbitingCamera=!0,this.panSuppressedClick=!0,this.orbitLastClientX=e.clientX,t.phase==="DAY_BUILD"&&t.hoveredWaterHex&&t.setHoveredWaterHex(null);return}const n=e.clientX-this.orbitLastClientX;if(this.orbitLastClientX=e.clientX,Math.abs(n)>.15){const h=Math.max(320,window.innerWidth||800),l=-(n/h)*Math.PI*1.65;this.orbitInertiaVelRad=l*34,t.rotateCameraBy(l)}return}}if(this.isPointerDown&&this.shouldPanWithPointerDrag(t)){const r=Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y);if(this.isPanningCamera||r>7){if(!this.isPanningCamera){this.isPanningCamera=!0,this.panSuppressedClick=!0,this.panLastClientX=e.clientX,this.panLastClientY=e.clientY,t.phase==="DAY_BUILD"&&t.hoveredWaterHex&&t.setHoveredWaterHex(null);return}this.applyScreenPanDelta(this.panLastClientX,this.panLastClientY,e.clientX,e.clientY),this.panLastClientX=e.clientX,this.panLastClientY=e.clientY;return}}const a=t.phase!=="DAY_BUILD",o=this.screenToSeaWorld(e.clientX,e.clientY,a);if(o){if(t.phase==="DAY_BUILD"){if(!this.isPointerDown){const r=this.resolvePointerAxialHex(o,t),n=t.hoveredWaterHex;(!n||n.q!==r.q||n.r!==r.r)&&t.setHoveredWaterHex(r)}}else if(t.phase==="NIGHT_SIEGE"){if(e.pointerType==="touch"){if(this.isPointerDown&&this.activeTouchPointers.size<=1&&!t.combatCameraPanMode){const r=Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y);if(!this.touchCombatAimCommitted&&r>4)this.touchCombatAimCommitted=!0,this.commitCombatBeamAimAt(e.clientX,e.clientY,t);else if(this.touchCombatAimCommitted&&!t.autoGyro){const n=Math.hypot(o.x,o.z);this.lastAimCursorWorld.copy(o),this.hasAimCursorWorld=!0,n>.65&&t.setTargetBeaconAngle(Math.atan2(o.z,o.x),n)}}}else if(!t.autoGyro&&!t.combatCameraPanMode&&(e.pointerType==="mouse"||this.isPointerDown)){const r=Math.hypot(o.x,o.z);this.lastAimCursorWorld.copy(o),this.hasAimCursorWorld=!0,r>.65&&t.setTargetBeaconAngle(Math.atan2(o.z,o.x),r)}}}};handlePointerDown=e=>{$.unlock();const t=Z.getState(),i=t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE";if(!i&&(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Lt(t))){this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1;return}if(e.pointerType==="touch"){if(this.pinchSuppressClearTimer!==null&&(window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=null),this.activeTouchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.nativeMultiTouchActive||this.activeTouchPointers.size>=2){if(!this.nativeMultiTouchActive){this.lastPinchDistance=this.getCurrentPinchDistance();const a=this.getCurrentPinchMidpoint();this.lastPinchMidX=a.x,this.lastPinchMidY=a.y,this.lastPinchAngle=this.getCurrentPinchAngle(),this.lastPinchMoveTs=performance.now(),this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0}this.pinchSuppressedClick=!0,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1;return}this.pinchSuppressedClick=!1,this.touchCombatAimCommitted=!1}this.isPointerDown=!0,this.pointerDownButton=e.button??0,this.pointerDownAltKey=!!e.altKey,this.pointerDownPos={x:e.clientX,y:e.clientY},this.panLastClientX=e.clientX,this.panLastClientY=e.clientY,this.orbitLastClientX=e.clientX,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1,this.lastSwipePointerX=e.clientX,this.shouldOrbitWithPointerDrag(t)&&(this.orbitInertiaVelRad=0),!i&&e.pointerType!=="touch"&&t.phase==="NIGHT_SIEGE"&&!this.shouldPanWithPointerDrag(t)&&!this.shouldOrbitWithPointerDrag(t)&&this.commitCombatBeamAimAt(e.clientX,e.clientY,t)};handlePointerCancel=e=>{e.pointerType==="touch"&&(this.activeTouchPointers.delete(e.pointerId),this.activeTouchPointers.size<2&&!this.nativeMultiTouchActive&&(this.lastPinchDistance=0,this.lastPinchMidX=0,this.lastPinchMidY=0,this.lastPinchAngle=0,this.lastPinchMoveTs=0,this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0),this.activeTouchPointers.size===0&&!this.nativeMultiTouchActive&&(this.pinchSuppressedClick=!1,this.touchCombatAimCommitted=!1)),this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1};handlePointerUp=e=>{if(e.pointerType==="touch"&&(this.activeTouchPointers.delete(e.pointerId),this.activeTouchPointers.size<2&&!this.nativeMultiTouchActive&&(this.lastPinchDistance=0,this.lastPinchMidX=0,this.lastPinchMidY=0,this.lastPinchAngle=0,this.lastPinchMoveTs=0,this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0,this.isPanningCamera=!1),this.pinchSuppressedClick||this.nativeMultiTouchActive)){this.activeTouchPointers.size===0&&!this.nativeMultiTouchActive&&(this.pinchSuppressedClick=!1),this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1;return}const t=this.touchCombatAimCommitted;this.touchCombatAimCommitted=!1;const i=this.isPointerDown,s=this.panSuppressedClick,a=this.pointerDownButton;if(this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1,!i||s||a!==0||Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>14)return;const r=Z.getState();if(r.activeModal!=="NONE"||r.photoMode||r.phase!=="MAIN_MENU"&&r.phase!=="BOOT"&&Lt(r))return;const n=r.phase!=="DAY_BUILD",h=this.screenToSeaWorld(e.clientX,e.clientY,n);if(this.tryCollectSignalCapsuleAt(e.clientX,e.clientY,h,r)||!h)return;const l=this.resolvePointerAxialHex(h,r);if(r.phase==="DAY_BUILD"){const c=at(l.q,l.r),d=r.islandPlacementsRemaining>0&&r.selectedHandIdx>=0&&r.selectedHandIdx<r.islandHand.length,f=r.islandsMap.get(c),v=r.modulesMap.has(c),u=!fa(r.save),p=!d&&r.islandPlacementsRemaining>0&&r.islandHand.length>0&&r.runMode!=="ARCHITECT_TRIALS"&&(f?!v&&!f.ruined&&(f.tier??1)<2&&!(r.save.seenTutorials??[]).includes("DIEGETIC_ISLAND_ELEVATION")&&!Zh(r.save)&&Va(r.islandsMap,r.availableSlots.length,r.wave>=4||!u):r.runMode==="CAMPAIGN"&&u&&r.availableSlots.some(g=>g.q===l.q&&g.r===l.r));p&&r.selectHandCard(0);const S=d||p,M=v||r.seaPowerNodes.some(g=>g.hexKey===c)||!!f?.ruined;S?!Z.getState().placeSelectedIslandAt(l.q,l.r)&&M&&(v&&Z.getState().goToOpticsPhase(),Z.getState().selectPlacedModuleHex(c)):M&&(v&&r.goToOpticsPhase(),Z.getState().selectPlacedModuleHex(c))}else if(r.phase==="OPTICS_SETUP"){const c=at(l.q,l.r),d=Math.hypot(h.x,h.z);r.islandsMap.has(c)?r.placeOrMergeModuleAt(l.q,l.r):d>1.8&&(this.lastAimCursorWorld.copy(h),this.hasAimCursorWorld=!0,r.setTargetBeaconAngle(Math.atan2(h.z,h.x),d))}else if(r.phase==="NIGHT_SIEGE"&&r.heliosPrologueStage==="NONE"){const c=at(l.q,l.r);r.modulesMap.has(c)?r.selectedPlacedHexKey!==c?r.selectPlacedModuleHex(c):this.tryCombatQuickSnapAt(c,1):r.seaPowerNodes.some(d=>d.hexKey===c)||r.islandsMap.get(c)?.ruined?r.selectPlacedModuleHex(r.selectedPlacedHexKey===c?null:c):e.pointerType==="touch"&&!t&&!r.combatCameraPanMode&&this.commitCombatBeamAimAt(e.clientX,e.clientY,r)}else r.phase==="NIGHT_SIEGE"&&e.pointerType==="touch"&&!t&&!r.combatCameraPanMode&&this.commitCombatBeamAimAt(e.clientX,e.clientY,r)};handleWheel=e=>{const t=Z.getState();if(!(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Lt(t))){if(e.shiftKey){t.phase==="DAY_BUILD"?t.rotateSelectedHandCard():t.phase==="OPTICS_SETUP"&&t.selectedPlacedHexKey?t.rotateSelectedModule(e.deltaY>0?1:-1):t.phase==="NIGHT_SIEGE"&&t.selectedPlacedHexKey&&this.tryCombatQuickSnapAt(t.selectedPlacedHexKey,e.deltaY>0?1:-1);return}(t.phase==="DAY_BUILD"||t.phase==="OPTICS_SETUP"||t.phase==="NIGHT_SIEGE")&&this.zoomCameraTowardScreenPoint(e.deltaY>0?.085:-.085,e.clientX,e.clientY)}};handleKeyDown=e=>{if(Cs.isSystemSuspended()||typeof document<"u"&&document.hidden)return;const t=e.target,i=t!==null&&t.tagName==="INPUT"&&t.type==="range";if(t&&!i&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;if(e.key==="F9"){Cs.isDevToolsAllowed()&&(e.preventDefault(),Z.getState().toggleDevPanel());return}const s=Z.getState();if(e.key==="Escape"||e.code==="Escape"){if(i&&typeof t?.blur=="function"&&t.blur(),s.photoMode){e.preventDefault(),s.setPhotoMode(!1);return}if(s.activeModal!=="NONE"){s.activeModal!=="PROLOGUE"&&s.activeModal!=="CAMPAIGN_VICTORY"&&s.activeModal!=="REVIVE_PROMPT"&&s.activeModal!=="DAWN_CACHE"&&(e.preventDefault(),s.setModal("NONE"));return}if(typeof window<"u"&&window.__astreaHudPopupOpen)return;if(s.activeActBanner){e.preventDefault(),s.dismissActBanner(),(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")&&s.setModal("PAUSE");return}if(Lt(s))return;(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")&&(e.preventDefault(),s.setModal("PAUSE"));return}const a=e.code;if(s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices.length>0&&s.activeModal==="NONE"){if(Date.now()-(s.crimsonDraftOpenedAtMs??0)<480)return;a==="Digit1"&&s.crimsonDraftChoices[0]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[0]):a==="Digit2"&&s.crimsonDraftChoices[1]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[1]):a==="Digit3"&&s.crimsonDraftChoices[2]&&s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[2]);return}if(!(s.activeModal!=="NONE"||s.phase!=="MAIN_MENU"&&s.phase!=="BOOT"&&Lt(s)))if(a==="KeyR")s.phase==="DAY_BUILD"?s.rotateSelectedHandCard():s.phase==="OPTICS_SETUP"?s.rotateSelectedModule(1):s.phase==="NIGHT_SIEGE"&&this.tryCombatQuickSnapAt(s.selectedPlacedHexKey??s.snappedModuleKey);else if(a==="KeyF"&&s.phase==="NIGHT_SIEGE")this.combatBridge.requestCoherenceImpulse();else if(a==="KeyQ")s.phase==="OPTICS_SETUP"?s.rotateSelectedModule(-1):s.phase==="NIGHT_SIEGE"&&this.tryCombatQuickSnapAt(s.selectedPlacedHexKey??s.snappedModuleKey,-1);else if(a==="KeyE")s.phase==="OPTICS_SETUP"?s.rotateSelectedModule(1):s.phase==="NIGHT_SIEGE"&&this.tryCombatQuickSnapAt(s.selectedPlacedHexKey??s.snappedModuleKey,1);else if(a==="Tab"){if(s.phase==="DAY_BUILD"&&s.islandHand.length>0)e.preventDefault(),s.selectHandCard((Math.max(-1,s.selectedHandIdx)+1)%s.islandHand.length);else if((s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")&&s.modulesMap.size>0){e.preventDefault();const o=Array.from(s.modulesMap.keys()),r=s.selectedPlacedHexKey?o.indexOf(s.selectedPlacedHexKey):-1,n=o[(r+1)%o.length];s.selectPlacedModuleHex(n);const h=s.modulesMap.get(n);if(h&&(s.phase==="OPTICS_SETUP"||!s.autoGyro)){de(h.q,h.r,U);const l=Math.hypot(U.x,U.z);s.setTargetBeaconAngle(Math.atan2(U.z,U.x),l)}}}else if(a==="Equal"||a==="NumpadAdd")s.adjustCameraZoom(-.12);else if(a==="Minus"||a==="NumpadSubtract")s.adjustCameraZoom(.12);else if(a==="Digit0"||a==="Home")this.orbitInertiaVelRad=0,s.resetCameraView();else if((a==="BracketLeft"||a==="KeyZ")&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE"))$.playRotateTick(),this.orbitInertiaVelRad=0,s.rotateCameraBy(-Math.PI/6);else if((a==="BracketRight"||a==="KeyC")&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE"))$.playRotateTick(),this.orbitInertiaVelRad=0,s.rotateCameraBy(Math.PI/6);else if((a==="KeyW"||a==="KeyA"||a==="KeyS"||a==="KeyD"||a==="ArrowUp"||a==="ArrowDown"||a==="ArrowLeft"||a==="ArrowRight")&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")){const o=2.6*s.cameraZoom,r=a==="KeyA"||a==="ArrowLeft"?-o:a==="KeyD"||a==="ArrowRight"?o:0,n=a==="KeyW"||a==="ArrowUp"?-o:a==="KeyS"||a==="ArrowDown"?o:0;s.panCameraScreenRelative(r,n)}else a==="Digit1"?s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices[0]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[0]):s.phase==="NIGHT_SIEGE"?s.triggerActiveSkill("SOLAR_SUPERNOVA","HOTKEY"):s.phase==="DAY_BUILD"&&s.islandHand.length>=1&&s.selectHandCard(0):a==="Digit2"?s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices[1]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[1]):s.phase==="NIGHT_SIEGE"?s.triggerActiveSkill("STORM_SURGE","HOTKEY"):s.phase==="DAY_BUILD"&&s.islandHand.length>=2&&s.selectHandCard(1):a==="Digit3"?s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices[2]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[2]):s.phase==="NIGHT_SIEGE"?s.triggerActiveSkill("PRISM_OVERDRIVE"):s.phase==="DAY_BUILD"&&s.islandHand.length>=3&&s.selectHandCard(2):a==="Digit4"&&s.phase==="NIGHT_SIEGE"?s.triggerUltimateSkill():a==="Space"&&(s.phase==="DAY_BUILD"?(e.preventDefault(),s.islandHand.length>0?s.goToOpticsPhase():s.igniteNightSiege()):s.phase==="OPTICS_SETUP"?(e.preventDefault(),s.igniteNightSiege()):s.phase==="NIGHT_SIEGE"&&(e.preventDefault(),s.toggleAutoGyro()))};handleResize=()=>{if(this.disposed||!this.renderer)return;const e=Math.max(1,Math.round(this.container.clientWidth)),t=Math.max(1,Math.round(this.container.clientHeight));this.camera.aspect=e/t,this.syncCameraForPhase(Z.getState().phase,!0),this.dprScaler?.refreshDeviceCeiling();const i=this.dprScaler?this.dprScaler.getCurrentDpr():this.renderer.getPixelRatio();e===this.lastResizeWidth&&t===this.lastResizeHeight&&Math.abs(i-this.lastResizeDpr)<.005||(this.lastResizeWidth=e,this.lastResizeHeight=t,this.lastResizeDpr=i,this.renderer.setPixelRatio(i),this.renderer.setSize(e,t),this.composer?.setSize(e,t))};bindEvents(){const e=this.renderer.domElement;e.style.touchAction="none",e.style.userSelect="none",e.style.setProperty("-webkit-user-select","none"),e.style.setProperty("-webkit-touch-callout","none"),window.addEventListener("pointermove",this.handlePointerMove),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel),e.addEventListener("touchstart",this.handleTouchStart,{passive:!0}),window.addEventListener("touchmove",this.handleTouchMove,{passive:!1}),window.addEventListener("touchend",this.handleTouchEnd,{passive:!0}),window.addEventListener("touchcancel",this.handleTouchEnd,{passive:!0}),e.addEventListener("gesturestart",this.handlePreventSafariGesture,{passive:!1}),e.addEventListener("gesturechange",this.handlePreventSafariGesture,{passive:!1}),e.addEventListener("gestureend",this.handlePreventSafariGesture,{passive:!1}),e.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("resize",this.handleResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container))}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.unsubStore?.(),this.unsubSystemPause?.(),this.resizeObserver?.disconnect(),window.__projectWorldToScreen===this.projectFn&&delete window.__projectWorldToScreen,window.__getActiveEnemiesSnapshot===this.enemiesSnapshotFn&&delete window.__getActiveEnemiesSnapshot,window.__getActiveSeaEventsSnapshot===this.seaEventsSnapshotFn&&delete window.__getActiveSeaEventsSnapshot,window.__getCoherenceState===this.coherenceStateFn&&delete window.__getCoherenceState,window.__triggerCoherenceImpulse===this.coherenceTriggerFn&&delete window.__triggerCoherenceImpulse,window.__getEngineMemoryDiagnostics===this.memoryDiagFn&&delete window.__getEngineMemoryDiagnostics,window.__rotateWardrobeCamera===this.rotateWardrobeFn&&delete window.__rotateWardrobeCamera,this.pinchSuppressClearTimer!==null&&(window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=null);const e=this.renderer?.domElement;e&&(e.removeEventListener("pointerdown",this.handlePointerDown),e.removeEventListener("contextmenu",this.handleContextMenu),e.removeEventListener("touchstart",this.handleTouchStart),e.removeEventListener("gesturestart",this.handlePreventSafariGesture),e.removeEventListener("gesturechange",this.handlePreventSafariGesture),e.removeEventListener("gestureend",this.handlePreventSafariGesture),e.removeEventListener("wheel",this.handleWheel),e.removeEventListener("webglcontextlost",this.handleWebglContextLost,!1),e.removeEventListener("webglcontextrestored",this.handleWebglContextRestored,!1),e.parentElement?.removeChild(e)),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel),window.removeEventListener("touchmove",this.handleTouchMove),window.removeEventListener("touchend",this.handleTouchEnd),window.removeEventListener("touchcancel",this.handleTouchEnd),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("resize",this.handleResize),this.unsubscribeModelLoaded?.(),this.unsubscribeModelLoaded=null,this.invalidateArchipelagoStaticBatch(),this.clearAndDisposeGroup(this.menuDioramaGroup),this.menuBridgeMeshes.length=0,this.clearAndDisposeGroup(this.islandsGroup),this.islandMeshes.clear(),this.clearAndDisposeGroup(this.bridgesGroup),this.dockedBridgeMeshes.clear(),this.clearAndDisposeGroup(this.modulesGroup),this.moduleMeshes.clear(),this.orbitalMirrorMeshes.length=0,this.clearAndDisposeGroup(this.seaNodesGroup),this.seaNodeMeshes.clear(),this.clearAndDisposeGroup(this.lightGunboatsGroup),this.prismCollectorInstanced?.dispose(),this.prismCollectorGroup.clear(),this.prismCollectorGeo?.dispose(),this.prismCollectorMat?.dispose(),this.prismCollectorIds.length=0,this.clearAndDisposeGroup(this.slotRingsGroup),this.clearAndDisposeGroup(this.hoverPreviewGroup),this.clearAndDisposeGroup(this.sailboatsGroup),this.beaconRig&&this.disposeTransientObjectTree(this.beaconRig.root),this.signalCapsuleMesh&&this.disposeTransientObjectTree(this.signalCapsuleMesh),this.clearAndDisposeGroup(this.aimReticleGroup),this.clearAndDisposeGroup(this.ftueHighlightGroup),this.oceanMesh&&this.disposeTransientObjectTree(this.oceanMesh),this.skyMesh&&this.disposeTransientObjectTree(this.skyMesh),this.ambientMotesPoints&&(this.scene.remove(this.ambientMotesPoints),this.ambientMotesPoints.geometry.dispose(),this.ambientMotesMat?.dispose(),this.ambientMotesPoints=null,this.ambientMotesMat=null),this.dprScaler?.dispose(),this.dioramaBatcher?.dispose(),this.pbrLibrary?.dispose(),this.laserRenderer?.dispose(),this.enemyRenderer?this.enemyRenderer.dispose():this.arenaSubRenderers?.dispose(),this.dissolvePool?.dispose(),this.hexShield?.dispose(),this.shockwavePool?.dispose(),this.abilityVfxSuite?.dispose(),this.vfxPool?.dispose(),this.lightningPool?.dispose(),this.blackbodySmoke?.dispose(),this.shardPhysics?.dispose(),this.beaconLightConeMesh&&(this.beaconLightConeMesh.geometry.dispose(),this.beaconLightConeMesh=null),this.beaconLightConeMat?.dispose(),this.beaconLightConeMat=null,this.fireflies?.dispose(),this.seagulls?.dispose(),this.composer?.dispose(),this.envMap?.dispose(),this.renderer?.dispose(),this.renderer?.forceContextLoss()}}export{M0 as SceneManager,t0 as ShaderWarmupRig};

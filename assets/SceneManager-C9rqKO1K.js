import{V as K,q as te,C as G,a0 as et,a1 as xe,a2 as ie,h as Se,a3 as ns,a4 as J,Q as Wi,r as Y,n as qs,o as je,a5 as Ie,g as Te,M as le,G as fe,J as Je,a6 as Bt,a7 as Fn,$ as si,a8 as Un,s as Ho,p as is,c as es,a9 as nr,I as Lt,K as as,_ as li,aa as ki,ab as Ii,ac as $l,X as Gs,z as Wn,Y as Jl,ad as Di,ae as ps,af as eh,ag as Va,e as Vn,ah as th,y as Ma,ai as sh,H as Xn,i as ih,f as ah,aj as Xa,ak as oh,w as rh,x as nh,al as lh,am as hh,P as ch,an as Ya,ao as dh,ap as uh,aq as ph,ar as mh,as as fh}from"./three-DHxApSdb.js";import{E as vh,B as gh,a as Sh,R as Mh,b as yh,C as wh,V as Ch,c as qa,S as bh}from"./postprocessing-BPVNXVT2.js";import{dc as it,dd as Yn,de,df as Ah,f as Pa,n as Wt,ak as lr,dg as xh,al as Ys,dh as hr,di as Vi,I as Ls,dj as _h,dk as Vt,H as Ee,dl as B,B as Co,cs as Rh,dm as ft,dn as at,dp as Zi,dq as cr,dr,ds as Za,a as q,G as ya,s as ee,aa as Ph,dt as Th,du as Eh,c5 as Ai,dv as kh,dw as ur,dx as Ih,dy as Dh,dz as Hs,dA as Ta,dB as Oh,bj as xi,dC as Nh,i as wa,a8 as Bh,dD as Ca,dE as ba,D as Lh,dF as Hh,dG as bo,dH as zh,dI as Ki,dJ as Gh,dK as Fh,dL as Uh,ab as xs,dM as Et,X as nt,L as Ze,dN as pr,dO as _s,dP as Wh,j as Vh,A as Xh,dQ as Ka,r as mr,J as fr,dR as ja,dS as Yh,dT as vr,dU as ji,dV as Qi,b as Qa,K as gr,P as qh,dW as Sr,c0 as Zh,dX as Kh,dY as Mr,a9 as Ft,dZ as jh,a3 as $i,a4 as yr,d_ as $a,d$ as wr,e0 as Qh,e1 as $h,e2 as Jh,bS as ec,e3 as tc}from"./index-B7p8M5HX.js";import{d as Ce,l as mi,n as Cr,m as Ae,B as sc,H as qn,o as ic,p as ac,q as oc,s as rc,t as nc,v as lc,w as hc,F as cc,x as dc,M as uc,y as pc,z as br,b as Ar,P as mc,A as fc,C as vc,D as gc,E as Sc,L as Mc,G as yc,I as wc,J as Cc,K as bc,N as Ac,a as Ji,c as Ja,O as ea,Q as gi,R as xr,T as xc,U as _r,V as _c,Z as Si,W as Rc,X as Pc,Y as Rr,_ as Tc,$ as Ec,a0 as eo,a1 as kc}from"./LaserAndCombatRenderer-DXcufGyx.js";import{i as Rs}from"./ui-core-C85hrc0p.js";import"./motion-icons-CXm_K2Jp.js";function os(m){if(m===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return m}function Zn(m,e){m.prototype=Object.create(e.prototype),m.prototype.constructor=m,m.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Rt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Oi={duration:.5,overwrite:!1,delay:0},zo,rt,Be,zt=1e8,Pe=1/zt,Ao=Math.PI*2,Ic=Ao/4,Dc=0,Kn=Math.sqrt,Oc=Math.cos,Nc=Math.sin,ot=function(e){return typeof e=="string"},Ue=function(e){return typeof e=="function"},ls=function(e){return typeof e=="number"},Go=function(e){return typeof e>"u"},$t=function(e){return typeof e=="object"},gt=function(e){return e!==!1},Fo=function(){return typeof window<"u"},ta=function(e){return Ue(e)||ot(e)},jn=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},dt=Array.isArray,Bc=/random\([^)]+\)/g,Lc=/,\s*/g,Pr=/(?:-?\.?\d|\.)+/gi,Qn=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ii=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,to=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,$n=/[+-]=-?[.\d]+/,Hc=/[^,'"\[\]\s]+/gi,zc=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ze,Kt,xo,Uo,Pt={},Ea={},Jn,el=function(e){return(Ea=hi(e,Pt))&&wt},Wo=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ni=function(e,t){return!t&&console.warn(e)},tl=function(e,t){return e&&(Pt[e]=t)&&Ea&&(Ea[e]=t)||Pt},Bi=function(){return 0},Gc={suppressEvents:!0,isStart:!0,kill:!1},Aa={suppressEvents:!0,kill:!1},Fc={suppressEvents:!0},Vo={},Ms=[],_o={},sl,bt={},so={},Tr=30,xa=[],Xo="",Yo=function(e){var t=e[0],i,s;if($t(t)||Ue(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(s=xa.length;s--&&!xa[s].targetTest(t););i=xa[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new Al(e[s],i)))||e.splice(s,1);return e},Us=function(e){return e._gsap||Yo(Gt(e))[0]._gsap},il=function(e,t,i){return(i=e[t])&&Ue(i)?e[t]():Go(i)&&e.getAttribute&&e.getAttribute(t)||i},St=function(e,t){return(e=e.split(",")).forEach(t)||e},Xe=function(e){return Math.round(e*1e5)/1e5||0},He=function(e){return Math.round(e*1e7)/1e7||0},oi=function(e,t){var i=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+s:i==="-"?e-s:i==="*"?e*s:e/s},Uc=function(e,t){for(var i=t.length,s=0;e.indexOf(t[s])<0&&++s<i;);return s<i},ka=function(){var e=Ms.length,t=Ms.slice(0),i,s;for(_o={},Ms.length=0,i=0;i<e;i++)s=t[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},qo=function(e){return!!(e._initted||e._startAt||e.add)},al=function(e,t,i,s){Ms.length&&!rt&&ka(),e.render(t,i,!!(rt&&t<0&&qo(e))),Ms.length&&!rt&&ka()},ol=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Hc).length<2?t:ot(e)?e.trim():e},rl=function(e){return e},Tt=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Wc=function(e){return function(t,i){for(var s in i)s in t||s==="duration"&&e||s==="ease"||(t[s]=i[s])}},hi=function(e,t){for(var i in t)e[i]=t[i];return e},Er=function m(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=$t(t[i])?m(e[i]||(e[i]={}),t[i]):t[i]);return e},Ia=function(e,t){var i={},s;for(s in e)s in t||(i[s]=e[s]);return i},Pi=function(e){var t=e.parent||ze,i=e.keyframes?Wc(dt(e.keyframes)):Tt;if(gt(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},Vc=function(e,t){for(var i=e.length,s=i===t.length;s&&i--&&e[i]===t[i];);return i<0},nl=function(e,t,i,s,a){var o=e[s],r;if(a)for(r=t[a];o&&o[a]>r;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[s]=t,t._prev=o,t.parent=t._dp=e,t},Ga=function(e,t,i,s){i===void 0&&(i="_first"),s===void 0&&(s="_last");var a=t._prev,o=t._next;a?a._next=o:e[i]===t&&(e[i]=o),o?o._prev=a:e[s]===t&&(e[s]=a),t._next=t._prev=t.parent=null},ws=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ws=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},Xc=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ro=function(e,t,i,s){return e._startAt&&(rt?e._startAt.revert(Aa):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},Yc=function m(e){return!e||e._ts&&m(e.parent)},kr=function(e){return e._repeat?ci(e._tTime,e=e.duration()+e._rDelay)*e:0},ci=function(e,t){var i=Math.floor(e=He(e/t));return e&&i===e?i-1:i},Da=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Fa=function(e){return e._end=He(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pe)||0))},Ua=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=He(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Fa(e),i._dirty||Ws(i,e)),e},ll=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Da(e.rawTime(),t),(!t._dur||Xi(0,t.totalDuration(),i)-t._tTime>Pe)&&t.render(i,!0)),Ws(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Pe}},jt=function(e,t,i,s){return t.parent&&ws(t),t._start=He((ls(i)?i:!i&&Oa(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==ze?Ot(e,i,t):e._time)+t._delay),t._end=He(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),nl(e,t,"_first","_last",e._sort?"_start":0),Oa(t)||(e._recent=t),s||ll(e,t),e._ts<0&&Ua(e,e._tTime),e},hl=function(e,t){return(Pt.ScrollTrigger||Wo("scrollTrigger",t))&&Pt.ScrollTrigger.create(t,e)},cl=function(e,t,i,s,a){if(Ko(e,t,a),!e._initted)return 1;if(!i&&e._pt&&!rt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&sl!==At.frame)return Ms.push(e),e._lazy=[a,s],1},qc=function m(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||m(t))},Oa=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Zc=function(e,t,i,s){var a=e.ratio,o=t<0||!t&&(!e._start&&qc(e)&&!(!e._initted&&Oa(e))||(e._ts<0||e._dp._ts<0)&&!Oa(e))?0:1,r=e._rDelay,n=0,h,l,c;if(r&&e._repeat&&(n=Xi(0,e._tDur,t),l=ci(n,r),e._yoyo&&l&1&&(o=1-o),l!==ci(e._tTime,r)&&(a=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==a||rt||s||e._zTime===Pe||!t&&e._zTime){if(!e._initted&&cl(e,t,s,i,n))return;for(c=e._zTime,e._zTime=t||(i?Pe:0),i||(i=t&&!c),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=n,h=e._pt;h;)h.r(o,h.d),h=h._next;t<0&&Ro(e,t,i,!0),e._onUpdate&&!i&&xt(e,"onUpdate"),n&&e._repeat&&!i&&e.parent&&xt(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ws(e,1),!i&&!rt&&(xt(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Kc=function(e,t,i){var s;if(i>t)for(s=e._first;s&&s._start<=i;){if(s.data==="isPause"&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=i;){if(s.data==="isPause"&&s._start<t)return s;s=s._prev}},di=function(e,t,i,s){var a=e._repeat,o=He(t)||0,r=e._tTime/e._tDur;return r&&!s&&(e._time*=o/e._dur),e._dur=o,e._tDur=a?a<0?1e10:He(o*(a+1)+e._rDelay*a):o,r>0&&!s&&Ua(e,e._tTime=e._tDur*r),e.parent&&Fa(e),i||Ws(e.parent,e),e},Ir=function(e){return e instanceof vt?Ws(e):di(e,e._dur)},jc={_start:0,endTime:Bi,totalDuration:Bi},Ot=function m(e,t,i){var s=e.labels,a=e._recent||jc,o=e.duration()>=zt?a.endTime(!1):e._dur,r,n,h;return ot(t)&&(isNaN(t)||t in s)?(n=t.charAt(0),h=t.substr(-1)==="%",r=t.indexOf("="),n==="<"||n===">"?(r>=0&&(t=t.replace(/=/,"")),(n==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(r<0?a:i).totalDuration()/100:1)):r<0?(t in s||(s[t]=o),s[t]):(n=parseFloat(t.charAt(r-1)+t.substr(r+1)),h&&i&&(n=n/100*(dt(i)?i[0]:i).totalDuration()),r>1?m(e,t.substr(0,r-1),i)+n:o+n)):t==null?o:+t},Ti=function(e,t,i){var s=ls(t[1]),a=(s?2:1)+(e<2?0:1),o=t[a],r,n;if(s&&(o.duration=t[1]),o.parent=i,e){for(r=o,n=i;n&&!("immediateRender"in r);)r=n.vars.defaults||{},n=gt(n.vars.inherit)&&n.parent;o.immediateRender=gt(r.immediateRender),e<2?o.runBackwards=1:o.startAt=t[a-1]}return new Ke(t[0],o,t[a+1])},As=function(e,t){return e||e===0?t(e):t},Xi=function(e,t,i){return i<e?e:i>t?t:i},ht=function(e,t){return!ot(e)||!(t=zc.exec(e))?"":t[1]},Qc=function(e,t,i){return As(i,function(s){return Xi(e,t,s)})},Po=[].slice,dl=function(e,t){return e&&$t(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&$t(e[0]))&&!e.nodeType&&e!==Kt},$c=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(s){var a;return ot(s)&&!t||dl(s,1)?(a=i).push.apply(a,Gt(s)):i.push(s)})||i},Gt=function(e,t,i){return Be&&!t&&Be.selector?Be.selector(e):ot(e)&&!i&&(xo||!ui())?Po.call((t||Uo).querySelectorAll(e),0):dt(e)?$c(e,i):dl(e)?Po.call(e,0):e?[e]:[]},To=function(e){return e=Gt(e)[0]||Ni("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Gt(t,i.querySelectorAll?i:i===e?Ni("Invalid scope")||Uo.createElement("div"):e)}},ul=function(e){return e.sort(function(){return .5-Math.random()})},pl=function(e){if(Ue(e))return e;var t=$t(e)?e:{each:e},i=Vs(t.ease),s=t.from||0,a=parseFloat(t.base)||0,o={},r=s>0&&s<1,n=isNaN(s)||r,h=t.axis,l=s,c=s;return ot(s)?l=c={center:.5,edges:.5,end:1}[s]||0:!r&&n&&(l=s[0],c=s[1]),function(d,v,S){var u=(S||t).length,p=o[u],f,M,g,_,y,x,C,b,w;if(!p){if(w=t.grid==="auto"?0:(t.grid||[1,zt])[1],!w){for(C=-zt;C<(C=S[w++].getBoundingClientRect().left)&&w<u;);w<u&&w--}for(p=o[u]=[],f=n?Math.min(w,u)*l-.5:s%w,M=w===zt?0:n?u*c/w-.5:s/w|0,C=0,b=zt,x=0;x<u;x++)g=x%w-f,_=M-(x/w|0),p[x]=y=h?Math.abs(h==="y"?_:g):Kn(g*g+_*_),y>C&&(C=y),y<b&&(b=y);s==="random"&&ul(p),p.max=C-b,p.min=b,p.v=u=(parseFloat(t.amount)||parseFloat(t.each)*(w>u?u-1:h?h==="y"?u/w:w:Math.max(w,u/w))||0)*(s==="edges"?-1:1),p.b=u<0?a-u:a,p.u=ht(t.amount||t.each)||0,i=i&&u<0?dd(i):i}return u=(p[d]-p.min)/p.max||0,He(p.b+(i?i(u):u)*p.v)+p.u}},Eo=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var s=He(Math.round(parseFloat(i)/e)*e*t);return(s-s%1)/t+(ls(i)?0:ht(i))}},ml=function(e,t){var i=dt(e),s,a;return!i&&$t(e)&&(s=i=e.radius||zt,e.values?(e=Gt(e.values),(a=!ls(e[0]))&&(s*=s)):e=Eo(e.increment)),As(t,i?Ue(e)?function(o){return a=e(o),Math.abs(a-o)<=s?a:o}:function(o){for(var r=parseFloat(a?o.x:o),n=parseFloat(a?o.y:0),h=zt,l=0,c=e.length,d,v;c--;)a?(d=e[c].x-r,v=e[c].y-n,d=d*d+v*v):d=Math.abs(e[c]-r),d<h&&(h=d,l=c);return l=!s||h<=s?e[l]:o,a||l===o||ls(o)?l:l+ht(o)}:Eo(e))},fl=function(e,t,i,s){return As(dt(e)?!t:i===!0?!!(i=0):!s,function(){return dt(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*s)/s})},Jc=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(s){return t.reduce(function(a,o){return o(a)},s)}},ed=function(e,t){return function(i){return e(parseFloat(i))+(t||ht(i))}},td=function(e,t,i){return gl(e,t,0,1,i)},vl=function(e,t,i){return As(i,function(s){return e[~~t(s)]})},sd=function m(e,t,i){var s=t-e;return dt(e)?vl(e,m(0,e.length),t):As(i,function(a){return(s+(a-e)%s)%s+e})},id=function m(e,t,i){var s=t-e,a=s*2;return dt(e)?vl(e,m(0,e.length-1),t):As(i,function(o){return o=(a+(o-e)%a)%a||0,e+(o>s?a-o:o)})},Li=function(e){return e.replace(Bc,function(t){var i=t.indexOf("[")+1,s=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(Lc);return fl(i?s:+s[0],i?0:+s[1],+s[2]||1e-5)})},gl=function(e,t,i,s,a){var o=t-e,r=s-i;return As(a,function(n){return i+((n-e)/o*r||0)})},ad=function m(e,t,i,s){var a=isNaN(e+t)?0:function(v){return(1-v)*e+v*t};if(!a){var o=ot(e),r={},n,h,l,c,d;if(i===!0&&(s=1)&&(i=null),o)e={p:e},t={p:t};else if(dt(e)&&!dt(t)){for(l=[],c=e.length,d=c-2,h=1;h<c;h++)l.push(m(e[h-1],e[h]));c--,a=function(S){S*=c;var u=Math.min(d,~~S);return l[u](S-u)},i=t}else s||(e=hi(dt(e)?[]:{},e));if(!l){for(n in t)Zo.call(r,e,n,"get",t[n]);a=function(S){return $o(S,r)||(o?e.p:e)}}}return As(i,a)},Dr=function(e,t,i){var s=e.labels,a=zt,o,r,n;for(o in s)r=s[o]-t,r<0==!!i&&r&&a>(r=Math.abs(r))&&(n=o,a=r);return n},xt=function(e,t,i){var s=e.vars,a=s[t],o=Be,r=e._ctx,n,h,l;if(a)return n=s[t+"Params"],h=s.callbackScope||e,i&&Ms.length&&ka(),r&&(Be=r),l=n?a.apply(h,n):a.call(h),Be=o,l},_i=function(e){return ws(e),e.scrollTrigger&&e.scrollTrigger.kill(!!rt),e.progress()<1&&xt(e,"onInterrupt"),e},ai,Sl=[],Ml=function(e){if(e)if(e=!e.name&&e.default||e,Fo()||e.headless){var t=e.name,i=Ue(e),s=t&&!i&&e.init?function(){this._props=[]}:e,a={init:Bi,render:$o,add:Zo,kill:wd,modifier:yd,rawVars:0},o={targetTest:0,get:0,getSetter:Qo,aliases:{},register:0};if(ui(),e!==s){if(bt[t])return;Tt(s,Tt(Ia(e,a),o)),hi(s.prototype,hi(a,Ia(e,o))),bt[s.prop=t]=s,e.targetTest&&(xa.push(s),Vo[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}tl(t,s),e.register&&e.register(wt,s,Mt)}else Sl.push(e)},ke=255,Ri={aqua:[0,ke,ke],lime:[0,ke,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ke],navy:[0,0,128],white:[ke,ke,ke],olive:[128,128,0],yellow:[ke,ke,0],orange:[ke,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ke,0,0],pink:[ke,192,203],cyan:[0,ke,ke],transparent:[ke,ke,ke,0]},io=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*ke+.5|0},yl=function(e,t,i){var s=e?ls(e)?[e>>16,e>>8&ke,e&ke]:0:Ri.black,a,o,r,n,h,l,c,d,v,S;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ri[e])s=Ri[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),o=e.charAt(2),r=e.charAt(3),e="#"+a+a+o+o+r+r+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&ke,s&ke,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&ke,e&ke]}else if(e.substr(0,3)==="hsl"){if(s=S=e.match(Pr),!t)n=+s[0]%360/360,h=+s[1]/100,l=+s[2]/100,o=l<=.5?l*(h+1):l+h-l*h,a=l*2-o,s.length>3&&(s[3]*=1),s[0]=io(n+1/3,a,o),s[1]=io(n,a,o),s[2]=io(n-1/3,a,o);else if(~e.indexOf("="))return s=e.match(Qn),i&&s.length<4&&(s[3]=1),s}else s=e.match(Pr)||Ri.transparent;s=s.map(Number)}return t&&!S&&(a=s[0]/ke,o=s[1]/ke,r=s[2]/ke,c=Math.max(a,o,r),d=Math.min(a,o,r),l=(c+d)/2,c===d?n=h=0:(v=c-d,h=l>.5?v/(2-c-d):v/(c+d),n=c===a?(o-r)/v+(o<r?6:0):c===o?(r-a)/v+2:(a-o)/v+4,n*=60),s[0]=~~(n+.5),s[1]=~~(h*100+.5),s[2]=~~(l*100+.5)),i&&s.length<4&&(s[3]=1),s},wl=function(e){var t=[],i=[],s=-1;return e.split(ys).forEach(function(a){var o=a.match(ii)||[];t.push.apply(t,o),i.push(s+=o.length+1)}),t.c=i,t},Or=function(e,t,i){var s="",a=(e+s).match(ys),o=t?"hsla(":"rgba(",r=0,n,h,l,c;if(!a)return e;if(a=a.map(function(d){return(d=yl(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(l=wl(e),n=i.c,n.join(s)!==l.c.join(s)))for(h=e.replace(ys,"1").split(ii),c=h.length-1;r<c;r++)s+=h[r]+(~n.indexOf(r)?a.shift()||o+"0,0,0,0)":(l.length?l:a.length?a:i).shift());if(!h)for(h=e.split(ys),c=h.length-1;r<c;r++)s+=h[r]+a[r];return s+h[c]},ys=(function(){var m="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ri)m+="|"+e+"\\b";return new RegExp(m+")","gi")})(),od=/hsl[a]?\(/,Cl=function(e){var t=e.join(" "),i;if(ys.lastIndex=0,ys.test(t))return i=od.test(t),e[1]=Or(e[1],i),e[0]=Or(e[0],i,wl(e[1])),!0},Hi,At=(function(){var m=Date.now,e=500,t=33,i=m(),s=i,a=1e3/240,o=a,r=[],n,h,l,c,d,v,S=function u(p){var f=m()-s,M=p===!0,g,_,y,x;if((f>e||f<0)&&(i+=f-t),s+=f,y=s-i,g=y-o,(g>0||M)&&(x=++c.frame,d=y-c.time*1e3,c.time=y=y/1e3,o+=g+(g>=a?0:a-g),_=1),M||(n=h(u)),_)for(v=0;v<r.length;v++)r[v](y,d,x,p)};return c={time:0,frame:0,tick:function(){S(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Jn&&(!xo&&Fo()&&(Kt=xo=window,Uo=Kt.document||{},Pt.gsap=wt,(Kt.gsapVersions||(Kt.gsapVersions=[])).push(wt.version),el(Ea||Kt.GreenSockGlobals||!Kt.gsap&&Kt||{}),Sl.forEach(Ml)),l=typeof requestAnimationFrame<"u"&&requestAnimationFrame,n&&c.sleep(),h=l||function(p){return setTimeout(p,o-c.time*1e3+1|0)},Hi=1,S(2))},sleep:function(){(l?cancelAnimationFrame:clearTimeout)(n),Hi=0,h=Bi},lagSmoothing:function(p,f){e=p||1/0,t=Math.min(f||33,e)},fps:function(p){a=1e3/(p||240),o=c.time*1e3+a},add:function(p,f,M){var g=f?function(_,y,x,C){p(_,y,x,C),c.remove(g)}:p;return c.remove(p),r[M?"unshift":"push"](g),ui(),g},remove:function(p,f){~(f=r.indexOf(p))&&r.splice(f,1)&&v>=f&&v--},_listeners:r},c})(),ui=function(){return!Hi&&At.wake()},Me={},rd=/^[\d.\-M][\d.\-,\s]/,nd=/["']/g,ld=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),s=i[0],a=1,o=i.length,r,n,h;a<o;a++)n=i[a],r=a!==o-1?n.lastIndexOf(","):n.length,h=n.substr(0,r),t[s]=isNaN(h)?h.replace(nd,"").trim():+h,s=n.substr(r+1).trim();return t},hd=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<i?e.indexOf(")",i+1):i)},cd=function(e){var t=(e+"").split("("),i=Me[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[ld(t[1])]:hd(e).split(",").map(ol)):Me._CE&&rd.test(e)?Me._CE("",e):i},dd=function(e){return function(t){return 1-e(1-t)}},Vs=function(e,t){return e&&(Ue(e)?e:Me[e]||cd(e))||t},Zs=function(e,t,i,s){i===void 0&&(i=function(n){return 1-t(1-n)}),s===void 0&&(s=function(n){return n<.5?t(n*2)/2:1-t((1-n)*2)/2});var a={easeIn:t,easeOut:i,easeInOut:s},o;return St(e,function(r){Me[r]=Pt[r]=a,Me[o=r.toLowerCase()]=i;for(var n in a)Me[o+(n==="easeIn"?".in":n==="easeOut"?".out":".inOut")]=Me[r+"."+n]=a[n]}),a},bl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ao=function m(e,t,i){var s=t>=1?t:1,a=(i||(e?.3:.45))/(t<1?t:1),o=a/Ao*(Math.asin(1/s)||0),r=function(l){return l===1?1:s*Math.pow(2,-10*l)*Nc((l-o)*a)+1},n=e==="out"?r:e==="in"?function(h){return 1-r(1-h)}:bl(r);return a=Ao/a,n.config=function(h,l){return m(e,h,l)},n},oo=function m(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},s=e==="out"?i:e==="in"?function(a){return 1-i(1-a)}:bl(i);return s.config=function(a){return m(e,a)},s};St("Linear,Quad,Cubic,Quart,Quint,Strong",function(m,e){var t=e<5?e+1:e;Zs(m+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});Me.Linear.easeNone=Me.none=Me.Linear.easeIn;Zs("Elastic",ao("in"),ao("out"),ao());(function(m,e){var t=1/e,i=2*t,s=2.5*t,a=function(r){return r<t?m*r*r:r<i?m*Math.pow(r-1.5/e,2)+.75:r<s?m*(r-=2.25/e)*r+.9375:m*Math.pow(r-2.625/e,2)+.984375};Zs("Bounce",function(o){return 1-a(1-o)},a)})(7.5625,2.75);Zs("Expo",function(m){return Math.pow(2,10*(m-1))*m+m*m*m*m*m*m*(1-m)});Zs("Circ",function(m){return-(Kn(1-m*m)-1)});Zs("Sine",function(m){return m===1?1:-Oc(m*Ic)+1});Zs("Back",oo("in"),oo("out"),oo());Me.SteppedEase=Me.steps=Pt.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,s=e+(t?0:1),a=t?1:0,o=1-Pe;return function(r){return((s*Xi(0,o,r)|0)+a)*i}}};Oi.ease=Me["quad.out"];St("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(m){return Xo+=m+","+m+"Params,"});var Al=function(e,t){this.id=Dc++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:il,this.set=t?t.getSetter:Qo},zi=(function(){function m(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,di(this,+t.duration,1,1),this.data=t.data,Be&&(this._ctx=Be,Be.data.push(this)),Hi||At.wake()}var e=m.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,di(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,s){if(ui(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(Ua(this,i),!a._dp||a.parent||ll(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&jt(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Pe||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),al(this,i,s)),this},e.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+kr(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},e.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+kr(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,s){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*a,s):this._repeat?ci(this._tTime,a)+1:1},e.timeScale=function(i,s){if(!arguments.length)return this._rts===-Pe?0:this._rts;if(this._rts===i)return this;var a=this.parent&&this._ts?Da(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Pe?0:this._rts;var r=this.totalDuration();return(o!==this._rts<0||a>0&&a<r)&&this.totalTime(Xi(-Math.abs(this._delay),r,a),s!==!1),Fa(this),Xc(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ui(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==Pe,o;if(a)for(this._tTime-=Pe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+Pe){a=!1;break}o=o._next}this.totalTime(s,a)}return this},e.startTime=function(i){if(arguments.length){this._start=He(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&jt(s,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(gt(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var s=this.parent||this._dp;return s?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Da(s.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=Fc);var s=rt;return rt=i,qo(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),rt=s,this},e.globalTime=function(i){for(var s=this,a=arguments.length?i:s.rawTime();s;)a=s._start+a/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):a},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Ir(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,Ir(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,s){return this.totalTime(Ot(this,i),gt(s))},e.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,gt(s)),this._dur||(this._zTime=-Pe),this},e.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},e.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Pe:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pe,this},e.isActive=function(){var i=this.parent||this._dp,s=this._start,a;return!!(!i||this._ts&&this._initted&&i.isActive()&&(a=i.rawTime(!0))>=s&&a<this.endTime(!0)-Pe)},e.eventCallback=function(i,s,a){var o=this.vars;return arguments.length>1?(s?(o[i]=s,a&&(o[i+"Params"]=a),i==="onUpdate"&&(this._onUpdate=s)):delete o[i],this):o[i]},e.then=function(i){var s=this,a=s._prom;return new Promise(function(o){var r=Ue(i)?i:rl,n=function(){var l=s.then;s.then=null,a&&a(),Ue(r)&&(r=r(s))&&(r.then||r===s)&&(s.then=l),o(r),s.then=l};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?n():s._prom=n})},e.kill=function(){_i(this)},m})();Tt(zi.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pe,_prom:0,_ps:!1,_rts:1});var vt=(function(m){Zn(e,m);function e(i,s){var a;return i===void 0&&(i={}),a=m.call(this,i)||this,a.labels={},a.smoothChildTiming=!!i.smoothChildTiming,a.autoRemoveChildren=!!i.autoRemoveChildren,a._sort=gt(i.sortChildren),ze&&jt(i.parent||ze,os(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),i.scrollTrigger&&hl(os(a),i.scrollTrigger),a}var t=e.prototype;return t.to=function(s,a,o){return Ti(0,arguments,this),this},t.from=function(s,a,o){return Ti(1,arguments,this),this},t.fromTo=function(s,a,o,r){return Ti(2,arguments,this),this},t.set=function(s,a,o){return a.duration=0,a.parent=this,Pi(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new Ke(s,a,Ot(this,o),1),this},t.call=function(s,a,o){return jt(this,Ke.delayedCall(0,s,a),o)},t.staggerTo=function(s,a,o,r,n,h,l){return o.duration=a,o.stagger=o.stagger||r,o.onComplete=h,o.onCompleteParams=l,o.parent=this,new Ke(s,o,Ot(this,n)),this},t.staggerFrom=function(s,a,o,r,n,h,l){return o.runBackwards=1,Pi(o).immediateRender=gt(o.immediateRender),this.staggerTo(s,a,o,r,n,h,l)},t.staggerFromTo=function(s,a,o,r,n,h,l,c){return r.startAt=o,Pi(r).immediateRender=gt(r.immediateRender),this.staggerTo(s,a,r,n,h,l,c)},t.render=function(s,a,o){var r=this._time,n=this._dirty?this.totalDuration():this._tDur,h=this._dur,l=s<=0?0:He(s),c=this._zTime<0!=s<0&&(this._initted||!h),d,v,S,u,p,f,M,g,_,y,x,C;if(this!==ze&&l>n&&s>=0&&(l=n),l!==this._tTime||o||c){if(r!==this._time&&h&&(l+=this._time-r,s+=this._time-r),d=l,_=this._start,g=this._ts,f=!g,c&&(h||(r=this._zTime),(s||!a)&&(this._zTime=s)),this._repeat){if(x=this._yoyo,p=h+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,a,o);if(d=He(l%p),l===n?(u=this._repeat,d=h):(y=He(l/p),u=~~y,u&&u===y&&(d=h,u--),d>h&&(d=h)),y=ci(this._tTime,p),!r&&this._tTime&&y!==u&&this._tTime-y*p-this._dur<=0&&(y=u),x&&u&1&&(d=h-d,C=1),u!==y&&!this._lock){var b=x&&y&1,w=b===(x&&u&1);if(u<y&&(b=!b),r=b?0:l%h?h:l,this._lock=1,this.render(r||(C?0:He(u*p)),a,!h)._lock=0,this._tTime=l,!a&&this.parent&&xt(this,"onRepeat"),this.vars.repeatRefresh&&!C&&(this.invalidate()._lock=1,y=u),r&&r!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,n=this._tDur,w&&(this._lock=2,r=b?h:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!C&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=Kc(this,He(r),He(d)),M&&(l-=d-(d=M._start))),this._tTime=l,this._time=d,this._act=!!g,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,r=0),!r&&l&&h&&!a&&!y&&(xt(this,"onStart"),this._tTime!==l))return this;if(d>=r&&s>=0)for(v=this._first;v;){if(S=v._next,(v._act||d>=v._start)&&v._ts&&M!==v){if(v.parent!==this)return this.render(s,a,o);if(v.render(v._ts>0?(d-v._start)*v._ts:(v._dirty?v.totalDuration():v._tDur)+(d-v._start)*v._ts,a,o),d!==this._time||!this._ts&&!f){M=0,S&&(l+=this._zTime=-Pe);break}}v=S}else{v=this._last;for(var R=s<0?s:d;v;){if(S=v._prev,(v._act||R<=v._end)&&v._ts&&M!==v){if(v.parent!==this)return this.render(s,a,o);if(v.render(v._ts>0?(R-v._start)*v._ts:(v._dirty?v.totalDuration():v._tDur)+(R-v._start)*v._ts,a,o||rt&&qo(v)),d!==this._time||!this._ts&&!f){M=0,S&&(l+=this._zTime=R?-Pe:Pe);break}}v=S}}if(M&&!a&&(this.pause(),M.render(d>=r?0:-Pe)._zTime=d>=r?1:-1,this._ts))return this._start=_,Fa(this),this.render(s,a,o);this._onUpdate&&!a&&xt(this,"onUpdate",!0),(l===n&&this._tTime>=this.totalDuration()||!l&&r)&&(_===this._start||Math.abs(g)!==Math.abs(this._ts))&&(this._lock||((s||!h)&&(l===n&&this._ts>0||!l&&this._ts<0)&&ws(this,1),!a&&!(s<0&&!r)&&(l||r||!n)&&(xt(this,l===n&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(l<n&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(s,a){var o=this;if(ls(a)||(a=Ot(this,a,s)),!(s instanceof zi)){if(dt(s))return s.forEach(function(r){return o.add(r,a)}),this;if(ot(s))return this.addLabel(s,a);if(Ue(s))s=Ke.delayedCall(0,s);else return this}return this!==s?jt(this,s,a):this},t.getChildren=function(s,a,o,r){s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=!0),r===void 0&&(r=-zt);for(var n=[],h=this._first;h;)h._start>=r&&(h instanceof Ke?a&&n.push(h):(o&&n.push(h),s&&n.push.apply(n,h.getChildren(!0,a,o)))),h=h._next;return n},t.getById=function(s){for(var a=this.getChildren(1,1,1),o=a.length;o--;)if(a[o].vars.id===s)return a[o]},t.remove=function(s){return ot(s)?this.removeLabel(s):Ue(s)?this.killTweensOf(s):(s.parent===this&&Ga(this,s),s===this._recent&&(this._recent=this._last),Ws(this))},t.totalTime=function(s,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=He(At.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),m.prototype.totalTime.call(this,s,a),this._forcing=0,this):this._tTime},t.addLabel=function(s,a){return this.labels[s]=Ot(this,a),this},t.removeLabel=function(s){return delete this.labels[s],this},t.addPause=function(s,a,o){var r=Ke.delayedCall(0,a||Bi,o);return r.data="isPause",this._hasPause=1,jt(this,r,Ot(this,s))},t.removePause=function(s){var a=this._first;for(s=Ot(this,s);a;)a._start===s&&a.data==="isPause"&&ws(a),a=a._next},t.killTweensOf=function(s,a,o){for(var r=this.getTweensOf(s,o),n=r.length;n--;)ms!==r[n]&&r[n].kill(s,a);return this},t.getTweensOf=function(s,a){for(var o=[],r=Gt(s),n=this._first,h=ls(a),l;n;)n instanceof Ke?Uc(n._targets,r)&&(h?(!ms||n._initted&&n._ts)&&n.globalTime(0)<=a&&n.globalTime(n.totalDuration())>a:!a||n.isActive())&&o.push(n):(l=n.getTweensOf(r,a)).length&&o.push.apply(o,l),n=n._next;return o},t.tweenTo=function(s,a){a=a||{};var o=this,r=Ot(o,s),n=a,h=n.startAt,l=n.onStart,c=n.onStartParams,d=n.immediateRender,v,S=Ke.to(o,Tt({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:r,overwrite:"auto",duration:a.duration||Math.abs((r-(h&&"time"in h?h.time:o._time))/o.timeScale())||Pe,onStart:function(){if(o.pause(),!v){var p=a.duration||Math.abs((r-(h&&"time"in h?h.time:o._time))/o.timeScale());S._dur!==p&&di(S,p,0,1).render(S._time,!0,!0),v=1}l&&l.apply(S,c||[])}},a));return d?S.render(0):S},t.tweenFromTo=function(s,a,o){return this.tweenTo(a,Tt({startAt:{time:Ot(this,s)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(s){return s===void 0&&(s=this._time),Dr(this,Ot(this,s))},t.previousLabel=function(s){return s===void 0&&(s=this._time),Dr(this,Ot(this,s),1)},t.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Pe)},t.shiftChildren=function(s,a,o){o===void 0&&(o=0);var r=this._first,n=this.labels,h;for(s=He(s);r;)r._start>=o&&(r._start+=s,r._end+=s),r=r._next;if(a)for(h in n)n[h]>=o&&(n[h]+=s);return Ws(this)},t.invalidate=function(s){var a=this._first;for(this._lock=0;a;)a.invalidate(s),a=a._next;return m.prototype.invalidate.call(this,s)},t.clear=function(s){s===void 0&&(s=!0);for(var a=this._first,o;a;)o=a._next,this.remove(a),a=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Ws(this)},t.totalDuration=function(s){var a=0,o=this,r=o._last,n=zt,h,l,c;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(c=o.parent;r;)h=r._prev,r._dirty&&r.totalDuration(),l=r._start,l>n&&o._sort&&r._ts&&!o._lock?(o._lock=1,jt(o,r,l-r._delay,1)._lock=0):n=l,l<0&&r._ts&&(a-=l,(!c&&!o._dp||c&&c.smoothChildTiming)&&(o._start+=He(l/o._ts),o._time-=l,o._tTime-=l),o.shiftChildren(-l,!1,-1/0),n=0),r._end>a&&r._ts&&(a=r._end),r=h;di(o,o===ze&&o._time>a?o._time:a,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(s){if(ze._ts&&(al(ze,Da(s,ze)),sl=At.frame),At.frame>=Tr){Tr+=Rt.autoSleep||120;var a=ze._first;if((!a||!a._ts)&&Rt.autoSleep&&At._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||At.sleep()}}},e})(zi);Tt(vt.prototype,{_lock:0,_hasPause:0,_forcing:0});var ud=function(e,t,i,s,a,o,r){var n=new Mt(this._pt,e,t,0,1,Tl,null,a),h=0,l=0,c,d,v,S,u,p,f,M;for(n.b=i,n.e=s,i+="",s+="",(f=~s.indexOf("random("))&&(s=Li(s)),o&&(M=[i,s],o(M,e,t),i=M[0],s=M[1]),d=i.match(to)||[];c=to.exec(s);)S=c[0],u=s.substring(h,c.index),v?v=(v+1)%5:u.substr(-5)==="rgba("&&(v=1),S!==d[l++]&&(p=parseFloat(d[l-1])||0,n._pt={_next:n._pt,p:u||l===1?u:",",s:p,c:S.charAt(1)==="="?oi(p,S)-p:parseFloat(S)-p,m:v&&v<4?Math.round:0},h=to.lastIndex);return n.c=h<s.length?s.substring(h,s.length):"",n.fp=r,($n.test(s)||f)&&(n.e=0),this._pt=n,n},Zo=function(e,t,i,s,a,o,r,n,h,l){Ue(s)&&(s=s(a||0,e,o));var c=e[t],d=i!=="get"?i:Ue(c)?h?e[t.indexOf("set")||!Ue(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():c,v=Ue(c)?h?gd:Rl:jo,S;if(ot(s)&&(~s.indexOf("random(")&&(s=Li(s)),s.charAt(1)==="="&&(S=oi(d,s)+(ht(d)||0),(S||S===0)&&(s=S))),!l||d!==s||ko)return!isNaN(d*s)&&s!==""?(S=new Mt(this._pt,e,t,+d||0,s-(d||0),typeof c=="boolean"?Md:Pl,0,v),h&&(S.fp=h),r&&S.modifier(r,this,e),this._pt=S):(!c&&!(t in e)&&Wo(t,s),ud.call(this,e,t,d,s,v,n||Rt.stringFilter,h))},pd=function(e,t,i,s,a){if(Ue(e)&&(e=Ei(e,a,t,i,s)),!$t(e)||e.style&&e.nodeType||dt(e)||jn(e))return ot(e)?Ei(e,a,t,i,s):e;var o={},r;for(r in e)o[r]=Ei(e[r],a,t,i,s);return o},xl=function(e,t,i,s,a,o){var r,n,h,l;if(bt[e]&&(r=new bt[e]).init(a,r.rawVars?t[e]:pd(t[e],s,a,o,i),i,s,o)!==!1&&(i._pt=n=new Mt(i._pt,a,e,0,1,r.render,r,0,r.priority),i!==ai))for(h=i._ptLookup[i._targets.indexOf(a)],l=r._props.length;l--;)h[r._props[l]]=n;return r},ms,ko,Ko=function m(e,t,i){var s=e.vars,a=s.ease,o=s.startAt,r=s.immediateRender,n=s.lazy,h=s.onUpdate,l=s.runBackwards,c=s.yoyoEase,d=s.keyframes,v=s.autoRevert,S=e._dur,u=e._startAt,p=e._targets,f=e.parent,M=f&&f.data==="nested"?f.vars.targets:p,g=e._overwrite==="auto"&&!zo,_=e.timeline,y=s.easeReverse||c,x,C,b,w,R,D,I,k,T,N,H,L,U;if(_&&(!d||!a)&&(a="none"),e._ease=Vs(a,Oi.ease),e._rEase=y&&(Vs(y)||e._ease),e._from=!_&&!!s.runBackwards,e._from&&(e.ratio=1),!_||d&&!s.stagger){if(k=p[0]?Us(p[0]).harness:0,L=k&&s[k.prop],x=Ia(s,Vo),u&&(u._zTime<0&&u.progress(1),t<0&&l&&r&&!v?u.render(-1,!0):u.revert(l&&S?Aa:Gc),u._lazy=0),o){if(ws(e._startAt=Ke.set(p,Tt({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!u&&gt(n),startAt:null,delay:0,onUpdate:h&&function(){return xt(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(rt||!r&&!v)&&e._startAt.revert(Aa),r&&S&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(l&&S&&!u){if(t&&(r=!1),b=Tt({overwrite:!1,data:"isFromStart",lazy:r&&!u&&gt(n),immediateRender:r,stagger:0,parent:f},x),L&&(b[k.prop]=L),ws(e._startAt=Ke.set(p,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(rt?e._startAt.revert(Aa):e._startAt.render(-1,!0)),e._zTime=t,!r)m(e._startAt,Pe,Pe);else if(!t)return}for(e._pt=e._ptCache=0,n=S&&gt(n)||n&&!S,C=0;C<p.length;C++){if(R=p[C],I=R._gsap||Yo(p)[C]._gsap,e._ptLookup[C]=N={},_o[I.id]&&Ms.length&&ka(),H=M===p?C:M.indexOf(R),k&&(T=new k).init(R,L||x,e,H,M)!==!1&&(e._pt=w=new Mt(e._pt,R,T.name,0,1,T.render,T,0,T.priority),T._props.forEach(function(F){N[F]=w}),T.priority&&(D=1)),!k||L)for(b in x)bt[b]&&(T=xl(b,x,e,H,R,M))?T.priority&&(D=1):N[b]=w=Zo.call(e,R,b,"get",x[b],H,M,0,s.stringFilter);e._op&&e._op[C]&&e.kill(R,e._op[C]),g&&e._pt&&(ms=e,ze.killTweensOf(R,N,e.globalTime(t)),U=!e.parent,ms=0),e._pt&&n&&(_o[I.id]=1)}D&&El(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!U,d&&t<=0&&_.render(zt,!0,!0)},md=function(e,t,i,s,a,o,r,n){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,c,d,v;if(!h)for(h=e._ptCache[t]=[],d=e._ptLookup,v=e._targets.length;v--;){if(l=d[v][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return ko=1,e.vars[t]="+=0",Ko(e,r),ko=0,n?Ni(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(l)}for(v=h.length;v--;)c=h[v],l=c._pt||c,l.s=(s||s===0)&&!a?s:l.s+(s||0)+o*l.c,l.c=i-l.s,c.e&&(c.e=Xe(i)+ht(c.e)),c.b&&(c.b=l.s+ht(c.b))},fd=function(e,t){var i=e[0]?Us(e[0]).harness:0,s=i&&i.aliases,a,o,r,n;if(!s)return t;a=hi({},t);for(o in s)if(o in a)for(n=s[o].split(","),r=n.length;r--;)a[n[r]]=a[o];return a},vd=function(e,t,i,s){var a=t.ease||s||"power1.inOut",o,r;if(dt(t))r=i[e]||(i[e]=[]),t.forEach(function(n,h){return r.push({t:h/(t.length-1)*100,v:n,e:a})});else for(o in t)r=i[o]||(i[o]=[]),o==="ease"||r.push({t:parseFloat(e),v:t[o],e:a})},Ei=function(e,t,i,s,a){return Ue(e)?e.call(t,i,s,a):ot(e)&&~e.indexOf("random(")?Li(e):e},Na=Xo+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",_l={};St(Na+",id,stagger,delay,duration,paused,scrollTrigger",function(m){return _l[m]=1});Na=Na.split(",");var Ke=(function(m){Zn(e,m);function e(i,s,a,o){var r;typeof s=="number"&&(a.duration=s,s=a,a=null),r=m.call(this,o?s:Pi(s))||this;var n=r.vars,h=n.duration,l=n.delay,c=n.immediateRender,d=n.stagger,v=n.overwrite,S=n.keyframes,u=n.defaults,p=n.scrollTrigger,f=s.parent||ze,M=(dt(i)||jn(i)?ls(i[0]):"length"in s)?[i]:Gt(i),g,_,y,x,C,b,w,R;if(r._targets=M.length?Yo(M):Ni("GSAP target "+i+" not found. https://gsap.com",!Rt.nullTargetWarn)||[],r._ptLookup=[],r._overwrite=v,S||d||ta(h)||ta(l)){s=r.vars;var D=s.easeReverse||s.yoyoEase;if(g=r.timeline=new vt({data:"nested",defaults:u||{},targets:f&&f.data==="nested"?f.vars.targets:M}),g.kill(),g.parent=g._dp=os(r),g._start=0,d||ta(h)||ta(l)){if(x=M.length,w=d&&pl(d),$t(d))for(C in d)~Na.indexOf(C)&&(R||(R={}),R[C]=d[C]);for(_=0;_<x;_++)y=Ia(s,_l),y.stagger=0,D&&(y.easeReverse=D),R&&hi(y,R),b=M[_],y.duration=+Ei(h,os(r),_,b,M),y.delay=(+Ei(l,os(r),_,b,M)||0)-r._delay,!d&&x===1&&y.delay&&(r._delay=l=y.delay,r._start+=l,y.delay=0),g.to(b,y,w?w(_,b,M):0),g._ease=Me.none;g.duration()?h=l=0:r.timeline=0}else if(S){Pi(Tt(g.vars.defaults,{ease:"none"})),g._ease=Vs(S.ease||s.ease||"none");var I=0,k,T,N;if(dt(S))S.forEach(function(H){return g.to(M,H,">")}),g.duration();else{y={};for(C in S)C==="ease"||C==="easeEach"||vd(C,S[C],y,S.easeEach);for(C in y)for(k=y[C].sort(function(H,L){return H.t-L.t}),I=0,_=0;_<k.length;_++)T=k[_],N={ease:T.e,duration:(T.t-(_?k[_-1].t:0))/100*h},N[C]=T.v,g.to(M,N,I),I+=N.duration;g.duration()<h&&g.to({},{duration:h-g.duration()})}}h||r.duration(h=g.duration())}else r.timeline=0;return v===!0&&!zo&&(ms=os(r),ze.killTweensOf(M),ms=0),jt(f,os(r),a),s.reversed&&r.reverse(),s.paused&&r.paused(!0),(c||!h&&!S&&r._start===He(f._time)&&gt(c)&&Yc(os(r))&&f.data!=="nested")&&(r._tTime=-Pe,r.render(Math.max(0,-l)||0)),p&&hl(os(r),p),r}var t=e.prototype;return t.render=function(s,a,o){var r=this._time,n=this._tDur,h=this._dur,l=s<0,c=s>n-Pe&&!l?n:s<Pe?0:s,d,v,S,u,p,f,M,g;if(!h)Zc(this,s,a,o);else if(c!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==l||this._lazy){if(d=c,g=this.timeline,this._repeat){if(u=h+this._rDelay,this._repeat<-1&&l)return this.totalTime(u*100+s,a,o);if(d=He(c%u),c===n?(S=this._repeat,d=h):(p=He(c/u),S=~~p,S&&S===p?(d=h,S--):d>h&&(d=h)),f=this._yoyo&&S&1,f&&(d=h-d),p=ci(this._tTime,u),d===r&&!o&&this._initted&&S===p)return this._tTime=c,this;S!==p&&this.vars.repeatRefresh&&!f&&!this._lock&&d!==u&&this._initted&&(this._lock=o=1,this.render(He(u*S),!0).invalidate()._lock=0)}if(!this._initted){if(cl(this,l?s:d,o,a,c))return this._tTime=0,this;if(r!==this._time&&!(o&&this.vars.repeatRefresh&&S!==p))return this;if(h!==this._dur)return this.render(s,a,o)}if(this._rEase){var _=d<r;if(_!==this._inv){var y=_?r:h-r;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=y?(_?-1:1)/y:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(d/h);if(this._from&&(this.ratio=M=1-M),this._tTime=c,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&c&&!a&&!p&&(xt(this,"onStart"),this._tTime!==c))return this;for(v=this._pt;v;)v.r(M,v.d),v=v._next;g&&g.render(s<0?s:g._dur*g._ease(d/this._dur),a,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!a&&(l&&Ro(this,s,a,o),xt(this,"onUpdate")),this._repeat&&S!==p&&this.vars.onRepeat&&!a&&this.parent&&xt(this,"onRepeat"),(c===this._tDur||!c)&&this._tTime===c&&(l&&!this._onUpdate&&Ro(this,s,!0,!0),(s||!h)&&(c===this._tDur&&this._ts>0||!c&&this._ts<0)&&ws(this,1),!a&&!(l&&!r)&&(c||r||f)&&(xt(this,c===n?"onComplete":"onReverseComplete",!0),this._prom&&!(c<n&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),m.prototype.invalidate.call(this,s)},t.resetTo=function(s,a,o,r,n){Hi||At.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),l;return this._initted||Ko(this,h),l=this._ease(h/this._dur),md(this,s,a,o,r,l,h,n)?this.resetTo(s,a,o,r,1):(Ua(this,0),this.parent||nl(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(s,a){if(a===void 0&&(a="all"),!s&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?_i(this):this.scrollTrigger&&this.scrollTrigger.kill(!!rt),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,a,ms&&ms.vars.overwrite!==!0)._first||_i(this),this.parent&&o!==this.timeline.totalDuration()&&di(this,this._dur*this.timeline._tDur/o,0,1),this}var r=this._targets,n=s?Gt(s):r,h=this._ptLookup,l=this._pt,c,d,v,S,u,p,f;if((!a||a==="all")&&Vc(r,n))return a==="all"&&(this._pt=0),_i(this);for(c=this._op=this._op||[],a!=="all"&&(ot(a)&&(u={},St(a,function(M){return u[M]=1}),a=u),a=fd(r,a)),f=r.length;f--;)if(~n.indexOf(r[f])){d=h[f],a==="all"?(c[f]=a,S=d,v={}):(v=c[f]=c[f]||{},S=a);for(u in S)p=d&&d[u],p&&((!("kill"in p.d)||p.d.kill(u)===!0)&&Ga(this,p,"_pt"),delete d[u]),v!=="all"&&(v[u]=1)}return this._initted&&!this._pt&&l&&_i(this),this},e.to=function(s,a){return new e(s,a,arguments[2])},e.from=function(s,a){return Ti(1,arguments)},e.delayedCall=function(s,a,o,r){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:a,onReverseComplete:a,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:r})},e.fromTo=function(s,a,o){return Ti(2,arguments)},e.set=function(s,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(s,a)},e.killTweensOf=function(s,a,o){return ze.killTweensOf(s,a,o)},e})(zi);Tt(Ke.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});St("staggerTo,staggerFrom,staggerFromTo",function(m){Ke[m]=function(){var e=new vt,t=Po.call(arguments,0);return t.splice(m==="staggerFromTo"?5:4,0,0),e[m].apply(e,t)}});var jo=function(e,t,i){return e[t]=i},Rl=function(e,t,i){return e[t](i)},gd=function(e,t,i,s){return e[t](s.fp,i)},Sd=function(e,t,i){return e.setAttribute(t,i)},Qo=function(e,t){return Ue(e[t])?Rl:Go(e[t])&&e.setAttribute?Sd:jo},Pl=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Md=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Tl=function(e,t){var i=t._pt,s="";if(!e&&t.b)s=t.b;else if(e===1&&t.e)s=t.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+s,i=i._next;s+=t.c}t.set(t.t,t.p,s,t)},$o=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},yd=function(e,t,i,s){for(var a=this._pt,o;a;)o=a._next,a.p===s&&a.modifier(e,t,i),a=o},wd=function(e){for(var t=this._pt,i,s;t;)s=t._next,t.p===e&&!t.op||t.op===e?Ga(this,t,"_pt"):t.dep||(i=1),t=s;return!i},Cd=function(e,t,i,s){s.mSet(e,t,s.m.call(s.tween,i,s.mt),s)},El=function(e){for(var t=e._pt,i,s,a,o;t;){for(i=t._next,s=a;s&&s.pr>t.pr;)s=s._next;(t._prev=s?s._prev:o)?t._prev._next=t:a=t,(t._next=s)?s._prev=t:o=t,t=i}e._pt=a},Mt=(function(){function m(t,i,s,a,o,r,n,h,l){this.t=i,this.s=a,this.c=o,this.p=s,this.r=r||Pl,this.d=n||this,this.set=h||jo,this.pr=l||0,this._next=t,t&&(t._prev=this)}var e=m.prototype;return e.modifier=function(i,s,a){this.mSet=this.mSet||this.set,this.set=Cd,this.m=i,this.mt=a,this.tween=s},m})();St(Xo+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(m){return Vo[m]=1});Pt.TweenMax=Pt.TweenLite=Ke;Pt.TimelineLite=Pt.TimelineMax=vt;ze=new vt({sortChildren:!1,defaults:Oi,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Rt.stringFilter=Cl;var Xs=[],_a={},bd=[],Nr=0,Ad=0,ro=function(e){return(_a[e]||bd).map(function(t){return t()})},Gi=function(){var e=Date.now(),t=[];e-Nr>2&&(ro("matchMediaInit"),Xs.forEach(function(i){var s=i.queries,a=i.conditions,o,r,n,h;for(r in s)o=Kt.matchMedia(s[r]).matches,o&&(n=1),o!==a[r]&&(a[r]=o,h=1);h&&(i.revert(),n&&t.push(i))}),ro("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),Nr=e,ro("matchMedia"))},kl=(function(){function m(t,i){this.selector=i&&To(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Ad++,t&&this.add(t)}var e=m.prototype;return e.add=function(i,s,a){Ue(i)&&(a=s,s=i,i=Ue);var o=this,r=function(){var h=Be,l=o.selector,c;return h&&h!==o&&h.data.push(o),a&&(o.selector=To(a)),Be=o,c=s.apply(o,arguments),Ue(c)&&o._r.push(c),Be=h,o.selector=l,o.isReverted=!1,c};return o.last=r,i===Ue?r(o,function(n){return o.add(null,n)}):i?o[i]=r:r},e.ignore=function(i){var s=Be;Be=null,i(this),Be=s},e.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof m?i.push.apply(i,s.getTweens()):s instanceof Ke&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,s){var a=this;if(i?(function(){for(var r=a.getTweens(),n=a.data.length,h;n--;)h=a.data[n],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(l){return r.splice(r.indexOf(l),1)}));for(r.map(function(l){return{g:l._dur||l._delay||l._sat&&!l._sat.vars.immediateRender?l.globalTime(0):-1/0,t:l}}).sort(function(l,c){return c.g-l.g||-1/0}).forEach(function(l){return l.t.revert(i)}),n=a.data.length;n--;)h=a.data[n],h instanceof vt?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof Ke)&&h.revert&&h.revert(i);a._r.forEach(function(l){return l(i,a)}),a.isReverted=!0})():this.data.forEach(function(r){return r.kill&&r.kill()}),this.clear(),s){for(var o=Xs.length;o--;)Xs[o].id===this.id&&Xs.splice(o,1);this._mqs&&this._mqs.forEach(function(r){return r.removeListener?r.removeListener(Gi):r.removeEventListener("change",Gi)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},m})(),xd=(function(){function m(t){this.contexts=[],this.scope=t,Be&&Be.data.push(this)}var e=m.prototype;return e.add=function(i,s,a){$t(i)||(i={matches:i});var o=new kl(0,a||this.scope),r=o.conditions={},n,h,l;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=i;for(h in i)h==="all"?l=1:(n=Kt.matchMedia(i[h]),n&&(Xs.indexOf(o)<0&&Xs.push(o),(r[h]=n.matches)&&(l=1),n.addListener?n.addListener(Gi):n.addEventListener("change",Gi),(o._mqs||(o._mqs=[])).push(n)));return l&&s(o,function(c){return o.add(null,c)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},m})(),Ba={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(s){return Ml(s)})},timeline:function(e){return new vt(e)},getTweensOf:function(e,t){return ze.getTweensOf(e,t)},getProperty:function(e,t,i,s){ot(e)&&(e=Gt(e)[0]);var a=Us(e||{}).get,o=i?rl:ol;return i==="native"&&(i=""),e&&(t?o((bt[t]&&bt[t].get||a)(e,t,i,s)):function(r,n,h){return o((bt[r]&&bt[r].get||a)(e,r,n,h))})},quickSetter:function(e,t,i){if(e=Gt(e),e.length>1){var s=e.map(function(l){return wt.quickSetter(l,t,i)}),a=s.length;return function(l){for(var c=a;c--;)s[c](l)}}e=e[0]||{};var o=bt[t],r=Us(e),n=r.harness&&(r.harness.aliases||{})[t]||t,h=o?function(l){var c=new o;ai._pt=0,c.init(e,i?l+i:l,ai,0,[e]),c.render(1,c),ai._pt&&$o(1,ai)}:r.set(e,n);return o?h:function(l){return h(e,n,i?l+i:l,r,1)}},quickTo:function(e,t,i){var s,a=wt.to(e,Tt((s={},s[t]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),o=function(n,h,l){return a.resetTo(t,n,h,l)};return o.tween=a,o},isTweening:function(e){return ze.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Vs(e.ease,Oi.ease)),Er(Oi,e||{})},config:function(e){return Er(Rt,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,s=e.plugins,a=e.defaults,o=e.extendTimeline;(s||"").split(",").forEach(function(r){return r&&!bt[r]&&!Pt[r]&&Ni(t+" effect requires "+r+" plugin.")}),so[t]=function(r,n,h){return i(Gt(r),Tt(n||{},a),h)},o&&(vt.prototype[t]=function(r,n,h){return this.add(so[t](r,$t(n)?n:(h=n)&&{},this),h)})},registerEase:function(e,t){Me[e]=Vs(t)},parseEase:function(e,t){return arguments.length?Vs(e,t):Me},getById:function(e){return ze.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new vt(e),s,a;for(i.smoothChildTiming=gt(e.smoothChildTiming),ze.remove(i),i._dp=0,i._time=i._tTime=ze._time,s=ze._first;s;)a=s._next,(t||!(!s._dur&&s instanceof Ke&&s.vars.onComplete===s._targets[0]))&&jt(i,s,s._start-s._delay),s=a;return jt(ze,i,0),i},context:function(e,t){return e?new kl(e,t):Be},matchMedia:function(e){return new xd(e)},matchMediaRefresh:function(){return Xs.forEach(function(e){var t=e.conditions,i,s;for(s in t)t[s]&&(t[s]=!1,i=1);i&&e.revert()})||Gi()},addEventListener:function(e,t){var i=_a[e]||(_a[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=_a[e],s=i&&i.indexOf(t);s>=0&&i.splice(s,1)},utils:{wrap:sd,wrapYoyo:id,distribute:pl,random:fl,snap:ml,normalize:td,getUnit:ht,clamp:Qc,splitColor:yl,toArray:Gt,selector:To,mapRange:gl,pipe:Jc,unitize:ed,interpolate:ad,shuffle:ul},install:el,effects:so,ticker:At,updateRoot:vt.updateRoot,plugins:bt,globalTimeline:ze,core:{PropTween:Mt,globals:tl,Tween:Ke,Timeline:vt,Animation:zi,getCache:Us,_removeLinkedListItem:Ga,reverting:function(){return rt},context:function(e){return e&&Be&&(Be.data.push(e),e._ctx=Be),Be},suppressOverwrites:function(e){return zo=e}}};St("to,from,fromTo,delayedCall,set,killTweensOf",function(m){return Ba[m]=Ke[m]});At.add(vt.updateRoot);ai=Ba.to({},{duration:0});var _d=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},Rd=function(e,t){var i=e._targets,s,a,o;for(s in t)for(a=i.length;a--;)o=e._ptLookup[a][s],o&&(o=o.d)&&(o._pt&&(o=_d(o,s)),o&&o.modifier&&o.modifier(t[s],e,i[a],s))},no=function(e,t){return{name:e,headless:1,rawVars:1,init:function(s,a,o){o._onInit=function(r){var n,h;if(ot(a)&&(n={},St(a,function(l){return n[l]=1}),a=n),t){n={};for(h in a)n[h]=t(a[h]);a=n}Rd(r,a)}}}},wt=Ba.registerPlugin({name:"attr",init:function(e,t,i,s,a){var o,r,n;this.tween=i;for(o in t)n=e.getAttribute(o)||"",r=this.add(e,"setAttribute",(n||0)+"",t[o],s,a,0,0,o),r.op=o,r.b=n,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)rt?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},no("roundProps",Eo),no("modifiers"),no("snap",ml))||Ba;Ke.version=vt.version=wt.version="3.15.1";Jn=1;Fo()&&ui();Me.Power0;Me.Power1;Me.Power2;Me.Power3;Me.Power4;Me.Linear;Me.Quad;Me.Cubic;Me.Quart;Me.Quint;Me.Strong;Me.Elastic;Me.Back;Me.SteppedEase;Me.Bounce;Me.Sine;Me.Expo;Me.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Br,fs,ri,Jo,Fs,Lr,er,Pd=function(){return typeof window<"u"},hs={},zs=180/Math.PI,ni=Math.PI/180,Qs=Math.atan2,Hr=1e8,tr=/([A-Z])/g,Td=/(left|right|width|margin|padding|x)/i,Ed=/[\s,\(]\S/,Qt={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Io=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kd=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Id=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Dd=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Od=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Il=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Dl=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Nd=function(e,t,i){return e.style[t]=i},Bd=function(e,t,i){return e.style.setProperty(t,i)},Ld=function(e,t,i){return e._gsap[t]=i},Hd=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},zd=function(e,t,i,s,a){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(a,o)},Gd=function(e,t,i,s,a){var o=e._gsap;o[t]=i,o.renderTransform(a,o)},Ge="transform",yt=Ge+"Origin",Fd=function m(e,t){var i=this,s=this.target,a=s.style,o=s._gsap;if(e in hs&&a){if(this.tfm=this.tfm||{},e!=="transform")e=Qt[e]||e,~e.indexOf(",")?e.split(",").forEach(function(r){return i.tfm[r]=rs(s,r)}):this.tfm[e]=o.x?o[e]:rs(s,e),e===yt&&(this.tfm.zOrigin=o.zOrigin);else return Qt.transform.split(",").forEach(function(r){return m.call(i,r,t)});if(this.props.indexOf(Ge)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(yt,t,"")),e=Ge}(a||t)&&this.props.push(e,t,a[e])},Ol=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Ud=function(){var e=this.props,t=this.target,i=t.style,s=t._gsap,a,o;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?i[e[a]]=e[a+2]:i.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(tr,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=er(),(!a||!a.isStart)&&!i[Ge]&&(Ol(i),s.zOrigin&&i[yt]&&(i[yt]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Nl=function(e,t){var i={target:e,props:[],revert:Ud,save:Fd};return e._gsap||wt.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(s){return i.save(s)}),i},Bl,Do=function(e,t){var i=fs.createElementNS?fs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):fs.createElement(e);return i&&i.style?i:fs.createElement(e)},_t=function m(e,t,i){var s=getComputedStyle(e);return s[t]||s.getPropertyValue(t.replace(tr,"-$1").toLowerCase())||s.getPropertyValue(t)||!i&&m(e,pi(t)||t,1)||""},zr="O,Moz,ms,Ms,Webkit".split(","),pi=function(e,t,i){var s=t||Fs,a=s.style,o=5;if(e in a&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(zr[o]+e in a););return o<0?null:(o===3?"ms":o>=0?zr[o]:"")+e},Oo=function(){Pd()&&window.document&&(Br=window,fs=Br.document,ri=fs.documentElement,Fs=Do("div")||{style:{}},Do("div"),Ge=pi(Ge),yt=Ge+"Origin",Fs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Bl=!!pi("perspective"),er=wt.core.reverting,Jo=1)},Gr=function(e){var t=e.ownerSVGElement,i=Do("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),a;s.style.display="block",i.appendChild(s),ri.appendChild(i);try{a=s.getBBox()}catch{}return i.removeChild(s),ri.removeChild(i),a},Fr=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Ll=function(e){var t,i;try{t=e.getBBox()}catch{t=Gr(e),i=1}return t&&(t.width||t.height)||i||(t=Gr(e)),t&&!t.width&&!t.x&&!t.y?{x:+Fr(e,["x","cx","x1"])||0,y:+Fr(e,["y","cy","y1"])||0,width:0,height:0}:t},Hl=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ll(e))},Cs=function(e,t){if(t){var i=e.style,s;t in hs&&t!==yt&&(t=Ge),i.removeProperty?(s=t.substr(0,2),(s==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(s==="--"?t:t.replace(tr,"-$1").toLowerCase())):i.removeAttribute(t)}},vs=function(e,t,i,s,a,o){var r=new Mt(e._pt,t,i,0,1,o?Dl:Il);return e._pt=r,r.b=s,r.e=a,e._props.push(i),r},Ur={deg:1,rad:1,turn:1},Wd={grid:1,flex:1},bs=function m(e,t,i,s){var a=parseFloat(i)||0,o=(i+"").trim().substr((a+"").length)||"px",r=Fs.style,n=Td.test(t),h=e.tagName.toLowerCase()==="svg",l=(h?"client":"offset")+(n?"Width":"Height"),c=100,d=s==="px",v=s==="%",S,u,p,f;if(s===o||!a||Ur[s]||Ur[o])return a;if(o!=="px"&&!d&&(a=m(e,t,i,"px")),f=e.getCTM&&Hl(e),(v||o==="%")&&(hs[t]||~t.indexOf("adius")))return S=f?e.getBBox()[n?"width":"height"]:e[l],Xe(v?a/S*c:a/100*S);if(r[n?"width":"height"]=c+(d?o:s),u=s!=="rem"&&~t.indexOf("adius")||s==="em"&&e.appendChild&&!h?e:e.parentNode,f&&(u=(e.ownerSVGElement||{}).parentNode),(!u||u===fs||!u.appendChild)&&(u=fs.body),p=u._gsap,p&&v&&p.width&&n&&p.time===At.time&&!p.uncache)return Xe(a/p.width*c);if(v&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=c+s,S=e[l],M?e.style[t]=M:Cs(e,t)}else(v||o==="%")&&!Wd[_t(u,"display")]&&(r.position=_t(e,"position")),u===e&&(r.position="static"),u.appendChild(Fs),S=Fs[l],u.removeChild(Fs),r.position="absolute";return n&&v&&(p=Us(u),p.time=At.time,p.width=u[l]),Xe(d?S*a/c:S&&a?c/S*a:0)},rs=function(e,t,i,s){var a;return Jo||Oo(),t in Qt&&t!=="transform"&&(t=Qt[t],~t.indexOf(",")&&(t=t.split(",")[0])),hs[t]&&t!=="transform"?(a=Ui(e,s),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:Ha(_t(e,yt))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||s||~(a+"").indexOf("calc("))&&(a=La[t]&&La[t](e,t,i)||_t(e,t)||il(e,t)||(t==="opacity"?1:0))),i&&!~(a+"").trim().indexOf(" ")?bs(e,t,a,i)+i:a},Vd=function(e,t,i,s){if(!i||i==="none"){var a=pi(t,e,1),o=a&&_t(e,a,1);o&&o!==i?(t=a,i=o):t==="borderColor"&&(i=_t(e,"borderTopColor"))}var r=new Mt(this._pt,e.style,t,0,1,Tl),n=0,h=0,l,c,d,v,S,u,p,f,M,g,_,y;if(r.b=i,r.e=s,i+="",s+="",s.substring(0,6)==="var(--"&&(s=_t(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(u=e.style[t],e.style[t]=s,s=_t(e,t)||s,u?e.style[t]=u:Cs(e,t)),l=[i,s],Cl(l),i=l[0],s=l[1],d=i.match(ii)||[],y=s.match(ii)||[],y.length){for(;c=ii.exec(s);)p=c[0],M=s.substring(n,c.index),S?S=(S+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(S=1),p!==(u=d[h++]||"")&&(v=parseFloat(u)||0,_=u.substr((v+"").length),p.charAt(1)==="="&&(p=oi(v,p)+_),f=parseFloat(p),g=p.substr((f+"").length),n=ii.lastIndex-g.length,g||(g=g||Rt.units[t]||_,n===s.length&&(s+=g,r.e+=g)),_!==g&&(v=bs(e,t,u,g)||0),r._pt={_next:r._pt,p:M||h===1?M:",",s:v,c:f-v,m:S&&S<4||t==="zIndex"?Math.round:0});r.c=n<s.length?s.substring(n,s.length):""}else r.r=t==="display"&&s==="none"?Dl:Il;return $n.test(s)&&(r.e=0),this._pt=r,r},Wr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Xd=function(e){var t=e.split(" "),i=t[0],s=t[1]||"50%";return(i==="top"||i==="bottom"||s==="left"||s==="right")&&(e=i,i=s,s=e),t[0]=Wr[i]||i,t[1]=Wr[s]||s,t.join(" ")},Yd=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,s=i.style,a=t.u,o=i._gsap,r,n,h;if(a==="all"||a===!0)s.cssText="",n=1;else for(a=a.split(","),h=a.length;--h>-1;)r=a[h],hs[r]&&(n=1,r=r==="transformOrigin"?yt:Ge),Cs(i,r);n&&(Cs(i,Ge),o&&(o.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Ui(i,1),o.uncache=1,Ol(s)))}},La={clearProps:function(e,t,i,s,a){if(a.data!=="isFromStart"){var o=e._pt=new Mt(e._pt,t,i,0,0,Yd);return o.u=s,o.pr=-10,o.tween=a,e._props.push(i),1}}},Fi=[1,0,0,1,0,0],zl={},Gl=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Vr=function(e){var t=_t(e,Ge);return Gl(t)?Fi:t.substr(7).match(Qn).map(Xe)},sr=function(e,t){var i=e._gsap||Us(e),s=e.style,a=Vr(e),o,r,n,h;return i.svg&&e.getAttribute("transform")?(n=e.transform.baseVal.consolidate().matrix,a=[n.a,n.b,n.c,n.d,n.e,n.f],a.join(",")==="1,0,0,1,0,0"?Fi:a):(a===Fi&&!e.offsetParent&&e!==ri&&!i.svg&&(n=s.display,s.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,r=e.nextElementSibling,ri.appendChild(e)),a=Vr(e),n?s.display=n:Cs(e,"display"),h&&(r?o.insertBefore(e,r):o?o.appendChild(e):ri.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},No=function(e,t,i,s,a,o){var r=e._gsap,n=a||sr(e,!0),h=r.xOrigin||0,l=r.yOrigin||0,c=r.xOffset||0,d=r.yOffset||0,v=n[0],S=n[1],u=n[2],p=n[3],f=n[4],M=n[5],g=t.split(" "),_=parseFloat(g[0])||0,y=parseFloat(g[1])||0,x,C,b,w;i?n!==Fi&&(C=v*p-S*u)&&(b=_*(p/C)+y*(-u/C)+(u*M-p*f)/C,w=_*(-S/C)+y*(v/C)-(v*M-S*f)/C,_=b,y=w):(x=Ll(e),_=x.x+(~g[0].indexOf("%")?_/100*x.width:_),y=x.y+(~(g[1]||g[0]).indexOf("%")?y/100*x.height:y)),s||s!==!1&&r.smooth?(f=_-h,M=y-l,r.xOffset=c+(f*v+M*u)-f,r.yOffset=d+(f*S+M*p)-M):r.xOffset=r.yOffset=0,r.xOrigin=_,r.yOrigin=y,r.smooth=!!s,r.origin=t,r.originIsAbsolute=!!i,e.style[yt]="0px 0px",o&&(vs(o,r,"xOrigin",h,_),vs(o,r,"yOrigin",l,y),vs(o,r,"xOffset",c,r.xOffset),vs(o,r,"yOffset",d,r.yOffset)),e.setAttribute("data-svg-origin",_+" "+y)},Ui=function(e,t){var i=e._gsap||new Al(e);if("x"in i&&!t&&!i.uncache)return i;var s=e.style,a=i.scaleX<0,o="px",r="deg",n=getComputedStyle(e),h=_t(e,yt)||"0",l,c,d,v,S,u,p,f,M,g,_,y,x,C,b,w,R,D,I,k,T,N,H,L,U,F,j,se,ae,oe,E,A;return l=c=d=u=p=f=M=g=_=0,v=S=1,i.svg=!!(e.getCTM&&Hl(e)),n.translate&&((n.translate!=="none"||n.scale!=="none"||n.rotate!=="none")&&(s[Ge]=(n.translate!=="none"?"translate3d("+(n.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(n.rotate!=="none"?"rotate("+n.rotate+") ":"")+(n.scale!=="none"?"scale("+n.scale.split(" ").join(",")+") ":"")+(n[Ge]!=="none"?n[Ge]:"")),s.scale=s.rotate=s.translate="none"),C=sr(e,i.svg),i.svg&&(i.uncache?(U=e.getBBox(),h=i.xOrigin-U.x+"px "+(i.yOrigin-U.y)+"px",L=""):L=!t&&e.getAttribute("data-svg-origin"),No(e,L||h,!!L||i.originIsAbsolute,i.smooth!==!1,C)),y=i.xOrigin||0,x=i.yOrigin||0,C!==Fi&&(D=C[0],I=C[1],k=C[2],T=C[3],l=N=C[4],c=H=C[5],C.length===6?(v=Math.sqrt(D*D+I*I),S=Math.sqrt(T*T+k*k),u=D||I?Qs(I,D)*zs:0,M=k||T?Qs(k,T)*zs+u:0,M&&(S*=Math.abs(Math.cos(M*ni))),i.svg&&(l-=y-(y*D+x*k),c-=x-(y*I+x*T))):(A=C[6],oe=C[7],j=C[8],se=C[9],ae=C[10],E=C[11],l=C[12],c=C[13],d=C[14],b=Qs(A,ae),p=b*zs,b&&(w=Math.cos(-b),R=Math.sin(-b),L=N*w+j*R,U=H*w+se*R,F=A*w+ae*R,j=N*-R+j*w,se=H*-R+se*w,ae=A*-R+ae*w,E=oe*-R+E*w,N=L,H=U,A=F),b=Qs(-k,ae),f=b*zs,b&&(w=Math.cos(-b),R=Math.sin(-b),L=D*w-j*R,U=I*w-se*R,F=k*w-ae*R,E=T*R+E*w,D=L,I=U,k=F),b=Qs(I,D),u=b*zs,b&&(w=Math.cos(b),R=Math.sin(b),L=D*w+I*R,U=N*w+H*R,I=I*w-D*R,H=H*w-N*R,D=L,N=U),p&&Math.abs(p)+Math.abs(u)>359.9&&(p=u=0,f=180-f),v=Xe(Math.sqrt(D*D+I*I+k*k)),S=Xe(Math.sqrt(H*H+A*A)),b=Qs(N,H),M=Math.abs(b)>2e-4?b*zs:0,_=E?1/(E<0?-E:E):0),i.svg&&(L=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Gl(_t(e,Ge)),L&&e.setAttribute("transform",L))),Math.abs(M)>90&&Math.abs(M)<270&&(a?(v*=-1,M+=u<=0?180:-180,u+=u<=0?180:-180):(S*=-1,M+=M<=0?180:-180)),t=t||i.uncache,i.x=l-((i.xPercent=l&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=c-((i.yPercent=c&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Xe(v),i.scaleY=Xe(S),i.rotation=Xe(u)+r,i.rotationX=Xe(p)+r,i.rotationY=Xe(f)+r,i.skewX=M+r,i.skewY=g+r,i.transformPerspective=_+o,(i.zOrigin=parseFloat(h.split(" ")[2])||!t&&i.zOrigin||0)&&(s[yt]=Ha(h)),i.xOffset=i.yOffset=0,i.force3D=Rt.force3D,i.renderTransform=i.svg?Zd:Bl?Fl:qd,i.uncache=0,i},Ha=function(e){return(e=e.split(" "))[0]+" "+e[1]},lo=function(e,t,i){var s=ht(t);return Xe(parseFloat(t)+parseFloat(bs(e,"x",i+"px",s)))+s},qd=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Fl(e,t)},Ps="0deg",Mi="0px",Ts=") ",Fl=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,o=i.x,r=i.y,n=i.z,h=i.rotation,l=i.rotationY,c=i.rotationX,d=i.skewX,v=i.skewY,S=i.scaleX,u=i.scaleY,p=i.transformPerspective,f=i.force3D,M=i.target,g=i.zOrigin,_="",y=f==="auto"&&e&&e!==1||f===!0;if(g&&(c!==Ps||l!==Ps)){var x=parseFloat(l)*ni,C=Math.sin(x),b=Math.cos(x),w;x=parseFloat(c)*ni,w=Math.cos(x),o=lo(M,o,C*w*-g),r=lo(M,r,-Math.sin(x)*-g),n=lo(M,n,b*w*-g+g)}p!==Mi&&(_+="perspective("+p+Ts),(s||a)&&(_+="translate("+s+"%, "+a+"%) "),(y||o!==Mi||r!==Mi||n!==Mi)&&(_+=n!==Mi||y?"translate3d("+o+", "+r+", "+n+") ":"translate("+o+", "+r+Ts),h!==Ps&&(_+="rotate("+h+Ts),l!==Ps&&(_+="rotateY("+l+Ts),c!==Ps&&(_+="rotateX("+c+Ts),(d!==Ps||v!==Ps)&&(_+="skew("+d+", "+v+Ts),(S!==1||u!==1)&&(_+="scale("+S+", "+u+Ts),M.style[Ge]=_||"translate(0, 0)"},Zd=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,o=i.x,r=i.y,n=i.rotation,h=i.skewX,l=i.skewY,c=i.scaleX,d=i.scaleY,v=i.target,S=i.xOrigin,u=i.yOrigin,p=i.xOffset,f=i.yOffset,M=i.forceCSS,g=parseFloat(o),_=parseFloat(r),y,x,C,b,w;n=parseFloat(n),h=parseFloat(h),l=parseFloat(l),l&&(l=parseFloat(l),h+=l,n+=l),n||h?(n*=ni,h*=ni,y=Math.cos(n)*c,x=Math.sin(n)*c,C=Math.sin(n-h)*-d,b=Math.cos(n-h)*d,h&&(l*=ni,w=Math.tan(h-l),w=Math.sqrt(1+w*w),C*=w,b*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),y*=w,x*=w)),y=Xe(y),x=Xe(x),C=Xe(C),b=Xe(b)):(y=c,b=d,x=C=0),(g&&!~(o+"").indexOf("px")||_&&!~(r+"").indexOf("px"))&&(g=bs(v,"x",o,"px"),_=bs(v,"y",r,"px")),(S||u||p||f)&&(g=Xe(g+S-(S*y+u*C)+p),_=Xe(_+u-(S*x+u*b)+f)),(s||a)&&(w=v.getBBox(),g=Xe(g+s/100*w.width),_=Xe(_+a/100*w.height)),w="matrix("+y+","+x+","+C+","+b+","+g+","+_+")",v.setAttribute("transform",w),M&&(v.style[Ge]=w)},Kd=function(e,t,i,s,a){var o=360,r=ot(a),n=parseFloat(a)*(r&&~a.indexOf("rad")?zs:1),h=n-s,l=s+h+"deg",c,d;return r&&(c=a.split("_")[1],c==="short"&&(h%=o,h!==h%(o/2)&&(h+=h<0?o:-o)),c==="cw"&&h<0?h=(h+o*Hr)%o-~~(h/o)*o:c==="ccw"&&h>0&&(h=(h-o*Hr)%o-~~(h/o)*o)),e._pt=d=new Mt(e._pt,t,i,s,h,kd),d.e=l,d.u="deg",e._props.push(i),d},Xr=function(e,t){for(var i in t)e[i]=t[i];return e},jd=function(e,t,i){var s=Xr({},i._gsap),a="perspective,force3D,transformOrigin,svgOrigin",o=i.style,r,n,h,l,c,d,v,S;s.svg?(h=i.getAttribute("transform"),i.setAttribute("transform",""),o[Ge]=t,r=Ui(i,1),Cs(i,Ge),i.setAttribute("transform",h)):(h=getComputedStyle(i)[Ge],o[Ge]=t,r=Ui(i,1),o[Ge]=h);for(n in hs)h=s[n],l=r[n],h!==l&&a.indexOf(n)<0&&(v=ht(h),S=ht(l),c=v!==S?bs(i,n,h,S):parseFloat(h),d=parseFloat(l),e._pt=new Mt(e._pt,r,n,c,d-c,Io),e._pt.u=S||0,e._props.push(n));Xr(r,s)};St("padding,margin,Width,Radius",function(m,e){var t="Top",i="Right",s="Bottom",a="Left",o=(e<3?[t,i,s,a]:[t+a,t+i,s+i,s+a]).map(function(r){return e<2?m+r:"border"+r+m});La[e>1?"border"+m:m]=function(r,n,h,l,c){var d,v;if(arguments.length<4)return d=o.map(function(S){return rs(r,S,h)}),v=d.join(" "),v.split(d[0]).length===5?d[0]:v;d=(l+"").split(" "),v={},o.forEach(function(S,u){return v[S]=d[u]=d[u]||d[(u-1)/2|0]}),r.init(n,v,c)}});var Ul={name:"css",register:Oo,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,s,a){var o=this._props,r=e.style,n=i.vars.startAt,h,l,c,d,v,S,u,p,f,M,g,_,y,x,C,b,w;Jo||Oo(),this.styles=this.styles||Nl(e),b=this.styles.props,this.tween=i;for(u in t)if(u!=="autoRound"&&(l=t[u],!(bt[u]&&xl(u,t,i,s,e,a)))){if(v=typeof l,S=La[u],v==="function"&&(l=l.call(i,s,e,a),v=typeof l),v==="string"&&~l.indexOf("random(")&&(l=Li(l)),S)S(this,e,u,l,i)&&(C=1);else if(u.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(u)+"").trim(),l+="",ys.lastIndex=0,ys.test(h)||(p=ht(h),f=ht(l),f?p!==f&&(h=bs(e,u,h,f)+f):p&&(l+=p)),this.add(r,"setProperty",h,l,s,a,0,0,u),o.push(u),b.push(u,0,r[u]);else if(v!=="undefined"){if(n&&u in n?(h=typeof n[u]=="function"?n[u].call(i,s,e,a):n[u],ot(h)&&~h.indexOf("random(")&&(h=Li(h)),ht(h+"")||h==="auto"||(h+=Rt.units[u]||ht(rs(e,u))||""),(h+"").charAt(1)==="="&&(h=rs(e,u))):h=rs(e,u),d=parseFloat(h),M=v==="string"&&l.charAt(1)==="="&&l.substr(0,2),M&&(l=l.substr(2)),c=parseFloat(l),u in Qt&&(u==="autoAlpha"&&(d===1&&rs(e,"visibility")==="hidden"&&c&&(d=0),b.push("visibility",0,r.visibility),vs(this,r,"visibility",d?"inherit":"hidden",c?"inherit":"hidden",!c)),u!=="scale"&&u!=="transform"&&(u=Qt[u],~u.indexOf(",")&&(u=u.split(",")[0]))),g=u in hs,g){if(this.styles.save(u),w=l,v==="string"&&l.substring(0,6)==="var(--"){if(l=_t(e,l.substring(4,l.indexOf(")"))),l.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=l,l=_t(e,"perspective"),R?e.style.perspective=R:Cs(e,"perspective")}c=parseFloat(l)}if(_||(y=e._gsap,y.renderTransform&&!t.parseTransform||Ui(e,t.parseTransform),x=t.smoothOrigin!==!1&&y.smooth,_=this._pt=new Mt(this._pt,r,Ge,0,1,y.renderTransform,y,0,-1),_.dep=1),u==="scale")this._pt=new Mt(this._pt,y,"scaleY",y.scaleY,(M?oi(y.scaleY,M+c):c)-y.scaleY||0,Io),this._pt.u=0,o.push("scaleY",u),u+="X";else if(u==="transformOrigin"){b.push(yt,0,r[yt]),l=Xd(l),y.svg?No(e,l,0,x,0,this):(f=parseFloat(l.split(" ")[2])||0,f!==y.zOrigin&&vs(this,y,"zOrigin",y.zOrigin,f),vs(this,r,u,Ha(h),Ha(l)));continue}else if(u==="svgOrigin"){No(e,l,1,x,0,this);continue}else if(u in zl){Kd(this,y,u,d,M?oi(d,M+l):l);continue}else if(u==="smoothOrigin"){vs(this,y,"smooth",y.smooth,l);continue}else if(u==="force3D"){y[u]=l;continue}else if(u==="transform"){jd(this,l,e);continue}}else u in r||(u=pi(u)||u);if(g||(c||c===0)&&(d||d===0)&&!Ed.test(l)&&u in r)p=(h+"").substr((d+"").length),c||(c=0),f=ht(l)||(u in Rt.units?Rt.units[u]:p),p!==f&&(d=bs(e,u,h,f)),this._pt=new Mt(this._pt,g?y:r,u,d,(M?oi(d,M+c):c)-d,!g&&(f==="px"||u==="zIndex")&&t.autoRound!==!1?Od:Io),this._pt.u=f||0,g&&w!==l?(this._pt.b=h,this._pt.e=w,this._pt.r=Dd):p!==f&&f!=="%"&&(this._pt.b=h,this._pt.r=Id);else if(u in r)Vd.call(this,e,u,h,M?M+l:l);else if(u in e)this.add(e,u,h||e[u],M?M+l:l,s,a);else if(u!=="parseTransform"){Wo(u,l);continue}g||(u in r?b.push(u,0,r[u]):typeof e[u]=="function"?b.push(u,2,e[u]()):b.push(u,1,h||e[u])),o.push(u)}}C&&El(this)},render:function(e,t){if(t.tween._time||!er())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:rs,aliases:Qt,getSetter:function(e,t,i){var s=Qt[t];return s&&s.indexOf(",")<0&&(t=s),t in hs&&t!==yt&&(e._gsap.x||rs(e,"x"))?i&&Lr===i?t==="scale"?Hd:Ld:(Lr=i||{})&&(t==="scale"?zd:Gd):e.style&&!Go(e.style[t])?Nd:~t.indexOf("-")?Bd:Qo(e,t)},core:{_removeProperty:Cs,_getMatrix:sr}};wt.utils.checkPrefix=pi;wt.core.getStyleSaver=Nl;(function(m,e,t,i){var s=St(m+","+e+","+t,function(a){hs[a]=1});St(e,function(a){Rt.units[a]="deg",zl[a]=1}),Qt[s[13]]=m+","+e,St(i,function(a){var o=a.split(":");Qt[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");St("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(m){Rt.units[m]="px"});wt.registerPlugin(Ul);var Ra=wt.registerPlugin(Ul)||wt;Ra.core.Tween;const Qd={targetX:0,targetZ:9.8,aimAngleRad:Math.PI*.5,targetDist:9.8,usedCursorAim:!1};function $d(m,e={...Qd}){const{castSource:t,autoGyro:i,isHeliosPrologue:s,hasCursorWorld:a,cursorWorldX:o,cursorWorldZ:r,beaconAngleRad:n,beaconAimDistance:h,enemies:l,projectiles:c}=m;if(!i&&!s&&t==="HOTKEY"){const M=a?o:Math.cos(n)*Math.max(4.5,h),g=a?r:Math.sin(n)*Math.max(4.5,h),_=Math.hypot(M,g);if(_>=it.MIN_CURSOR_AIM_DIST){const y=Math.min(it.MAX_CURSOR_AIM_DIST,_),x=y/_;return e.targetX=M*x,e.targetZ=g*x,e.targetDist=y,e.aimAngleRad=Math.atan2(e.targetZ,e.targetX),e.usedCursorAim=!0,e}}let d=-1/0,v=0,S=0,u=!1;const p=5.5*5.5;for(let M=0;M<l.length;M++){const g=l[M];if(g.hp<=0||g.emergenceTimer>0)continue;const _=Math.hypot(g.x,g.z);if(_>25.5)continue;let y=g.isBoss?9.5:g.isAbyssalPylon?4.2:g.role==="ARTILLERY"||g.role==="SUPPORT"?5.8:g.isElite?5:2.2;if(y+=Math.max(0,(21-_)*.24),_>.2){const w=Math.abs(Yn(Math.atan2(g.z,g.x)-n));y+=Math.max(0,1.4*(1-w/Math.PI))}let x=g.x*1.5,C=g.z*1.5,b=1.5;for(let w=0;w<l.length;w++){if(w===M)continue;const R=l[w];if(R.hp<=0||R.emergenceTimer>0)continue;const D=R.x-g.x,I=R.z-g.z;if(D*D+I*I<=p){const T=R.isBoss?2.4:R.isElite?1.6:1;y+=1.85*T,x+=R.x*T,C+=R.z*T,b+=T}}y>d&&(d=y,v=x/b,S=C/b,u=!0)}if(!u&&c){let M=1/0;for(let g=0;g<c.length;g++){const _=c[g];if(_.isPlayerOwned)continue;const y=Math.hypot(_.x,_.z);y>=1.5&&y<=21&&y<M&&(M=y,v=_.x,S=_.z,u=!0)}}if(u){const M=Math.hypot(v,S);if(M>.25){const g=Math.min(it.MAX_CURSOR_AIM_DIST,Math.max(2.6,M)),_=g/M;return e.targetX=v*_,e.targetZ=S*_,e.targetDist=g,e.aimAngleRad=Math.atan2(e.targetZ,e.targetX),e.usedCursorAim=!1,e}}const f=it.DEFAULT_FALLBACK_AIM_DIST;return e.targetX=Math.cos(n)*f,e.targetZ=Math.sin(n)*f,e.targetDist=f,e.aimAngleRad=n,e.usedCursorAim=!1,e}function Yr(m,e,t,i,s,a,o=it.TSUNAMI_CONE_HALF_ANGLE_RAD){const r=Math.hypot(m,e),n=1.65,h=r>.05?Math.atan2(e,m):a,l=Math.abs(Yn(h-a))<=o,c=l?Math.max(i,s):i,d=t>=1?c+.35:n+(c-n)*t;return{hit:r<=d,inDirectionalBreakerCone:l}}const Es={x:0,z:0},yi=Array.from({length:32},()=>({key:"",mod:null,x:0,z:0,distFromBeacon:0,angleFromBeacon:0,coolAndReady:!1}));function $s(m,e,t,i,s,a){const o=Math.cos(s),r=Math.sin(s),n=m-t,h=e-i,l=n*o+h*r;return l<=.25||l>a?1/0:Math.max(0,n*n+h*h-l*l)}function qr(m,e){e.length=0;const t=Math.max(0,Math.min(3,(m.level??1)-1)),i=Wt[m.type]?.splitAnglesDegByLevel[t];if(!i||i.length===0)return e.push(m.rotationRad),1;for(let s=0;s<i.length;s++)e.push(m.rotationRad+i[s]*Math.PI/180);return e.length}const Zr=[],Kr=[];function Jd(m,e={angleRad:null,lockedEnemyId:null,routedViaPrismKey:null,interceptingProjectile:!1}){const{enemies:t,projectiles:i,geysers:s,modulesMap:a,islandsMap:o}=m;if(i&&i.length>0){let u=-1/0,p=0,f=!1;for(let M=0;M<i.length;M++){const g=i[M];if(g.isPlayerOwned)continue;const _=Math.hypot(g.x,g.z),y=g.kind==="BOSS_METEOR"||g.kind==="SPECTRAL_FIRESHIP"?15.5:g.kind==="ABYSSAL_TORPEDO"?14:11.2;if(_<1.2||_>y)continue;const C=(g.kind==="BOSS_METEOR"?24:g.kind==="SPECTRAL_FIRESHIP"?20:g.kind==="ABYSSAL_TORPEDO"?18:13)-_+g.beamBurnTimer*12;C>u&&(u=C,p=Math.atan2(g.z,g.x),f=!0)}if(f)return e.angleRad=p,e.lockedEnemyId=m.lockedEnemyId,e.routedViaPrismKey=null,e.interceptingProjectile=!0,e}let r=null,n=1/0,h=1/0;const l=(u,p)=>{const f=u.isBoss?2.2:u.role==="ARTILLERY"||u.role==="SUPPORT"?2.4:u.isElite?1.35:0;return p-f};if(m.lockedEnemyId!==null)for(let u=0;u<t.length;u++){const p=t[u];if(p.id===m.lockedEnemyId){if(p.hp>0&&!p.isAbyssalPylon&&p.emergenceTimer<=0){r=p;const f=Math.hypot(p.x,p.z);n=l(p,f)}break}}let c=null,d=1/0;for(let u=0;u<t.length;u++){const p=t[u];if(p.hp<=0||p.isAbyssalPylon||p.emergenceTimer>0)continue;const f=Math.hypot(p.x,p.z);f<h&&(h=f);const M=l(p,f);M<d&&(d=M,c=p)}if(s&&h>7)for(let u=0;u<s.length;u++){const p=s[u];if(!p.active||p.detonated)continue;let f=0;for(let M=0;M<t.length;M++){const g=t[M];if(g.hp<=0||g.emergenceTimer>0)continue;const _=g.x-p.x,y=g.z-p.z;_*_+y*y<=7.2*7.2&&f++}if(f>=1)return e.angleRad=Math.atan2(p.z,p.x),e.lockedEnemyId=r?r.id:c?c.id:null,e.routedViaPrismKey=null,e.interceptingProjectile=!1,e}const v=r&&c&&d+1.35>=n?r:c;if(!v)return e.angleRad=null,e.lockedEnemyId=null,e.routedViaPrismKey=null,e.interceptingProjectile=!1,e;const S=Math.atan2(v.z,v.x);if(a&&a.size>0){let u=0;for(const[y,x]of a.entries()){if(u>=yi.length)break;if(o?.get(y)?.ruined)continue;de(x.q,x.r,Es);const b=Math.hypot(Es.x,Es.z);if(b<.8)continue;const w=(x.prismOverheatTimer??0)>0,R=(x.cocoonTimer??0)>0,D=Math.max(x.prismHeat01??0,(x.prismEnergizedSec??0)/Math.max(1,Ah.OVERHEAT_BASE_SEC));if(R&&h>6.8)return e.angleRad=Math.atan2(Es.z,Es.x),e.lockedEnemyId=v.id,e.routedViaPrismKey=y,e.interceptingProjectile=!1,e;const I=yi[u++];I.key=y,I.mod=x,I.x=Es.x,I.z=Es.z,I.distFromBeacon=b,I.angleFromBeacon=Math.atan2(I.z,I.x),I.coolAndReady=!w&&!R&&D<.86}const p=Pa.MODULE_HIT_RADIUS*Pa.MODULE_HIT_RADIUS,f=2.35*2.35;let M=null,g=S,_=-1/0;for(let y=0;y<u;y++){const x=yi[y];if(!x.coolAndReady)continue;let C=!1;for(let I=0;I<u;I++){if(I===y)continue;const k=yi[I];if(!(k.distFromBeacon>=x.distFromBeacon-.1)&&$s(k.x,k.z,0,0,x.angleFromBeacon,x.distFromBeacon)<=p){C=!0;break}}if(C)continue;let b=0,w=!1,R=0;const D=qr(x.mod,Zr);for(let I=0;I<D;I++){const k=Zr[I];let T=null,N=26;for(let H=0;H<u;H++){if(H===y)continue;const L=yi[H];if(!L.coolAndReady)continue;const U=L.x-x.x,F=L.z-x.z,j=Math.hypot(U,F);j<N&&$s(L.x,L.z,x.x,x.z,k,N)<=p&&(N=j,T=L)}$s(v.x,v.z,x.x,x.z,k,N)<=f&&(w=!0,b+=10+x.mod.level*2);for(let H=0;H<t.length;H++){const L=t[H];L.hp<=0||L.emergenceTimer>0||$s(L.x,L.z,x.x,x.z,k,N)<=f&&R++}if(T){const H=qr(T.mod,Kr);for(let L=0;L<H;L++){const U=Kr[L];$s(v.x,v.z,T.x,T.z,U,28)<=f&&(w=!0,b+=16+(x.mod.level+T.mod.level)*2);for(let F=0;F<t.length;F++){const j=t[F];j.hp<=0||j.emergenceTimer>0||$s(j.x,j.z,T.x,T.z,U,28)<=f&&R++}}}}if(w||R>=2&&h>5.8){const I=b+R*3.5;I>_&&(_=I,M=x.key,g=x.angleFromBeacon)}}if(M!==null)return e.angleRad=g,e.lockedEnemyId=v.id,e.routedViaPrismKey=M,e.interceptingProjectile=!1,e}return e.angleRad=S,e.lockedEnemyId=v.id,e.routedViaPrismKey=null,e.interceptingProjectile=!1,e}const Xt={DAY:{nightMix:0,eclipseMix:0,sunDirX:.62,sunDirY:.68,sunDirZ:.39,sunDistance:36,sunIntensity:2.38,sunColorHex:"#fff4d2",hemiSkyHex:"#7dd3fc",hemiGroundHex:"#06203a",hemiIntensity:1.18,beaconLightIntensity:2.35,beaconLightDistance:26,exposure:1.11,fogDensityMultiplier:.82,windGust:.18,cloudShadowStrength:.05,cloudDriftSpeed:.18,cottageWindowHdr:.42,combatDesaturation:0},SUNSET:{nightMix:.34,eclipseMix:0,sunDirX:.76,sunDirY:.38,sunDirZ:.52,sunDistance:40,sunIntensity:2.24,sunColorHex:"#fcd34d",hemiSkyHex:"#60a5fa",hemiGroundHex:"#071d38",hemiIntensity:1.12,beaconLightIntensity:3.25,beaconLightDistance:30,exposure:1.11,fogDensityMultiplier:.86,windGust:.34,cloudShadowStrength:.03,cloudDriftSpeed:.24,cottageWindowHdr:1.32,combatDesaturation:0},STORM_NIGHT:{nightMix:1,eclipseMix:0,sunDirX:.72,sunDirY:.4,sunDirZ:.56,sunDistance:36,sunIntensity:1.66,sunColorHex:"#e0f2fe",hemiSkyHex:"#67e8f9",hemiGroundHex:"#0c2746",hemiIntensity:1.32,beaconLightIntensity:4.55,beaconLightDistance:36,exposure:1.13,fogDensityMultiplier:.88,windGust:.74,cloudShadowStrength:0,cloudDriftSpeed:.42,cottageWindowHdr:1.54,combatDesaturation:0},BOSS_ECLIPSE:{nightMix:.94,eclipseMix:1,sunDirX:.72,sunDirY:.4,sunDirZ:.56,sunDistance:38,sunIntensity:1.46,sunColorHex:"#ffe4e6",hemiSkyHex:"#a855f7",hemiGroundHex:"#121633",hemiIntensity:1.16,beaconLightIntensity:4.3,beaconLightDistance:36,exposure:1.08,fogDensityMultiplier:.96,windGust:.96,cloudShadowStrength:0,cloudDriftSpeed:.58,cottageWindowHdr:1.36,combatDesaturation:0}};function kt(m,e,t,i){m.r=Ce(m.r,e.r,t,i),m.g=Ce(m.g,e.g,t,i),m.b=Ce(m.b,e.b,t,i)}function eu(m,e,t="STARRY_CALM"){return m==="NIGHT_SIEGE"||m==="SECOND_CHANCE_REVIVE"||m==="GAME_OVER"?e||t==="BLOOD_ECLIPSE"?"BOSS_ECLIPSE":"STORM_NIGHT":m==="OPTICS_SETUP"?"SUNSET":m==="COLD_OPEN"?"STORM_NIGHT":"DAY"}class tu{targetPhase="DAY";regionId="SUNLIT_SHALLOWS";actNumber=1;weather="STARRY_CALM";bossPhase2TintHex=null;reduceFlashes=!1;nightMix=0;eclipseMix=0;sunIntensity=Xt.DAY.sunIntensity;sunDistance=Xt.DAY.sunDistance;hemiIntensity=Xt.DAY.hemiIntensity;beaconIntensity=Xt.DAY.beaconLightIntensity;beaconDistance=Xt.DAY.beaconLightDistance;exposure=Xt.DAY.exposure;fogDensity=.0085;windGust=Xt.DAY.windGust;windAngleRad=.58;cloudShadowStrength=Xt.DAY.cloudShadowStrength;cottageWindowHdr=Xt.DAY.cottageWindowHdr;environmentDesaturation=0;cloudShadowOffset=new K(0,0);horizonLightningGlow=0;horizonLightningAzimuthRad=1.1;curSunDir=new te(.64,.68,.36).normalize();targetSunDir=new te;shadowForward=new te;shadowRight=new te;shadowUp=new te;shadowRefUp=new te;shadowAnchorScratch=new te;shadowSnappedTarget=new te;curSunCol=new G("#fef3c7");targetSunCol=new G;curHemiSkyCol=new G("#bae6fd");targetHemiSkyCol=new G;curHemiGroundCol=new G("#062038");targetHemiGroundCol=new G;curFogCol=new G("#05192e");targetFogCol=new G;curDayDeep=new G("#062c49");targetDayDeep=new G;curDayShallow=new G("#0ea5b7");targetDayShallow=new G;curNightDeep=new G("#030d1e");targetNightDeep=new G;curNightShallow=new G("#0b5e78");targetNightShallow=new G;curPlankton=new G("#22d3ee");targetPlankton=new G;curFoam=new G("#f0fdfa");targetFoam=new G;curAuroraPrimary=new G("#2dd4bf");targetAuroraPrimary=new G;curAuroraSecondary=new G("#818cf8");targetAuroraSecondary=new G;scratchTint=new G;snapshotOut;constructor(){this.snapshotOut={phase:this.targetPhase,regionId:this.regionId,actNumber:this.actNumber,nightMix:0,eclipseMix:0,fogDensity:this.fogDensity,windGust:this.windGust,windAngleRad:this.windAngleRad,horizonLightningGlow:0,horizonLightningAzimuthRad:this.horizonLightningAzimuthRad,cloudShadowOffset:this.cloudShadowOffset,cloudShadowStrength:this.cloudShadowStrength,cottageWindowHdrIntensity:this.cottageWindowHdr,environmentDesaturation:0,worldEvolution:lr.ACT_I.worldEvolution}}setPhase(e,t=!1){this.targetPhase=e,t&&this.snapToTargets()}getPhase(){return this.targetPhase}setRegion(e,t=!1){this.regionId=e,t&&this.snapToTargets()}getRegion(){return this.regionId}setWaveAndAct(e){const t=xh(Math.max(1,Math.floor(e)));this.actNumber=t.actNumber}setActNumber(e){this.actNumber=e}setWeather(e){this.weather=e}setBossPhase2SkyTint(e){this.bossPhase2TintHex=e}setReduceFlashes(e){this.reduceFlashes=e,this.reduceFlashes&&(this.horizonLightningGlow=0)}isReduceFlashesEnabled(){return this.reduceFlashes}getWorldEvolution(){const e=this.actNumber===1?"ACT_I":this.actNumber===2?"ACT_II":this.actNumber===3?"ACT_III":"ACT_IV";return lr[e].worldEvolution}computeTargetColorsAndScalars(){const e=Xt[this.targetPhase],i=(Ys[this.regionId]??Ys.SUNLIT_SHALLOWS).palette,s=hr[this.weather]??hr.STARRY_CALM,a=this.getWorldEvolution();this.targetDayDeep.set(i.dayDeepHex),this.targetDayShallow.set(i.dayShallowHex),this.targetNightDeep.set(i.nightDeepHex),this.targetNightShallow.set(i.nightShallowHex),this.targetPlankton.set(i.planktonHex),this.targetFoam.set(i.foamHex),e.combatDesaturation>0&&(this.regionId==="SUNLIT_SHALLOWS"?(this.scratchTint.set("#0b5e78"),this.targetNightShallow.lerp(this.scratchTint,Math.min(.45,e.combatDesaturation*1.8))):this.regionId==="FROSTFANG_FJORD"&&(this.scratchTint.set("#075985"),this.targetNightShallow.lerp(this.scratchTint,Math.min(.24,e.combatDesaturation*.95)))),a.distantHorizonBeaconsLit&&(this.scratchTint.set("#fde68a"),this.targetDayShallow.lerp(this.scratchTint,.12)),this.targetAuroraPrimary.set(i.auroraPrimaryHex),this.targetAuroraSecondary.set(i.auroraSecondaryHex),this.scratchTint.set(s.auroraPrimaryHex),this.targetAuroraPrimary.lerp(this.scratchTint,.42),this.scratchTint.set(s.auroraSecondaryHex),this.targetAuroraSecondary.lerp(this.scratchTint,.42),this.targetPhase==="BOSS_ECLIPSE"&&(this.scratchTint.set(this.bossPhase2TintHex??"#be123c"),this.targetAuroraPrimary.lerp(this.scratchTint,this.bossPhase2TintHex?.72:.48)),this.targetSunDir.set(e.sunDirX,e.sunDirY,e.sunDirZ).normalize(),this.targetSunCol.set(e.sunColorHex),this.regionId==="FROSTFANG_FJORD"?(this.scratchTint.set("#bae6fd"),this.targetSunCol.lerp(this.scratchTint,.22)):this.regionId==="OBSIDIAN_CALDERA"?(this.scratchTint.set("#fda4af"),this.targetSunCol.lerp(this.scratchTint,.26)):this.regionId==="ASTRAL_HORIZON"&&(this.scratchTint.set("#e9d5ff"),this.targetSunCol.lerp(this.scratchTint,.22)),this.bossPhase2TintHex&&this.targetPhase==="BOSS_ECLIPSE"&&(this.scratchTint.set(this.bossPhase2TintHex),this.targetSunCol.lerp(this.scratchTint,.45)),this.targetHemiSkyCol.set(e.hemiSkyHex),this.scratchTint.set(i.skyHorizonHex),this.targetHemiSkyCol.lerp(this.scratchTint,.28),this.targetHemiGroundCol.set(e.hemiGroundHex),this.scratchTint.set(i.nightDeepHex),this.targetHemiGroundCol.lerp(this.scratchTint,.4),this.targetFogCol.copy(this.targetDayDeep),this.scratchTint.set(i.skyZenithHex),this.targetFogCol.lerp(this.scratchTint,.38),this.scratchTint.copy(this.targetNightDeep).lerp(this.targetNightShallow,.14),this.targetFogCol.lerp(this.scratchTint,e.nightMix),this.targetPhase==="SUNSET"?(this.scratchTint.set(this.regionId==="OBSIDIAN_CALDERA"?"#1c0b1e":this.regionId==="ASTRAL_HORIZON"?"#120a2a":"#0a1f3d"),this.targetFogCol.lerp(this.scratchTint,.28)):this.targetPhase==="BOSS_ECLIPSE"&&(this.scratchTint.set("#12061e"),this.targetFogCol.lerp(this.scratchTint,.36));const r=(i.fogDensity+s.fogDensity)*.5*e.fogDensityMultiplier,n=this.weather==="MAGNETIC_TEMPEST"?.18:0,h=Math.min(1.25,e.windGust+n),l=this.regionId==="FROSTFANG_FJORD"?-.45:this.regionId==="OBSIDIAN_CALDERA"?1.15:.58;return{targetFogDensity:r,targetGust:h,targetWindAngle:l,profile:e}}snapToTargets(){const{targetFogDensity:e,targetGust:t,targetWindAngle:i,profile:s}=this.computeTargetColorsAndScalars();this.nightMix=s.nightMix,this.eclipseMix=s.eclipseMix,this.sunIntensity=s.sunIntensity,this.sunDistance=s.sunDistance,this.hemiIntensity=s.hemiIntensity,this.beaconIntensity=s.beaconLightIntensity,this.beaconDistance=s.beaconLightDistance,this.exposure=s.exposure,this.fogDensity=e,this.windGust=t,this.windAngleRad=i,this.cloudShadowStrength=s.cloudShadowStrength,this.cottageWindowHdr=s.cottageWindowHdr,this.environmentDesaturation=s.combatDesaturation,this.curSunDir.copy(this.targetSunDir),this.curSunCol.copy(this.targetSunCol),this.curHemiSkyCol.copy(this.targetHemiSkyCol),this.curHemiGroundCol.copy(this.targetHemiGroundCol),this.curFogCol.copy(this.targetFogCol),this.curDayDeep.copy(this.targetDayDeep),this.curDayShallow.copy(this.targetDayShallow),this.curNightDeep.copy(this.targetNightDeep),this.curNightShallow.copy(this.targetNightShallow),this.curPlankton.copy(this.targetPlankton),this.curFoam.copy(this.targetFoam),this.curAuroraPrimary.copy(this.targetAuroraPrimary),this.curAuroraSecondary.copy(this.targetAuroraSecondary)}stepHorizonLightning(e){this.horizonLightningGlow=0}update(e,t){const i=mi(e);this.stepHorizonLightning(i);const{targetFogDensity:s,targetGust:a,targetWindAngle:o,profile:r}=this.computeTargetColorsAndScalars(),n=2.15;this.nightMix=Ce(this.nightMix,r.nightMix,n,i),this.eclipseMix=Ce(this.eclipseMix,r.eclipseMix,n,i),this.sunIntensity=Ce(this.sunIntensity,r.sunIntensity,n,i),this.sunDistance=Ce(this.sunDistance,r.sunDistance,n,i),this.hemiIntensity=Ce(this.hemiIntensity,r.hemiIntensity,n,i),this.beaconIntensity=Ce(this.beaconIntensity,r.beaconLightIntensity,n,i),this.beaconDistance=Ce(this.beaconDistance,r.beaconLightDistance,n,i),this.exposure=Ce(this.exposure,r.exposure,n,i),this.fogDensity=Ce(this.fogDensity,s,n,i),this.windGust=Ce(this.windGust,a,2.6,i),this.windAngleRad=Ce(this.windAngleRad,o,1.5,i),this.cloudShadowStrength=Ce(this.cloudShadowStrength,r.cloudShadowStrength,n,i),this.cottageWindowHdr=Ce(this.cottageWindowHdr,r.cottageWindowHdr,2.8,i),this.environmentDesaturation=Ce(this.environmentDesaturation,r.combatDesaturation,n,i),this.curSunDir.x=Ce(this.curSunDir.x,this.targetSunDir.x,n,i),this.curSunDir.y=Ce(this.curSunDir.y,this.targetSunDir.y,n,i),this.curSunDir.z=Ce(this.curSunDir.z,this.targetSunDir.z,n,i),this.curSunDir.lengthSq()>1e-6?this.curSunDir.normalize():this.curSunDir.set(.64,.68,.36).normalize(),this.curSunDir.distanceToSquared(this.targetSunDir)<1e-6&&this.curSunDir.copy(this.targetSunDir),Math.abs(this.sunDistance-r.sunDistance)<.001&&(this.sunDistance=r.sunDistance),Math.abs(this.exposure-r.exposure)<1e-4&&(this.exposure=r.exposure),kt(this.curSunCol,this.targetSunCol,n,i),kt(this.curHemiSkyCol,this.targetHemiSkyCol,n,i),kt(this.curHemiGroundCol,this.targetHemiGroundCol,n,i),kt(this.curFogCol,this.targetFogCol,n,i),kt(this.curDayDeep,this.targetDayDeep,n,i),kt(this.curDayShallow,this.targetDayShallow,n,i),kt(this.curNightDeep,this.targetNightDeep,n,i),kt(this.curNightShallow,this.targetNightShallow,n,i),kt(this.curPlankton,this.targetPlankton,n,i),kt(this.curFoam,this.targetFoam,n,i),kt(this.curAuroraPrimary,this.targetAuroraPrimary,n,i),kt(this.curAuroraSecondary,this.targetAuroraSecondary,n,i);const h=r.cloudDriftSpeed*i;return this.cloudShadowOffset.x=(this.cloudShadowOffset.x+Math.cos(this.windAngleRad)*h)%1e3,this.cloudShadowOffset.y=(this.cloudShadowOffset.y+Math.sin(this.windAngleRad)*h)%1e3,t&&this.applyToScene(t),this.snapshotOut.phase=this.targetPhase,this.snapshotOut.regionId=this.regionId,this.snapshotOut.actNumber=this.actNumber,this.snapshotOut.nightMix=this.nightMix,this.snapshotOut.eclipseMix=this.eclipseMix,this.snapshotOut.fogDensity=this.fogDensity,this.snapshotOut.windGust=this.windGust,this.snapshotOut.windAngleRad=this.windAngleRad,this.snapshotOut.horizonLightningGlow=this.horizonLightningGlow,this.snapshotOut.horizonLightningAzimuthRad=this.horizonLightningAzimuthRad,this.snapshotOut.cloudShadowStrength=this.cloudShadowStrength,this.snapshotOut.cottageWindowHdrIntensity=this.cottageWindowHdr,this.snapshotOut.environmentDesaturation=this.environmentDesaturation,this.snapshotOut.worldEvolution=this.getWorldEvolution(),this.snapshotOut}applyToScene(e){if(e.sunLight){const t=e.sunLight;t.color.copy(this.curSunCol),t.intensity=this.sunIntensity,t.shadow.bias=-4e-4,t.shadow.normalBias=.035,this.shadowForward.copy(this.curSunDir),this.shadowForward.lengthSq()<=1e-6?this.shadowForward.set(.64,.68,.36).normalize():this.shadowForward.normalize();const i=1/512;this.shadowForward.set(Math.round(this.shadowForward.x/i)*i,Math.round(this.shadowForward.y/i)*i,Math.round(this.shadowForward.z/i)*i),this.shadowForward.lengthSq()<=1e-6&&this.shadowForward.set(.64,.68,.36),this.shadowForward.normalize(),Math.abs(this.shadowForward.y)>.98?this.shadowRefUp.set(0,0,1):this.shadowRefUp.set(0,1,0),this.shadowRight.crossVectors(this.shadowRefUp,this.shadowForward).normalize(),this.shadowUp.crossVectors(this.shadowForward,this.shadowRight).normalize();const s=t.shadow.camera,a=s.zoom>0?s.zoom:1,o=Math.max(.1,(s.right-s.left)/a),r=Math.max(.1,(s.top-s.bottom)/a),n=Math.max(1,t.shadow.mapSize.x||1024),h=Math.max(1,t.shadow.mapSize.y||1024),l=o/n,c=r/h;e.shadowFocusTarget?this.shadowAnchorScratch.set(Math.max(-28,Math.min(28,e.shadowFocusTarget.x)),0,Math.max(-28,Math.min(28,e.shadowFocusTarget.z))):this.shadowAnchorScratch.set(0,0,0);const d=Math.round(this.shadowAnchorScratch.dot(this.shadowRight)/l)*l,v=Math.round(this.shadowAnchorScratch.dot(this.shadowUp)/c)*c,S=Math.round(this.shadowAnchorScratch.dot(this.shadowForward)/l)*l,u=Math.round(this.sunDistance/l)*l;this.shadowSnappedTarget.set(0,0,0).addScaledVector(this.shadowRight,d).addScaledVector(this.shadowUp,v).addScaledVector(this.shadowForward,S),t.target.position.copy(this.shadowSnappedTarget),t.target.updateMatrixWorld(),t.position.copy(this.shadowSnappedTarget).addScaledVector(this.shadowForward,u)}e.hemiLight&&(e.hemiLight.color.copy(this.curHemiSkyCol),e.hemiLight.groundColor.copy(this.curHemiGroundCol),e.hemiLight.intensity=this.hemiIntensity),e.beaconPointLight&&(e.beaconPointLight.intensity=this.beaconIntensity,e.beaconPointLight.distance=this.beaconDistance),e.fog&&(e.fog.color.copy(this.curFogCol),e.fog.density=this.fogDensity),e.renderer&&(e.renderer.toneMappingExposure=this.exposure),e.oceanUniforms&&(e.oceanUniforms.uNightMix.value=this.nightMix,e.oceanUniforms.uSunDir.value.copy(this.curSunDir),e.oceanUniforms.uDayDeep.value.copy(this.curDayDeep),e.oceanUniforms.uDayShallow.value.copy(this.curDayShallow),e.oceanUniforms.uNightDeep.value.copy(this.curNightDeep),e.oceanUniforms.uNightShallow.value.copy(this.curNightShallow),e.oceanUniforms.uPlanktonColor.value.copy(this.curPlankton),e.oceanUniforms.uFoamColor.value.copy(this.curFoam)),e.skyUniforms&&(e.skyUniforms.uNightMix.value=this.nightMix,e.skyUniforms.uSunDir.value.copy(this.curSunDir),e.skyUniforms.uAuroraPrimary.value.copy(this.curAuroraPrimary),e.skyUniforms.uAuroraSecondary.value.copy(this.curAuroraSecondary)),e.windUniforms&&(e.windUniforms.uWindGust.value=this.windGust,e.windUniforms.uWindDir.value.set(Math.cos(this.windAngleRad),Math.sin(this.windAngleRad)))}}const It=96,su={FIRE_SOOT:{dark:[.055,.045,.048],glow:[1.95,.72,.14]},PLASMA_SOOT:{dark:[.06,.035,.09],glow:[1.55,.34,1.95]},FROST_MIST:{dark:[.16,.34,.48],glow:[.58,1.48,1.95]},DAWN_STORM:{dark:[.06,.075,.12],glow:[2.15,1.48,.42]},STEAM_GEYSER:{dark:[.14,.16,.2],glow:[1.45,.86,.48]}},jr=new te,Qr=new Wi,$r=new Wi,Jr=new te,en=new Y,iu=new te(0,0,1);class au{mesh;geometry;material;stateArr=new Float32Array(It*4);darkArr=new Float32Array(It*3);glowArr=new Float32Array(It*3);stateAttr;darkAttr;glowAttr;slots=[];nextSlot=0;activeCount=0;peakCount=0;unregisterTelemetry;constructor(){this.geometry=new et(1,1),this.stateAttr=new xe(this.stateArr,4),this.stateAttr.setUsage(ie),this.darkAttr=new xe(this.darkArr,3),this.darkAttr.setUsage(ie),this.glowAttr=new xe(this.glowArr,3),this.glowAttr.setUsage(ie),this.geometry.setAttribute("aPlumeState",this.stateAttr),this.geometry.setAttribute("aDarkColor",this.darkAttr),this.geometry.setAttribute("aGlowColor",this.glowAttr),this.material=new Se({uniforms:{uTime:{value:0}},vertexShader:`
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
          #ifdef FAST_MOBILE_SMOKE
          for (int i = 0; i < 2; i++) {
          #else
          for (int i = 0; i < 3; i++) {
          #endif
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
          #ifdef FAST_MOBILE_SMOKE
          float cloud = fbm3(np + vec2(uTime * 0.35, -uTime * 0.25));
          float warp = cloud;
          #else
          float warp = fbm3(np + vec2(uTime * 0.35, -uTime * 0.25));
          float cloud = fbm3(np * 1.35 + vec2(warp * 1.35, -warp * 0.95));
          #endif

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
      `,transparent:!0,depthWrite:!1,blending:ns}),this.mesh=new J(this.geometry,this.material,It),this.mesh.name="BlackbodySmokePool",this.mesh.instanceMatrix.setUsage(ie),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0,this.mesh.visible=!1;for(let e=0;e<It;e++)this.slots.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,startScale:1,endScale:3,ageSec:0,durationSec:1.2,initialHeat:.9,maxOpacity:.7,drag:1.8,spinSpeed:.6,spinAngle:0,seed:e*3.17,darkR:.05,darkG:.04,darkB:.05,glowR:1.9,glowG:.7,glowB:.15});this.unregisterTelemetry=Vi({name:"vfx_blackbody_smoke",getStats:()=>({name:"vfx_blackbody_smoke",activeCount:this.activeCount,freeCount:Math.max(0,It-this.activeCount),capacity:It,peakActive:this.peakCount,expansionCount:0})})}spawnPlume(e){let t=this.slots[this.nextSlot%It];for(let s=0;s<It;s++)if(!this.slots[s].active){t=this.slots[s];break}this.nextSlot=(this.nextSlot+1)%It;const i=su[e.style??"FIRE_SOOT"];t.active=!0,t.x=e.x,t.y=e.y,t.z=e.z,t.vx=e.vx??0,t.vy=e.vy??.65,t.vz=e.vz??0,t.startScale=e.startScale??1.1,t.endScale=e.endScale??3.2,t.ageSec=0,t.durationSec=Math.max(.25,e.durationSec??1.25),t.initialHeat=e.initialHeat??.92,t.maxOpacity=e.maxOpacity??.72,t.drag=e.drag??1.75,t.spinAngle=this.nextSlot*1.91%(Math.PI*2),t.spinSpeed=(this.nextSlot%2===0?1:-1)*(.35+this.nextSlot%5*.14),t.seed=(this.nextSlot*7.31+Math.abs(e.x*2.1+e.z))%97,t.darkR=i.dark[0],t.darkG=i.dark[1],t.darkB=i.dark[2],t.glowR=i.glow[0],t.glowG=i.glow[1],t.glowB=i.glow[2]}spawnRingBurst(e,t,i,s,a,o,r,n){const h=Math.max(1,Math.min(20,s));for(let l=0;l<h;l++){const c=l/h*Math.PI*2+l%3*.19,d=Math.cos(c),v=Math.sin(c),S=a*(.78+l*7%5*.11),u=o*(.76+l*11%7*.08);this.spawnPlume({x:e+d*S,y:t+l*5%4*.22,z:i+v*S,vx:d*u,vy:(n?.upwardSpeed??1.15)*(.75+l*3%5*.12),vz:v*u,startScale:(n?.startScale??1.45)*(.85+l%3*.14),endScale:(n?.endScale??4.2)*(.85+(l+1)%3*.14),durationSec:(n?.durationSec??1.35)*(.88+l%4*.09),initialHeat:n?.initialHeat??1,maxOpacity:n?.maxOpacity??.74,style:r})}}update(e,t,i){this.material.uniforms.uTime.value=t;let s=0;for(let a=0;a<It;a++){const o=this.slots[a];if(!o.active)continue;if(o.ageSec+=e,o.ageSec>=o.durationSec){o.active=!1;continue}const r=Math.exp(-o.drag*e);o.vx*=r,o.vz*=r,o.vy*=Math.exp(-o.drag*.45*e),o.x+=o.vx*e,o.y=Math.max(.28,o.y+o.vy*e),o.z+=o.vz*e,o.spinAngle+=o.spinSpeed*e;const n=o.ageSec/o.durationSec,h=1-Math.pow(1-n,2.2),l=o.startScale+(o.endScale-o.startScale)*h,c=o.initialHeat*Math.pow(1-n,2.15);jr.set(o.x,o.y,o.z),$r.setFromAxisAngle(iu,o.spinAngle),Qr.copy(i.quaternion).multiply($r),Jr.set(l,l,l),en.compose(jr,Qr,Jr),this.mesh.setMatrixAt(s,en);const d=s*4;this.stateArr[d]=n,this.stateArr[d+1]=c,this.stateArr[d+2]=o.maxOpacity,this.stateArr[d+3]=o.seed;const v=s*3;this.darkArr[v]=o.darkR,this.darkArr[v+1]=o.darkG,this.darkArr[v+2]=o.darkB,this.glowArr[v]=o.glowR,this.glowArr[v+1]=o.glowG,this.glowArr[v+2]=o.glowB,s++}this.activeCount=s,s>this.peakCount&&(this.peakCount=s),this.mesh.count=s,this.mesh.visible=s>0,s>0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.stateAttr.needsUpdate=!0,this.darkAttr.needsUpdate=!0,this.glowAttr.needsUpdate=!0)}clearAll(){for(let e=0;e<It;e++)this.slots[e].active=!1;this.activeCount=0,this.mesh.count=0,this.mesh.visible=!1}getWarmupMaterials(){return[this.material]}setFastMobileMode(e){if(!!this.material.defines?.FAST_MOBILE_SMOKE!==e){if(e)this.material.defines={...this.material.defines,FAST_MOBILE_SMOKE:1};else if(this.material.defines){const i={...this.material.defines};delete i.FAST_MOBILE_SMOKE,this.material.defines=i}this.material.needsUpdate=!0}}dispose(){this.unregisterTelemetry(),this.geometry.dispose(),this.material.dispose()}}const ss=36,ct=18,Wl=3,pt=6,ou=ct+Wl*pt,ru=2,nu=4,Vl=6,ir=ss*ou*ru,sa=ir*nu,lu=ir*Vl,ia=new G,lt=new te,Nt=new te,gs=new te,Xl=new te(0,1,0),Yl=new te(1,0,0),aa=new Float32Array(ct+1),oa=new Float32Array(ct+1),ra=new Float32Array(ct+1),ho=new Float32Array(ct+1),tn=new Float32Array(ct+1),sn=new Float32Array(ct+1),an=new Float32Array(ct+1),on=new Float32Array(ct+1),rn=new Float32Array(ct+1),nn=new Float32Array(ct+1),na=new Float32Array(pt+1),la=new Float32Array(pt+1),ha=new Float32Array(pt+1),ca=new Float32Array(pt+1),ln=new Float32Array(pt+1),hn=new Float32Array(pt+1),cn=new Float32Array(pt+1),dn=new Float32Array(pt+1),un=new Float32Array(pt+1),pn=new Float32Array(pt+1);function ts(m){const e=Math.sin(m*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function mn(m,e,t,i,s,a,o,r,n,h){for(let l=0;l<=m;l++){const c=l>0?l-1:0,d=l<m?l+1:m;lt.set(e[d]-e[c],t[d]-t[c],i[d]-i[c]);const v=lt.length();v<1e-5?lt.set(1,0,0):lt.multiplyScalar(1/v);const S=Math.abs(lt.y)>.92?Yl:Xl;Nt.crossVectors(lt,S).normalize(),gs.crossVectors(Nt,lt).normalize(),s[l]=Nt.x,a[l]=Nt.y,o[l]=Nt.z,r[l]=gs.x,n[l]=gs.y,h[l]=gs.z}}class hu{mesh;geometry;material;posArr;uvArr;colArr;alphaArr;posAttr;uvAttr;colAttr;alphaAttr;slots=[];nextSlot=0;activeCount=0;peakCount=0;unregisterTelemetry;constructor(){this.posArr=new Float32Array(sa*3),this.uvArr=new Float32Array(sa*2),this.colArr=new Float32Array(sa*3),this.alphaArr=new Float32Array(sa);const e=new Uint32Array(lu);for(let t=0;t<ir;t++){const i=t*4,s=t*6;e[s]=i,e[s+1]=i+1,e[s+2]=i+2,e[s+3]=i+1,e[s+4]=i+3,e[s+5]=i+2,this.uvArr[i*2]=0,this.uvArr[i*2+1]=0,this.uvArr[(i+1)*2]=1,this.uvArr[(i+1)*2+1]=0,this.uvArr[(i+2)*2]=0,this.uvArr[(i+2)*2+1]=1,this.uvArr[(i+3)*2]=1,this.uvArr[(i+3)*2+1]=1}this.geometry=new qs,this.posAttr=new je(this.posArr,3),this.posAttr.setUsage(ie),this.uvAttr=new je(this.uvArr,2),this.uvAttr.setUsage(ie),this.colAttr=new je(this.colArr,3),this.colAttr.setUsage(ie),this.alphaAttr=new je(this.alphaArr,1),this.alphaAttr.setUsage(ie),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",this.uvAttr),this.geometry.setAttribute("aColor",this.colAttr),this.geometry.setAttribute("aAlpha",this.alphaAttr),this.geometry.setIndex(new je(e,1)),this.geometry.setDrawRange(0,0),this.material=new Se({uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,side:Te,blending:Ie}),this.mesh=new le(this.geometry,this.material),this.mesh.name="BranchingLightningPool",this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.visible=!1;for(let t=0;t<ss;t++)this.slots.push({active:!1,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,r:.25,g:.95,b:.78,ageSec:0,durationSec:.26,width:.32,jitter:.72,forks:2,seed:t*17.3+1.1});this.unregisterTelemetry=Vi({name:"vfx_branching_lightning",getStats:()=>({name:"vfx_branching_lightning",activeCount:this.activeCount,freeCount:Math.max(0,ss-this.activeCount),capacity:ss,peakActive:this.peakCount,expansionCount:0})})}spawnBolt(e,t,i,s,a,o,r,n){let h=this.slots[this.nextSlot%ss];for(let l=0;l<ss;l++)if(!this.slots[l].active){h=this.slots[l];break}this.nextSlot=(this.nextSlot+1)%ss,ia.set(r),h.active=!0,h.x0=e,h.y0=t,h.z0=i,h.x1=s,h.y1=a,h.z1=o,h.r=ia.r,h.g=ia.g,h.b=ia.b,h.ageSec=0,h.durationSec=Math.max(.09,n?.durationSec??.28),h.width=n?.width??.32,h.jitter=n?.jitter??.74,h.forks=Math.min(Wl,Math.max(0,n?.forks??2)),h.seed=n?.seed??this.nextSlot*19.37+Math.abs(e+o)*3.13+1.7}writeMiteredChainQuads(e,t,i,s,a,o,r,n,h,l,c,d,v,S,u,p,f){for(let M=0;M<t;M++){const g=M/t,_=(M+1)/t,y=o[M],x=o[M+1],C=f?p*(1-g*.55):p,b=f?p*(1-_*.65):p;for(let w=0;w<2;w++){const R=(w===0?r[M]:l[M])*y,D=(w===0?n[M]:c[M])*y,I=(w===0?h[M]:d[M])*y,k=(w===0?r[M+1]:l[M+1])*x,T=(w===0?n[M+1]:c[M+1])*x,N=(w===0?h[M+1]:d[M+1])*x,H=e*4,L=H*3;this.posArr[L]=i[M]-R,this.posArr[L+1]=s[M]-D,this.posArr[L+2]=a[M]-I,this.posArr[L+3]=i[M]+R,this.posArr[L+4]=s[M]+D,this.posArr[L+5]=a[M]+I,this.posArr[L+6]=i[M+1]-k,this.posArr[L+7]=s[M+1]-T,this.posArr[L+8]=a[M+1]-N,this.posArr[L+9]=i[M+1]+k,this.posArr[L+10]=s[M+1]+T,this.posArr[L+11]=a[M+1]+N;const U=H*2;this.uvArr[U]=0,this.uvArr[U+1]=g,this.uvArr[U+2]=1,this.uvArr[U+3]=g,this.uvArr[U+4]=0,this.uvArr[U+5]=_,this.uvArr[U+6]=1,this.uvArr[U+7]=_;for(let F=0;F<4;F++){const j=(H+F)*3;this.colArr[j]=v,this.colArr[j+1]=S,this.colArr[j+2]=u,this.alphaArr[H+F]=F<2?C:b}e++}}return e}update(e,t,i){this.material.uniforms.uTime.value=t,this.material.uniforms.uIntensity.value=i?.58:1;let s=0,a=0;for(let o=0;o<ss;o++){const r=this.slots[o];if(!r.active)continue;if(r.ageSec+=e,r.ageSec>=r.durationSec){r.active=!1;continue}a++;const n=r.ageSec/r.durationSec,h=Math.floor(r.ageSec*24),l=r.seed+h*7.13,c=(n<.08?.72+n/.08*.28:Math.pow(1-(n-.08)/.92,2.05))*(.84+.16*ts(l+99.1));lt.set(r.x1-r.x0,r.y1-r.y0,r.z1-r.z0);const d=Math.max(.25,lt.length());lt.multiplyScalar(1/d);const v=Math.abs(lt.y)>.92?Yl:Xl;Nt.crossVectors(lt,v).normalize(),gs.crossVectors(Nt,lt).normalize();const S=Math.min(1.15,r.jitter*(.3+d*.058)),u=Math.min(.62,.18+d*.055),p=r.width*(.76+.36*(1-n));let f=0;for(let M=0;M<=ct;M++){const g=M/ct,_=Math.sin(g*Math.PI),y=ts(l+M*3.71)*2-1,C=((M%2===0?1:-1)*.42+y*.58)*S*_,b=M===0||M===ct?0:f*.25+C*.75;f=b;const w=_*u+(ts(l+M*5.39+19.2)*2-1)*S*.36*_;aa[M]=r.x0+(r.x1-r.x0)*g+Nt.x*b+gs.x*w,oa[M]=Math.max(.22,r.y0+(r.y1-r.y0)*g+Nt.y*b+gs.y*w),ra[M]=r.z0+(r.z1-r.z0)*g+Nt.z*b+gs.z*w,ho[M]=p*(.24+.76*Math.pow(_,.55))}mn(ct,aa,oa,ra,tn,sn,an,on,rn,nn),s=this.writeMiteredChainQuads(s,ct,aa,oa,ra,ho,tn,sn,an,on,rn,nn,r.r,r.g,r.b,c,!1);for(let M=0;M<r.forks;M++){const g=M===0?5:M===1?10:13,_=aa[g],y=oa[g],x=ra[g],C=M%2===0?1:-1,b=Math.min(3.8,d*(.24+.14*ts(l+M*23.1))),w=.52+.24*ts(l+M*31.7),R=lt.x*.68+Nt.x*C*w,D=lt.y*.35+(ts(l+M*13.7)-.45)*.48,I=lt.z*.68+Nt.z*C*w;na[0]=_,la[0]=y,ha[0]=x,ca[0]=ho[g]*.58;for(let k=1;k<=pt;k++){const T=k/pt,N=S*.42*T;na[k]=_+R*b*T+(ts(l+M*41+k*7.1)*2-1)*N,la[k]=Math.max(.2,y+D*b*T+(ts(l+M*47+k*9.3)*2-1)*N*.5),ha[k]=x+I*b*T+(ts(l+M*53+k*11.7)*2-1)*N,ca[k]=ca[0]*Math.max(.04,Math.pow(1-T,.85))}mn(pt,na,la,ha,ln,hn,cn,dn,un,pn),s=this.writeMiteredChainQuads(s,pt,na,la,ha,ca,ln,hn,cn,dn,un,pn,r.r,r.g,r.b,c*.82,!0)}}if(this.activeCount=a,a>this.peakCount&&(this.peakCount=a),s===0){this.mesh.visible=!1,this.geometry.setDrawRange(0,0);return}this.mesh.visible=!0,this.geometry.setDrawRange(0,s*Vl),this.posAttr.needsUpdate=!0,this.uvAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0}clearAll(){for(let e=0;e<ss;e++)this.slots[e].active=!1;this.activeCount=0,this.mesh.visible=!1,this.geometry.setDrawRange(0,0)}getWarmupMaterials(){return[this.material]}dispose(){this.unregisterTelemetry(),this.geometry.dispose(),this.material.dispose()}}const Yt=new te(0,1,0),ne=new Y,pe=new te,Le=new te,Fe=new te,_e=new te,da=new te,he=new te,ce=new Wi,ut=new Ho,Ve=new G,ua=new G,we={x:0,z:0},De=new Un,cs=7,ks=64,fn=12,wi=10,Dt=8,Is=84,Ds=10,Js=24,Os=20,co=16,Ns=24,vn=52,Ci=20,qt=18,gn=40,uo=8,po=6,Sn=6,Mn={dominant:"SOLAR",hasCryo:!1,hasStorm:!1,hasPlasma:!1,hasVoid:!1,prismCount:0,primaryHex:"#fbbf24",secondaryHex:"#fde68a"};function cu(m=72,e=20){const t=(m+1)*(e+1),i=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t*2),o=[],r=v=>{if(v<=.6){const u=v/.6;return Math.pow(u,1.55)*(1-.06*Math.sin(u*Math.PI))}const S=(v-.6)/.4;return Math.pow(Math.max(0,1-S),1.35)*.96+.04*(1-S)};let n=0,h=0;const l=.015;for(let v=0;v<=m;v++){const S=v/m-.5;for(let u=0;u<=e;u++){const p=u/e,f=r(p),M=r(Math.max(0,p-l)),_=(r(Math.min(1,p+l))-M)/(2*l);i[n]=S,i[n+1]=p,i[n+2]=f;const y=Math.hypot(-_*.55,1)||1;s[n]=-_*.55/y,s[n+1]=1/y,s[n+2]=0,n+=3,a[h]=v/m,a[h+1]=p,h+=2}}const c=e+1;for(let v=0;v<m;v++)for(let S=0;S<e;S++){const u=v*c+S,p=(v+1)*c+S,f=(v+1)*c+(S+1),M=v*c+(S+1);o.push(u,p,M,p,f,M)}const d=new qs;return d.setAttribute("position",new je(i,3)),d.setAttribute("normal",new je(s,3)),d.setAttribute("uv",new je(a,2)),d.setIndex(o),d}function du(m=32,e=.11){const i=2*(m+1)*2,s=new Float32Array(i*3),a=new Float32Array(i*2),o=[];let r=0;for(let h=0;h<2;h++){const l=h*(m+1)*2;for(let c=0;c<=m;c++){const d=c/m,v=4*d*(1-d),S=.28+.72*Math.sin(d*Math.PI);for(let u=-1;u<=1;u+=2){const p=u*e*S,f=h===0?p:0,M=h===1?p:0;s[r*3]=f,s[r*3+1]=v+M,s[r*3+2]=d,a[r*2]=u*.5+.5,a[r*2+1]=d,r++}}for(let c=0;c<m;c++){const d=l+c*2,v=d+1,S=d+2,u=d+3;o.push(d,S,v,v,S,u)}}const n=new qs;return n.setAttribute("position",new je(s,3)),n.setAttribute("uv",new je(a,2)),n.setIndex(o),n}function uu(){const m=new Je(.03,.16,.78,6,2,!1),e=m.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getY(t),a=e.getZ(t);s<-.25?e.setXYZ(t,i*.22,s*1.18,a*.22):s>.25&&e.setXYZ(t,i*.15,s*1.32,a*.15)}return m.computeVertexNormals(),m}const Wa=`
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
`;function pu(){const m={uTime:{value:0},uIntensity:{value:1},uCryoMix:{value:0},uBioColor:{value:new G("#38bdf8")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:ns,vertexShader:`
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
      ${Wa}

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
    `}),uniforms:m}}function mu(){const m={uTime:{value:0},uIntensity:{value:1},uPrimaryColor:{value:new G("#f97316")},uSecondaryColor:{value:new G("#fef08a")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
      ${Wa}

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
    `}),uniforms:m}}function mo(m="#f59e0b",e="#fef3c7"){const t={uTime:{value:0},uProgress:{value:0},uIntensity:{value:1},uWarmColor:{value:new G(m)},uCoreColor:{value:new G(e)}};return{material:new Se({uniforms:t,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:t}}function fu(){const m={uTime:{value:0},uProgress:{value:0},uIntensity:{value:1},uSeed:{value:0},uPrimaryColor:{value:new G("#f97316")},uSecondaryColor:{value:new G("#fde68a")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
      ${Wa}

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
    `}),uniforms:m}}function vu(){const m={uTime:{value:0},uOpacity:{value:.85},uPrimaryColor:{value:new G("#fde68a")},uSecondaryColor:{value:new G("#38bdf8")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
      ${Wa}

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
    `}),uniforms:m}}function yn(m,e){const t={uTime:{value:0},uOpacity:{value:.9},uCoreColor:{value:new G(m)},uRimColor:{value:new G(e)}};return{material:new Se({uniforms:t,transparent:!0,depthWrite:!1,blending:Ie,vertexShader:`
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
    `}),uniforms:t}}function fo(){const m={uTime:{value:0},uProgress:{value:0},uPrimaryColor:{value:new G("#c084fc")},uSecondaryColor:{value:new G("#fde68a")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:m}}function gu(){const m={uTime:{value:0},uOpacity:{value:0},uCoreColor:{value:new G("#fff7ed")},uRimColor:{value:new G("#f97316")},uVoidEclipseMix:{value:0}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,blending:Ie,vertexShader:`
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
    `}),uniforms:m}}function wn(m,e,t=!1){const i={uTime:{value:0},uOpacity:{value:0},uPrimaryColor:{value:new G(m)},uSecondaryColor:{value:new G(e)}};return{material:new Se({uniforms:i,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:t?`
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
    `}),uniforms:i}}function Su(){const m={uTime:{value:0},uOpacity:{value:.92},uAccentColor:{value:new G("#8ef0ff")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:m}}function Mu(){const m={uTime:{value:0},uSecondaryColor:{value:new G("#fef08a")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:m}}function vo(m=!1){const e={uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uPrimaryColor:{value:new G("#38bdf8")},uSecondaryColor:{value:new G("#fde68a")}};return{material:new Se({uniforms:e,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:m?`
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
    `}),uniforms:e}}function yu(){const m={uTime:{value:0}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:m}}function go(m,e){const t={uTime:{value:0},uOpacity:{value:1},uInnerColor:{value:new G(m)},uOuterColor:{value:new G(e)}};return{material:new Se({uniforms:t,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:t}}function wu(){const m={uTime:{value:0},uOpacity:{value:0},uMode:{value:0},uInfusionColor:{value:new G("#38bdf8")}};return{material:new Se({uniforms:m,transparent:!0,depthWrite:!1,side:Te,blending:Ie,vertexShader:`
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
    `}),uniforms:m}}class Ss{group=new fe;static summarizeBuildInfusion(e,t=Mn){let i=.5,s=0,a=0,o=0,r=0,n=0;if(e)for(const c of e.values()){n++;const d=1+Math.max(0,(c.level??1)-1)*.45+(c.archPrismId?1.25:0);c.type==="CRYO"||c.archPrismId==="AURORA_STAR"?s+=d:c.type==="ARC_TESLA"||c.archPrismId==="TEMPEST_CORE"?a+=d:c.type==="THERMAL"||c.archPrismId==="PLASMA_FURNACE"?o+=d:c.type==="SINGULARITY"||c.archPrismId==="BLACK_SUN"?r+=d:i+=d}let h="SOLAR",l=i;return s>l&&(l=s,h="CRYO"),a>l&&(l=a,h="STORM"),o>l&&(l=o,h="PLASMA"),r>l&&(h="VOID"),t.dominant=h,t.hasCryo=s>0,t.hasStorm=a>0,t.hasPlasma=o>0,t.hasVoid=r>0,t.prismCount=n,h==="CRYO"?(t.primaryHex="#06b6d4",t.secondaryHex="#e0f2fe"):h==="STORM"?(t.primaryHex="#38bdf8",t.secondaryHex="#fde047"):h==="PLASMA"?(t.primaryHex="#f43f5e",t.secondaryHex="#fbbf24"):h==="VOID"?(t.primaryHex="#a855f7",t.secondaryHex="#fde68a"):(t.primaryHex="#f59e0b",t.secondaryHex="#fef08a"),t}supernovaGroup=new fe;supernovaImplosionCore;supernovaImplosionMat;supernovaImplosionUniforms;supernovaPillar;supernovaPillarUniforms;supernovaCrescentsMesh;supernovaCrescentUniforms;supernovaCrescentAttrA;supernovaCrescentAttrB;supernovaCrescents=[];supernovaSunburstDisc;supernovaSunburstUniforms;supernovaProminencesMesh;supernovaProminenceUniforms;supernovaMeteorsMesh;supernovaMeteorsUniforms;supernovaMeteorSlots=[];supernovaSparksMesh;supernovaSparksMat;supernovaSparkAngles=new Float32Array(ks);supernovaSparkSpeeds=new Float32Array(ks);supernovaSparkHeights=new Float32Array(ks);supernovaActive=!1;supernovaAgeSec=0;supernovaDetonated=!1;supernovaEchoFired=!1;supernovaVariant=-1;supernovaMaxRadius=Ls.SOLAR_SUPERNOVA.radius;supernovaAimRad=0;supernovaHasStorm=!1;supernovaHasVoid=!1;supernovaPrimaryHex="#f97316";supernovaSecondaryHex="#fef08a";supernovaDurationSec=1.48;tsunamiGroup=new fe;tsunamiCrescentsMesh;tsunamiCrescentUniforms;tsunamiCrescentAttrA;tsunamiCrescentAttrB;tsunamiCrescents=[];tsunamiDrawbackRing;tsunamiDrawbackUniforms;tsunamiGeysersMesh;tsunamiGeyserUniforms;tsunamiGeyserAngles=new Float32Array(Ds);tsunamiGeyserDelay=new Float32Array(Ds);tsunamiIceShardsMesh;tsunamiIceShardUniforms;tsunamiIceAngles=new Float32Array(Js);tsunamiIcePhase=new Float32Array(Js);tsunamiSprayMesh;tsunamiSprayMat;tsunamiSprayAngles=new Float32Array(Is);tsunamiSprayPhase=new Float32Array(Is);tsunamiActive=!1;tsunamiAgeSec=0;tsunamiDetonated=!1;tsunamiMistStep=0;tsunamiArcBoltTimer=0;tsunamiVariant=-1;tsunamiMaxRadius=Ls.STORM_SURGE.radius;tsunamiHasCryo=!1;tsunamiHasStorm=!1;tsunamiHasPlasma=!1;tsunamiBioHex="#38bdf8";tsunamiDurationSec=1.56;overdriveConduitGeo;overdriveSpireGeo;overdriveConduitsMesh;overdriveConduitUniforms;overdriveLeyLinesMesh;overdriveLeyLineUniforms;overdriveSpiresMesh;overdriveSpireMat;overdriveSpireUniforms;overdriveSpireEndX=new Float32Array(Os);overdriveSpireEndZ=new Float32Array(Os);overdriveConduitCount=0;overdriveLeyLineCount=0;overdriveConduitAgeSec=0;overdriveConduitDurationSec=.88;overdrivePersistentGroup=new fe;unitSigilPlaneGeo;overdriveHaloMatA;overdriveHaloMatB;overdriveLowerHalosMesh;overdriveUpperHalosMesh;overdriveHostX=new Float32Array(Ns);overdriveHostZ=new Float32Array(Ns);overdriveHostColorHex=new Array(Ns).fill("#c084fc");overdriveBeaconCrown;overdriveBeaconBaseSigil;overdriveSparksMesh;overdriveSparksMat;overdriveVariant=-1;overdriveBeamPulseTimer=0;overdriveArcTimer=0;dawnbreakerGroup=new fe;astrolabeRoot=new fe;astrolabeSigilMat;astrolabeSigilUniforms;astrolabeCrownOuter;astrolabeCrownInner;astrolabeBaseSanctuary;astrolabeSunCore;dawnMotesMesh;dawnMotesMat;dawnHelixGeo;dawnHelixMesh;dawnHelixUniforms;dawnChildSleevesMesh;dawnFurrowNodesMesh;dawnFurrowUniforms;dawnMachRingsMesh;dawnMachRingUniforms;dawnVortexRose;dawnVortexMat;dawnSkyPillar;dawnSkyPillarUniforms;dawnbreakerCastFlashAge=99;dawnbreakerSlamFired=!1;dawnbreakerVariant=-1;dawnTrailTimer=0;dawnOrbitalStrikeTimer=0;dawnInfusionHex="#38bdf8";coherenceSleeveGeo;coherenceRaySleevesMesh;coherenceSleeveUniforms;coherenceSleeveAttr;coherenceRaySleeves=[];coherenceBurstStarsMesh;coherenceBurstStarUniforms;coherenceBurstStarAttr;coherenceBurstRingsMesh;coherenceBurstRingUniforms;coherenceBurstRingAttr;coherenceBurstPillarsMesh;coherenceBurstPillarUniforms;coherenceBurstPillarAttr;coherencePrismBursts=[];ownedGeometries=[];ownedMaterials=[];unregisterTelemetry;activeEffectsCount=0;peakEffectsCount=0;infusionScratch={...Mn};prismOrderScratch=[];constructor(){this.group.name="CombatAbilityVfxSuite",this.unitSigilPlaneGeo=new et(2,2),this.overdriveConduitGeo=du(32,.115),this.overdriveSpireGeo=new Je(.06,.36,3.8,16,1,!0);const e=cu(72,20),t=e.clone(),i=e.clone(),s=uu(),a=new Bt(.095,0);a.scale(.55,3.6,.55),this.ownedGeometries.push(this.unitSigilPlaneGeo,this.overdriveConduitGeo,this.overdriveSpireGeo,e,t,i,s,a);const o=new Fn(1,28,20);this.ownedGeometries.push(o);const r=gu();this.supernovaImplosionMat=r.material,this.supernovaImplosionUniforms=r.uniforms,this.ownedMaterials.push(this.supernovaImplosionMat),this.supernovaImplosionCore=new le(o,this.supernovaImplosionMat),this.supernovaImplosionCore.position.set(0,4.54,0),this.supernovaImplosionCore.renderOrder=9,this.supernovaGroup.add(this.supernovaImplosionCore);const n=new Je(.85,2.15,18,32,1,!0);this.ownedGeometries.push(n);const h=mo("#f97316","#fef08a");this.ownedMaterials.push(h.material),this.supernovaPillarUniforms=h.uniforms,this.supernovaPillar=new le(n,h.material),this.supernovaPillar.position.set(0,9.2,0),this.supernovaPillar.renderOrder=8,this.supernovaGroup.add(this.supernovaPillar),this.supernovaCrescentAttrA=new xe(new Float32Array(cs*4),4),this.supernovaCrescentAttrA.setUsage(ie),this.supernovaCrescentAttrB=new xe(new Float32Array(cs*4),4),this.supernovaCrescentAttrB.setUsage(ie),t.setAttribute("aCrescentA",this.supernovaCrescentAttrA),t.setAttribute("aCrescentB",this.supernovaCrescentAttrB);const l=mu();this.ownedMaterials.push(l.material),this.supernovaCrescentUniforms=l.uniforms,this.supernovaCrescentsMesh=new J(t,l.material,cs),this.supernovaCrescentsMesh.frustumCulled=!1,this.supernovaCrescentsMesh.renderOrder=7,this.supernovaCrescentsMesh.visible=!1,ne.identity();for(let P=0;P<cs;P++)this.supernovaCrescentsMesh.setMatrixAt(P,ne),this.supernovaCrescents.push({baseAngle:P/cs*Math.PI*2,angularVel:0,arcHalfSpan:.72,delayNorm:0,speedMult:1,radialWidth:2.1,heightMult:1,spiralSkew:0,seed:P*1.37+.5});this.supernovaGroup.add(this.supernovaCrescentsMesh);const c=fu();this.ownedMaterials.push(c.material),this.supernovaSunburstUniforms=c.uniforms,this.supernovaSunburstDisc=new le(this.unitSigilPlaneGeo,c.material),this.supernovaSunburstDisc.rotation.x=-Math.PI/2,this.supernovaSunburstDisc.position.set(0,.28,0),this.supernovaSunburstDisc.renderOrder=6,this.supernovaGroup.add(this.supernovaSunburstDisc);const d=fo();d.uniforms.uPrimaryColor.value.set("#f97316"),d.uniforms.uSecondaryColor.value.set("#fef08a"),this.ownedMaterials.push(d.material),this.supernovaProminenceUniforms=d.uniforms,this.supernovaProminencesMesh=new J(this.overdriveConduitGeo,d.material,fn),this.supernovaProminencesMesh.instanceMatrix.setUsage(ie),this.supernovaProminencesMesh.frustumCulled=!1,this.supernovaProminencesMesh.renderOrder=8,this.supernovaGroup.add(this.supernovaProminencesMesh);const v=yn("#fb923c","#fef9c3");this.ownedMaterials.push(v.material),this.supernovaMeteorsUniforms=v.uniforms,this.supernovaMeteorsMesh=new J(s,v.material,wi),this.supernovaMeteorsMesh.instanceMatrix.setUsage(ie),this.supernovaMeteorsMesh.frustumCulled=!1,this.supernovaMeteorsMesh.renderOrder=9,this.supernovaMeteorsMesh.visible=!1,this.supernovaGroup.add(this.supernovaMeteorsMesh);for(let P=0;P<wi;P++)this.supernovaMeteorSlots.push({active:!1,impacted:!1,delaySec:0,durationSec:.48,startX:0,startZ:0,targetX:4,targetZ:4,peakY:9.5});this.supernovaSparksMat=new si({color:new G(1.54,1.04,.36),transparent:!0,opacity:.92,blending:Ie,depthWrite:!1}),this.ownedMaterials.push(this.supernovaSparksMat),this.supernovaSparksMesh=new J(a,this.supernovaSparksMat,ks),this.supernovaSparksMesh.instanceMatrix.setUsage(ie),this.supernovaSparksMesh.frustumCulled=!1,this.supernovaSparksMesh.renderOrder=9,this.supernovaGroup.add(this.supernovaSparksMesh),this.supernovaGroup.visible=!1,this.group.add(this.supernovaGroup),this.tsunamiCrescentAttrA=new xe(new Float32Array(Dt*4),4),this.tsunamiCrescentAttrA.setUsage(ie),this.tsunamiCrescentAttrB=new xe(new Float32Array(Dt*4),4),this.tsunamiCrescentAttrB.setUsage(ie),i.setAttribute("aCrescentA",this.tsunamiCrescentAttrA),i.setAttribute("aCrescentB",this.tsunamiCrescentAttrB);const S=pu();this.ownedMaterials.push(S.material),this.tsunamiCrescentUniforms=S.uniforms,this.tsunamiCrescentsMesh=new J(i,S.material,Dt),this.tsunamiCrescentsMesh.frustumCulled=!1,this.tsunamiCrescentsMesh.renderOrder=7,this.tsunamiCrescentsMesh.visible=!1,ne.identity();for(let P=0;P<Dt;P++){this.tsunamiCrescentsMesh.setMatrixAt(P,ne);const O=P/Dt*Math.PI*2;this.tsunamiCrescents.push({baseAngle:O,centerAngle:O,angularVel:0,arcHalfSpan:.68,delayNorm:0,speedMult:1,radialWidth:2.1,heightMult:1,spiralSkew:0,seed:P*1.91+.35})}this.tsunamiGroup.add(this.tsunamiCrescentsMesh);const u=vo(!1);u.uniforms.uPrimaryColor.value.set("#38bdf8"),u.uniforms.uSecondaryColor.value.set("#e0f2fe"),this.ownedMaterials.push(u.material),this.tsunamiDrawbackUniforms=u.uniforms,this.tsunamiDrawbackRing=new le(this.unitSigilPlaneGeo,u.material),this.tsunamiDrawbackRing.rotation.x=-Math.PI/2,this.tsunamiDrawbackRing.position.set(0,.27,0),this.tsunamiDrawbackRing.renderOrder=6,this.tsunamiGroup.add(this.tsunamiDrawbackRing);const p=new Je(.18,.62,1,18,1,!0);p.translate(0,.5,0),this.ownedGeometries.push(p);const f=mo("#0ea5e9","#f0f9ff");this.ownedMaterials.push(f.material),this.tsunamiGeyserUniforms=f.uniforms,this.tsunamiGeysersMesh=new J(p,f.material,Ds),this.tsunamiGeysersMesh.instanceMatrix.setUsage(ie),this.tsunamiGeysersMesh.frustumCulled=!1,this.tsunamiGeysersMesh.renderOrder=8,this.tsunamiGeysersMesh.visible=!1,this.tsunamiGroup.add(this.tsunamiGeysersMesh);const M=yn("#38bdf8","#f0f9ff");this.ownedMaterials.push(M.material),this.tsunamiIceShardUniforms=M.uniforms,this.tsunamiIceShardsMesh=new J(s,M.material,Js),this.tsunamiIceShardsMesh.instanceMatrix.setUsage(ie),this.tsunamiIceShardsMesh.frustumCulled=!1,this.tsunamiIceShardsMesh.renderOrder=8,this.tsunamiIceShardsMesh.visible=!1,this.tsunamiGroup.add(this.tsunamiIceShardsMesh);const g=new Bt(.075,0);g.scale(.5,3.2,.5),this.ownedGeometries.push(g),this.tsunamiSprayMat=new si({color:new G(.96,1.34,1.48),transparent:!0,opacity:.84,blending:Ie,depthWrite:!1}),this.ownedMaterials.push(this.tsunamiSprayMat),this.tsunamiSprayMesh=new J(g,this.tsunamiSprayMat,Is),this.tsunamiSprayMesh.instanceMatrix.setUsage(ie),this.tsunamiSprayMesh.frustumCulled=!1,this.tsunamiSprayMesh.renderOrder=8,this.tsunamiGroup.add(this.tsunamiSprayMesh),this.tsunamiGroup.visible=!1,this.group.add(this.tsunamiGroup);const _=fo();_.uniforms.uPrimaryColor.value.set("#ffffff"),_.uniforms.uSecondaryColor.value.set("#fde68a"),this.ownedMaterials.push(_.material),this.overdriveConduitUniforms=_.uniforms,this.overdriveConduitsMesh=new J(this.overdriveConduitGeo,_.material,Os),this.overdriveConduitsMesh.instanceMatrix.setUsage(ie),this.overdriveConduitsMesh.frustumCulled=!1,this.overdriveConduitsMesh.renderOrder=8,this.overdriveConduitsMesh.count=0,this.overdriveConduitsMesh.visible=!1;const y=fo();y.uniforms.uPrimaryColor.value.set("#ffffff"),y.uniforms.uSecondaryColor.value.set("#e0f2fe"),this.ownedMaterials.push(y.material),this.overdriveLeyLineUniforms=y.uniforms,this.overdriveLeyLinesMesh=new J(this.overdriveConduitGeo,y.material,co),this.overdriveLeyLinesMesh.instanceMatrix.setUsage(ie),this.overdriveLeyLinesMesh.frustumCulled=!1,this.overdriveLeyLinesMesh.renderOrder=8,this.overdriveLeyLinesMesh.count=0,this.overdriveLeyLinesMesh.visible=!1;const x=wn("#ffffff","#fde68a",!1);this.overdriveSpireMat=x.material,this.overdriveSpireUniforms=x.uniforms,this.ownedMaterials.push(this.overdriveSpireMat),this.overdriveSpiresMesh=new J(this.overdriveSpireGeo,this.overdriveSpireMat,Os),this.overdriveSpiresMesh.instanceMatrix.setUsage(ie),this.overdriveSpiresMesh.frustumCulled=!1,this.overdriveSpiresMesh.renderOrder=8,this.overdriveSpiresMesh.count=0,this.overdriveSpiresMesh.visible=!1,this.group.add(this.overdriveConduitsMesh,this.overdriveSpiresMesh),this.overdriveHaloMatA=go("#fde68a","#ffffff"),this.overdriveHaloMatB=go("#f8fafc","#ffffff"),this.ownedMaterials.push(this.overdriveHaloMatA.material,this.overdriveHaloMatB.material),this.overdriveLowerHalosMesh=new J(this.unitSigilPlaneGeo,this.overdriveHaloMatA.material,Ns),this.overdriveLowerHalosMesh.instanceMatrix.setUsage(ie),this.overdriveLowerHalosMesh.frustumCulled=!1,this.overdriveLowerHalosMesh.renderOrder=7,this.overdriveLowerHalosMesh.count=0,this.overdriveLowerHalosMesh.visible=!1,this.overdriveUpperHalosMesh=new J(this.unitSigilPlaneGeo,this.overdriveHaloMatB.material,Ns),this.overdriveUpperHalosMesh.instanceMatrix.setUsage(ie),this.overdriveUpperHalosMesh.frustumCulled=!1,this.overdriveUpperHalosMesh.renderOrder=7,this.overdriveUpperHalosMesh.count=0,this.overdriveUpperHalosMesh.visible=!1,Ve.set("#c084fc");for(let P=0;P<Os;P++)this.overdriveConduitsMesh.setColorAt(P,Ve),this.overdriveSpiresMesh.setColorAt(P,Ve);for(let P=0;P<co;P++)this.overdriveLeyLinesMesh.setColorAt(P,Ve);for(let P=0;P<Ns;P++)this.overdriveLowerHalosMesh.setColorAt(P,Ve),this.overdriveUpperHalosMesh.setColorAt(P,Ve);this.overdrivePersistentGroup.add(this.overdriveLowerHalosMesh,this.overdriveUpperHalosMesh,this.overdriveLeyLinesMesh);const C=this.overdriveHaloMatA.material.clone();C.uniforms=this.overdriveHaloMatA.uniforms;const b=this.overdriveHaloMatB.material.clone();b.uniforms=this.overdriveHaloMatB.uniforms,this.ownedMaterials.push(C,b),this.overdriveBeaconCrown=new le(this.unitSigilPlaneGeo,C),this.overdriveBeaconCrown.rotation.x=-Math.PI/2,this.overdriveBeaconCrown.position.set(0,6.32,0),this.overdriveBeaconCrown.scale.setScalar(1.42),this.overdriveBeaconCrown.renderOrder=8,this.overdriveBeaconBaseSigil=new le(this.unitSigilPlaneGeo,b),this.overdriveBeaconBaseSigil.rotation.x=-Math.PI/2,this.overdriveBeaconBaseSigil.position.set(0,.38,0),this.overdriveBeaconBaseSigil.scale.setScalar(2.35),this.overdriveBeaconBaseSigil.renderOrder=7,this.overdrivePersistentGroup.add(this.overdriveBeaconCrown,this.overdriveBeaconBaseSigil),this.overdriveSparksMat=new si({color:new G(1.42,1.18,1.52),transparent:!0,opacity:.85,blending:Ie,depthWrite:!1}),this.ownedMaterials.push(this.overdriveSparksMat),this.overdriveSparksMesh=new J(a,this.overdriveSparksMat,vn),this.overdriveSparksMesh.instanceMatrix.setUsage(ie),this.overdriveSparksMesh.frustumCulled=!1,this.overdriveSparksMesh.renderOrder=8,this.overdrivePersistentGroup.add(this.overdriveSparksMesh),this.overdrivePersistentGroup.visible=!1,this.group.add(this.overdrivePersistentGroup);const w=Su();this.astrolabeSigilMat=w.material,this.astrolabeSigilUniforms=w.uniforms,this.ownedMaterials.push(this.astrolabeSigilMat),this.astrolabeCrownOuter=new le(this.unitSigilPlaneGeo,this.astrolabeSigilMat),this.astrolabeCrownOuter.rotation.x=-Math.PI/2,this.astrolabeCrownOuter.scale.setScalar(1.92),this.astrolabeCrownOuter.renderOrder=9,this.astrolabeCrownInner=new le(this.unitSigilPlaneGeo,this.astrolabeSigilMat),this.astrolabeCrownInner.rotation.x=-Math.PI/2,this.astrolabeCrownInner.position.y=.12,this.astrolabeCrownInner.scale.setScalar(1.24),this.astrolabeCrownInner.renderOrder=9;const R=new Bt(.24,0);R.scale(.85,1.48,.85),this.ownedGeometries.push(R),this.astrolabeSunCore=new le(R,this.supernovaImplosionMat),this.astrolabeSunCore.position.y=.08,this.astrolabeSunCore.renderOrder=10,this.astrolabeRoot.position.set(0,6.38,0),this.astrolabeRoot.add(this.astrolabeCrownOuter,this.astrolabeCrownInner,this.astrolabeSunCore),this.astrolabeBaseSanctuary=new le(this.unitSigilPlaneGeo,this.astrolabeSigilMat),this.astrolabeBaseSanctuary.rotation.x=-Math.PI/2,this.astrolabeBaseSanctuary.position.set(0,.36,0),this.astrolabeBaseSanctuary.scale.setScalar(3.05),this.astrolabeBaseSanctuary.renderOrder=7,this.dawnMotesMat=new si({color:new G(1.52,1.24,.56),transparent:!0,opacity:.85,blending:Ie,depthWrite:!1}),this.ownedMaterials.push(this.dawnMotesMat),this.dawnMotesMesh=new J(a,this.dawnMotesMat,gn),this.dawnMotesMesh.instanceMatrix.setUsage(ie),this.dawnMotesMesh.frustumCulled=!1,this.dawnMotesMesh.renderOrder=9,this.dawnHelixGeo=new Je(.26,.34,1,36,28,!0),this.ownedGeometries.push(this.dawnHelixGeo);const D=wu();this.ownedMaterials.push(D.material),this.dawnHelixUniforms=D.uniforms,this.dawnHelixMesh=new le(this.dawnHelixGeo,D.material),this.dawnHelixMesh.frustumCulled=!1,this.dawnHelixMesh.renderOrder=8;const I=D.material.clone();I.uniforms=D.uniforms,this.ownedMaterials.push(I),this.dawnChildSleevesMesh=new J(this.dawnHelixGeo,I,Sn),this.dawnChildSleevesMesh.instanceMatrix.setUsage(ie),this.dawnChildSleevesMesh.frustumCulled=!1,this.dawnChildSleevesMesh.renderOrder=8,this.dawnChildSleevesMesh.count=0,this.dawnChildSleevesMesh.visible=!1,this.dawnbreakerGroup.add(this.dawnChildSleevesMesh);const k=vu();this.ownedMaterials.push(k.material),this.dawnFurrowUniforms=k.uniforms,this.dawnFurrowNodesMesh=new J(this.unitSigilPlaneGeo,k.material,uo),this.dawnFurrowNodesMesh.instanceMatrix.setUsage(ie),this.dawnFurrowNodesMesh.frustumCulled=!1,this.dawnFurrowNodesMesh.renderOrder=6,this.dawnFurrowNodesMesh.visible=!1;const T=new et(2,2);T.rotateX(-Math.PI/2),this.ownedGeometries.push(T);const N=vo(!1);N.uniforms.uPrimaryColor.value.set("#fde68a"),N.uniforms.uSecondaryColor.value.set("#7dd3fc"),this.ownedMaterials.push(N.material),this.dawnMachRingUniforms=N.uniforms,this.dawnMachRingsMesh=new J(T,N.material,po),this.dawnMachRingsMesh.instanceMatrix.setUsage(ie),this.dawnMachRingsMesh.frustumCulled=!1,this.dawnMachRingsMesh.renderOrder=9,this.dawnMachRingsMesh.visible=!1,this.dawnVortexMat=go("#fde68a","#38bdf8"),this.ownedMaterials.push(this.dawnVortexMat.material),this.dawnVortexRose=new le(this.unitSigilPlaneGeo,this.dawnVortexMat.material),this.dawnVortexRose.rotation.x=-Math.PI/2,this.dawnVortexRose.renderOrder=8;const H=new Je(1.05,2.55,24,32,1,!0);this.ownedGeometries.push(H);const L=mo("#f59e0b","#fef9c3");this.ownedMaterials.push(L.material),this.dawnSkyPillarUniforms=L.uniforms,this.dawnSkyPillar=new le(H,L.material),this.dawnSkyPillar.position.set(0,12.2,0),this.dawnSkyPillar.renderOrder=8,this.dawnSkyPillar.visible=!1,this.dawnbreakerGroup.visible=!1,this.dawnbreakerGroup.add(this.astrolabeRoot,this.astrolabeBaseSanctuary,this.dawnMotesMesh,this.dawnHelixMesh,this.dawnFurrowNodesMesh,this.dawnMachRingsMesh,this.dawnVortexRose,this.dawnSkyPillar),this.group.add(this.dawnbreakerGroup),this.coherenceSleeveGeo=new Je(.16,.16,1,16,1,!0),this.coherenceSleeveGeo.rotateX(Math.PI/2),this.coherenceSleeveGeo.translate(0,0,.5),this.coherenceSleeveAttr=new xe(new Float32Array(Ci*4),4),this.coherenceSleeveAttr.setUsage(ie),this.coherenceSleeveGeo.setAttribute("aSleeveMeta",this.coherenceSleeveAttr);const U=new et(3,3);this.coherenceBurstStarAttr=new xe(new Float32Array(qt*4),4),this.coherenceBurstStarAttr.setUsage(ie),U.setAttribute("aSleeveMeta",this.coherenceBurstStarAttr);const F=new et(3.8,3.8);F.rotateX(-Math.PI/2),this.coherenceBurstRingAttr=new xe(new Float32Array(qt*4),4),this.coherenceBurstRingAttr.setUsage(ie),F.setAttribute("aSleeveMeta",this.coherenceBurstRingAttr);const j=this.overdriveSpireGeo.clone();this.coherenceBurstPillarAttr=new xe(new Float32Array(qt*4),4),this.coherenceBurstPillarAttr.setUsage(ie),j.setAttribute("aSleeveMeta",this.coherenceBurstPillarAttr),this.ownedGeometries.push(this.coherenceSleeveGeo,U,F,j);const se=yu();this.ownedMaterials.push(se.material),this.coherenceSleeveUniforms=se.uniforms,this.coherenceRaySleevesMesh=new J(this.coherenceSleeveGeo,se.material,Ci),this.coherenceRaySleevesMesh.instanceMatrix.setUsage(ie),this.coherenceRaySleevesMesh.frustumCulled=!1,this.coherenceRaySleevesMesh.renderOrder=9,this.coherenceRaySleevesMesh.count=0,this.coherenceRaySleevesMesh.visible=!1,Ve.set("#fde68a");for(let P=0;P<Ci;P++)this.coherenceRaySleevesMesh.setColorAt(P,Ve),this.coherenceRaySleeves.push({matrix:new Y,primaryColor:new G("#fde68a"),secondaryColor:new G("#67e8f9"),active:!1,delaySec:0,ageSec:0,durationSec:.48});this.group.add(this.coherenceRaySleevesMesh);const ae=Mu(),oe=vo(!0);oe.uniforms.uPrimaryColor.value.set("#ffffff"),oe.uniforms.uSecondaryColor.value.set("#e0f2fe");const E=wn("#ffffff","#fef9c3",!0);this.ownedMaterials.push(ae.material,oe.material,E.material),this.coherenceBurstStarUniforms=ae.uniforms,this.coherenceBurstRingUniforms=oe.uniforms,this.coherenceBurstPillarUniforms=E.uniforms,this.coherenceBurstStarsMesh=new J(U,ae.material,qt),this.coherenceBurstStarsMesh.instanceMatrix.setUsage(ie),this.coherenceBurstStarsMesh.frustumCulled=!1,this.coherenceBurstStarsMesh.renderOrder=10,this.coherenceBurstStarsMesh.count=0,this.coherenceBurstStarsMesh.visible=!1,this.coherenceBurstRingsMesh=new J(F,oe.material,qt),this.coherenceBurstRingsMesh.instanceMatrix.setUsage(ie),this.coherenceBurstRingsMesh.frustumCulled=!1,this.coherenceBurstRingsMesh.renderOrder=9,this.coherenceBurstRingsMesh.count=0,this.coherenceBurstRingsMesh.visible=!1,this.coherenceBurstPillarsMesh=new J(j,E.material,qt),this.coherenceBurstPillarsMesh.instanceMatrix.setUsage(ie),this.coherenceBurstPillarsMesh.frustumCulled=!1,this.coherenceBurstPillarsMesh.renderOrder=8,this.coherenceBurstPillarsMesh.count=0,this.coherenceBurstPillarsMesh.visible=!1,Ve.set("#fde68a");for(let P=0;P<qt;P++)this.coherenceBurstStarsMesh.setColorAt(P,Ve),this.coherenceBurstRingsMesh.setColorAt(P,Ve),this.coherenceBurstPillarsMesh.setColorAt(P,Ve),this.coherencePrismBursts.push({x:0,y:0,z:0,primaryColor:new G("#fde68a"),active:!1,delaySec:0,ageSec:0,durationSec:.64});this.group.add(this.coherenceBurstStarsMesh,this.coherenceBurstRingsMesh,this.coherenceBurstPillarsMesh);const A=2+Os+Ci+qt;this.unregisterTelemetry=Vi({name:"vfx_combat_abilities_3d",getStats:()=>({name:"vfx_combat_abilities_3d",activeCount:this.activeEffectsCount,freeCount:Math.max(0,A-this.activeEffectsCount),capacity:A,peakActive:this.peakEffectsCount,expansionCount:0})})}pickNextVariant(e){return e<0?Math.floor(Math.random()*3):(e+1+Math.floor(Math.random()*2))%3}triggerSolarSupernova(e){this.supernovaVariant=this.pickNextVariant(this.supernovaVariant);const t=this.supernovaVariant,i=Ss.summarizeBuildInfusion(e?.modulesMap,this.infusionScratch);this.supernovaActive=!0,this.supernovaAgeSec=0,this.supernovaDetonated=!1,this.supernovaEchoFired=!1,this.supernovaMaxRadius=Math.max(Ls.SOLAR_SUPERNOVA.radius,e?.effectiveRadius??Ls.SOLAR_SUPERNOVA.radius),this.supernovaAimRad=e?.aimRad??Math.random()*Math.PI*2,this.supernovaHasStorm=i.hasStorm,this.supernovaHasVoid=i.hasVoid,this.supernovaPrimaryHex=i.dominant==="VOID"?"#c084fc":i.dominant==="CRYO"?"#38bdf8":i.dominant==="STORM"?"#f59e0b":"#f97316",this.supernovaSecondaryHex=i.dominant==="CRYO"?"#fef08a":i.dominant==="STORM"?"#7dd3fc":"#fef08a",this.supernovaImplosionUniforms.uVoidEclipseMix.value=i.hasVoid?.85:0,this.supernovaImplosionUniforms.uRimColor.value.set(this.supernovaPrimaryHex),this.supernovaPillarUniforms.uWarmColor.value.set(this.supernovaPrimaryHex),this.supernovaSunburstUniforms.uSeed.value=Math.random()*6.283,this.supernovaSunburstUniforms.uPrimaryColor.value.set(this.supernovaPrimaryHex),this.supernovaSunburstUniforms.uSecondaryColor.value.set(this.supernovaSecondaryHex),this.supernovaProminenceUniforms.uPrimaryColor.value.set(this.supernovaPrimaryHex),this.supernovaProminenceUniforms.uSecondaryColor.value.set(this.supernovaSecondaryHex);const s=this.supernovaAimRad+(Math.random()-.5)*.65,a=Math.random()<.5?1:-1;for(let h=0;h<cs;h++){const l=this.supernovaCrescents[h],c=h/cs;if(l.seed=Math.random()*25+h*1.7,l.baseAngle=s+c*Math.PI*2+(Math.random()-.5)*.28,t===2)l.spiralSkew=a*(.48+Math.random()*.24),l.angularVel=a*(1.55+h%2*.45),l.arcHalfSpan=.68+Math.random()*.16,l.delayNorm=h%2*.08,l.radialWidth=1.95,l.heightMult=1.05+h%3*.18;else if(t===1)l.spiralSkew=(Math.random()-.5)*.18,l.angularVel=(Math.random()-.5)*.45,l.arcHalfSpan=.58+Math.random()*.22,l.delayNorm=h%3*.05,l.radialWidth=1.85,l.heightMult=.92+Math.random()*.35;else{const d=h===0;d&&(l.baseAngle=this.supernovaAimRad),l.spiralSkew=(Math.random()-.5)*.24,l.angularVel=(Math.random()-.5)*.55,l.arcHalfSpan=d?.92:.62+Math.random()*.24,l.delayNorm=d?0:.03+h%3*.045,l.radialWidth=d?2.35:1.95,l.heightMult=d?1.42:.95+Math.random()*.38}l.speedMult=.92+Math.random()*.18,this.supernovaCrescentAttrA.setXYZW(h,l.baseAngle,l.arcHalfSpan,1.35,l.radialWidth),this.supernovaCrescentAttrB.setXYZW(h,1.35,l.spiralSkew,l.seed,0)}this.supernovaCrescentUniforms.uPrimaryColor.value.set(this.supernovaPrimaryHex),this.supernovaCrescentUniforms.uSecondaryColor.value.set(this.supernovaSecondaryHex),this.supernovaCrescentsMesh.visible=!1;for(let h=0;h<ks;h++)this.supernovaSparkAngles[h]=h/ks*Math.PI*2+(Math.random()-.5)*.24,this.supernovaSparkSpeeds[h]=.62+Math.random()*.62,this.supernovaSparkHeights[h]=2+Math.random()*4.4;const o=t===0?fn:8;this.supernovaProminencesMesh.count=o;for(let h=0;h<o;h++){const l=s+h/o*Math.PI*2+(Math.random()-.5)*.34,c=t===2?a*.42:(Math.random()-.5)*.38,d=4.6+Math.random()*Math.min(8.5,this.supernovaMaxRadius*.58);Le.set(Math.cos(l)*1.15,4.54,Math.sin(l)*1.15),Fe.set(Math.cos(l+c)*d,.34,Math.sin(l+c)*d);const v=Le.distanceTo(Fe);De.position.copy(Le),De.lookAt(Fe),De.scale.set(1.15+Math.random()*.4,1.55+Math.random()*1.25,v),De.updateMatrix(),this.supernovaProminencesMesh.setMatrixAt(h,De.matrix)}this.supernovaProminencesMesh.instanceMatrix.needsUpdate=!0;const r=e?.enemyPositionsXZ,n=e?.targetEpicenterXZ;this.supernovaMeteorsUniforms.uCoreColor.value.set(this.supernovaPrimaryHex),this.supernovaMeteorsUniforms.uRimColor.value.set("#fef9c3");for(let h=0;h<wi;h++){const l=this.supernovaMeteorSlots[h],c=!!n&&h<4;if(l.active=c||t===1,l.impacted=!1,c&&n){const d=Math.atan2(n.z,n.x),v=h/4*Math.PI*2,S=h===0?0:1.05+h%2*.45;l.delaySec=h===0?.02:.05+h*.032,l.durationSec=h===0?.16:.22+h*.035,l.startX=Math.cos(d)*.95,l.startZ=Math.sin(d)*.95,l.targetX=n.x+Math.cos(v)*S,l.targetZ=n.z+Math.sin(v)*S,l.peakY=h===0?9.4:7.8+h*.65}else{l.delaySec=.11+h*.046+Math.random()*.03,l.durationSec=.38+Math.random()*.14;const d=s+h/wi*Math.PI*2;if(l.startX=Math.cos(d)*.95,l.startZ=Math.sin(d)*.95,r&&r.length>0&&h<r.length*2){const v=r[h%r.length],S=Math.hypot(v.x,v.z),u=S>this.supernovaMaxRadius&&S>.1?this.supernovaMaxRadius/S:1;l.targetX=v.x*u+(Math.random()-.5)*1.3,l.targetZ=v.z*u+(Math.random()-.5)*1.3}else{const v=4.5+Math.random()*Math.max(5.5,this.supernovaMaxRadius-5),S=d+(Math.random()-.5)*.52;l.targetX=Math.cos(S)*v,l.targetZ=Math.sin(S)*v}l.peakY=8.2+Math.random()*3.4}}return this.supernovaMeteorsMesh.visible=!1,this.supernovaGroup.visible=!0,t}triggerTidalTsunami(e){this.tsunamiVariant=this.pickNextVariant(this.tsunamiVariant);const t=this.tsunamiVariant,i=Ss.summarizeBuildInfusion(e?.modulesMap,this.infusionScratch);this.tsunamiActive=!0,this.tsunamiAgeSec=0,this.tsunamiDetonated=!1,this.tsunamiMistStep=0,this.tsunamiArcBoltTimer=0,this.tsunamiMaxRadius=Math.max(Ls.STORM_SURGE.radius,e?.effectiveRadius??Ls.STORM_SURGE.radius),this.tsunamiHasCryo=i.hasCryo,this.tsunamiHasStorm=i.hasStorm,this.tsunamiHasPlasma=i.hasPlasma,this.tsunamiBioHex=i.dominant==="VOID"?"#c084fc":i.dominant==="PLASMA"?"#fbbf24":i.dominant==="STORM"?"#fde047":"#38bdf8";const s=e?.aimRad??Math.random()*Math.PI*2,a=Math.random()<.5?1:-1,o=i.hasCryo?.85:0;for(let r=0;r<Dt;r++){const n=this.tsunamiCrescents[r];if(n.seed=Math.random()*30+r*2.13,t===0){const h=r===0,l=r%2;n.baseAngle=h?s:s+r/Dt*Math.PI*2+(Math.random()-.5)*.25,n.angularVel=(Math.random()-.5)*.22,n.arcHalfSpan=h?.88:.56+Math.random()*.2,n.delayNorm=h?0:l*.085+Math.random()*.03,n.speedMult=h?1.04:.94+Math.random()*.12,n.radialWidth=h?2.45:1.92+Math.random()*.35,n.heightMult=h?1.36:.88+Math.random()*.34,n.spiralSkew=(Math.random()-.5)*.16}else t===1?(n.baseAngle=s+r/Dt*Math.PI*2,n.angularVel=a*(1.28+r%2*.32),n.arcHalfSpan=.62+Math.random()*.16,n.delayNorm=r%2*.065,n.speedMult=.96+r%3*.05,n.radialWidth=2.05,n.heightMult=1.04+r%2*.22,n.spiralSkew=a*(.52+Math.random()*.18)):(n.baseAngle=s+r/Dt*Math.PI*2+(Math.random()-.5)*.22,n.angularVel=(Math.random()-.5)*.35,n.arcHalfSpan=.52+Math.random()*.18,n.delayNorm=r%3*.045,n.speedMult=.95+Math.random()*.14,n.radialWidth=1.85+Math.random()*.32,n.heightMult=1.12+Math.random()*.32,n.spiralSkew=(Math.random()-.5)*.22);if(e?.coneMaxRadius&&(r===0||r===1)){const h=Math.max(1.12,e.coneMaxRadius/Math.max(6,this.tsunamiMaxRadius));n.baseAngle=s+(r===0?0:(Math.random()-.5)*.24),n.angularVel=0,n.arcHalfSpan=r===0?.98:.78,n.delayNorm=r===0?0:.055,n.speedMult=r===0?h:h*.88,n.radialWidth=r===0?2.62:2.25,n.heightMult=r===0?1.54:1.28,n.spiralSkew=0}n.centerAngle=n.baseAngle,this.tsunamiCrescentAttrA.setXYZW(r,n.baseAngle,n.arcHalfSpan,1.65,n.radialWidth),this.tsunamiCrescentAttrB.setXYZW(r,1.38,n.spiralSkew,n.seed,0)}this.tsunamiCrescentUniforms.uCryoMix.value=o,this.tsunamiCrescentUniforms.uBioColor.value.set(this.tsunamiBioHex),this.tsunamiCrescentsMesh.visible=!1;for(let r=0;r<Is;r++)this.tsunamiSprayAngles[r]=r/Is*Math.PI*2+(Math.random()-.5)*.18,this.tsunamiSprayPhase[r]=Math.random();for(let r=0;r<Ds;r++)this.tsunamiGeyserAngles[r]=s+r/Ds*Math.PI*2+(Math.random()-.5)*.28,this.tsunamiGeyserDelay[r]=t===1?.04+r%2*.08:.06+r/Ds*.42;this.tsunamiGeyserUniforms.uWarmColor.value.set(i.hasCryo?"#38bdf8":"#0284c7"),this.tsunamiGeyserUniforms.uCoreColor.value.set("#f0f9ff");for(let r=0;r<Js;r++)this.tsunamiIceAngles[r]=r/Js*Math.PI*2+(Math.random()-.5)*.25,this.tsunamiIcePhase[r]=Math.random();return this.tsunamiIceShardsMesh.visible=!1,this.tsunamiGeysersMesh.visible=!1,this.tsunamiDrawbackRing.visible=!0,this.tsunamiGroup.visible=!0,t}triggerPrismOverdriveCast(e,t=0){this.overdriveVariant=this.pickNextVariant(this.overdriveVariant);const i=this.overdriveVariant;this.overdriveBeamPulseTimer=.08,this.prismOrderScratch.length=0;for(const l of e.values())this.prismOrderScratch.push(l);i===0?this.prismOrderScratch.sort((l,c)=>{de(l.q,l.r,we);const d=Math.hypot(we.x,we.z);de(c.q,c.r,we);const v=Math.hypot(we.x,we.z);return d-v}):i===1?this.prismOrderScratch.sort((l,c)=>{de(l.q,l.r,we);const d=((Math.atan2(we.z,we.x)-t)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);de(c.q,c.r,we);const v=((Math.atan2(we.z,we.x)-t)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return d-v}):this.prismOrderScratch.sort((l,c)=>(c.level??1)-(l.level??1));let s=0,a=0,o=0,r=4.54,n=0,h=0;for(let l=0;l<this.prismOrderScratch.length&&!(s>=Os);l++){const c=this.prismOrderScratch[l];de(c.q,c.r,we);const d=_h[c.type]??1.72,v=Wt[c.type]?.beamHaloHex??"#c084fc";Ve.set(v);const S=Math.atan2(we.z,we.x),u=i===0&&l>0?o:Math.cos(S)*1.25,p=i===0&&l>0?r:4.54,f=i===0&&l>0?n:Math.sin(S)*1.25;if(this.writeOverdriveConduitInstance(s,u,p,f,we.x,d,we.z,Ve)&&s++,i===0&&l>0&&h<co){Le.set(o,r+.18,n),Fe.set(we.x,d+.18,we.z);const M=Le.distanceTo(Fe);M>.3&&(De.position.copy(Le),De.lookAt(Fe),De.scale.set(.68,.55,M),De.updateMatrix(),this.overdriveLeyLinesMesh.setMatrixAt(h,De.matrix),this.overdriveLeyLinesMesh.setColorAt(h,Ve),h++)}if(o=we.x,r=d,n=we.z,a<this.coherencePrismBursts.length){const M=this.coherencePrismBursts[a++];M.x=we.x,M.y=0,M.z=we.z,M.primaryColor.set(v),M.active=!0,M.delaySec=.04+l*.048,M.ageSec=0,M.durationSec=.62}}if(s===0){Ve.set("#c084fc");for(let l=0;l<6;l++){const c=t+l/6*Math.PI*2;this.writeOverdriveConduitInstance(s,Math.cos(c)*1.25,4.54,Math.sin(c)*1.25,Math.cos(c)*4.2,.95,Math.sin(c)*4.2,Ve)&&s++}}return this.overdriveConduitCount=s,this.overdriveLeyLineCount=h,this.overdriveConduitAgeSec=0,this.overdriveConduitUniforms.uProgress.value=.01,this.overdriveConduitsMesh.count=s,this.overdriveSpiresMesh.count=s,this.overdriveConduitsMesh.visible=s>0,this.overdriveSpiresMesh.visible=s>0,s>0&&(this.overdriveConduitsMesh.instanceMatrix.needsUpdate=!0,this.overdriveConduitsMesh.instanceColor&&(this.overdriveConduitsMesh.instanceColor.needsUpdate=!0),this.overdriveSpiresMesh.instanceMatrix.needsUpdate=!0,this.overdriveSpiresMesh.instanceColor&&(this.overdriveSpiresMesh.instanceColor.needsUpdate=!0)),this.overdriveLeyLinesMesh.count=h,this.overdriveLeyLinesMesh.visible=h>0,h>0&&(this.overdriveLeyLinesMesh.instanceMatrix.needsUpdate=!0,this.overdriveLeyLinesMesh.instanceColor&&(this.overdriveLeyLinesMesh.instanceColor.needsUpdate=!0)),i}writeOverdriveConduitInstance(e,t,i,s,a,o,r,n){Le.set(t,i,s),Fe.set(a,o,r),_e.subVectors(Fe,Le);const h=_e.length();if(h<.2)return!1;const l=Math.min(3.8,1.25+h*.2);return De.position.copy(Le),De.lookAt(Fe),De.scale.set(1,l,h),De.updateMatrix(),this.overdriveConduitsMesh.setMatrixAt(e,De.matrix),this.overdriveConduitsMesh.setColorAt(e,n),this.overdriveSpireEndX[e]=a,this.overdriveSpireEndZ[e]=r,pe.set(a,2.15,r),ce.identity(),he.set(1,1,1),ne.compose(pe,ce,he),this.overdriveSpiresMesh.setMatrixAt(e,ne),this.overdriveSpiresMesh.setColorAt(e,n),!0}triggerDawnbreakerCast(e){this.dawnbreakerVariant=this.pickNextVariant(this.dawnbreakerVariant);const t=this.dawnbreakerVariant,i=Ss.summarizeBuildInfusion(e,this.infusionScratch);return this.dawnbreakerCastFlashAge=0,this.dawnbreakerSlamFired=!1,this.dawnTrailTimer=0,this.dawnOrbitalStrikeTimer=.22,this.dawnInfusionHex=t===2?"#c084fc":i.dominant==="SOLAR"?"#38bdf8":i.primaryHex,this.dawnHelixUniforms.uMode.value=t,this.dawnHelixUniforms.uInfusionColor.value.set(this.dawnInfusionHex),this.astrolabeSigilUniforms.uAccentColor.value.set(this.dawnInfusionHex),this.dawnFurrowUniforms.uPrimaryColor.value.set(t===2?"#fbbf24":"#fde68a"),this.dawnFurrowUniforms.uSecondaryColor.value.set(this.dawnInfusionHex),this.dawnMachRingUniforms.uPrimaryColor.value.set("#fde68a"),this.dawnMachRingUniforms.uSecondaryColor.value.set(this.dawnInfusionHex),this.dawnSkyPillarUniforms.uWarmColor.value.set(t===2?"#a855f7":"#f59e0b"),this.dawnSkyPillarUniforms.uCoreColor.value.set("#fef9c3"),this.dawnbreakerGroup.visible=!0,t}triggerCoherenceSurge(e,t,i,s){this.spawnRayPulseSleeves(e,s,.48);let a=0;for(const o of t.values()){if(a>=qt)break;if(!(i.length===0||i.includes(o.id)))continue;const n=Wt[o.type]?.beamHaloHex??"#fde68a";de(o.q,o.r,we);const h=this.coherencePrismBursts[a];h.x=we.x,h.y=0,h.z=we.z,h.primaryColor.set(n),h.active=!0,h.delaySec=Math.min(.22,.04+a*.035),h.ageSec=0,h.durationSec=.64,a++}if(a<qt){const o=Math.cos(s),r=Math.sin(s),n=this.coherencePrismBursts[a];n.x=o*1.38,n.y=3.06,n.z=r*1.38,n.primaryColor.set("#38bdf8"),n.active=!0,n.delaySec=0,n.ageSec=0,n.durationSec=.64}}spawnRayPulseSleeves(e,t,i){let s=0;for(let a=0;a<e.length&&s<Ci;a++){const o=e[a];if(o.isSpireCelestialBeam||o.isTeslaSeaFence)continue;const r=o.depth===0&&!o.isAutonomousPulse&&Math.hypot(o.startX,o.startZ)<1.8,n=o.startAnchorY??(r?4.54:1.72),h=o.endAnchorY??(o.hitModuleId?1.72:.52);r?Le.set(o.dirX*1.38,n,o.dirZ*1.38):Le.set(o.startX,n,o.startZ),Fe.set(o.endX,h,o.endZ);const l=Le.distanceTo(Fe);if(l<.2)continue;const c=this.coherenceRaySleeves[s++];De.position.copy(Le),De.lookAt(Fe);const d=o.depth===0?1.22:.96;De.scale.set(d,d,l),De.updateMatrix(),c.matrix.copy(De.matrix),c.primaryColor.set(o.haloHex||"#fde68a"),c.secondaryColor.set(o.coreHex||"#67e8f9"),c.active=!0,c.delaySec=Math.min(.24,o.depth*.052),c.ageSec=0,c.durationSec=i}if(s===0){const a=Math.cos(t),o=Math.sin(t);Le.set(a*1.38,4.54,o*1.38),Fe.set(a*16,.52,o*16);const r=this.coherenceRaySleeves[0];De.position.copy(Le),De.lookAt(Fe),De.scale.set(1.22,1.22,Le.distanceTo(Fe)),De.updateMatrix(),r.matrix.copy(De.matrix),r.primaryColor.set("#fde68a"),r.secondaryColor.set("#67e8f9"),r.active=!0,r.delaySec=0,r.ageSec=0,r.durationSec=i}}getTransientLightBoost(e){let t=0;if(this.supernovaActive)if(this.supernovaAgeSec<.095){const i=Math.sin(this.supernovaAgeSec/.095*Math.PI);t=Math.min(t,-.58*i)}else{const i=(this.supernovaAgeSec-.095)/Math.max(.2,this.supernovaDurationSec-.095),s=Math.max(0,1-i/.72);t=Math.max(t,s*1.42)}if(this.tsunamiActive&&this.tsunamiAgeSec<.095){const i=Math.sin(this.tsunamiAgeSec/.095*Math.PI);t=Math.min(t,-.38*i)}if(this.dawnbreakerCastFlashAge<.85)if(this.dawnbreakerCastFlashAge<.1){const i=Math.sin(this.dawnbreakerCastFlashAge/.1*Math.PI);t=Math.min(t,-.62*i)}else{const i=Math.max(0,1-(this.dawnbreakerCastFlashAge-.1)/.75);t=Math.max(t,i*1.24)}return e?t*.28:t}update(e){const t=mi(e.dt),{elapsedSec:i,reduceFlashes:s}=e;if(this.group.visible=e.visible,!e.visible)return;const a=s?.45:1,r=(this.supernovaActive?1:0)+(this.tsunamiActive?1:0)+(e.overdriveRemaining>.01||this.overdriveConduitCount>0?1:0)+(e.ultimateActiveTimer>.01?1:0)>=3||e.qualityTier==="LOW";let n=0;if(this.supernovaActive)if(this.supernovaAgeSec+=t,this.supernovaAgeSec>=this.supernovaDurationSec)this.supernovaActive=!1,this.supernovaGroup.visible=!1,this.supernovaCrescentsMesh.visible=!1;else{n++;const S=this.supernovaAgeSec/this.supernovaDurationSec,u=this.supernovaMaxRadius;if(this.supernovaImplosionUniforms.uTime.value=i,this.supernovaAgeSec<.1){const f=Math.min(1,this.supernovaAgeSec/.095);this.supernovaImplosionCore.visible=!0;const M=1.95*(1-f*.76);this.supernovaImplosionCore.scale.setScalar(M),this.supernovaImplosionUniforms.uOpacity.value=(.36+.62*f)*a}else{const f=Math.min(1,(this.supernovaAgeSec-.1)/.28);this.supernovaImplosionCore.visible=f<1,this.supernovaImplosionCore.scale.setScalar(.46+f*1.65),this.supernovaImplosionUniforms.uOpacity.value=(1-f)*.82*a}if(this.supernovaAgeSec>=.095){if(!this.supernovaDetonated&&(this.supernovaDetonated=!0,e.blackbodySmoke?.spawnRingBurst(0,.68,0,r?6:12,2.2,7.5,this.supernovaHasVoid?"PLASMA_SOOT":"FIRE_SOOT",{startScale:1.35,endScale:4.2,durationSec:1.5,initialHeat:.92,maxOpacity:.58,upwardSpeed:1.25}),e.refractionEffect?.triggerWave(0,1.2,0,{maxRadius:1.05,durationSec:.72,amplitude:.032,ringWidth:.095,tintHex:this.supernovaPrimaryHex}),e.refractionEffect?.triggerImpactFlash(.2,.09,this.supernovaSecondaryHex),e.onSpawnOceanBurstLight?.(0,0,this.supernovaPrimaryHex,18.5,1.48,1.25),e.onSpawnOceanRipple?.(0,0,this.supernovaPrimaryHex,1.35,u),this.supernovaHasStorm&&e.lightningPool)){const x=r?4:7;for(let C=0;C<x;C++){const b=this.supernovaAimRad+C/x*Math.PI*2+Math.random()*.3,w=6.5+Math.random()*5;e.lightningPool.spawnBolt(Math.cos(b)*1.25,4.54,Math.sin(b)*1.25,Math.cos(b)*w,.45,Math.sin(b)*w,C%2===0?"#fde047":"#38bdf8",{durationSec:.26,width:.16,jitter:.68,forks:r?1:2})}}const f=Math.min(1,(this.supernovaAgeSec-.095)/(this.supernovaDurationSec-.095)),M=1-Math.pow(1-f,2.55),g=1.45+(u-1.45)*M;this.supernovaVariant===2&&!this.supernovaEchoFired&&f>=.32&&(this.supernovaEchoFired=!0,e.onSpawnOceanRipple?.(0,0,this.supernovaSecondaryHex,1.12,u*.88),e.onSpawnOceanBurstLight?.(0,0,this.supernovaSecondaryHex,15,1.15,.75)),this.supernovaPillar.visible=!0;const _=.5+Math.sin(Math.min(1,f*1.5)*Math.PI)*.88;this.supernovaPillar.scale.set(_,1,_),this.supernovaPillarUniforms.uTime.value=i,this.supernovaPillarUniforms.uProgress.value=f,this.supernovaPillarUniforms.uIntensity.value=a,this.supernovaCrescentUniforms.uTime.value=i,this.supernovaCrescentUniforms.uIntensity.value=a;let y=!1;for(let x=0;x<cs;x++){const C=this.supernovaCrescents[x],b=Math.max(0,Math.min(1,(f-C.delayNorm)/Math.max(.2,1-C.delayNorm)));if(b<=.001){this.supernovaCrescentAttrB.setW(x,0);continue}y=!0;const w=1-Math.pow(1-b,2.45),R=1.35+(u*C.speedMult-1.35)*w,D=(1.35+Math.sin(Math.min(1,b*1.2)*Math.PI)*1.85)*C.heightMult*(1-b*.32);this.supernovaCrescentAttrA.setXYZW(x,C.baseAngle+b*C.angularVel,C.arcHalfSpan,R,C.radialWidth),this.supernovaCrescentAttrB.setXYZW(x,Math.max(.55,D),C.spiralSkew,C.seed,b)}this.supernovaCrescentsMesh.visible=y,y&&(this.supernovaCrescentAttrA.needsUpdate=!0,this.supernovaCrescentAttrB.needsUpdate=!0),this.supernovaSunburstDisc.visible=!0,this.supernovaSunburstDisc.scale.setScalar(g*1.04),this.supernovaSunburstUniforms.uTime.value=i,this.supernovaSunburstUniforms.uProgress.value=f,this.supernovaSunburstUniforms.uIntensity.value=a,this.supernovaProminencesMesh.visible=f<.78,this.supernovaProminencesMesh.visible&&(this.supernovaProminenceUniforms.uTime.value=i*1.4,this.supernovaProminenceUniforms.uProgress.value=Math.min(1,f/.76))}else this.supernovaPillar.visible=!1,this.supernovaSunburstDisc.visible=!1,this.supernovaProminencesMesh.visible=!1,this.supernovaCrescentsMesh.visible=!1;{let f=0;for(let M=0;M<wi;M++){const g=this.supernovaMeteorSlots[M];if(!g.active){he.setScalar(1e-4),ne.compose(pe.set(0,-20,0),ce.identity(),he),this.supernovaMeteorsMesh.setMatrixAt(M,ne);continue}const _=this.supernovaAgeSec-g.delaySec;if(_<0){he.setScalar(1e-4),ne.compose(pe.set(0,-20,0),ce.identity(),he),this.supernovaMeteorsMesh.setMatrixAt(M,ne);continue}if(_>=g.durationSec){g.impacted||(g.impacted=!0,e.onSpawnOceanRipple?.(g.targetX,g.targetZ,this.supernovaPrimaryHex,.92,5.2),e.onSpawnOceanBurstLight?.(g.targetX,g.targetZ,this.supernovaPrimaryHex,7.5,1.22,.55),e.blackbodySmoke?.spawnPlume({x:g.targetX,y:.42,z:g.targetZ,vx:0,vy:1.35,vz:0,startScale:.85,endScale:2.35,durationSec:.95,initialHeat:.92,maxOpacity:.48,style:"FIRE_SOOT"})),he.setScalar(1e-4),ne.compose(pe.set(0,-20,0),ce.identity(),he),this.supernovaMeteorsMesh.setMatrixAt(M,ne);continue}f++;const y=_/g.durationSec,x=Math.min(1,y+.04),C=T=>4.54*(1-T)+.25*T+4*T*(1-T)*(g.peakY-2.4),b=g.startX+(g.targetX-g.startX)*y,w=g.startZ+(g.targetZ-g.startZ)*y,R=C(y),D=g.startX+(g.targetX-g.startX)*x,I=g.startZ+(g.targetZ-g.startZ)*x,k=C(x);pe.set(b,R,w),_e.set(D-b,k-R,I-w),_e.lengthSq()>1e-6?_e.normalize():_e.copy(Yt),ce.setFromUnitVectors(Yt,_e),he.set(1.55,2.35,1.55),ne.compose(pe,ce,he),this.supernovaMeteorsMesh.setMatrixAt(M,ne)}this.supernovaMeteorsMesh.visible=f>0,f>0&&(this.supernovaMeteorsMesh.instanceMatrix.needsUpdate=!0)}const p=this.supernovaVariant===2?.68:.26;for(let f=0;f<ks;f++){const M=this.supernovaSparkAngles[f],g=this.supernovaSparkSpeeds[f],_=this.supernovaSparkHeights[f];if(this.supernovaAgeSec<.095){const y=this.supernovaAgeSec/.095,x=(1-y)*(4.2+g*2.5),C=Math.cos(M)*x,b=Math.sin(M)*x,w=4.54+(1-y)*(_-3);pe.set(C,w,b),_e.set(-C,4.54-w,-b),_e.lengthSq()>1e-5?_e.normalize():_e.copy(Yt),ce.setFromUnitVectors(Yt,_e),he.set(.76,1.48,.76)}else{const y=Math.min(1,(this.supernovaAgeSec-.095)/(this.supernovaDurationSec-.095)),x=Math.min(1.01,y+.025),C=1-Math.pow(1-y,2.25),b=1-Math.pow(1-Math.min(1,x),2.25),w=.85+C*u*g,R=.85+b*u*g,D=M+y*p,I=M+x*p,k=Math.cos(D)*w,T=Math.sin(D)*w,N=Math.max(.28,4.54*(1-C)+.34*C+Math.sin(y*Math.PI)*_*.76),H=Math.cos(I)*R,L=Math.sin(I)*R,U=Math.max(.26,4.54*(1-b)+.34*b+Math.sin(Math.min(1,x)*Math.PI)*_*.76);pe.set(k,N,T),_e.set(H-k,U-N,L-T),_e.lengthSq()>1e-6?_e.normalize():_e.copy(Yt),ce.setFromUnitVectors(Yt,_e);const F=Math.max(.001,1-y*.88);he.set(.75*F,(1.18+g*.65)*F,.75*F)}ne.compose(pe,ce,he),this.supernovaSparksMesh.setMatrixAt(f,ne)}this.supernovaSparksMesh.instanceMatrix.needsUpdate=!0,this.supernovaSparksMat.opacity=Math.max(0,.92*(1-Math.max(0,S-.52)/.48))}if(this.tsunamiActive)if(this.tsunamiAgeSec+=t,this.tsunamiAgeSec>=this.tsunamiDurationSec)this.tsunamiActive=!1,this.tsunamiGroup.visible=!1,this.tsunamiCrescentsMesh.visible=!1;else{n++;const S=this.tsunamiMaxRadius;if(this.tsunamiAgeSec<.095){const u=this.tsunamiAgeSec/.095;this.tsunamiDrawbackRing.visible=!0;const p=6.8*(1-u*.66);this.tsunamiDrawbackRing.scale.setScalar(p),this.tsunamiDrawbackUniforms.uTime.value=i,this.tsunamiDrawbackUniforms.uProgress.value=1-u*.7,this.tsunamiDrawbackUniforms.uOpacity.value=Math.sin(u*Math.PI)*.85*a,this.tsunamiCrescentsMesh.visible=!1,this.tsunamiGeysersMesh.visible=!1,this.tsunamiIceShardsMesh.visible=!1;for(let f=0;f<Is;f++){const M=this.tsunamiSprayAngles[f],g=(1-u)*(5.2+f%4*1.1)+1.4,_=Math.cos(M),y=Math.sin(M);pe.set(_*g,.34+u*.55,y*g),_e.set(-_,.25,-y).normalize(),ce.setFromUnitVectors(Yt,_e),he.set(.65,1.35,.65),ne.compose(pe,ce,he),this.tsunamiSprayMesh.setMatrixAt(f,ne)}this.tsunamiSprayMesh.instanceMatrix.needsUpdate=!0,this.tsunamiSprayMat.opacity=.78}else{this.tsunamiDrawbackRing.visible=!1,this.tsunamiDetonated||(this.tsunamiDetonated=!0,e.onSpawnOceanRipple?.(0,0,this.tsunamiBioHex,1.42,S),e.onSpawnOceanBurstLight?.(0,0,this.tsunamiBioHex,22,1.38,1.35));const u=Math.min(1,(this.tsunamiAgeSec-.095)/(this.tsunamiDurationSec-.095)),p=1-Math.pow(1-u,2.35),f=1.65+(S-1.65)*p,M=Math.max(.55,1.38+Math.sin(Math.min(1,u*1.18)*Math.PI*.85)*1.95*(1-ei(.68,1,u)*.65));this.tsunamiCrescentUniforms.uTime.value=i,this.tsunamiCrescentUniforms.uIntensity.value=s?.82:1;let g=!1;for(let x=0;x<Dt;x++){const C=this.tsunamiCrescents[x],b=Math.max(0,Math.min(1,(u-C.delayNorm)/Math.max(.2,1-C.delayNorm)));if(b<=.001){this.tsunamiCrescentAttrB.setW(x,0);continue}g=!0;const w=1-Math.pow(1-b,2.35),R=1.65+(S*C.speedMult-1.65)*w,D=C.baseAngle+b*C.angularVel;C.centerAngle=D,this.tsunamiCrescentAttrA.setXYZW(x,D,C.arcHalfSpan,R,C.radialWidth),this.tsunamiCrescentAttrB.setXYZW(x,M*C.heightMult,C.spiralSkew,C.seed,b)}this.tsunamiCrescentsMesh.visible=g,g&&(this.tsunamiCrescentAttrA.needsUpdate=!0,this.tsunamiCrescentAttrB.needsUpdate=!0);const _=.08+this.tsunamiMistStep*.24;if(this.tsunamiMistStep<3&&u>=_&&(this.tsunamiMistStep++,e.blackbodySmoke?.spawnRingBurst(0,.52,0,r?5:10,f*.94,3.4,this.tsunamiHasPlasma?"STEAM_GEYSER":"FROST_MIST",{startScale:1.15,endScale:3.1,durationSec:1.15,initialHeat:.55,maxOpacity:.44,upwardSpeed:.78}),this.tsunamiMistStep===1&&e.onSpawnOceanRipple?.(0,0,"#7dd3fc",1.08,S*.92)),(this.tsunamiHasStorm||this.tsunamiVariant===2)&&e.lightningPool&&u<.76){this.tsunamiArcBoltTimer+=t;const x=r?.28:.16;if(this.tsunamiArcBoltTimer>=x){this.tsunamiArcBoltTimer=0;const C=Math.floor(Math.random()*Dt),b=(C+1)%Dt,w=this.tsunamiCrescents[C],R=this.tsunamiCrescents[b],D=f*.96,I=w.centerAngle,k=R.centerAngle;e.lightningPool.spawnBolt(Math.cos(I)*D,M*.85,Math.sin(I)*D,Math.cos(k)*D,M*.82,Math.sin(k)*D,this.tsunamiHasStorm?"#fde047":"#7dd3fc",{durationSec:.16,width:.13,jitter:.55,forks:1})}}if(this.tsunamiVariant===1||this.tsunamiVariant===2){const x=this.tsunamiVariant===1?6:Ds;this.tsunamiGeysersMesh.count=x,this.tsunamiGeysersMesh.visible=!0,this.tsunamiGeyserUniforms.uTime.value=i,this.tsunamiGeyserUniforms.uProgress.value=u,this.tsunamiGeyserUniforms.uIntensity.value=a;for(let C=0;C<x;C++){const b=this.tsunamiGeyserDelay[C],w=Math.max(0,Math.min(1,(u-b)/.52));if(w<=.001||w>=1){he.setScalar(1e-4),ne.compose(pe.set(0,-20,0),ce.identity(),he),this.tsunamiGeysersMesh.setMatrixAt(C,ne);continue}const R=this.tsunamiVariant===1?u*1.45:0,D=this.tsunamiGeyserAngles[C]+R,I=this.tsunamiVariant===1?f*.96:3.4+(S-4.5)*Math.min(1,b*1.95+w*.35),k=Math.sin(w*Math.PI),T=(this.tsunamiVariant===1?3.8:4.6)*k,N=(this.tsunamiVariant===1?.95:1.15)*(.65+.35*k);pe.set(Math.cos(D)*I,.12,Math.sin(D)*I),ut.set(0,i*4.5+C,0),ce.setFromEuler(ut),he.set(N,Math.max(.2,T),N),ne.compose(pe,ce,he),this.tsunamiGeysersMesh.setMatrixAt(C,ne)}this.tsunamiGeysersMesh.instanceMatrix.needsUpdate=!0}else this.tsunamiGeysersMesh.visible=!1;if(this.tsunamiHasCryo){this.tsunamiIceShardsMesh.visible=!0,this.tsunamiIceShardUniforms.uOpacity.value=.9*(1-ei(.62,1,u))*a;for(let x=0;x<Js;x++){const C=this.tsunamiIcePhase[x],b=(u*2.2+C)%1,w=this.tsunamiIceAngles[x]+u*(this.tsunamiVariant===1?.85:.18),R=f+(C-.5)*1.4,D=.25+Math.sin(b*Math.PI)*(M*.95);pe.set(Math.cos(w)*R,D,Math.sin(w)*R),ut.set(Math.sin(w)*.48+b*1.4,-w,-Math.cos(w)*.48),ce.setFromEuler(ut);const I=Math.max(.001,Math.sin(b*Math.PI)*(1.25+x%3*.32)*(1-u*.45));he.set(I,I*1.35,I),ne.compose(pe,ce,he),this.tsunamiIceShardsMesh.setMatrixAt(x,ne)}this.tsunamiIceShardsMesh.instanceMatrix.needsUpdate=!0}else this.tsunamiIceShardsMesh.visible=!1;const y=this.tsunamiVariant===1?.82:.28;for(let x=0;x<Is;x++){const C=this.tsunamiSprayAngles[x]+u*y,b=this.tsunamiSprayPhase[x],w=(u*2.8+b)%1,R=Math.cos(C),D=Math.sin(C),I=f+(w-.35)*1.85,k=.28+M*(.72+Math.sin(w*Math.PI)*.52)*(1-w*.34);pe.set(R*I,k,D*I);const T=Math.cos(w*Math.PI)*.78-.22;_e.set(R*.8-D*.46,T,D*.8+R*.46).normalize(),ce.setFromUnitVectors(Yt,_e);const N=Math.max(.001,Math.sin(w*Math.PI)*(1-u*.58));he.set(.68*N,(1.08+x%3*.26)*N,.68*N),ne.compose(pe,ce,he),this.tsunamiSprayMesh.setMatrixAt(x,ne)}this.tsunamiSprayMesh.instanceMatrix.needsUpdate=!0,this.tsunamiSprayMat.opacity=.84*(1-ei(.64,1,u))}}if(this.overdriveConduitCount>0)if(this.overdriveConduitAgeSec+=t,this.overdriveConduitAgeSec>=this.overdriveConduitDurationSec)this.overdriveConduitCount=0,this.overdriveConduitsMesh.count=0,this.overdriveSpiresMesh.count=0,this.overdriveConduitsMesh.visible=!1,this.overdriveSpiresMesh.visible=!1;else{n+=this.overdriveConduitCount;const S=this.overdriveConduitAgeSec/this.overdriveConduitDurationSec;this.overdriveConduitUniforms.uTime.value=i,this.overdriveConduitUniforms.uProgress.value=S;const u=ei(.06,.26,S)*(1-ei(.38,1,S));this.overdriveSpireUniforms.uTime.value=i,this.overdriveSpireUniforms.uOpacity.value=u*.8*a;const p=.58+S*.58,f=.78+u*.52;ce.identity(),he.set(p,f,p);for(let M=0;M<this.overdriveConduitCount;M++)pe.set(this.overdriveSpireEndX[M],2.15,this.overdriveSpireEndZ[M]),ne.compose(pe,ce,he),this.overdriveSpiresMesh.setMatrixAt(M,ne);this.overdriveSpiresMesh.instanceMatrix.needsUpdate=!0}const h=e.overdriveRemaining>.01;if(this.overdrivePersistentGroup.visible=h,h){n++;const S=Math.min(1,e.overdriveRemaining/.45),u=Ss.summarizeBuildInfusion(e.modulesMap,this.infusionScratch);this.overdriveHaloMatA.uniforms.uTime.value=i,this.overdriveHaloMatA.uniforms.uOpacity.value=.88*S,this.overdriveHaloMatB.uniforms.uTime.value=-i*1.25,this.overdriveHaloMatB.uniforms.uOpacity.value=.82*S,this.overdriveBeaconCrown.rotation.z=i*1.25;const p=1.38+.07*Math.sin(i*7);this.overdriveBeaconCrown.scale.setScalar(p),this.overdriveBeaconBaseSigil.rotation.z=-i*.72,this.overdriveBeaconBaseSigil.scale.setScalar(2.34+.06*Math.cos(i*5.2)),this.overdriveVariant===0&&this.overdriveLeyLineCount>0?(this.overdriveLeyLinesMesh.visible=!0,this.overdriveLeyLineUniforms.uTime.value=i*1.2,this.overdriveLeyLineUniforms.uProgress.value=.36):this.overdriveLeyLinesMesh.visible=!1,this.overdriveVariant===1&&(this.overdriveBeamPulseTimer-=t,this.overdriveBeamPulseTimer<=0&&(this.overdriveBeamPulseTimer=.68,this.spawnRayPulseSleeves(e.raySegments,0,.4)));let f=0;const M=this.overdriveVariant===2;for(const y of e.modulesMap.values()){if(f>=Ns)break;de(y.q,y.r,we);const x=Wt[y.type]?.beamHaloHex??u.primaryHex;this.overdriveHostX[f]=we.x,this.overdriveHostZ[f]=we.z,this.overdriveHostColorHex[f]=x,Ve.set(x);const C=1.04+.06*Math.sin(i*8+f);pe.set(we.x,.76,we.z),ut.set(-Math.PI/2,0,i*1.5+f*.5),ce.setFromEuler(ut),he.setScalar(1.08*C),ne.compose(pe,ce,he),this.overdriveLowerHalosMesh.setMatrixAt(f,ne),this.overdriveLowerHalosMesh.setColorAt(f,Ve),pe.set(we.x,M?1.88:2.12,we.z),M?ut.set(-Math.PI/2+Math.sin(i*2.6+f)*.52,Math.cos(i*2.1+f*.7)*.48,-i*2.8-f*.6):ut.set(-Math.PI/2,0,-i*2.1-f*.4),ce.setFromEuler(ut),he.setScalar((M?.82:.68)*C),ne.compose(pe,ce,he),this.overdriveUpperHalosMesh.setMatrixAt(f,ne),this.overdriveUpperHalosMesh.setColorAt(f,Ve),f++}this.overdriveLowerHalosMesh.count=f,this.overdriveLowerHalosMesh.visible=f>0,this.overdriveUpperHalosMesh.count=f,this.overdriveUpperHalosMesh.visible=f>0,f>0&&(this.overdriveLowerHalosMesh.instanceMatrix.needsUpdate=!0,this.overdriveLowerHalosMesh.instanceColor&&(this.overdriveLowerHalosMesh.instanceColor.needsUpdate=!0),this.overdriveUpperHalosMesh.instanceMatrix.needsUpdate=!0,this.overdriveUpperHalosMesh.instanceColor&&(this.overdriveUpperHalosMesh.instanceColor.needsUpdate=!0)),ua.set(u.primaryHex),this.overdriveSparksMat.color.setRGB(.55+ua.r*.95,.55+ua.g*.95,.55+ua.b*.95);const g=Math.max(1,f),_=M?1.65:1.18;ce.identity();for(let y=0;y<vn;y++){const x=y%g,C=f>0?this.overdriveHostX[x]:0,b=f>0?this.overdriveHostZ[x]:0,w=f>0?.8:1.2,R=(i*_+y*.19)%1,D=y*2.39996+i*(M?3.2:2.1),I=(f>0?.62:1.65)+Math.sin(R*Math.PI)*.24;pe.set(C+Math.cos(D)*I,w+R*(f>0?1.85:4.2),b+Math.sin(D)*I);const k=Math.max(.001,Math.sin(R*Math.PI)*.44*S);he.set(k*.55,k*1.05,k*.55),ne.compose(pe,ce,he),this.overdriveSparksMesh.setMatrixAt(y,ne)}if(this.overdriveSparksMesh.instanceMatrix.needsUpdate=!0,e.lightningPool&&f>0){this.overdriveArcTimer+=t;const y=M?.24:.36,x=e.qualityTier==="LOW"?y*1.6:y;if(this.overdriveArcTimer>=x){this.overdriveArcTimer=0;const C=Math.floor(i*7.9+Math.random()*f)%f,b=this.overdriveHostX[C],w=this.overdriveHostZ[C],R=this.overdriveHostColorHex[C]||"#c084fc",D=Math.atan2(w,b);if(e.lightningPool.spawnBolt(Math.cos(D)*1.32,4.54,Math.sin(D)*1.32,b,1.72,w,R,{durationSec:.18,width:.14,jitter:.52,forks:1}),f>=2){const I=(C+1)%f;e.lightningPool.spawnBolt(b,1.72,w,this.overdriveHostX[I],1.72,this.overdriveHostZ[I],"#fde68a",{durationSec:.16,width:.12,jitter:.44,forks:1})}}}}this.dawnbreakerCastFlashAge<10&&(this.dawnbreakerCastFlashAge+=t);const l=e.ultimateActiveTimer>.01;if(this.dawnbreakerGroup.visible=l,l){n++;const S=Math.min(1,this.dawnbreakerCastFlashAge/.4),u=1-Math.pow(1-S,3),p=Math.min(1,e.ultimateActiveTimer/.45),f=(.35+.65*u)*(.88+.12*p);this.astrolabeRoot.scale.setScalar(f),this.astrolabeCrownOuter.rotation.set(-Math.PI/2+Math.sin(i*1.2)*.14,Math.cos(i*.95)*.12,i*1.05),this.astrolabeCrownInner.rotation.set(-Math.PI/2-Math.cos(i*1.5)*.16,-Math.sin(i*1.3)*.14,-i*1.65),this.astrolabeSunCore.rotation.y=i*2.6,this.astrolabeSunCore.scale.setScalar(.92+.14*Math.sin(i*11)),this.supernovaImplosionUniforms.uTime.value=i,this.supernovaImplosionUniforms.uVoidEclipseMix.value=this.dawnbreakerVariant===2?.9:0,this.supernovaImplosionUniforms.uOpacity.value=.88*p*a,this.astrolabeBaseSanctuary.rotation.z=-i*.52,this.astrolabeBaseSanctuary.scale.setScalar(3.05*f),this.astrolabeSigilUniforms.uTime.value=i,this.astrolabeSigilUniforms.uOpacity.value=.88*p*a,ce.identity();for(let y=0;y<gn;y++){const x=(i*.74+y*.137)%1,C=y*2.39996+i*1.08,b=1.45+y%4*.42+Math.sin(x*Math.PI)*.25;pe.set(Math.cos(C)*b,.55+x*8.4,Math.sin(C)*b);const w=Math.max(.001,Math.sin(x*Math.PI)*.5*p);he.set(w*.52,w*1.18,w*.52),ne.compose(pe,ce,he),this.dawnMotesMesh.setMatrixAt(y,ne)}if(this.dawnMotesMesh.instanceMatrix.needsUpdate=!0,!this.dawnbreakerSlamFired&&this.dawnbreakerCastFlashAge>=.11&&(this.dawnbreakerSlamFired=!0,e.blackbodySmoke?.spawnRingBurst(0,.75,0,r?5:10,2.3,7.8,"DAWN_STORM",{startScale:1.45,endScale:4.4,durationSec:1.85,initialHeat:.92,maxOpacity:.56,upwardSpeed:1.35}),e.refractionEffect?.triggerWave(0,1.4,0,{maxRadius:1.14,durationSec:.8,amplitude:.034,ringWidth:.105,tintHex:"#fde68a"}),e.refractionEffect?.triggerImpactFlash(.18,.09,"#fef08a"),e.onSpawnOceanBurstLight?.(0,0,"#fde68a",22,1.38,1.85),e.onSpawnOceanRipple?.(0,0,"#fde68a",1.45,24),e.lightningPool)){const y=r?4:6;for(let x=0;x<y;x++){const C=x/y*Math.PI*2+Math.random()*.4;e.lightningPool.spawnBolt(Math.cos(C)*.85,11.5,Math.sin(C)*.85,Math.cos(C)*6.8,.42,Math.sin(C)*6.8,x%2===0?"#fde68a":this.dawnInfusionHex,{durationSec:.26,width:.16,jitter:.72,forks:r?1:2})}}const M=this.dawnbreakerCastFlashAge>=.1?Math.min(1,(this.dawnbreakerCastFlashAge-.1)/.18)*p:0;if(this.dawnSkyPillar.visible=M>.02,this.dawnSkyPillar.visible){const y=.72+.09*Math.sin(i*9.5)+(1-Math.min(1,this.dawnbreakerCastFlashAge/.85))*.48;this.dawnSkyPillar.scale.set(y,1,y),this.dawnSkyPillarUniforms.uTime.value=i,this.dawnSkyPillarUniforms.uProgress.value=Math.min(.55,.12+this.dawnbreakerCastFlashAge*.12),this.dawnSkyPillarUniforms.uIntensity.value=M*a*.9}let g=null,_=0;for(let y=0;y<e.raySegments.length;y++){const x=e.raySegments[y];if(!(x.isAutonomousPulse||x.isSpireCelestialBeam||x.isTeslaSeaFence)){if(x.depth===0&&Math.hypot(x.startX,x.startZ)<1.8&&!g)g=x;else if(x.depth>=1&&_<Sn){const C=x.startAnchorY??1.72,b=x.endAnchorY??(x.hitModuleId?1.72:.52);Le.set(x.startX,C,x.startZ),Fe.set(x.endX,b,x.endZ),_e.subVectors(Fe,Le);const w=_e.length();w>.35&&(da.addVectors(Le,Fe).multiplyScalar(.5),_e.normalize(),ce.setFromUnitVectors(Yt,_e),he.set(.48,w,.48),ne.compose(da,ce,he),this.dawnChildSleevesMesh.setMatrixAt(_++,ne))}}}if(this.dawnChildSleevesMesh.count=_,this.dawnChildSleevesMesh.visible=_>0,_>0&&(this.dawnChildSleevesMesh.instanceMatrix.needsUpdate=!0),g){const y=g.endAnchorY??(g.hitModuleId?1.72:.52);Le.set(g.dirX*1.38,4.54,g.dirZ*1.38),Fe.set(g.endX,y,g.endZ),_e.subVectors(Fe,Le);const x=_e.length();if(x>.25){if(da.addVectors(Le,Fe).multiplyScalar(.5),_e.normalize(),ce.setFromUnitVectors(Yt,_e),this.dawnHelixMesh.visible=!0,this.dawnHelixMesh.position.copy(da),this.dawnHelixMesh.quaternion.copy(ce),this.dawnHelixMesh.scale.set(.84,x,.84),this.dawnHelixUniforms.uTime.value=i,this.dawnHelixUniforms.uOpacity.value=.86*p,this.dawnVortexRose.visible=!0,this.dawnVortexRose.position.set(g.endX,y+.06,g.endZ),this.dawnVortexRose.rotation.z=i*3,this.dawnVortexRose.scale.setScalar(1.08+.1*Math.sin(i*11)),this.dawnVortexMat.uniforms.uTime.value=i*1.4,this.dawnVortexMat.uniforms.uOpacity.value=.9*p,this.dawnbreakerVariant===0){this.dawnMachRingsMesh.visible=!0,this.dawnMachRingUniforms.uTime.value=i,this.dawnMachRingUniforms.uProgress.value=.72,this.dawnMachRingUniforms.uOpacity.value=.82*p*a;for(let R=0;R<po;R++){const D=(i*2.25+R/po)%1;pe.lerpVectors(Le,Fe,D);const I=(.48+D*.65)*Math.sin(D*Math.PI);he.setScalar(Math.max(.001,I)),ne.compose(pe,ce,he),this.dawnMachRingsMesh.setMatrixAt(R,ne)}this.dawnMachRingsMesh.instanceMatrix.needsUpdate=!0}else this.dawnMachRingsMesh.visible=!1;const C=Math.hypot(g.endX,g.endZ),b=4.2;if(C>b+1.2){this.dawnFurrowNodesMesh.visible=!0,this.dawnFurrowUniforms.uTime.value=i,this.dawnFurrowUniforms.uOpacity.value=.78*p*a,ut.set(-Math.PI/2,0,0),ce.setFromEuler(ut);for(let R=0;R<uo;R++){const D=(R+.5)/uo,I=b+(C-b)*D,k=g.dirX*I,T=g.dirZ*I;pe.set(k,.27,T);const N=(.72+Math.sin(i*9+R*1.3)*.14)*(.65+.45*D);he.set(N,N*1.45,N),ut.set(-Math.PI/2,0,-Math.atan2(g.dirZ,g.dirX)+Math.PI/2),ce.setFromEuler(ut),ne.compose(pe,ce,he),this.dawnFurrowNodesMesh.setMatrixAt(R,ne)}this.dawnFurrowNodesMesh.instanceMatrix.needsUpdate=!0}else this.dawnFurrowNodesMesh.visible=!1;this.dawnTrailTimer+=t;const w=r?.24:.12;if(this.dawnTrailTimer>=w){this.dawnTrailTimer=0;const R=.45+Math.random()*.55,D=g.endX*R,I=g.endZ*R,k=Math.hypot(D,I)>4,T=k?D:g.endX,N=k?I:g.endZ;e.blackbodySmoke?.spawnPlume({x:T,y:.42,z:N,vx:-g.dirZ*(Math.random()<.5?.85:-.85),vy:1.15,vz:g.dirX*(Math.random()<.5?.85:-.85),startScale:.88,endScale:2.55,durationSec:1.05,initialHeat:.88,maxOpacity:.44,style:k?"STEAM_GEYSER":"DAWN_STORM"}),e.onSpawnOceanBurstLight?.(g.endX,g.endZ,"#fde68a",10.5,1.12,.38),k&&e.onSpawnOceanRipple?.(T,N,"#fde68a",.65,4.8)}this.dawnOrbitalStrikeTimer-=t,this.dawnOrbitalStrikeTimer<=0&&(this.dawnOrbitalStrikeTimer=this.dawnbreakerVariant===2?.4:.58,this.dawnbreakerVariant===2&&e.lightningPool?(e.lightningPool.spawnBolt(g.endX+(Math.random()-.5)*1.5,11,g.endZ+(Math.random()-.5)*1.5,g.endX,.45,g.endZ,"#fde68a",{durationSec:.22,width:.17,jitter:.64,forks:r?1:2}),e.onSpawnOceanRipple?.(g.endX,g.endZ,"#c084fc",.95,6.2)):this.dawnbreakerVariant===1&&_>0&&this.spawnRayPulseSleeves(e.raySegments,0,.36))}else this.dawnHelixMesh.visible=!1,this.dawnVortexRose.visible=!1,this.dawnMachRingsMesh.visible=!1,this.dawnFurrowNodesMesh.visible=!1}else this.dawnHelixMesh.visible=!1,this.dawnVortexRose.visible=!1,this.dawnMachRingsMesh.visible=!1,this.dawnFurrowNodesMesh.visible=!1}let c=0;for(let S=0;S<this.coherenceRaySleeves.length;S++){const u=this.coherenceRaySleeves[S];if(!u.active)continue;if(u.delaySec>0){u.delaySec-=t,n++;continue}if(u.ageSec+=t,u.ageSec>=u.durationSec){u.active=!1;continue}n++;const p=u.ageSec/u.durationSec,f=c++;this.coherenceRaySleevesMesh.setMatrixAt(f,u.matrix),this.coherenceRaySleevesMesh.setColorAt(f,u.primaryColor),this.coherenceSleeveAttr.setXYZW(f,p,u.secondaryColor.r,u.secondaryColor.g,u.secondaryColor.b)}this.coherenceRaySleevesMesh.count=c,this.coherenceRaySleevesMesh.visible=c>0,c>0&&(this.coherenceSleeveUniforms.uTime.value=i,this.coherenceRaySleevesMesh.instanceMatrix.needsUpdate=!0,this.coherenceRaySleevesMesh.instanceColor&&(this.coherenceRaySleevesMesh.instanceColor.needsUpdate=!0),this.coherenceSleeveAttr.needsUpdate=!0);let d=0,v=0;for(let S=0;S<this.coherencePrismBursts.length;S++){const u=this.coherencePrismBursts[S];if(!u.active)continue;if(u.delaySec>0){u.delaySec-=t,n++;continue}if(u.ageSec+=t,u.ageSec>=u.durationSec){u.active=!1;continue}n++;const p=u.ageSec/u.durationSec,f=1-Math.pow(1-p,3),M=(1-ei(.28,1,p))*a,g=d++;if(pe.set(u.x,u.y+1.48,u.z),ut.set(-Math.PI/2,0,i*1.6+S*.9),ce.setFromEuler(ut),he.setScalar(.52+f*1.25),ne.compose(pe,ce,he),this.coherenceBurstStarsMesh.setMatrixAt(g,ne),this.coherenceBurstStarsMesh.setColorAt(g,u.primaryColor),this.coherenceBurstStarAttr.setXYZW(g,p,M*.9,0,0),pe.set(u.x,u.y+1.38,u.z),ce.identity(),he.setScalar(.62+f*1.18),ne.compose(pe,ce,he),this.coherenceBurstRingsMesh.setMatrixAt(g,ne),this.coherenceBurstRingsMesh.setColorAt(g,u.primaryColor),this.coherenceBurstRingAttr.setXYZW(g,p,M*.88,0,0),!(u.y>2.5)){const y=v++;pe.set(u.x,u.y+2.25,u.z),ce.identity(),he.set(.5+f*.55,.72+f*.4,.5+f*.55),ne.compose(pe,ce,he),this.coherenceBurstPillarsMesh.setMatrixAt(y,ne),this.coherenceBurstPillarsMesh.setColorAt(y,u.primaryColor),this.coherenceBurstPillarAttr.setXYZW(y,p,M*.68,0,0)}}this.coherenceBurstStarsMesh.count=d,this.coherenceBurstRingsMesh.count=d,this.coherenceBurstStarsMesh.visible=d>0,this.coherenceBurstRingsMesh.visible=d>0,d>0&&(this.coherenceBurstStarUniforms.uTime.value=i,this.coherenceBurstRingUniforms.uTime.value=i,this.coherenceBurstStarsMesh.instanceMatrix.needsUpdate=!0,this.coherenceBurstRingsMesh.instanceMatrix.needsUpdate=!0,this.coherenceBurstStarsMesh.instanceColor&&(this.coherenceBurstStarsMesh.instanceColor.needsUpdate=!0),this.coherenceBurstRingsMesh.instanceColor&&(this.coherenceBurstRingsMesh.instanceColor.needsUpdate=!0),this.coherenceBurstStarAttr.needsUpdate=!0,this.coherenceBurstRingAttr.needsUpdate=!0),this.coherenceBurstPillarsMesh.count=v,this.coherenceBurstPillarsMesh.visible=v>0,v>0&&(this.coherenceBurstPillarUniforms.uTime.value=i,this.coherenceBurstPillarsMesh.instanceMatrix.needsUpdate=!0,this.coherenceBurstPillarsMesh.instanceColor&&(this.coherenceBurstPillarsMesh.instanceColor.needsUpdate=!0),this.coherenceBurstPillarAttr.needsUpdate=!0),this.activeEffectsCount=n,n>this.peakEffectsCount&&(this.peakEffectsCount=n),Ve.setRGB(1,1,1)}clearAll(){this.supernovaActive=!1,this.supernovaGroup.visible=!1,this.supernovaCrescentsMesh.visible=!1,this.supernovaMeteorsMesh.visible=!1,this.tsunamiActive=!1,this.tsunamiGroup.visible=!1,this.tsunamiCrescentsMesh.visible=!1,this.tsunamiGeysersMesh.visible=!1,this.tsunamiIceShardsMesh.visible=!1,this.overdrivePersistentGroup.visible=!1,this.overdriveLeyLinesMesh.visible=!1,this.dawnbreakerGroup.visible=!1,this.dawnSkyPillar.visible=!1,this.dawnMachRingsMesh.visible=!1,this.dawnFurrowNodesMesh.visible=!1,this.dawnChildSleevesMesh.count=0,this.dawnChildSleevesMesh.visible=!1,this.supernovaDetonated=!1,this.supernovaEchoFired=!1,this.tsunamiDetonated=!1,this.dawnbreakerSlamFired=!1,this.tsunamiMistStep=0,this.overdriveConduitCount=0,this.overdriveLeyLineCount=0,this.overdriveConduitsMesh.count=0,this.overdriveLeyLinesMesh.count=0,this.overdriveSpiresMesh.count=0,this.overdriveConduitsMesh.visible=!1,this.overdriveSpiresMesh.visible=!1,this.coherenceRaySleevesMesh.count=0,this.coherenceRaySleevesMesh.visible=!1,this.coherenceBurstStarsMesh.count=0,this.coherenceBurstRingsMesh.count=0,this.coherenceBurstPillarsMesh.count=0,this.coherenceBurstStarsMesh.visible=!1,this.coherenceBurstRingsMesh.visible=!1,this.coherenceBurstPillarsMesh.visible=!1;for(let e=0;e<this.coherenceRaySleeves.length;e++)this.coherenceRaySleeves[e].active=!1;for(let e=0;e<this.coherencePrismBursts.length;e++)this.coherencePrismBursts[e].active=!1;this.activeEffectsCount=0}getWarmupMaterials(){return[this.supernovaImplosionMat,this.supernovaPillar.material,this.supernovaSunburstDisc.material,this.tsunamiDrawbackRing.material,this.overdriveBeaconCrown.material,this.overdriveBeaconBaseSigil.material,this.astrolabeSigilMat,this.dawnHelixMesh.material,this.dawnVortexMat.material,this.dawnSkyPillar.material]}getInstancedWarmupMaterials(){return[this.overdriveConduitsMesh.material,this.overdriveLeyLinesMesh.material,this.overdriveSpireMat,this.overdriveHaloMatA.material,this.overdriveHaloMatB.material,this.coherenceRaySleevesMesh.material,this.coherenceBurstStarsMesh.material,this.coherenceBurstRingsMesh.material,this.coherenceBurstPillarsMesh.material]}getInstancedNoColorWarmupMaterials(){return[this.supernovaCrescentsMesh.material,this.supernovaProminencesMesh.material,this.supernovaMeteorsMesh.material,this.supernovaSparksMat,this.tsunamiCrescentsMesh.material,this.tsunamiGeysersMesh.material,this.tsunamiIceShardsMesh.material,this.tsunamiSprayMat,this.overdriveSparksMat,this.dawnMotesMat,this.dawnChildSleevesMesh.material,this.dawnFurrowNodesMesh.material,this.dawnMachRingsMesh.material]}dispose(){this.unregisterTelemetry(),this.clearAll();for(let e=0;e<this.ownedMaterials.length;e++)this.ownedMaterials[e].dispose();this.ownedMaterials.length=0;for(let e=0;e<this.ownedGeometries.length;e++)this.ownedGeometries[e].dispose();this.ownedGeometries.length=0}}function ei(m,e,t){const i=Math.max(0,Math.min(1,(t-m)/Math.max(1e-5,e-m)));return i*i*(3-2*i)}const Bs=3,Cu=`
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
`,So=new te,ds=new G;class bu extends vh{waves=[];uWavePosArr=[];uWaveMetaArr=[];nextSlot=0;anticipationAge=99;anticipationDur=.15;anticipationPeak=0;waterEdgeAge=99;waterEdgeDur=.65;impactFlashAge=99;impactFlashDur=.08;impactFlashPeak=0;elapsedSec=0;constructor(){const e=[],t=[];for(let i=0;i<Bs;i++)e.push(new is(.5,.5,0,0)),t.push(new is(.08,1,.82,.42));super("ShockwaveRefractionEffect",Cu,{blendFunction:gh.NORMAL,uniforms:new Map([["uTime",new es(0)],["uAnyActive",new es(0)],["uRefractionScale",new es(1)],["uAnticipationDip",new es(0)],["uWaterEdgeRipple",new es(0)],["uImpactFlash",new es(0)],["uImpactTint",new es(new te(1,.85,.45))],["uWavePos",new es(e)],["uWaveMeta",new es(t)]])}),this.uWavePosArr=e,this.uWaveMetaArr=t;for(let i=0;i<Bs;i++)this.waves.push({active:!1,worldX:0,worldY:.5,worldZ:0,ageSec:0,durationSec:.65,maxRadius:.85,peakAmplitude:.035,ringWidth:.085,tintR:1,tintG:.82,tintB:.42})}triggerWave(e,t,i,s){let a=this.waves[this.nextSlot%Bs];for(let o=0;o<Bs;o++)if(!this.waves[o].active){a=this.waves[o];break}this.nextSlot=(this.nextSlot+1)%Bs,ds.set(s?.tintHex??"#fbbf24"),a.active=!0,a.worldX=e,a.worldY=t,a.worldZ=i,a.ageSec=0,a.durationSec=Math.max(.18,s?.durationSec??.68),a.maxRadius=s?.maxRadius??.92,a.peakAmplitude=s?.amplitude??.036,a.ringWidth=s?.ringWidth??.095,a.tintR=ds.r,a.tintG=ds.g,a.tintB=ds.b}triggerAnticipationDip(e=.72,t=.16){this.anticipationAge=0,this.anticipationDur=Math.max(.06,t),this.anticipationPeak=Math.min(1,Math.max(0,e))}triggerWaterEdgeRipple(e=.85){this.waterEdgeAge=0,this.waterEdgeDur=Math.max(.2,e)}triggerImpactFlash(e=.65,t=.095,i="#fde047"){this.impactFlashAge=0,this.impactFlashDur=Math.max(.04,t),this.impactFlashPeak=Math.min(1,Math.max(0,e)),ds.set(i);const s=this.uniforms.get("uImpactTint")?.value;s&&s.set(ds.r,ds.g,ds.b)}clearAll(){for(let e=0;e<Bs;e++)this.waves[e].active=!1,this.uWavePosArr[e].set(.5,.5,0,0);this.anticipationAge=99,this.waterEdgeAge=99,this.impactFlashAge=99,this.uniforms.get("uAnyActive").value=0,this.uniforms.get("uAnticipationDip").value=0,this.uniforms.get("uWaterEdgeRipple").value=0,this.uniforms.get("uImpactFlash").value=0}tick(e,t,i,s){this.elapsedSec+=e,this.uniforms.get("uTime").value=this.elapsedSec;const a=i?s?.48:1:0;this.uniforms.get("uRefractionScale").value=a;let o=!1;for(let l=0;l<Bs;l++){const c=this.waves[l];if(!c.active){this.uWavePosArr[l].w=0;continue}if(c.ageSec+=e,c.ageSec>=c.durationSec){c.active=!1,this.uWavePosArr[l].w=0;continue}const d=c.ageSec/c.durationSec,v=1-Math.pow(1-d,2.5),S=.03+c.maxRadius*v,u=Math.min(1,d/.08),p=Math.pow(1-d,1.55),f=c.peakAmplitude*u*p;So.set(c.worldX,c.worldY,c.worldZ).project(t);const M=So.x*.5+.5,g=So.y*.5+.5;this.uWavePosArr[l].set(M,g,S,f),this.uWaveMetaArr[l].set(c.ringWidth*(.85+.45*d),c.tintR,c.tintG,c.tintB),f>1e-4&&a>.001&&(o=!0)}let r=0;if(this.anticipationAge<this.anticipationDur){this.anticipationAge+=e;const l=Math.min(1,this.anticipationAge/this.anticipationDur);r=Math.sin(l*Math.PI)*this.anticipationPeak*(s?.35:1)}this.uniforms.get("uAnticipationDip").value=r,r>.001&&(o=!0);let n=0;if(this.waterEdgeAge<this.waterEdgeDur){this.waterEdgeAge+=e;const l=Math.min(1,this.waterEdgeAge/this.waterEdgeDur);n=Math.sin(Math.min(1,l*2.2)*Math.PI*.5)*Math.pow(1-l,1.35)*(s?.45:1)}this.uniforms.get("uWaterEdgeRipple").value=n,n>.001&&(o=!0);let h=0;if(this.impactFlashAge<this.impactFlashDur){this.impactFlashAge+=e;const l=Math.min(1,this.impactFlashAge/this.impactFlashDur);h=Math.pow(1-l,1.8)*this.impactFlashPeak*(s?.25:1)}this.uniforms.get("uImpactFlash").value=h,h>.001&&(o=!0),this.uniforms.get("uAnyActive").value=o?1:0}}function ql(){if(typeof window>"u")return 1;const m=Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio||1,e=Math.min(window.innerWidth||9999,window.innerHeight||9999);return!(typeof navigator<"u"&&((navigator.maxTouchPoints??0)>0||"ontouchstart"in window))&&e<=520&&m<1.75?Math.max(m,2):m}class Au{preset;emaAlpha;floorDpr;stepDownDelta;stepUpDelta;downscaleThresholdMs;downscaleHoldSec;severeThresholdMs;recoveryThresholdMs;recoveryHoldSec;onReliefChange;ceilingDpr;currentDpr;lastAppliedDpr;lastAppliedWidth=0;lastAppliedHeight=0;pendingDprResize=!1;pendingReliefNotify=null;transitionCooldownSec=0;emaFrameMs=16.67;lastFrameMs=16.67;frameHistoryRing=new Float32Array(60);frameSortScratch=new Float32Array(60);frameHistoryCursor=0;frameHistoryCount=0;lowFpsAccumSec=0;severeOverloadAccumSec=0;highHeadroomAccumSec=0;fastSpikeFrames=0;smaaRelieved=!1;shadowsRelieved=!1;stepDownCount=0;stepUpCount=0;telemetryOut;constructor(e={}){this.preset=e.initialPreset??"HIGH";const t=Math.max(5,Math.floor(e.emaWindowFrames??45));this.emaAlpha=2/(t+1),this.floorDpr=Math.max(.65,e.floorDpr??Vt[this.preset].minDynamicDpr),this.stepDownDelta=Math.max(.05,e.stepDownDelta??.15),this.stepUpDelta=Math.max(.05,e.stepUpDelta??.15),this.downscaleThresholdMs=e.downscaleThresholdMs??18.8,this.downscaleHoldSec=e.downscaleHoldSec??.85,this.severeThresholdMs=e.severeOverloadThresholdMs??1e3/38,this.recoveryThresholdMs=e.recoveryThresholdMs??14.8,this.recoveryHoldSec=e.recoveryHoldSec??5,this.onReliefChange=e.onFeatureReliefChange,this.ceilingDpr=this.computeCeilingDpr(),this.currentDpr=this.ceilingDpr,this.lastAppliedDpr=this.currentDpr,this.telemetryOut={fps:60,emaFrameMs:16.67,p95FrameMs:16.67,lastFrameMs:16.67,currentDpr:this.currentDpr,ceilingDpr:this.ceilingDpr,floorDpr:this.floorDpr,preset:this.preset,smaaRelieved:!1,shadowsRelieved:!1,stepDownCount:0,stepUpCount:0,drawCalls:0,triangles:0,geometries:0,textures:0,programs:0},typeof window<"u"&&(window.__getRenderPerfTelemetry=()=>this.getTelemetry())}computeCeilingDpr(){const e=ql(),t=Vt[this.preset].maxDpr;return Math.max(this.floorDpr,Math.min(e,t))}setQualityPreset(e,t,i,s,a){this.preset=e,this.floorDpr=Math.max(.65,Vt[e].minDynamicDpr),this.ceilingDpr=this.computeCeilingDpr(),this.currentDpr=this.ceilingDpr,this.lowFpsAccumSec=0,this.severeOverloadAccumSec=0,this.highHeadroomAccumSec=0,this.fastSpikeFrames=0,this.transitionCooldownSec=0,this.pendingDprResize=!1,this.pendingReliefNotify=null,(this.smaaRelieved||this.shadowsRelieved)&&(this.smaaRelieved=!1,this.shadowsRelieved=!1,this.onReliefChange?.({disableSmaa:!1,disableShadows:!1})),t&&this.applyPixelRatio(t,i,s,a,!0)}refreshDeviceCeiling(){this.ceilingDpr=this.computeCeilingDpr(),this.currentDpr>this.ceilingDpr&&(this.currentDpr=this.ceilingDpr)}getCurrentDpr(){return this.currentDpr}applyPixelRatio(e,t,i,s,a=!1){const o=e.domElement,r=Math.max(1,Math.round(i??(o.clientWidth||1))),n=Math.max(1,Math.round(s??(o.clientHeight||1)));!a&&Math.abs(this.currentDpr-this.lastAppliedDpr)<.02&&r===this.lastAppliedWidth&&n===this.lastAppliedHeight||(this.lastAppliedDpr=this.currentDpr,this.lastAppliedWidth=r,this.lastAppliedHeight=n,e.setPixelRatio(this.currentDpr),e.setSize(r,n,!1),t&&t.setSize(r,n))}applyPendingChanges(e,t,i,s){let a=!1;if(this.pendingReliefNotify){const o=this.pendingReliefNotify;this.pendingReliefNotify=null;const r=Vt[this.preset].enableShadows&&!o.disableShadows;e.shadowMap.enabled!==r&&(e.shadowMap.enabled=r),this.onReliefChange?.(o),a=!0}return this.pendingDprResize&&(this.pendingDprResize=!1,this.applyPixelRatio(e,t,i,s,!1),a=!0),a}recordFrame(e,t,i,s,a,o=!1){if(this.captureRendererInfo(t),o||!Number.isFinite(e)||e<=5e-4||e>.2)return!1;const r=e*1e3;if(this.lastFrameMs=r,this.emaFrameMs+=(r-this.emaFrameMs)*this.emaAlpha,this.frameHistoryRing[this.frameHistoryCursor]=r,this.frameHistoryCursor=(this.frameHistoryCursor+1)%this.frameHistoryRing.length,this.frameHistoryCount<this.frameHistoryRing.length&&this.frameHistoryCount++,r>23&&r<115?this.fastSpikeFrames++:this.fastSpikeFrames=0,this.transitionCooldownSec>0)return this.transitionCooldownSec=Math.max(0,this.transitionCooldownSec-e),!1;if(this.fastSpikeFrames>=3&&this.currentDpr>this.floorDpr+.01){this.fastSpikeFrames=0,this.lowFpsAccumSec=0,this.highHeadroomAccumSec=0;const h=Math.max(this.floorDpr,Math.round((this.currentDpr-Math.max(.2,this.stepDownDelta))*100)/100);if(Math.abs(h-this.currentDpr)>=.02)return this.currentDpr=h,this.stepDownCount++,this.pendingDprResize=!0,this.transitionCooldownSec=.55,!0}let n=!1;if(this.emaFrameMs>this.downscaleThresholdMs){if(this.lowFpsAccumSec+=e,this.highHeadroomAccumSec=0,this.currentDpr>this.floorDpr+.01){if(this.lowFpsAccumSec>=this.downscaleHoldSec){this.lowFpsAccumSec=0;const h=Math.max(this.floorDpr,Math.round((this.currentDpr-this.stepDownDelta)*100)/100);Math.abs(h-this.currentDpr)>=.02&&(this.currentDpr=h,this.stepDownCount++,this.pendingDprResize=!0,this.transitionCooldownSec=2,n=!0)}}else this.emaFrameMs>this.severeThresholdMs?(this.severeOverloadAccumSec+=e,this.severeOverloadAccumSec>=this.downscaleHoldSec&&(this.severeOverloadAccumSec=0,!this.smaaRelieved&&Vt[this.preset].enableSmaa?(this.smaaRelieved=!0,this.pendingReliefNotify={disableSmaa:!0,disableShadows:this.shadowsRelieved},this.transitionCooldownSec=2.5,n=!0):!this.shadowsRelieved&&Vt[this.preset].enableShadows&&(this.shadowsRelieved=!0,this.pendingReliefNotify={disableSmaa:this.smaaRelieved,disableShadows:!0},this.transitionCooldownSec=2.5,n=!0))):this.severeOverloadAccumSec=0;return n}if(this.lowFpsAccumSec=Math.max(0,this.lowFpsAccumSec-e*2),this.severeOverloadAccumSec=Math.max(0,this.severeOverloadAccumSec-e*2),this.emaFrameMs<this.recoveryThresholdMs){const h=this.smaaRelieved||this.shadowsRelieved,l=this.currentDpr<this.ceilingDpr-.01;if(h||l){if(this.highHeadroomAccumSec+=e,this.highHeadroomAccumSec>=this.recoveryHoldSec){if(this.highHeadroomAccumSec=0,this.shadowsRelieved)this.shadowsRelieved=!1,this.pendingReliefNotify={disableSmaa:this.smaaRelieved,disableShadows:!1},this.transitionCooldownSec=3,n=!0;else if(this.smaaRelieved)this.smaaRelieved=!1,this.pendingReliefNotify={disableSmaa:!1,disableShadows:!1},this.transitionCooldownSec=3,n=!0;else if(l){const c=Math.min(this.ceilingDpr,Math.round((this.currentDpr+this.stepUpDelta)*100)/100);Math.abs(c-this.currentDpr)>=.02&&(this.currentDpr=c,this.stepUpCount++,this.pendingDprResize=!0,this.transitionCooldownSec=3,n=!0)}}}else this.highHeadroomAccumSec=0}else this.highHeadroomAccumSec=0;return n}captureRendererInfo(e){const t=e.info;this.telemetryOut.drawCalls=t.render.calls,this.telemetryOut.triangles=t.render.triangles,this.telemetryOut.geometries=t.memory.geometries,this.telemetryOut.textures=t.memory.textures,this.telemetryOut.programs=t.programs?t.programs.length:0}getTelemetry(){const e=Math.max(1,this.emaFrameMs);let t=this.emaFrameMs;if(this.frameHistoryCount>0){const i=this.frameHistoryCount;for(let a=0;a<i;a++)this.frameSortScratch[a]=this.frameHistoryRing[a];for(let a=1;a<i;a++){const o=this.frameSortScratch[a];let r=a-1;for(;r>=0&&this.frameSortScratch[r]>o;)this.frameSortScratch[r+1]=this.frameSortScratch[r],r--;this.frameSortScratch[r+1]=o}const s=Math.min(i-1,Math.max(0,Math.floor((i-1)*.95)));t=this.frameSortScratch[s]}return this.telemetryOut.fps=Math.round(1e3/e*10)/10,this.telemetryOut.emaFrameMs=Math.round(this.emaFrameMs*100)/100,this.telemetryOut.p95FrameMs=Math.round(t*100)/100,this.telemetryOut.lastFrameMs=Math.round(this.lastFrameMs*100)/100,this.telemetryOut.currentDpr=this.currentDpr,this.telemetryOut.ceilingDpr=this.ceilingDpr,this.telemetryOut.floorDpr=this.floorDpr,this.telemetryOut.preset=this.preset,this.telemetryOut.smaaRelieved=this.smaaRelieved,this.telemetryOut.shadowsRelieved=this.shadowsRelieved,this.telemetryOut.stepDownCount=this.stepDownCount,this.telemetryOut.stepUpCount=this.stepUpCount,this.telemetryOut}dispose(){typeof window<"u"&&window.__getRenderPerfTelemetry&&delete window.__getRenderPerfTelemetry}}const ve={MAX_PINES:320,MAX_TIMBER_TRUNKS_AND_PILINGS:480,MAX_BOULDERS:384,MAX_RUNE_CRYSTALS:256,SUNKEN_ARCH_COUNT:5,BROKEN_AQUEDUCT_COUNT:4,SEA_STACK_COUNT:8,SEA_STACK_SURF_COUNT:18,SEA_STACK_PINE_COUNT:14,RUIN_BRASS_ACCENT_COUNT:15,RUIN_LANTERN_COUNT:9,RUNIC_OBELISK_COUNT:6,DISTANT_HORIZON_BEACON_COUNT:6,FROSTFANG_ICEBERG_COUNT:6,CALDERA_VENT_COUNT:6,ASTRAL_RING_COUNT:6,HARBOR_PYLON_COUNT:6};function $e(m){let e=0,t=!1;const i=[];for(let l=0;l<m.length;l++){m[l].color&&(t=!0);const c=m[l].geo;!m[l].flatNormals&&!c.attributes.normal&&c.computeVertexNormals();const d=c.index?c.toNonIndexed():c.clone();d.applyMatrix4(m[l].matrix),m[l].flatNormals||!d.attributes.normal?d.computeVertexNormals():d.normalizeNormals(),e+=d.attributes.position.count,i.push(d)}const s=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e*2),r=t?new Float32Array(e*3):null;let n=0;for(let l=0;l<i.length;l++){const c=i[l],d=c.attributes.position,v=c.attributes.normal,S=c.attributes.uv,u=d.count;if(s.set(d.array,n*3),v&&a.set(v.array,n*3),S){const p=S.array,f=Math.min(u*2,p.length);o.set(p.subarray(0,f),n*2)}if(r){const p=m[l].color,f=p?p.r:1,M=p?p.g:1,g=p?p.b:1;for(let _=0;_<u;_++){const y=(n+_)*3;r[y]=f,r[y+1]=M,r[y+2]=g}}n+=u,c.dispose()}const h=new qs;return h.setAttribute("position",new je(s,3)),h.setAttribute("normal",new je(a,3)),h.setAttribute("uv",new je(o,2)),r&&h.setAttribute("color",new je(r,3)),h.computeBoundingSphere(),h}function Cn(m,e=19,t=50,i=.58){m.fog=!0;const s=`agy_ruin_mist_v1_${e.toFixed(1)}_${t.toFixed(1)}_${i.toFixed(2)}`,a=m.customProgramCacheKey.bind(m);m.customProgramCacheKey=()=>`${a()}|${s}`;const o=m.onBeforeCompile.bind(m);return m.onBeforeCompile=(r,n)=>{o(r,n),r.vertexShader=r.vertexShader.replace("#include <common>",`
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
      `)},m.needsUpdate=!0,m}function xu(m){const e=new si({color:new G("#a5f3fc"),transparent:!0,opacity:.26,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return e.customProgramCacheKey=()=>"agy_seastack_surf_lace_v2",e.onBeforeCompile=t=>{t.uniforms.uSurfTime=m,t.vertexShader=t.vertexShader.replace("#include <common>",`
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
      `)},e.needsUpdate=!0,e}function bn(){const m=new Gs(.52,.56,8),e=new Gs(.43,.52,8),t=new Gs(.33,.48,8),i=new Gs(.21,.42,8),s=new Y().makeRotationY(0).setPosition(0,.44,0),a=new Y().makeRotationY(.39).setPosition(0,.74,0),o=new Y().makeRotationY(.78).setPosition(0,1.02,0),r=new Y().makeRotationY(1.17).setPosition(0,1.28,0),n=$e([{geo:m,matrix:s,flatNormals:!0},{geo:e,matrix:a,flatNormals:!0},{geo:t,matrix:o,flatNormals:!0},{geo:i,matrix:r,flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i.dispose(),n}function Bo(){const m=new Je(.14,.2,.76,6),e=new Gs(.14,.36,6),t=$e([{geo:m,matrix:new Y().makeTranslation(0,.38,0),flatNormals:!0},{geo:e,matrix:new Y().makeTranslation(0,.94,0),flatNormals:!0}]);return m.dispose(),e.dispose(),t}function Qe(m,e,t,i,s,a,o,r,n){const h=new Je(m,e,t,i,5,!1),l=h.attributes.position;for(let c=0;c<l.count;c++){let d=l.getX(c),v=l.getY(c)+t*.5,S=l.getZ(c);const u=Math.max(0,Math.min(1,v/Math.max(.01,t))),p=1+Math.sin(u*Math.PI*5+n)*.08*(1-u*.5);d*=p,S*=p;const f=Math.max(0,(u-.55)/.45);v+=(d*o+S*r)*1.15*f,d+=u*s,S+=u*a,l.setXYZ(c,d,v,S)}return h.computeVertexNormals(),h}function za(m,e,t=10){const i=m,s=e,a=[new K(.001,0),new K(s*1.36,0),new K(s*1.34,i*.07),new K(s*1.16,i*.1),new K(s*1.24,i*.13),new K(s*.96,i*.165),new K(s*1.04,i*.19),new K(s*.96,i*.42),new K(s*.86,i*.68),new K(s*.8,i*.83),new K(s*.94,i*.855),new K(s*.82,i*.875),new K(s*1.14,i*.94),new K(s*1.32,i*.965),new K(s*1.32,i*1),new K(.001,i*1)],o=new li(a,t);return o.computeVertexNormals(),o}function _u(){const m=new ki;m.moveTo(-.68,1.5),m.lineTo(-1.08,1.5),m.lineTo(-1.08,1.92),m.lineTo(-.98,2.04);const e=10,t=Math.atan2(2.04-1.5,-.98-.36),i=Math.acos(-.36/1.44);for(let u=1;u<=e;u++){const p=t+(i-t)*u/e;m.lineTo(.36+Math.cos(p)*1.44,1.5+Math.sin(p)*1.44)}m.lineTo(0,3.08),m.lineTo(.16,2.86),m.lineTo(.38,2.74),m.lineTo(.46,2.58),m.lineTo(.68,2.48),m.lineTo(.78,2.26),m.lineTo(.98,2.02),m.lineTo(1.06,1.76),m.lineTo(1.06,1.5),m.lineTo(.68,1.5);const s=12,a=Math.acos(.36/1.04);for(let u=1;u<=s;u++){const p=a*u/s;m.lineTo(-.36+Math.cos(p)*1.04,1.5+Math.sin(p)*1.04)}const o=Math.acos(-.36/1.04);for(let u=1;u<s;u++){const p=o+(Math.PI-o)*u/s;m.lineTo(.36+Math.cos(p)*1.04,1.5+Math.sin(p)*1.04)}m.closePath();const r=new Ii(m,{depth:.28,bevelEnabled:!0,bevelThickness:.055,bevelSize:.045,bevelSegments:2,curveSegments:8});r.translate(0,0,-.14),r.computeVertexNormals();const n=za(2.06,.24,10),h=za(2.06,.24,10),l=[new K(.001,0),new K(.14,0),new K(.12,.22),new K(.15,.26),new K(.08,.58),new K(.015,.86),new K(.001,.88)],c=new li(l,6);c.computeVertexNormals();const d=Qe(.38,.68,.92,6,-.06,.04,.15,.1,.4),v=Qe(.36,.64,.86,5,.08,-.05,-.18,.12,1.9),S=$e([{geo:r,matrix:new Y,flatNormals:!1},{geo:n,matrix:new Y().makeTranslation(-.87,-.52,0),flatNormals:!1},{geo:h,matrix:new Y().makeTranslation(.87,-.52,0),flatNormals:!1},{geo:c,matrix:new Y().makeTranslation(-.98,2,0),flatNormals:!1},{geo:d,matrix:new Y().makeTranslation(-.92,-1.05,.05),flatNormals:!0},{geo:v,matrix:new Y().makeTranslation(.92,-1.02,-.04),flatNormals:!0}]);return r.dispose(),n.dispose(),h.dispose(),c.dispose(),d.dispose(),v.dispose(),S}function Ru(){const m=za(2.82,.25,10),e=za(1.96,.23,10),t=new ki;t.moveTo(-1.44,2.78),t.lineTo(-1.16,2.54),t.lineTo(-.98,2.26),t.lineTo(-.58,2.26),t.lineTo(-.38,2.6),t.lineTo(-.1,2.88),t.lineTo(.24,3.06),t.lineTo(.56,3.14),t.lineTo(.46,3.28),t.lineTo(.62,3.42),t.lineTo(-1.34,3.42),t.lineTo(-1.46,3.18),t.lineTo(-1.34,3),t.closePath();const i=new Ii(t,{depth:.3,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});i.translate(0,0,-.15),i.computeVertexNormals();const s=new ki;s.moveTo(-1.36,3.4),s.lineTo(.58,3.4),s.lineTo(.52,3.54),s.lineTo(-1.32,3.54),s.closePath();const a=new Ii(s,{depth:.4,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:1});a.translate(0,0,-.2),a.computeVertexNormals();const o=Qe(.42,.72,.95,6,-.05,.06,.14,-.12,.8),r=Qe(.36,.66,.88,5,.1,-.04,-.2,.14,2.3),n=new Y().makeRotationZ(-.22).multiply(new Y().makeRotationX(.08));n.setPosition(.94,-.44,.1);const h=$e([{geo:m,matrix:new Y().makeTranslation(-.78,-.52,0),flatNormals:!1},{geo:i,matrix:new Y,flatNormals:!1},{geo:a,matrix:new Y,flatNormals:!1},{geo:e,matrix:n,flatNormals:!1},{geo:o,matrix:new Y().makeTranslation(-.8,-1.06,0),flatNormals:!0},{geo:r,matrix:new Y().makeTranslation(.96,-1.02,.08),flatNormals:!0}]);return m.dispose(),e.dispose(),i.dispose(),a.dispose(),o.dispose(),r.dispose(),h}function Pu(){const m=Qe(.86,1.48,2.35,7,.12,-.08,.2,-.14,.3),e=Qe(.46,.88,3.15,6,-.14,.1,-.24,.16,1.4),t=Qe(.52,1.04,1.75,6,.16,.14,.22,.18,2.6),i=Qe(.68,1.22,1.08,7,-.08,-.12,-.14,-.16,3.8),s=new Je(1.52,1.96,.72,8),a=new Y().makeRotationZ(.06).setPosition(-.26,-.35,.14),o=new Y().makeRotationZ(-.08).setPosition(.68,-.38,-.24),r=new Y().makeRotationX(.06).setPosition(.18,-.44,.72),n=new Y().makeTranslation(.05,-.52,.04),h=$e([{geo:m,matrix:new Y().makeTranslation(0,-.32,0),flatNormals:!0},{geo:e,matrix:a,flatNormals:!0},{geo:t,matrix:o,flatNormals:!0},{geo:i,matrix:r,flatNormals:!0},{geo:s,matrix:n,flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i.dispose(),s.dispose(),h}function Tu(){const m=new Wn(.76,1.5,28,2);m.rotateX(-Math.PI/2);const e=m.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getZ(t),a=Math.atan2(s,i),o=1+Math.sin(a*3+.5)*.12+Math.cos(a*5-.8)*.07;e.setXYZ(t,i*o,0,s*o)}return m.computeVertexNormals(),m}function Eu(){const m=[new K(.001,-.6),new K(.64,-.6),new K(.56,-.15),new K(.42,.08),new K(.46,.16),new K(.36,.26),new K(.28,1.25),new K(.22,1.72),new K(.3,1.8),new K(.19,1.9),new K(.04,2.08),new K(.001,2.1)],e=new li(m,6);e.computeVertexNormals();const t=Qe(.06,.26,1.25,5,-.14,.06,-.25,.1,.7),i=Qe(.05,.24,1.05,5,.12,-.08,.22,-.1,2.1),s=$e([{geo:e,matrix:new Y,flatNormals:!0},{geo:t,matrix:new Y().makeTranslation(-.36,-.55,.14),flatNormals:!0},{geo:i,matrix:new Y().makeTranslation(.34,-.58,-.12),flatNormals:!0}]);return e.dispose(),t.dispose(),i.dispose(),s}function ku(){const m=[new K(.001,.35),new K(.84,.35),new K(.68,.95),new K(.52,1.85),new K(.42,2.85),new K(.38,3.55),new K(.56,3.72),new K(.56,3.86),new K(.34,3.92),new K(.28,4.3),new K(.42,5.05),new K(.14,5.55),new K(.001,5.85)],e=new li(m,10);e.computeVertexNormals();const t=Qe(.75,1.38,2.15,6,.08,-.06,.16,-.12,.5),i=Qe(.1,.62,2.45,5,-.24,.14,-.32,.2,1.8),s=Qe(.12,.56,1.95,5,.22,-.16,.28,-.2,3.2),a=$e([{geo:e,matrix:new Y,flatNormals:!1},{geo:t,matrix:new Y().makeTranslation(0,-1.45,0),flatNormals:!0},{geo:i,matrix:new Y().makeTranslation(-.78,-1.35,.32),flatNormals:!0},{geo:s,matrix:new Y().makeTranslation(.74,-1.4,-.28),flatNormals:!0}]);return e.dispose(),t.dispose(),i.dispose(),s.dispose(),a}function bi(m,e,t,i,s,a){const o=new Jl(1,3),r=o.attributes.position;for(let n=0;n<r.count;n++){const h=r.getX(n),l=r.getY(n),c=r.getZ(n),d=l*.5+.5,v=Math.atan2(c,h),S=1-Math.abs(Math.sin(v*2+l*1.4+a)),u=1-Math.abs(Math.cos(v*3-l*2.1+a*1.7)),p=1-Math.abs(Math.sin(h*3.4-c*3.1+l*2.6+a*.8)),f=.72+(S*S*.26+u*u*.18+p*.12);let M,g;if(l<-.15){const C=Math.min(1,(-.15-l)/.85);M=(1.16-C*.42)*(.88+.12*S),g=-.06-C*.52}else{const C=(l+.15)/1.15,b=1-.11*Math.exp(-Math.pow((C-.08)*9,2));M=Math.pow(Math.max(.04,1-C*.86),.72)*b*f;const R=Math.pow(Math.max(0,1-Math.abs(h*.72-c*.68)),2.2)*.34*C;g=-.06+(Math.pow(C,.88)+R)*e}const _=Math.max(0,d-.35),y=h*m*M+_*i,x=c*t*M+_*s;r.setXYZ(n,y,g,x)}return o.computeVertexNormals(),o}function Iu(){const m=bi(1.22,2.28,1.08,.22,-.14,.35),e=bi(1.05,1.32,.92,-.26,.18,2.15),t=bi(.84,1.56,.78,.14,.22,3.85),i=bi(.36,.42,.3,.04,-.03,1.2),s=bi(.28,.34,.25,-.03,.04,4.6),a=$e([{geo:m,matrix:new Y().makeTranslation(-.08,0,-.05),flatNormals:!0},{geo:e,matrix:new Y().makeRotationY(.55).setPosition(-.68,-.04,.32),flatNormals:!0},{geo:t,matrix:new Y().makeRotationY(-.48).setPosition(.56,-.03,-.22),flatNormals:!0},{geo:i,matrix:new Y().makeRotationY(.9).setPosition(-1.34,-.08,-.44),flatNormals:!0},{geo:s,matrix:new Y().makeRotationY(-.7).setPosition(1.26,-.08,.52),flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i.dispose(),s.dispose(),a}function Du(){const m=Bo(),e=Bo(),t=new Y().makeRotationZ(-.48).multiply(new Y().makeRotationX(.22)).multiply(new Y().makeScale(.76,.88,.76));t.setPosition(.46,.34,.28);const i=new Y().makeRotationZ(.52).multiply(new Y().makeRotationX(-.24)).multiply(new Y().makeScale(.66,.76,.66));i.setPosition(-.54,.28,-.22);const s=$e([{geo:m,matrix:t,flatNormals:!0},{geo:e,matrix:i,flatNormals:!0}]);return m.dispose(),e.dispose(),s}function Ou(m){const e=new Lt({color:"#ffffff",roughness:.3,metalness:.04,envMap:m,envMapIntensity:1.25,fog:!0});return e.customProgramCacheKey=()=>"agy_glacial_iceberg_sss_v2",e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`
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
      `)},e.needsUpdate=!0,e}function Nu(m){return new Se({transparent:!0,depthWrite:!1,blending:ns,side:Te,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:m},vertexShader:`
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
    `})}function Bu(){const m=Qe(.14,.72,2.35,6,-.18,.1,-.35,.18,.6),e=Qe(.12,.68,2.05,5,.2,-.12,.32,-.2,2.2),t=Qe(.16,.64,1.65,5,.06,.2,.15,.28,3.8),i=$e([{geo:m,matrix:new Y().makeTranslation(-.52,-.45,.18),flatNormals:!0},{geo:e,matrix:new Y().makeTranslation(.5,-.45,-.2),flatNormals:!0},{geo:t,matrix:new Y().makeTranslation(.04,-.48,.52),flatNormals:!0}]);return m.dispose(),e.dispose(),t.dispose(),i}function An(m,e){const t=new Float32Array(e);for(let s=0;s<e;s++)t[s]=(s*.61803398875%1+1)%1;const i=new xe(t,1);return m.setAttribute("aWindPhase",i),i}class Lu{root=new fe;pbr;ownedGeometries=[];ownedMaterials=[];surfTimeUniform={value:0};pineCrownMesh;timberTrunkAndPilingMesh;basaltBoulderMesh;runeCrystalMesh;sunkenArchesMesh;brokenAqueductsMesh;seaStacksMesh;seaStackSurfMesh;seaStackPinesMesh;ruinBrassAccentsMesh;ruinLanternFlamesMesh;obeliskStoneMesh;obeliskRuneCoreMesh;obeliskRuneMaterial;horizonBeaconsMesh;horizonFlamesMesh;horizonFlameMaterial;twinLighthouseGroup=new fe;frostfangIcebergMesh;frostfangCrystalVeinMesh;frostfangWaterHaloMesh;calderaVentStoneMesh;calderaMagmaCrackMesh;astralMonolithRingMesh;harborHubRoot=new fe;harborStage1Group=new fe;harborStage2Group=new fe;harborStage3Group=new fe;harborCutterWheel=null;harborAstrolabeCrown=null;harborSailboats=[];sunkenArchAnchors=[];brokenAqueductAnchors=[];seaStackAnchors=[];horizonBeaconAnchors=[];calderaVentAnchors=[];staticOuterCarriers=[];glbOuterRuinsGroup=new fe;glbFrostfangGroup=new fe;glbFrostfangNodes=[];glbFrostfangLoaded=!1;glbCalderaGroup=new fe;glbCalderaNodes=[];glbCalderaLoaded=!1;glbAstralGroup=new fe;glbAstralNodes=[];glbAstralLoaded=!1;obeliskAnchors=[];icebergAnchors=[];icebergBaseAngles=[];icebergColliders=[];calderaVentColliders=[];astralRingAnchors=[];astralBaseAngles=[];astralRingColliders=[];worldScratch={x:0,z:0};activeRegion="SUNLIT_SHALLOWS";currentActIndex=1;greatSpireCount=0;activeSpireClusterIds=new Set;campaignCompleted=!1;obeliskLiftCurrent=0;obeliskGlowCurrent=.2;horizonFlameCurrent=.08;harborStage="INITIAL";disposed=!1;constructor(e){this.pbr=e,this.root.name="InstancedDioramaBatcherRoot";const t=this.trackGeo(bn());An(t,ve.MAX_PINES);const i=this.pbr.getWindFoliageMaterial("#1c6b43",{anchorY:.12,fullSwayY:1.45,amplitude:.15,frequency:2.25,flutter:.026});this.pineCrownMesh=new J(t,i,ve.MAX_PINES),this.pineCrownMesh.count=0,this.pineCrownMesh.castShadow=!0,this.pineCrownMesh.receiveShadow=!0;const s=this.trackGeo(new Je(.075,.105,.65,6)),a=this.pbr.getWetTimber("#5c3a21");this.timberTrunkAndPilingMesh=new J(s,a,ve.MAX_TIMBER_TRUNKS_AND_PILINGS),this.timberTrunkAndPilingMesh.count=0,this.timberTrunkAndPilingMesh.castShadow=!0,this.timberTrunkAndPilingMesh.receiveShadow=!0;const o=this.trackGeo(new nr(.32,0)),r=this.pbr.getWeatheredRock("BASALT","#29384d",!0);this.basaltBoulderMesh=new J(o,r,ve.MAX_BOULDERS),this.basaltBoulderMesh.count=0,this.basaltBoulderMesh.castShadow=!0,this.basaltBoulderMesh.receiveShadow=!0;const n=this.trackGeo(Bo()),h=this.trackMat(new Lt({color:"#ffffff",emissive:"#38bdf8",emissiveIntensity:.85,roughness:.16,metalness:.12}));this.runeCrystalMesh=new J(n,h,ve.MAX_RUNE_CRYSTALS),this.runeCrystalMesh.setColorAt(0,new G("#38bdf8")),this.runeCrystalMesh.count=0,this.root.add(this.pineCrownMesh,this.timberTrunkAndPilingMesh,this.basaltBoulderMesh,this.runeCrystalMesh);const l=r.envMap,c=this.trackMat(Cn(Cr({variant:"LIMESTONE",colorHex:"#5b738b",normalScale:.96,enableWaterlineWetness:!0,waterlineMinY:-.25,waterlineMaxY:.78,wetAlbedoScale:.36,wetRoughnessScale:.2,envMap:l}),44,68,.34)),d=this.trackMat(Cn(Cr({variant:"BASALT",colorHex:"#2b4259",normalScale:1.08,enableWaterlineWetness:!0,waterlineMinY:-.3,waterlineMaxY:.82,wetAlbedoScale:.34,wetRoughnessScale:.18,envMap:l}),44,68,.36)),v=this.trackMat(xu(this.surfTimeUniform)),S=this.pbr.getMaritimeBrass("GILDED_GOLD","#fbbf24","#f59e0b",.22),u=this.trackMat(new Lt({color:"#fef3c7",emissive:"#fbbf24",emissiveIntensity:1.65,roughness:.12,fog:!0})),p=this.trackGeo(_u());this.sunkenArchesMesh=new J(p,c,ve.SUNKEN_ARCH_COUNT),this.sunkenArchesMesh.castShadow=!0,this.sunkenArchesMesh.receiveShadow=!0;const f=this.trackGeo(Ru());this.brokenAqueductsMesh=new J(f,c,ve.BROKEN_AQUEDUCT_COUNT),this.brokenAqueductsMesh.castShadow=!0,this.brokenAqueductsMesh.receiveShadow=!0;const M=this.trackGeo(Pu());this.seaStacksMesh=new J(M,d,ve.SEA_STACK_COUNT),this.seaStacksMesh.castShadow=!0,this.seaStacksMesh.receiveShadow=!0;const g=this.trackGeo(bn());An(g,ve.SEA_STACK_PINE_COUNT),this.seaStackPinesMesh=new J(g,i,ve.SEA_STACK_PINE_COUNT),this.seaStackPinesMesh.count=0;const _=this.trackGeo(new as(.62,.065,8,24));this.ruinBrassAccentsMesh=new J(_,S,ve.RUIN_BRASS_ACCENT_COUNT),this.ruinBrassAccentsMesh.count=0;const y=this.trackGeo(new Bt(.28,1));y.scale(.85,1.32,.85),y.computeVertexNormals(),this.ruinLanternFlamesMesh=new J(y,u,ve.RUIN_LANTERN_COUNT),this.ruinLanternFlamesMesh.count=0;const x=this.trackGeo(Tu());this.seaStackSurfMesh=new J(x,v,ve.SEA_STACK_SURF_COUNT),this.seaStackSurfMesh.renderOrder=1;const C=this.trackGeo(Eu());this.obeliskStoneMesh=new J(C,c,ve.RUNIC_OBELISK_COUNT),this.obeliskStoneMesh.castShadow=!0;const b=this.trackGeo(new Bt(.36,0));b.scale(.82,1.45,.82),b.computeVertexNormals(),this.obeliskRuneMaterial=this.trackMat(new Lt({color:"#e0f2fe",emissive:"#38bdf8",emissiveIntensity:1.25,roughness:.12,fog:!0})),this.obeliskRuneCoreMesh=new J(b,this.obeliskRuneMaterial,ve.RUNIC_OBELISK_COUNT);const w=this.trackGeo(ku());this.horizonBeaconsMesh=new J(w,c,ve.DISTANT_HORIZON_BEACON_COUNT);const R=this.trackGeo(new Bt(.42,0));R.scale(.82,1.32,.82),R.computeVertexNormals(),this.horizonFlameMaterial=this.trackMat(new Lt({color:"#fef08a",emissive:"#fbbf24",emissiveIntensity:.08,roughness:.14,fog:!0})),this.horizonFlamesMesh=new J(R,this.horizonFlameMaterial,ve.DISTANT_HORIZON_BEACON_COUNT),this.buildShatteredTwinLighthouse(c,d,S,u),this.populateOuterReefStorytelling();const D=this.bakeStaticOuterReefCarriers(c,d,S,u);this.staticOuterCarriers=D,this.root.add(...D,this.glbOuterRuinsGroup,this.seaStackPinesMesh,this.seaStackSurfMesh,this.obeliskStoneMesh,this.obeliskRuneCoreMesh,this.horizonFlamesMesh),this.mountDistantHorizonGlbRuins();const I=this.trackGeo(Iu()),k=this.trackMat(Ou(l));this.frostfangIcebergMesh=new J(I,k,ve.FROSTFANG_ICEBERG_COUNT),this.frostfangIcebergMesh.castShadow=!0,this.frostfangIcebergMesh.receiveShadow=!0;const T=this.trackGeo(Du()),N=this.trackMat(new Lt({color:"#e0f2fe",emissive:"#22d3ee",emissiveIntensity:.92,roughness:.1,metalness:.12,envMap:l,envMapIntensity:1.6,fog:!0}));this.frostfangCrystalVeinMesh=new J(T,N,ve.FROSTFANG_ICEBERG_COUNT);const H=this.trackGeo(new et(4.8,4.8,1,1));H.rotateX(-Math.PI/2);const L=this.trackMat(Nu(this.surfTimeUniform));this.frostfangWaterHaloMesh=new J(H,L,ve.FROSTFANG_ICEBERG_COUNT),this.frostfangWaterHaloMesh.renderOrder=1;const U=this.trackGeo(Bu());this.calderaVentStoneMesh=new J(U,d,ve.CALDERA_VENT_COUNT);const F=this.trackGeo(new nr(.68,0)),j=this.pbr.getEtherCore("#f43f5e",1.52);this.calderaMagmaCrackMesh=new J(F,j,ve.CALDERA_VENT_COUNT);const se=this.trackGeo(new as(1.9,.085,8,28)),ae=this.pbr.getMaritimeBrass("GILDED_GOLD","#fde047","#c084fc",.16);this.astralMonolithRingMesh=new J(se,ae,ve.ASTRAL_RING_COUNT),this.populateRegionLandmarks(),this.root.add(this.frostfangWaterHaloMesh,this.frostfangIcebergMesh,this.frostfangCrystalVeinMesh,this.glbFrostfangGroup,this.calderaVentStoneMesh,this.calderaMagmaCrackMesh,this.glbCalderaGroup,this.glbAstralGroup,this.astralMonolithRingMesh),this.mountRegionLandmarkGlbs(),this.buildEvolvingHarborHub(),this.root.add(this.harborHubRoot),this.setRegion("SUNLIT_SHALLOWS"),this.setHarborHubState({visible:!0,stage:"INITIAL"})}syncArchipelagoIslands(e){let t=0,i=0,s=0,a=0;this.activeSpireClusterIds.clear();const o=B.m4a,r=B.v3a,n=B.qa,h=B.v3b,l=B.eulerA,c=B.colA;for(const d of e.values()){if(d.isGreatSpire&&this.activeSpireClusterIds.add(d.clusterId),!Ae.hasFailed(sc[d.biome]))continue;de(d.q,d.r,this.worldScratch);const v=this.worldScratch.x,S=this.worldScratch.z,u=Ee.HEX_HEIGHT,p=(d.q*73856093^d.r*19349663^2654435769)>>>0,f=ft(p||1),M=d.rotationSteps*Math.PI/3,g=d.biome==="WIND_CLIFF"?4:2;for(let x=0;x<g&&s<ve.MAX_BOULDERS;x++){const C=M+f.nextRange(0,Math.PI*2),b=Ee.HEX_SIZE*f.nextRange(.74,.92),w=f.nextRange(.55,1.05);r.set(v+Math.cos(C)*b,.08+f.nextRange(-.04,.14),S+Math.sin(C)*b),l.set(f.nextRange(-.3,.3),f.nextRange(0,Math.PI*2),f.nextRange(-.3,.3)),n.setFromEuler(l),h.set(w*1.15,w*.78,w),o.compose(r,n,h),this.basaltBoulderMesh.setMatrixAt(s++,o)}const _=d.biome==="EMERALD_GROVE"?5:d.biome==="AMBER_VILLAGE"||d.biome==="WIND_CLIFF"?2:0;for(let x=0;x<_&&t<ve.MAX_PINES;x++){const C=M+x*Math.PI*2/Math.max(1,_)+f.nextRange(-.25,.25),b=Ee.HEX_SIZE*f.nextRange(.42,.68),w=f.nextRange(.72,1.12)*(d.isGreatSpire?1.15:1),R=v+Math.cos(C)*b,D=S+Math.sin(C)*b;r.set(R,u+.02,D),l.set(0,f.nextRange(0,Math.PI*2),0),n.setFromEuler(l),h.setScalar(w),o.compose(r,n,h),this.pineCrownMesh.setMatrixAt(t++,o),i<ve.MAX_TIMBER_TRUNKS_AND_PILINGS&&(r.set(R,u+.24*w,D),h.set(w,w*.85,w),o.compose(r,n,h),this.timberTrunkAndPilingMesh.setMatrixAt(i++,o))}if(d.biome==="AMBER_VILLAGE")for(let x=0;x<4&&i<ve.MAX_TIMBER_TRUNKS_AND_PILINGS;x++){const C=M+(x<2?0:Math.PI/3)+(x%2===0?-.14:.14),b=Ee.HEX_SIZE*.94;r.set(v+Math.cos(C)*b,.18,S+Math.sin(C)*b),l.set(0,C,0),n.setFromEuler(l),h.set(1.1,1.15,1.1),o.compose(r,n,h),this.timberTrunkAndPilingMesh.setMatrixAt(i++,o)}const y=d.biome==="CRYSTAL_REEF"?4:d.biome==="RUNIC_PLATEAU"?3:d.isGreatSpire?2:0;if(y>0){c.set(Co[d.biome].accentColor);for(let x=0;x<y&&a<ve.MAX_RUNE_CRYSTALS;x++){const C=M+x*Math.PI*2/y+f.nextRange(-.22,.22),b=Ee.HEX_SIZE*f.nextRange(.45,.72),w=f.nextRange(.65,1.18)*(d.isGreatSpire?1.25:1);r.set(v+Math.cos(C)*b,u-.04,S+Math.sin(C)*b),l.set(f.nextRange(-.22,.22),f.nextRange(0,Math.PI*2),f.nextRange(-.22,.22)),n.setFromEuler(l),h.setScalar(w),o.compose(r,n,h),this.runeCrystalMesh.setMatrixAt(a,o),this.runeCrystalMesh.setColorAt(a,c),a++}}}this.pineCrownMesh.count=t,this.timberTrunkAndPilingMesh.count=i,this.basaltBoulderMesh.count=s,this.runeCrystalMesh.count=a,this.finalizeDynamicInstancedMesh(this.pineCrownMesh),this.finalizeDynamicInstancedMesh(this.timberTrunkAndPilingMesh),this.finalizeDynamicInstancedMesh(this.basaltBoulderMesh),this.finalizeDynamicInstancedMesh(this.runeCrystalMesh),this.runeCrystalMesh.instanceColor&&(this.runeCrystalMesh.instanceColor.needsUpdate=!0),this.greatSpireCount=this.activeSpireClusterIds.size}setRegion(e){const t=e in Ys?e:"SUNLIT_SHALLOWS";this.activeRegion=t;const i=t==="FROSTFANG_FJORD";this.frostfangIcebergMesh.visible=i&&!this.glbFrostfangLoaded,this.frostfangCrystalVeinMesh.visible=i&&!this.glbFrostfangLoaded,this.glbFrostfangGroup.visible=i&&this.glbFrostfangLoaded,this.frostfangWaterHaloMesh.visible=i;const s=t==="OBSIDIAN_CALDERA";this.calderaVentStoneMesh.visible=s&&!this.glbCalderaLoaded,this.calderaMagmaCrackMesh.visible=s&&!this.glbCalderaLoaded,this.glbCalderaGroup.visible=s&&this.glbCalderaLoaded;const a=t==="ASTRAL_HORIZON";this.glbAstralGroup.visible=a&&this.glbAstralLoaded,this.astralMonolithRingMesh.visible=a}setActAndSpireState(e,t,i=!1){this.currentActIndex=Math.max(1,Math.min(4,Math.floor(e))),this.greatSpireCount=Math.max(0,Math.floor(t)),this.campaignCompleted=i}setHarborHubState(e){this.harborHubRoot.visible=e.visible,this.harborStage=e.stage,this.harborStage1Group.visible=e.visible,this.harborStage2Group.visible=e.visible&&(e.stage==="DEVELOPED"||e.stage==="CITADEL"),this.harborStage3Group.visible=e.visible&&e.stage==="CITADEL"}syncHarborFromSave(e,t,i){const s=Rh(e,t);return this.setHarborHubState({visible:i,stage:s}),s}getHarborStage(){return this.harborStage}getActiveIcebergColliders(){return this.activeRegion==="FROSTFANG_FJORD"?this.icebergColliders:[]}getActiveCalderaVentColliders(){return this.activeRegion==="OBSIDIAN_CALDERA"?this.calderaVentColliders:[]}getActiveAstralRingColliders(){return this.activeRegion==="ASTRAL_HORIZON"?this.astralRingColliders:[]}appendOceanShorelineAnchors(e,t,i){let s=t;for(let a=0;a<this.seaStackAnchors.length&&s<i;a++){const o=this.seaStackAnchors[a];e[s++].set(o.x,o.z,2.25*o.scaleX,2)}if(this.activeRegion==="FROSTFANG_FJORD")for(let a=0;a<this.icebergAnchors.length&&s<i;a++){const o=this.icebergAnchors[a],r=Math.cos(o.orbitAngle)*o.orbitRadius,n=Math.sin(o.orbitAngle)*o.orbitRadius;e[s++].set(r,n,1.85*o.scale,2)}else if(this.activeRegion==="OBSIDIAN_CALDERA")for(let a=0;a<this.calderaVentAnchors.length&&s<i;a++){const o=this.calderaVentAnchors[a];e[s++].set(o.x,o.z,2.35*o.scale,2)}else if(this.activeRegion==="ASTRAL_HORIZON")for(let a=0;a<this.astralRingAnchors.length&&s<i;a++){const o=this.astralRingAnchors[a];e[s++].set(o.baseX,o.baseZ,1.85*o.scale,2)}return this.harborHubRoot.visible&&s<i&&e[s++].set(6.4,-5.4,1.85,2),s}setArchipelagoMaxRadius(e,t,i){const s=Math.max(0,e),a=B.m4a,o=B.v3a,r=B.qa,n=B.v3b,h=B.eulerA,l=(c,d)=>{if((!t||t.length===0)&&(!i||i.length===0))return c;let v=c;for(let S=0;S<5;S++){const u=Math.cos(v)*d,p=Math.sin(v)*d;let f=!1;if(t){for(let M=0;M<t.length;M++)if(de(t[M].q,t[M].r,this.worldScratch),Math.hypot(u-this.worldScratch.x,p-this.worldScratch.z)<3.6){f=!0;break}}if(!f&&i){for(let M=0;M<i.length;M++)if(Math.hypot(u-i[M].x,p-i[M].z)<5.65){f=!0;break}}if(!f)return v;v+=S%2===0?.34:-.68}return v};for(let c=0;c<this.icebergAnchors.length;c++){const d=Math.max(15.6,s+4.35+c%2*.95),v=this.icebergBaseAngles[c]??this.icebergAnchors[c].orbitAngle,S=l(v,d),u=this.icebergAnchors[c];u.orbitRadius=d,u.orbitAngle=S;const p=Math.cos(S)*d,f=Math.sin(S)*d;u.baseX=p,u.baseZ=f,this.icebergColliders[c]&&(this.icebergColliders[c].x=p,this.icebergColliders[c].z=f),this.glbFrostfangNodes[c]&&this.glbFrostfangNodes[c].position.set(p,u.baseY,f),o.set(p,u.baseY,f),h.set(0,u.yaw,0),r.setFromEuler(h),n.setScalar(u.scale),a.compose(o,r,n),this.frostfangIcebergMesh.setMatrixAt(c,a),this.frostfangCrystalVeinMesh.setMatrixAt(c,a),o.set(p,.035,f),a.compose(o,r,n),this.frostfangWaterHaloMesh.setMatrixAt(c,a)}this.frostfangIcebergMesh.instanceMatrix.needsUpdate=!0,this.frostfangCrystalVeinMesh.instanceMatrix.needsUpdate=!0,this.frostfangWaterHaloMesh.instanceMatrix.needsUpdate=!0;for(let c=0;c<this.calderaVentAnchors.length;c++){const d=Math.max(15.8,s+4.45+c%2*.95),v=this.calderaVentAnchors[c],S=l(v.baseAng,d),u=Math.cos(S)*d,p=Math.sin(S)*d;v.x=u,v.z=p,v.yaw=S+Math.PI*.5,this.calderaVentColliders[c]&&(this.calderaVentColliders[c].x=u,this.calderaVentColliders[c].z=p),this.glbCalderaNodes[c]&&(this.glbCalderaNodes[c].position.set(u,v.y,p),this.glbCalderaNodes[c].rotation.y=v.yaw),o.set(u,v.y,p),h.set(0,v.yaw,0),r.setFromEuler(h),n.setScalar(v.scale),a.compose(o,r,n),this.calderaVentStoneMesh.setMatrixAt(c,a),o.set(u,.14*v.scale,p),n.set(v.scale*.95,v.scale*.48,v.scale*.95),a.compose(o,r,n),this.calderaMagmaCrackMesh.setMatrixAt(c,a)}this.calderaVentStoneMesh.instanceMatrix.needsUpdate=!0,this.calderaMagmaCrackMesh.instanceMatrix.needsUpdate=!0;for(let c=0;c<this.astralRingAnchors.length;c++){const d=Math.max(15.7,s+4.4+c%2*.95),v=this.astralRingAnchors[c],S=this.astralBaseAngles[c]??v.orbitAngle,u=l(S,d),p=Math.cos(u)*d,f=Math.sin(u)*d;v.orbitRadius=d,v.orbitAngle=u,v.baseX=p,v.baseZ=f,v.yaw=u,this.astralRingColliders[c]&&(this.astralRingColliders[c].x=p,this.astralRingColliders[c].z=f),this.glbAstralNodes[c]&&(this.glbAstralNodes[c].position.set(p,-.18,f),this.glbAstralNodes[c].rotation.y=u+Math.PI),o.set(p,v.baseY,f),h.set(.6,u,.3),r.setFromEuler(h),n.setScalar(v.scale),a.compose(o,r,n),this.astralMonolithRingMesh.setMatrixAt(c,a)}this.astralMonolithRingMesh.instanceMatrix.needsUpdate=!0}getDrawCallEstimate(){let e=0;return this.pineCrownMesh.count>0&&e++,this.timberTrunkAndPilingMesh.count>0&&e++,this.basaltBoulderMesh.count>0&&e++,this.runeCrystalMesh.count>0&&e++,e+=9,this.frostfangIcebergMesh.visible&&(e+=3),this.calderaVentStoneMesh.visible&&(e+=2),this.astralMonolithRingMesh.visible&&e++,this.harborHubRoot.visible&&(e+=this.harborStage==="CITADEL"?5:this.harborStage==="DEVELOPED"?4:2),e}update(e,t,i){if(e<=0)return;this.surfTimeUniform.value=t;const s=i?B.updateCameraFrustum(i):null,a=B.m4a,o=B.v3a,r=B.qa,n=B.v3b,h=B.eulerA,l=B.sphereA,c=(this.currentActIndex-1)*.42+Math.min(1.1,this.greatSpireCount*.26),d=this.greatSpireCount>0?1.75+Math.min(.55,this.greatSpireCount*.18)+.16*Math.sin(t*2.8):this.currentActIndex>=2?1.35:1.05;this.obeliskLiftCurrent=Ce(this.obeliskLiftCurrent,c,2.4,e),this.obeliskGlowCurrent=Ce(this.obeliskGlowCurrent,d,3.5,e),this.obeliskRuneMaterial.emissiveIntensity=this.obeliskGlowCurrent;let v=!1;for(let u=0;u<this.obeliskAnchors.length;u++){const p=this.obeliskAnchors[u];if(l.center.set(p.baseX,p.baseY+2,p.baseZ),l.radius=4.2,s&&!s.intersectsSphere(l))continue;v=!0;const f=Math.sin(t*1.3+p.phase)*.06,M=p.baseY+this.obeliskLiftCurrent+f;o.set(p.baseX,M,p.baseZ),h.set(.06*Math.sin(p.phase),p.yaw,.05*Math.cos(p.phase)),r.setFromEuler(h),n.setScalar(p.scale),a.compose(o,r,n),this.obeliskStoneMesh.setMatrixAt(u,a),o.set(p.baseX,M+2.42*p.scale,p.baseZ),h.set(0,t*1.1+p.phase,0),r.setFromEuler(h),n.setScalar(p.scale*(this.greatSpireCount>0?1.15:.9)),a.compose(o,r,n),this.obeliskRuneCoreMesh.setMatrixAt(u,a)}v&&(this.obeliskStoneMesh.instanceMatrix.needsUpdate=!0,this.obeliskRuneCoreMesh.instanceMatrix.needsUpdate=!0);const S=this.campaignCompleted||this.currentActIndex>=4?1.85:1.15;if(this.horizonFlameCurrent=Ce(this.horizonFlameCurrent,S,2.2,e),this.horizonFlameMaterial.emissiveIntensity=this.horizonFlameCurrent,this.frostfangWaterHaloMesh.visible){let u=!1;for(let p=0;p<this.icebergAnchors.length;p++){const f=this.icebergAnchors[p];f.orbitAngle+=f.orbitSpeed*e;const M=Math.cos(f.orbitAngle)*f.orbitRadius,g=Math.sin(f.orbitAngle)*f.orbitRadius;if(this.icebergColliders[p].x=M,this.icebergColliders[p].z=g,l.center.set(M,.7,g),l.radius=3.6,s&&!s.intersectsSphere(l))continue;const _=f.baseY+Math.sin(t*1.35+f.phase)*.045,y=f.yaw+f.orbitAngle*.5,x=Math.sin(t*.9+f.phase)*.035,C=Math.cos(t*.8+f.phase)*.03;if(this.glbFrostfangLoaded&&this.glbFrostfangNodes[p]){const b=this.glbFrostfangNodes[p];b.position.set(M,_,g),b.rotation.set(x,y,C)}else o.set(M,_,g),h.set(x,y,C),r.setFromEuler(h),n.setScalar(f.scale),a.compose(o,r,n),this.frostfangIcebergMesh.setMatrixAt(p,a),this.frostfangCrystalVeinMesh.setMatrixAt(p,a);o.set(M,.035,g),h.set(0,y,0),r.setFromEuler(h),n.setScalar(f.scale),a.compose(o,r,n),this.frostfangWaterHaloMesh.setMatrixAt(p,a),u=!0}u&&(this.glbFrostfangLoaded||(this.frostfangIcebergMesh.instanceMatrix.needsUpdate=!0,this.frostfangCrystalVeinMesh.instanceMatrix.needsUpdate=!0),this.frostfangWaterHaloMesh.instanceMatrix.needsUpdate=!0)}if(this.astralMonolithRingMesh.visible){let u=!1;for(let p=0;p<this.astralRingAnchors.length;p++){const f=this.astralRingAnchors[p];l.center.set(f.baseX,f.baseY,f.baseZ),l.radius=3.6,!(s&&!s.intersectsSphere(l))&&(o.set(f.baseX,f.baseY+Math.sin(t*.95+f.phase)*.28,f.baseZ),h.set(.55+Math.sin(t*.5+f.phase)*.35,t*.42+f.yaw,.35*Math.cos(t*.4+f.phase)),r.setFromEuler(h),n.setScalar(f.scale),a.compose(o,r,n),this.astralMonolithRingMesh.setMatrixAt(p,a),u=!0)}u&&(this.astralMonolithRingMesh.instanceMatrix.needsUpdate=!0)}if(this.harborHubRoot.visible&&(l.center.set(0,1.5,0),l.radius=8.5,!s||s.intersectsSphere(l))){this.harborStage2Group.visible&&this.harborCutterWheel&&(this.harborCutterWheel.rotation.y=t*1.35,this.harborCutterWheel.rotation.z=Math.sin(t*1.8)*.18),this.harborStage3Group.visible&&this.harborAstrolabeCrown&&(this.harborAstrolabeCrown.rotation.y=-t*.65,this.harborAstrolabeCrown.position.y=6.85+Math.sin(t*1.6)*.16);for(let u=0;u<this.harborSailboats.length;u++){const p=this.harborSailboats[u];p.node.position.y=p.baseY+Math.sin(t*2.1+p.phase)*.065,p.node.rotation.z=Math.sin(t*1.7+p.phase)*.055}}}dispose(){this.disposed=!0,this.root.traverse(e=>{e instanceof J&&e.dispose()});for(let e=0;e<this.ownedGeometries.length;e++)this.ownedGeometries[e].dispose();this.ownedGeometries.length=0;for(let e=0;e<this.ownedMaterials.length;e++)this.ownedMaterials[e].dispose();this.ownedMaterials.length=0,this.root.clear()}trackGeo(e){return this.ownedGeometries.push(e),e}trackMat(e){return this.ownedMaterials.push(e),e}finalizeDynamicInstancedMesh(e){e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.count>0&&e.computeBoundingSphere()}buildShatteredTwinLighthouse(e,t,i,s){this.twinLighthouseGroup.position.set(-30.5,-.28,-26.5),this.twinLighthouseGroup.rotation.y=.58;const a=Qe(.95,1.95,2.35,6,.1,-.06,.22,-.14,.4),o=Qe(.09,.68,3.65,5,-.32,.18,-.42,.25,1.6),r=Qe(.11,.62,2.75,6,.28,.2,.36,.22,2.9),n=Qe(.14,.58,1.95,5,-.22,-.24,-.28,-.25,4.1),h=this.trackGeo($e([{geo:a,matrix:new Y().makeTranslation(0,-1.15,0),flatNormals:!0},{geo:o,matrix:new Y().makeRotationZ(.14).setPosition(-1.35,-.85,-.45),flatNormals:!0},{geo:r,matrix:new Y().makeRotationZ(-.16).setPosition(1.28,-.92,.52),flatNormals:!0},{geo:n,matrix:new Y().makeRotationX(.12).setPosition(-.85,-.95,1.15),flatNormals:!0}]));a.dispose(),o.dispose(),r.dispose(),n.dispose();const l=new le(h,t),c=[new K(.001,.4),new K(1.22,.4),new K(1.04,1.15),new K(.86,2.25),new K(.94,2.38),new K(.76,2.52),new K(.68,3.75),new K(.82,3.92),new K(.62,4.08),new K(.54,4.65),new K(.001,4.68)],d=new li(c,10),v=d.attributes.position;for(let b=0;b<v.count;b++){const w=v.getY(b),R=v.getX(b);w>3.6&&v.setY(b,w-Math.max(0,R)*.48*((w-3.6)/1.1))}d.computeVertexNormals();const S=new ki;S.moveTo(-.62,4.02),S.lineTo(-.36,4.02),S.lineTo(-.24,4.88),S.lineTo(.04,5.42),S.lineTo(-.08,5.72),S.lineTo(-.44,5.12),S.lineTo(-.6,4.48),S.closePath();const u=new Ii(S,{depth:.18,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:2});u.translate(0,0,-.09),u.computeVertexNormals();const p=new Y().makeRotationZ(.11),f=new Y().makeRotationZ(.11).multiply(new Y().makeRotationY(Math.PI*.55)),M=this.trackGeo($e([{geo:d,matrix:p,flatNormals:!1},{geo:u,matrix:p,flatNormals:!1},{geo:u,matrix:f,flatNormals:!1}]));d.dispose(),u.dispose();const g=new le(M,e);g.castShadow=!0;const _=this.trackGeo(new as(.68,.055,6,16,Math.PI*1.28)),y=new le(_,i);y.position.set(-.42,4.95,.08),y.rotation.set(.85,.35,.45);const x=this.trackGeo(new Bt(.34,1)),C=new le(x,s);C.position.set(-.42,4.95,.08),this.twinLighthouseGroup.add(l,g,y,C)}bakeStaticOuterReefCarriers(e,t,i,s){const a=[],o=[],r=[],n=[],h=(d,v)=>{for(let S=0;S<d.count;S++){const u=new Y;d.getMatrixAt(S,u),v.push({geo:d.geometry,matrix:u,flatNormals:!1})}d.dispose()};h(this.sunkenArchesMesh,a),h(this.brokenAqueductsMesh,a),h(this.horizonBeaconsMesh,a),h(this.seaStacksMesh,o),h(this.ruinBrassAccentsMesh,r),h(this.ruinLanternFlamesMesh,n),this.twinLighthouseGroup.updateMatrixWorld(!0),this.twinLighthouseGroup.traverse(d=>{if(!(d instanceof le))return;const v=d.matrixWorld.clone();d.material===e?a.push({geo:d.geometry,matrix:v,flatNormals:!1}):d.material===t?o.push({geo:d.geometry,matrix:v,flatNormals:!1}):d.material===i?r.push({geo:d.geometry,matrix:v,flatNormals:!1}):d.material===s&&n.push({geo:d.geometry,matrix:v,flatNormals:!1})});const l=[],c=(d,v,S)=>{if(d.length===0)return;const u=this.trackGeo($e(d)),p=new le(u,v);p.castShadow=S,p.receiveShadow=S,l.push(p)};return c(a,e,!0),c(o,t,!0),c(r,i,!1),c(n,s,!1),l}populateOuterReefStorytelling(){const e=B.m4a,t=B.v3a,i=B.qa,s=B.v3b,a=B.eulerA;let o=0,r=0,n=0,h=0;const l=(M,g,_,y)=>{o>=ve.SEA_STACK_SURF_COUNT||(t.set(M,.035,g),a.set(0,y,0),i.setFromEuler(a),s.setScalar(_),e.compose(t,i,s),this.seaStackSurfMesh.setMatrixAt(o++,e))},c=(M,g,_,y,x,C,b)=>{n>=ve.RUIN_BRASS_ACCENT_COUNT||(t.set(M,g,_),a.set(x,C,b),i.setFromEuler(a),s.setScalar(y),e.compose(t,i,s),this.ruinBrassAccentsMesh.setMatrixAt(n++,e))},d=(M,g,_,y)=>{h>=ve.RUIN_LANTERN_COUNT||(t.set(M,g,_),i.identity(),s.setScalar(y),e.compose(t,i,s),this.ruinLanternFlamesMesh.setMatrixAt(h++,e))},v=[{ang:-2.4,rad:43.2,reefScaleX:1.85,reefScaleY:.78,kind:"SHATTERED_LIGHTHOUSE"},{ang:-.78,rad:44,reefScaleX:1.82,reefScaleY:.76,kind:"AQUEDUCT"},{ang:.72,rad:45.8,reefScaleX:1.72,reefScaleY:.8,kind:"ARCH"},{ang:2.42,rad:45.2,reefScaleX:1.76,reefScaleY:.82,kind:"WATCHTOWER"}];let S=0,u=0,p=0,f=0;for(let M=0;M<v.length;M++){const g=v[M],_=Math.cos(g.ang)*g.rad,y=Math.sin(g.ang)*g.rad,x=-g.ang+Math.PI*.5;t.set(_,-.18,y),a.set(0,x*.7+M*.9,0),i.setFromEuler(a),s.set(g.reefScaleX,g.reefScaleY,g.reefScaleX),e.compose(t,i,s),this.seaStacksMesh.setMatrixAt(p++,e),this.seaStackAnchors.push({x:_,y:-.18,z:y,yaw:x*.7+M*.9,scaleX:g.reefScaleX,scaleY:g.reefScaleY}),l(_,y,g.reefScaleX*1.38,x),r<ve.SEA_STACK_PINE_COUNT&&(t.set(_-1.1*g.reefScaleX,.95*g.reefScaleY,y+.6*g.reefScaleX),a.set(0,x,0),i.setFromEuler(a),s.setScalar(.88),e.compose(t,i,s),this.seaStackPinesMesh.setMatrixAt(r++,e)),g.kind==="ARCH"?(t.set(_,.22,y),a.set(0,x,0),i.setFromEuler(a),s.setScalar(1.12),e.compose(t,i,s),this.sunkenArchesMesh.setMatrixAt(S++,e),this.sunkenArchAnchors.push({x:_,y:.22,z:y,yaw:x,scale:1.12}),c(_,2.35*1.12,y,1.12*.85,.1,x,.06),d(_,2.35*1.12,y,1.12*.88)):g.kind==="AQUEDUCT"?(t.set(_,.24,y),a.set(0,x,0),i.setFromEuler(a),s.setScalar(1.08),e.compose(t,i,s),this.brokenAqueductsMesh.setMatrixAt(u++,e),this.brokenAqueductAnchors.push({x:_,y:.24,z:y,yaw:x,scale:1.08}),c(_,3.1*1.08,y,1.08*.8,Math.PI*.5,x,0),d(_,3.35*1.08,y,1.08*.85)):g.kind==="WATCHTOWER"?(t.set(_,.24,y),a.set(0,-g.ang,0),i.setFromEuler(a),s.setScalar(1.04),e.compose(t,i,s),this.horizonBeaconsMesh.setMatrixAt(f,e),this.horizonBeaconAnchors.push({x:_,y:.24,z:y,yaw:-g.ang,scale:1.04}),t.set(_,5.15,y),i.identity(),s.setScalar(.95),e.compose(t,i,s),this.horizonFlamesMesh.setMatrixAt(f,e),f++):this.twinLighthouseGroup.position.set(_+30.5,.18,y+26.5)}this.sunkenArchesMesh.count=S,this.finalizeDynamicInstancedMesh(this.sunkenArchesMesh),this.brokenAqueductsMesh.count=u,this.finalizeDynamicInstancedMesh(this.brokenAqueductsMesh),this.seaStacksMesh.count=p,this.finalizeDynamicInstancedMesh(this.seaStacksMesh),this.seaStackPinesMesh.count=r,this.finalizeDynamicInstancedMesh(this.seaStackPinesMesh),this.seaStackSurfMesh.count=o,this.finalizeDynamicInstancedMesh(this.seaStackSurfMesh),this.obeliskStoneMesh.count=0,this.obeliskStoneMesh.visible=!1,this.finalizeDynamicInstancedMesh(this.obeliskStoneMesh),this.obeliskRuneCoreMesh.count=0,this.obeliskRuneCoreMesh.visible=!1,this.finalizeDynamicInstancedMesh(this.obeliskRuneCoreMesh),this.ruinBrassAccentsMesh.count=n,this.finalizeDynamicInstancedMesh(this.ruinBrassAccentsMesh),this.ruinLanternFlamesMesh.count=h,this.finalizeDynamicInstancedMesh(this.ruinLanternFlamesMesh),this.horizonBeaconsMesh.count=f,this.finalizeDynamicInstancedMesh(this.horizonBeaconsMesh),this.horizonFlamesMesh.count=f,this.finalizeDynamicInstancedMesh(this.horizonFlamesMesh)}populateRegionLandmarks(){const e=B.m4a,t=B.v3a,i=B.qa,s=B.v3b,a=B.eulerA,o=[-2.68,-1.62,-.32,.56,1.54,2.58];for(let r=0;r<o.length;r++){const n=o[r],h=15.6+r%2*.95,l=.88+r%2*.14,c=Math.cos(n)*h,d=Math.sin(n)*h;this.icebergBaseAngles.push(n),this.icebergAnchors.push({baseX:c,baseY:-.06,baseZ:d,yaw:r*1.08,scale:l,phase:r*1.05,orbitRadius:h,orbitAngle:n,orbitSpeed:0}),this.icebergColliders.push({index:r,x:c,z:d,radius:1.55*l}),t.set(c,-.06,d),a.set(0,r*1.08,0),i.setFromEuler(a),s.setScalar(l),e.compose(t,i,s),this.frostfangIcebergMesh.setMatrixAt(r,e),this.frostfangCrystalVeinMesh.setMatrixAt(r,e),t.set(c,.035,d),e.compose(t,i,s),this.frostfangWaterHaloMesh.setMatrixAt(r,e)}this.frostfangIcebergMesh.count=o.length,this.frostfangCrystalVeinMesh.count=o.length,this.frostfangWaterHaloMesh.count=o.length,this.finalizeDynamicInstancedMesh(this.frostfangIcebergMesh),this.finalizeDynamicInstancedMesh(this.frostfangCrystalVeinMesh),this.finalizeDynamicInstancedMesh(this.frostfangWaterHaloMesh);for(let r=0;r<o.length;r++){const n=o[r],h=15.8+r%2*.95,l=Math.cos(n)*h,c=Math.sin(n)*h,d=.86+r%2*.16,v=n+Math.PI*.5;t.set(l,-.05,c),a.set(0,v,0),i.setFromEuler(a),s.setScalar(d),e.compose(t,i,s),this.calderaVentStoneMesh.setMatrixAt(r,e),this.calderaVentAnchors.push({x:l,y:-.05,z:c,yaw:v,scale:d,baseAng:n}),this.calderaVentColliders.push({index:r,x:l,z:c,radius:1.75*d}),t.set(l,.14*d,c),s.set(d*.95,d*.48,d*.95),e.compose(t,i,s),this.calderaMagmaCrackMesh.setMatrixAt(r,e)}this.calderaVentStoneMesh.count=o.length,this.calderaMagmaCrackMesh.count=o.length,this.finalizeDynamicInstancedMesh(this.calderaVentStoneMesh),this.finalizeDynamicInstancedMesh(this.calderaMagmaCrackMesh);for(let r=0;r<o.length;r++){const n=o[r],h=15.7+r%2*.95,l=Math.cos(n)*h,c=Math.sin(n)*h,d=.82+r%2*.14,v=2.55*d;this.astralBaseAngles.push(n),this.astralRingColliders.push({index:r,x:l,z:c,radius:1.85*d}),this.astralRingAnchors.push({baseX:l,baseY:v,baseZ:c,yaw:n,scale:d,phase:r*.9,orbitRadius:h,orbitAngle:n,orbitSpeed:0}),t.set(l,v,c),a.set(.6,n,.3),i.setFromEuler(a),s.setScalar(d),e.compose(t,i,s),this.astralMonolithRingMesh.setMatrixAt(r,e)}this.astralMonolithRingMesh.count=o.length,this.finalizeDynamicInstancedMesh(this.astralMonolithRingMesh)}buildEvolvingHarborHub(){const e=this.pbr.getWetTimber("#6b442a"),t=this.pbr.getWeatheredRock("LIMESTONE","#cbd5e1",!0),i=this.pbr.getMaritimeBrass("GILDED_GOLD","#fbbf24"),s=this.pbr.getEtherCore("#fbbf24",1.42),a=this.pbr.getEtherCore("#38bdf8",1.5),o=this.pbr.getWindBannerMaterial("#fff7ed","#d97706"),r=this.pbr.getWindBannerMaterial("#fef3c7","#b45309"),n=new Je(.28,.2,.56,8),h=new Je(.045,.06,.62,6),l=this.trackGeo($e([{geo:n,matrix:new Y().makeTranslation(4.85,.04,6.85)},{geo:h,matrix:new Y().makeTranslation(4.85,.52,6.85)},{geo:n,matrix:new Y().makeTranslation(-5.65,.04,6.45)},{geo:h,matrix:new Y().makeTranslation(-5.65,.52,6.45)}]));n.dispose(),h.dispose();const c=new le(l,e);c.castShadow=!0;const d=new Bt(.12,0),v=this.trackGeo(d.clone()),S=this.trackGeo($e([{geo:d,matrix:new Y().makeTranslation(4.85,.9,6.85)},{geo:d,matrix:new Y().makeTranslation(-5.65,.9,6.45)}]));d.dispose();const u=new le(S,s);this.harborStage1Group.add(c,u);const p=new Je(.72,1.08,.88,7),f=new Je(.42,.52,.78,6),M=this.trackGeo($e([{geo:p,matrix:new Y().makeTranslation(6.4,-.14,-5.4)},{geo:f,matrix:new Y().makeTranslation(6.4,.58,-5.4)}]));p.dispose(),f.dispose();const g=new le(M,t);g.castShadow=!0;const _=new fe;_.position.set(6.4,1.34,-5.4);const y=new le(this.trackGeo(new as(.32,.04,6,16)),i),x=new le(this.trackGeo(new Bt(.18,0)),a);_.add(y,x),this.harborCutterWheel=_,this.harborStage2Group.add(g,_);const C=new fe;C.position.set(6.4,0,-5.4),this.harborStage1Group.add(C);const b=E=>{C.clear(),C.add(E),g.visible=!1,_.visible=!1},w=Ae.getCachedClone("harbor_sanctum_pier");w?b(w):Ae.loadInstance("harbor_sanctum_pier").then(E=>{E&&b(E)});const R=this.trackMat(e.clone());R.color.set("#ffffff"),R.vertexColors=!0,R.side=Te,R.needsUpdate=!0;const D=[{x:5.95,z:6.35,yaw:-.48,scale:.86},{x:-6.25,z:5.85,yaw:.56,scale:.82}];for(let E=0;E<D.length;E++){const A=D[E],P=this.createHarborVessel(R,o,A.scale,!1);P.position.set(A.x,.26,A.z),P.rotation.y=A.yaw,this.harborStage2Group.add(P),this.harborSailboats.push({node:P,baseY:.26,phase:E*1.7})}const I=new fe;I.position.set(0,6.85,0);const k=new as(1.45,.055,8,32),T=new as(1.05,.04,8,24),N=this.trackGeo($e([{geo:k,matrix:new Y().makeRotationX(Math.PI/2)},{geo:T,matrix:new Y().makeRotationFromEuler(new Ho(1.15,.4,0))}]));k.dispose(),T.dispose(),I.add(new le(N,i)),this.harborAstrolabeCrown=I;const H=this.trackGeo(new Je(.14,.24,1.55,6)),L=new J(H,t,ve.HARBOR_PYLON_COUNT),U=new J(v,a,ve.HARBOR_PYLON_COUNT),F=B.m4a,j=B.v3a,se=B.qa,ae=B.v3b;se.identity();for(let E=0;E<ve.HARBOR_PYLON_COUNT;E++){const A=E*Math.PI*2/ve.HARBOR_PYLON_COUNT+.34,P=Math.cos(A)*9.45,O=Math.sin(A)*9.45;j.set(P,.25,O),ae.setScalar(1),F.compose(j,se,ae),L.setMatrixAt(E,F),j.set(P,1.18,O),ae.setScalar(1.25),F.compose(j,se,ae),U.setMatrixAt(E,F)}this.finalizeDynamicInstancedMesh(L),this.finalizeDynamicInstancedMesh(U);const oe=this.createHarborVessel(R,r,1.08,!0);oe.position.set(.35,.26,9.15),oe.rotation.y=.32,this.harborSailboats.push({node:oe,baseY:.26,phase:3.1}),this.harborStage3Group.add(I,L,U,oe),this.harborHubRoot.add(this.harborStage1Group,this.harborStage2Group,this.harborStage3Group)}createHarborVessel(e,t,i,s){const a=new fe;a.scale.setScalar(i);const o=new G("#6b442a"),r=new G("#d6a56a"),n=new G("#3f1a06"),h=[new K(.001,-.44),new K(.18,-.34),new K(.25,-.04),new K(.22,.24),new K(.1,.4),new K(.001,.5)],l=new li(h,14,-Math.PI*.5,Math.PI);l.rotateX(Math.PI/2),l.scale(1.12,1.08,1),l.computeVertexNormals();const c=new as(.215,.018,6,18);c.rotateX(Math.PI/2),c.scale(1.06,1,2.04);const d=new Je(.16,.15,.03,10);d.scale(1.02,1,2.22);const v=new $l(.17,.1,.2),S=new ki;S.moveTo(-.11,0),S.lineTo(0,.075),S.lineTo(.11,0),S.closePath();const u=new Ii(S,{depth:.22,bevelEnabled:!1});u.translate(0,0,-.11);const p=new Je(.016,.025,.72,6),f=[{geo:l,matrix:new Y().makeTranslation(0,.2,0),color:o},{geo:c,matrix:new Y().makeTranslation(0,.208,.02),color:r},{geo:d,matrix:new Y().makeTranslation(0,.182,.01),color:n},{geo:v,matrix:new Y().makeTranslation(0,.23,-.2),color:o},{geo:u,matrix:new Y().makeTranslation(0,.278,-.2),color:n},{geo:p,matrix:new Y().makeTranslation(0,.48,.03),color:n}];s&&f.push({geo:p,matrix:new Y().makeScale(.78,.78,.78).setPosition(0,.4,.28),color:n});const M=this.trackGeo($e(f));l.dispose(),c.dispose(),d.dispose(),v.dispose(),u.dispose(),p.dispose();const g=new le(M,e);g.castShadow=!0;const _=new et(.44,.36,6,4),y=_.attributes.position;for(let k=0;k<y.count;k++){const T=y.getX(k),N=y.getY(k),H=T/.44+.5,L=N/.36+.5;y.setZ(k,Math.sin(H*Math.PI)*Math.sin(L*Math.PI)*.085)}_.computeVertexNormals();const x=[{geo:_,matrix:new Y().makeTranslation(0,.48,.05)}];s&&x.push({geo:_,matrix:new Y().makeScale(.72,.72,.72).setPosition(0,.44,.3)});const C=this.trackGeo($e(x));_.dispose();const b=new le(C,t);a.add(g,b);const w=s?"ship_survivor_brig":"ship_tiny_sailboat",R=new fe;s&&R.scale.setScalar(.54),a.add(R);const D=k=>{R.clear(),R.add(k),g.visible=!1,b.visible=!1},I=Ae.getCachedClone(w);return I?D(I):Ae.loadInstance(w).then(k=>{this.disposed||!k||D(k)}),a}mountRegionLandmarkGlbs(){Ae.loadInstance("landmark_frostfang_iceberg").then(e=>{if(!(this.disposed||!e)){e.traverse(t=>{if(!(t instanceof le))return;const i=Array.isArray(t.material)?t.material:[t.material];for(let s=0;s<i.length;s++){const a=i[s];a instanceof Lt&&(a.color.set("#dff4ff"),a.emissive.set("#38bdf8"),a.emissiveIntensity=Math.max(a.emissiveIntensity,.2),a.roughness=Math.min(a.roughness,.34))}}),this.glbFrostfangNodes.length=0;for(let t=0;t<this.icebergAnchors.length;t++){const i=this.icebergAnchors[t],s=t===0?e:Ae.getCachedClone("landmark_frostfang_iceberg");s&&(s.position.set(i.baseX,i.baseY,i.baseZ),s.rotation.y=i.yaw,s.scale.setScalar(i.scale),this.glbFrostfangGroup.add(s),this.glbFrostfangNodes.push(s))}this.glbFrostfangLoaded=!0,this.setRegion(this.activeRegion)}}),Ae.loadInstance("landmark_caldera_vent").then(e=>{if(!(this.disposed||!e)){this.glbCalderaNodes.length=0;for(let t=0;t<this.calderaVentAnchors.length;t++){const i=this.calderaVentAnchors[t],s=t===0?e:Ae.getCachedClone("landmark_caldera_vent");s&&(s.position.set(i.x,i.y,i.z),s.rotation.y=i.yaw,s.scale.setScalar(i.scale),this.glbCalderaGroup.add(s),this.glbCalderaNodes.push(s))}this.glbCalderaLoaded=!0,this.setRegion(this.activeRegion)}}),Ae.loadInstance("node_mirror_monolith").then(e=>{if(!(this.disposed||!e)){this.glbAstralNodes.length=0;for(let t=0;t<this.astralRingAnchors.length;t++){const i=this.astralRingAnchors[t],s=t===0?e:Ae.getCachedClone("node_mirror_monolith");s&&(s.position.set(i.baseX,-.18,i.baseZ),s.rotation.y=i.yaw+Math.PI,s.scale.setScalar(i.scale*1.08),this.glbAstralGroup.add(s),this.glbAstralNodes.push(s))}this.glbAstralLoaded=!0,this.setRegion(this.activeRegion)}})}mountDistantHorizonGlbRuins(){let e=0;const t=()=>{if(e++,e>=4)for(let i=0;i<this.staticOuterCarriers.length;i++)this.staticOuterCarriers[i].visible=!1};Ae.loadInstance("ruin_sunken_arch").then(i=>{if(!(this.disposed||!i)){for(let s=0;s<this.sunkenArchAnchors.length;s++){const a=this.sunkenArchAnchors[s],o=s===0?i:Ae.getCachedClone("ruin_sunken_arch");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.setScalar(a.scale),this.glbOuterRuinsGroup.add(o))}t()}}),Ae.loadInstance("ruin_broken_aqueduct").then(i=>{if(!(this.disposed||!i)){for(let s=0;s<this.brokenAqueductAnchors.length;s++){const a=this.brokenAqueductAnchors[s],o=s===0?i:Ae.getCachedClone("ruin_broken_aqueduct");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.setScalar(a.scale),this.glbOuterRuinsGroup.add(o))}t()}}),Ae.loadInstance("ruin_sea_stack_islet").then(i=>{if(!(this.disposed||!i)){this.seaStackPinesMesh.visible=!1;for(let s=0;s<this.seaStackAnchors.length;s++){const a=this.seaStackAnchors[s],o=s===0?i:Ae.getCachedClone("ruin_sea_stack_islet");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.set(a.scaleX,a.scaleY,a.scaleX),this.glbOuterRuinsGroup.add(o))}t()}}),Ae.loadInstance("ruin_distant_watchtower").then(i=>{if(!(this.disposed||!i)){this.horizonFlamesMesh.visible=!1;for(let s=0;s<this.horizonBeaconAnchors.length;s++){const a=this.horizonBeaconAnchors[s],o=s===0?i:Ae.getCachedClone("ruin_distant_watchtower");o&&(o.position.set(a.x,a.y,a.z),o.rotation.y=a.yaw,o.scale.setScalar(a.scale),this.glbOuterRuinsGroup.add(o))}t()}}),Ae.loadInstance("ruin_shattered_lighthouse").then(i=>{if(this.disposed||!i)return;const s=this.seaStackAnchors[0];i.position.set(s?s.x:-31.8,.22,s?s.z:-29.2),i.rotation.y=.58,this.glbOuterRuinsGroup.add(i)})}}const pa=256,ma=.42,Hu=.9,zu=9.2,Gu=1/120,xn=.07,Fu=.14;class Uu{hitStop=new qn;cameraShakeEnabled=!0;islandSprings=new Map;prismSnaps=new Map;recoilPos=new te;recoilVel=new te;enemyStatePool=Array.from({length:pa},()=>({enemyId:-1,active:!1,flashRemainingSec:0,cooldownRemainingSec:0,joltX:0,joltZ:0,joltVelX:0,joltVelZ:0,squashTimerSec:0}));activeEnemySlots=new Int16Array(pa);activeEnemySlotCount=0;nonBossHitStopCooldownSec=0;neutralEnemyOut={hitFlashRatio:0,joltX:0,joltZ:0,scaleX:1,scaleY:1,scaleZ:1};scratchEnemyOut={hitFlashRatio:0,joltX:0,joltZ:0,scaleX:1,scaleY:1,scaleZ:1};shakeDirX=0;shakeDirZ=1;shakeAmplitude=0;shakeVerticalThud=0;shakePhaseRad=0;cameraShakeOffset=new te;reducedMotionMql;slowMoRemainingSec=0;slowMoTotalSec=.42;slowMoMinScale=.34;fovPunchAgeSec=99;fovPunchInhaleSec=.13;fovPunchRecoverSec=.48;fovPunchDeltaDeg=0;fovOffsetDeg=0;stepOut;constructor(e=!0){this.cameraShakeEnabled=e,this.reducedMotionMql=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.stepOut={simDt:0,uiDt:0,timeScale:1,hitStopActive:!1,cameraShakeOffset:this.cameraShakeOffset,beaconRecoilOffset:this.recoilPos}}setCameraShakeEnabled(e){this.cameraShakeEnabled=e,e||(this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0))}isCameraShakeEnabled(){return this.cameraShakeEnabled&&!this.isReducedMotionPreferred()}setHitStopEnabled(e){this.hitStop.setEnabled(e)}isReducedMotionPreferred(){return!!this.reducedMotionMql?.matches}triggerIslandPlacement(e,t=[]){let i=this.islandSprings.get(e);i||(i={offsetY:0,velY:0,delaySec:0,pendingVelY:0,settled:!1},this.islandSprings.set(e,i)),i.offsetY=-.46,i.velY=7.4,i.delaySec=0,i.pendingVelY=0,i.settled=!1;for(let s=0;s<t.length;s++){const a=t[s];if(a===e)continue;let o=this.islandSprings.get(a);o||(o={offsetY:0,velY:0,delaySec:0,pendingVelY:0,settled:!1},this.islandSprings.set(a,o)),o.delaySec=.075+s%3*.018,o.pendingVelY=-1.65,o.settled=!1}}getIslandOffsetY(e){const t=this.islandSprings.get(e);return t?t.offsetY:0}hasActiveIslandSprings(){for(const e of this.islandSprings.values())if(!e.settled||Math.abs(e.offsetY)>.0015||e.delaySec>0)return!0;return!1}applyIslandOffsets(e,t=0){for(const[i,s]of e.entries()){const a=this.islandSprings.get(i);s.group.position.y=t+(s.baseElevY??0)+(a?a.offsetY:0)}}triggerPrismSnap(e,t="ROTATE"){let i=this.prismSnaps.get(e);i||(i={ageSec:0,durationSec:.24,peakOvershoot:.18,scaleMultiplier:1,flashIntensity:0,active:!0},this.prismSnaps.set(e,i)),i.ageSec=0,i.active=!0,i.peakOvershoot=t==="MERGE"?.26:t==="PLACE"?.2:t==="CRIT_IMPULSE"?.14:.18,i.durationSec=t==="MERGE"?.3:.22,i.scaleMultiplier=1.04,i.flashIntensity=1}getPrismScaleMultiplier(e){const t=this.prismSnaps.get(e);return t&&t.active?t.scaleMultiplier:1}getPrismFlashIntensity(e){const t=this.prismSnaps.get(e);return t&&t.active?t.flashIntensity:0}applyToOpticalModules(e){for(const[t,i]of e.entries()){const s=1+(Math.min(4,Math.max(1,i.level))-1)*.1,a=this.getPrismScaleMultiplier(t);i.rotatableBody.scale.setScalar(s*a)}}triggerEmitterRecoil(e,t,i=1){const s=Math.hypot(e,t),a=s>1e-4?e/s:1,o=s>1e-4?t/s:0,r=Math.max(.1,Math.min(2.2,i));this.recoilPos.x=Math.max(-.34,Math.min(.34,this.recoilPos.x-a*.14*r)),this.recoilPos.z=Math.max(-.34,Math.min(.34,this.recoilPos.z-o*.14*r)),this.recoilPos.y=Math.max(-.08,this.recoilPos.y-.03*r),this.recoilVel.x-=a*1.35*r,this.recoilVel.z-=o*1.35*r}getBeaconRecoilOffset(){return this.recoilPos}applyToBeaconRig(e,t=4.65){e.turretHead.position.set(this.recoilPos.x,t+this.recoilPos.y,this.recoilPos.z)}findEnemyStateSlot(e){for(let t=0;t<this.activeEnemySlotCount;t++){const i=this.enemyStatePool[this.activeEnemySlots[t]];if(i.enemyId===e)return i}return null}acquireEnemyStateSlot(e){const t=this.findEnemyStateSlot(e);if(t)return t;if(this.activeEnemySlotCount<pa)for(let s=0;s<pa;s++){const a=this.enemyStatePool[s];if(!a.active)return a.active=!0,a.enemyId=e,a.flashRemainingSec=0,a.cooldownRemainingSec=0,a.joltX=0,a.joltZ=0,a.joltVelX=0,a.joltVelZ=0,a.squashTimerSec=0,this.activeEnemySlots[this.activeEnemySlotCount++]=s,a}const i=this.enemyStatePool[this.activeEnemySlots[0]];return i.enemyId=e,i.flashRemainingSec=0,i.cooldownRemainingSec=0,i.joltX=0,i.joltZ=0,i.joltVelX=0,i.joltVelZ=0,i.squashTimerSec=0,i}triggerEnemyHit(e,t,i,s=!1){const a=this.acquireEnemyStateSlot(e);if(s||a.cooldownRemainingSec<=0){a.flashRemainingSec=xn,a.cooldownRemainingSec=Fu;const o=Math.hypot(t,i),r=o>1e-4?t/o:0,n=o>1e-4?i/o:0,h=s?2.15:1.18;a.joltVelX=Math.max(-4.5,Math.min(4.5,a.joltVelX+r*h)),a.joltVelZ=Math.max(-4.5,Math.min(4.5,a.joltVelZ+n*h)),a.squashTimerSec=s?.14:.095}}getEnemyKinestheticState(e){const t=this.findEnemyStateSlot(e);if(!t)return this.neutralEnemyOut;if(this.scratchEnemyOut.hitFlashRatio=Math.min(1,Math.max(0,t.flashRemainingSec/xn)),this.scratchEnemyOut.joltX=t.joltX,this.scratchEnemyOut.joltZ=t.joltZ,t.squashTimerSec>0){const i=Math.sin(Math.min(1,t.squashTimerSec/.14)*Math.PI)*.115;this.scratchEnemyOut.scaleX=1+i,this.scratchEnemyOut.scaleY=1-i*.85,this.scratchEnemyOut.scaleZ=1+i}else this.scratchEnemyOut.scaleX=1,this.scratchEnemyOut.scaleY=1,this.scratchEnemyOut.scaleZ=1;return this.scratchEnemyOut}pruneDeadEnemies(e){let t=0;for(let i=0;i<this.activeEnemySlotCount;i++){const s=this.activeEnemySlots[i],a=this.enemyStatePool[s];e.has(a.enemyId)?this.activeEnemySlots[t++]=s:(a.active=!1,a.enemyId=-1)}this.activeEnemySlotCount=t}getActivePooledEnemyCount(){return this.activeEnemySlotCount}triggerDirectionalShake(e,t,i=.35,s=.08){if(!this.cameraShakeEnabled||this.isReducedMotionPreferred()){this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0);return}const a=Math.hypot(e,t);a>1e-4?(this.shakeDirX=e/a,this.shakeDirZ=t/a):(this.shakeDirX=0,this.shakeDirZ=1);const o=Math.max(0,Math.min(1,i)),r=Math.pow(o,1.45)*.58;r>=this.shakeAmplitude*.75&&(this.shakePhaseRad=0),this.shakeAmplitude=Math.min(.68,Math.max(this.shakeAmplitude,r)),this.shakeVerticalThud=Math.min(.32,Math.max(this.shakeVerticalThud,s))}getCameraShakeOffset(){return this.cameraShakeOffset}triggerHitStop(e=35,t=.22,i=!1){if(!i){if(this.nonBossHitStopCooldownSec>0)return;this.nonBossHitStopCooldownSec=Hu}this.hitStop.triggerHitStop(e,t)}triggerBossKillHitStop(){this.triggerHitStop(38,.24,!0)}triggerEliteCritHitStop(){this.triggerHitStop(28,.16,!1)}triggerFinalKillSlowMo(e=.42,t=.34){this.isReducedMotionPreferred()||(this.slowMoTotalSec=Math.max(.15,e),this.slowMoRemainingSec=Math.max(this.slowMoRemainingSec,this.slowMoTotalSec),this.slowMoMinScale=Math.max(.18,Math.min(.85,t)))}triggerFovPunch(e=2.6,t=.13,i=.48){!this.cameraShakeEnabled||this.isReducedMotionPreferred()||(this.fovPunchAgeSec=0,this.fovPunchDeltaDeg=Math.min(5,Math.max(.5,e)),this.fovPunchInhaleSec=Math.max(.05,t),this.fovPunchRecoverSec=Math.max(.16,i))}getFovOffsetDeg(){return this.fovOffsetDeg}update(e){const t=this.hitStop.update(e),i=t.uiDt,s=mi(e);if(s>0&&this.islandSprings.size>0){let n=s;for(;n>1e-6;){const h=Math.min(Gu,n);n-=h;for(const l of this.islandSprings.values()){if(l.settled)continue;if(l.delaySec>0){l.delaySec-=h,l.delaySec<=0&&(l.velY+=l.pendingVelY,l.pendingVelY=0);continue}const c=-122*l.offsetY-zu*l.velY;l.velY+=c*h,l.offsetY+=l.velY*h,Math.abs(l.offsetY)<8e-4&&Math.abs(l.velY)<.004&&(l.offsetY=0,l.velY=0,l.settled=!0)}}}for(const n of this.prismSnaps.values()){if(!n.active)continue;if(n.ageSec+=i,n.ageSec>=n.durationSec){n.active=!1,n.scaleMultiplier=1,n.flashIntensity=0;continue}const h=n.ageSec/n.durationSec;if(h<.26){const l=h/.26,c=1-(1-l)*(1-l);n.scaleMultiplier=1+n.peakOvershoot*c}else{const l=(h-.26)/.74,c=Math.cos(l*Math.PI*1.35)*Math.exp(-l*4.2);n.scaleMultiplier=1+n.peakOvershoot*c}n.flashIntensity=Math.max(0,1-n.ageSec/.14)}s>0&&(this.recoilVel.x+=(-85*this.recoilPos.x-17.5*this.recoilVel.x)*s,this.recoilVel.z+=(-85*this.recoilPos.z-17.5*this.recoilVel.z)*s,this.recoilPos.x+=this.recoilVel.x*s,this.recoilPos.z+=this.recoilVel.z*s,this.recoilPos.y=Ce(this.recoilPos.y,0,14,s)),this.nonBossHitStopCooldownSec>0&&(this.nonBossHitStopCooldownSec=Math.max(0,this.nonBossHitStopCooldownSec-i));for(let n=0;n<this.activeEnemySlotCount;n++){const h=this.enemyStatePool[this.activeEnemySlots[n]];h.flashRemainingSec>0&&(h.flashRemainingSec=Math.max(0,h.flashRemainingSec-i)),h.cooldownRemainingSec>0&&(h.cooldownRemainingSec=Math.max(0,h.cooldownRemainingSec-i)),h.squashTimerSec>0&&(h.squashTimerSec=Math.max(0,h.squashTimerSec-i)),h.joltVelX+=(-145*h.joltX-18.5*h.joltVelX)*s,h.joltVelZ+=(-145*h.joltZ-18.5*h.joltVelZ)*s,h.joltX=Math.max(-ma,Math.min(ma,h.joltX+h.joltVelX*s)),h.joltZ=Math.max(-ma,Math.min(ma,h.joltZ+h.joltVelZ*s))}if(!this.cameraShakeEnabled||this.isReducedMotionPreferred())this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0);else if(this.shakeAmplitude>5e-4||this.shakeVerticalThud>5e-4){this.shakePhaseRad+=i*34,this.shakeAmplitude=Ce(this.shakeAmplitude,0,8.8,i),this.shakeVerticalThud=Ce(this.shakeVerticalThud,0,11,i);const n=Math.cos(this.shakePhaseRad),h=Math.sin(this.shakePhaseRad*1.35);this.cameraShakeOffset.set(this.shakeDirX*n*this.shakeAmplitude,h*this.shakeVerticalThud,this.shakeDirZ*n*this.shakeAmplitude)}else this.shakeAmplitude=0,this.shakeVerticalThud=0,this.cameraShakeOffset.set(0,0,0);let a=t.timeScale,o=t.simDt;if(this.slowMoRemainingSec>0){this.slowMoRemainingSec=Math.max(0,this.slowMoRemainingSec-i);const n=1-this.slowMoRemainingSec/Math.max(.05,this.slowMoTotalSec),h=n<.35?0:(n-.35)/.65,l=h*h*(3-2*h),c=this.slowMoMinScale+(1-this.slowMoMinScale)*l;a*=c,o*=c}const r=this.fovPunchInhaleSec+this.fovPunchRecoverSec;if(!this.cameraShakeEnabled||this.isReducedMotionPreferred()||this.fovPunchAgeSec>=r)this.fovOffsetDeg=0;else if(this.fovPunchAgeSec+=i,this.fovPunchAgeSec<=this.fovPunchInhaleSec){const n=Math.min(1,this.fovPunchAgeSec/this.fovPunchInhaleSec);this.fovOffsetDeg=-this.fovPunchDeltaDeg*Math.sin(n*Math.PI*.5)}else{const n=Math.min(1,(this.fovPunchAgeSec-this.fovPunchInhaleSec)/this.fovPunchRecoverSec),h=Math.cos(n*Math.PI*1.15)*Math.exp(-n*4.2);this.fovOffsetDeg=-this.fovPunchDeltaDeg*h}return this.stepOut.simDt=o,this.stepOut.uiDt=t.uiDt,this.stepOut.timeScale=a,this.stepOut.hitStopActive=t.active,this.stepOut}resetAll(){this.hitStop.reset(),this.islandSprings.clear(),this.prismSnaps.clear();for(let e=0;e<this.activeEnemySlotCount;e++){const t=this.enemyStatePool[this.activeEnemySlots[e]];t.active=!1,t.enemyId=-1}this.activeEnemySlotCount=0,this.nonBossHitStopCooldownSec=0,this.recoilPos.set(0,0,0),this.recoilVel.set(0,0,0),this.shakeAmplitude=0,this.shakeVerticalThud=0,this.slowMoRemainingSec=0,this.fovPunchAgeSec=99,this.fovOffsetDeg=0,this.cameraShakeOffset.set(0,0,0)}}const Wu={RADIAL_STAR:0,NEBULA_SPARKS:1,DRAGON_SPIRAL:2,AURORA_CURTAIN:3,RUNIC_GLYPH:4,VOID_IMPLOSION:5},Vu={STEAM:0,FROST_MIST:1,EMBER_SMOKE:2},Xu=-15.2,Mo=.16,st=new te,Ct=new te,fa=new te,Zt=new te,_n=new te(1,0,0),Yu=new te(0,0,1),Rn=new Wi;function qu(m){const e=Math.sin(m*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function Zu(){return new Se({transparent:!0,depthWrite:!1,blending:Ie,side:Te,vertexShader:`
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
    `})}function Ku(){return new Se({transparent:!0,depthWrite:!1,blending:Ie,side:Te,vertexShader:`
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
    `})}function ju(){return new Se({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:ns,side:Te,vertexShader:`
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
    `})}function Qu(){return new Se({transparent:!0,depthWrite:!1,blending:Ie,side:Te,vertexShader:`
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
    `})}function $u(){return new Se({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Te,vertexShader:`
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
    `})}class Ju{group=new fe;flashCap=64;flashMesh;flashGeo;flashMat;flashAttrProgress;flashAttrVariant;flashData;flashVariantSlot;flashCount=0;sparkCap=384;sparkMesh;sparkGeo;sparkMat;sparkAttrProgress;sparkData;sparkCount=0;smokeCap=192;smokeMesh;smokeGeo;smokeMat;smokeAttrProgress;smokeAttrVariant;smokeData;smokeVariantSlot;smokeCount=0;ribbonCap=256;ribbonMesh;ribbonGeo;ribbonMat;ribbonAttrProgress;ribbonData;ribbonCount=0;decalCap=96;decalMesh;decalGeo;decalMat;decalAttrProgress;decalAttrVariant;decalData;decalActiveCount=0;rngCounter=1;peakTotalActive=0;unregisterTelemetry;constructor(){const e=new G(1,1,1);this.flashGeo=new et(1,1),this.flashAttrProgress=new xe(new Float32Array(this.flashCap),1),this.flashAttrVariant=new xe(new Float32Array(this.flashCap),1),this.flashAttrProgress.setUsage(ie),this.flashAttrVariant.setUsage(ie),this.flashGeo.setAttribute("aProgress",this.flashAttrProgress),this.flashGeo.setAttribute("aVariant",this.flashAttrVariant),this.flashMat=Zu(),this.flashMesh=new J(this.flashGeo,this.flashMat,this.flashCap),this.flashMesh.instanceMatrix.setUsage(ie),this.flashMesh.setColorAt(0,e),this.flashMesh.count=0,this.flashMesh.frustumCulled=!1,this.flashMesh.renderOrder=7,this.flashData=new Float32Array(this.flashCap*9),this.flashVariantSlot=new Float32Array(this.flashCap),this.sparkGeo=new et(1,1),this.sparkAttrProgress=new xe(new Float32Array(this.sparkCap),1),this.sparkAttrProgress.setUsage(ie),this.sparkGeo.setAttribute("aProgress",this.sparkAttrProgress),this.sparkMat=Ku(),this.sparkMesh=new J(this.sparkGeo,this.sparkMat,this.sparkCap),this.sparkMesh.instanceMatrix.setUsage(ie),this.sparkMesh.setColorAt(0,e),this.sparkMesh.count=0,this.sparkMesh.frustumCulled=!1,this.sparkMesh.renderOrder=6,this.sparkData=new Float32Array(this.sparkCap*12),this.smokeGeo=new et(1,1),this.smokeAttrProgress=new xe(new Float32Array(this.smokeCap),1),this.smokeAttrVariant=new xe(new Float32Array(this.smokeCap),1),this.smokeAttrProgress.setUsage(ie),this.smokeAttrVariant.setUsage(ie),this.smokeGeo.setAttribute("aProgress",this.smokeAttrProgress),this.smokeGeo.setAttribute("aVariant",this.smokeAttrVariant),this.smokeMat=ju(),this.smokeMesh=new J(this.smokeGeo,this.smokeMat,this.smokeCap),this.smokeMesh.instanceMatrix.setUsage(ie),this.smokeMesh.setColorAt(0,e),this.smokeMesh.count=0,this.smokeMesh.frustumCulled=!1,this.smokeMesh.renderOrder=5,this.smokeData=new Float32Array(this.smokeCap*13),this.smokeVariantSlot=new Float32Array(this.smokeCap),this.ribbonGeo=new et(1,1),this.ribbonAttrProgress=new xe(new Float32Array(this.ribbonCap),1),this.ribbonAttrProgress.setUsage(ie),this.ribbonGeo.setAttribute("aProgress",this.ribbonAttrProgress),this.ribbonMat=Qu(),this.ribbonMesh=new J(this.ribbonGeo,this.ribbonMat,this.ribbonCap),this.ribbonMesh.instanceMatrix.setUsage(ie),this.ribbonMesh.setColorAt(0,e),this.ribbonMesh.count=0,this.ribbonMesh.frustumCulled=!1,this.ribbonMesh.renderOrder=5,this.ribbonData=new Float32Array(this.ribbonCap*12),this.decalGeo=new et(1,1),this.decalGeo.rotateX(-Math.PI/2),this.decalAttrProgress=new xe(new Float32Array(this.decalCap),1),this.decalAttrVariant=new xe(new Float32Array(this.decalCap),1),this.decalAttrProgress.setUsage(ie),this.decalAttrVariant.setUsage(ie),this.decalGeo.setAttribute("aProgress",this.decalAttrProgress),this.decalGeo.setAttribute("aVariant",this.decalAttrVariant),this.decalMat=$u(),this.decalMesh=new J(this.decalGeo,this.decalMat,this.decalCap),this.decalMesh.instanceMatrix.setUsage(ie),this.decalMesh.count=0,this.decalMesh.frustumCulled=!1,this.decalMesh.renderOrder=2,this.decalData=new Float32Array(this.decalCap*8);for(let t=0;t<this.decalCap;t++)this.decalData[t*8+5]=-1;this.group.add(this.decalMesh,this.smokeMesh,this.ribbonMesh,this.sparkMesh,this.flashMesh),this.unregisterTelemetry=Vi({name:"vfx_multilayer_4pool",getStats:()=>{const t=this.flashCount+this.sparkCount+this.smokeCount+this.ribbonCount+this.decalActiveCount,i=this.flashCap+this.sparkCap+this.smokeCap+this.ribbonCap+this.decalCap;return{name:"vfx_multilayer_4pool",activeCount:t,freeCount:Math.max(0,i-t),capacity:i,peakActive:this.peakTotalActive,expansionCount:0}}})}nextRand(){return this.rngCounter=this.rngCounter+1&2147483647,qu(this.rngCounter)}spawnStarFlash(e,t,i,s="#fbbf24",a=1.25,o="RADIAL_STAR",r=.068){const n=this.flashCount<this.flashCap?this.flashCount++:this.rngCounter%this.flashCap,h=n*9;B.colA.set(s),this.flashData[h]=e,this.flashData[h+1]=t,this.flashData[h+2]=i,this.flashData[h+3]=a,this.flashData[h+4]=0,this.flashData[h+5]=Math.max(.035,Math.min(.12,r)),this.flashData[h+6]=B.colA.r,this.flashData[h+7]=B.colA.g,this.flashData[h+8]=B.colA.b,this.flashVariantSlot[n]=Wu[o]}spawnDirectionalSparks(e,t,i,s,a,o=8,r="#fbbf24",n=1){B.colA.set(r);const h=Math.hypot(s,a),l=h>1e-4?s/h:0,c=h>1e-4?a/h:0,d=Math.max(1,Math.min(32,Math.floor(o)));for(let v=0;v<d;v++){const u=(this.sparkCount<this.sparkCap?this.sparkCount++:(this.rngCounter+v)%this.sparkCap)*12,p=this.nextRand()*Math.PI*2,f=(1.9+this.nextRand()*4.4)*n,M=Math.cos(p)*f+l*4.8*n,g=(3.2+this.nextRand()*5.4)*n,_=Math.sin(p)*f+c*4.8*n;this.sparkData[u]=e,this.sparkData[u+1]=Math.max(Mo+.06,t),this.sparkData[u+2]=i,this.sparkData[u+3]=M,this.sparkData[u+4]=g,this.sparkData[u+5]=_,this.sparkData[u+6]=0,this.sparkData[u+7]=.14+this.nextRand()*.34,this.sparkData[u+8]=.95+this.nextRand()*.72,this.sparkData[u+9]=B.colA.r,this.sparkData[u+10]=B.colA.g,this.sparkData[u+11]=B.colA.b}}spawnSmokeWisps(e,t,i,s="STEAM",a=3,o=1){s==="STEAM"?B.colA.set("#e0f2fe"):s==="FROST_MIST"?B.colA.set("#67e8f9"):B.colA.set("#475569");const r=Math.max(1,Math.min(14,Math.floor(a)));for(let n=0;n<r;n++){const h=this.smokeCount<this.smokeCap?this.smokeCount++:(this.rngCounter+n)%this.smokeCap,l=h*13,c=this.nextRand()*Math.PI*2,d=.35+this.nextRand()*.95;this.smokeData[l]=e+Math.cos(c)*.25,this.smokeData[l+1]=t+.12,this.smokeData[l+2]=i+Math.sin(c)*.25,this.smokeData[l+3]=Math.cos(c)*d,this.smokeData[l+4]=.85+this.nextRand()*1.15,this.smokeData[l+5]=Math.sin(c)*d,this.smokeData[l+6]=0,this.smokeData[l+7]=.45+this.nextRand()*.85,this.smokeData[l+8]=(.48+this.nextRand()*.32)*o,this.smokeData[l+9]=(1.35+this.nextRand()*.75)*o,this.smokeData[l+10]=B.colA.r,this.smokeData[l+11]=B.colA.g,this.smokeData[l+12]=B.colA.b,this.smokeVariantSlot[h]=Vu[s]}}spawnProjectileTrailSegment(e,t,i,s,a,o,r="#fb7185",n=.26,h=.36){if((s-e)*(s-e)+(a-t)*(a-t)+(o-i)*(o-i)<4e-4)return;const d=(this.ribbonCount<this.ribbonCap?this.ribbonCount++:this.rngCounter%this.ribbonCap)*12;B.colA.set(r),this.ribbonData[d]=e,this.ribbonData[d+1]=t,this.ribbonData[d+2]=i,this.ribbonData[d+3]=s,this.ribbonData[d+4]=a,this.ribbonData[d+5]=o,this.ribbonData[d+6]=n,this.ribbonData[d+7]=0,this.ribbonData[d+8]=Math.max(.12,h),this.ribbonData[d+9]=B.colA.r,this.ribbonData[d+10]=B.colA.g,this.ribbonData[d+11]=B.colA.b}spawnSurfaceDecal(e,t,i,s,a=1.35,o){}spawnMultiLayerImpact(e){const t=e.y??.85,i=e.scale??1,s=e.colorHex??"#fbbf24";this.spawnStarFlash(e.x,t,e.z,s,1.35*i,e.burstShape??"RADIAL_STAR"),this.spawnDirectionalSparks(e.x,t,e.z,e.normalX??0,e.normalZ??0,e.sparkCount??10,s,i),this.spawnSmokeWisps(e.x,t,e.z,e.smokeKind??"STEAM",e.smokeCount??3,i)}spawnElementalReactionVfx(e,t,i,s){e==="SUPERCONDUCT"?this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#22d3ee",burstShape:"NEBULA_SPARKS",sparkCount:12,smokeKind:"FROST_MIST",smokeCount:2,decalKind:null,scale:.96}):e==="THERMAL_SHOCK"?this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#f97316",burstShape:"DRAGON_SPIRAL",sparkCount:14,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1}):e==="PLASMA_DETONATION"?this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#34d399",burstShape:"RADIAL_STAR",sparkCount:14,smokeKind:"EMBER_SMOKE",smokeCount:2,decalKind:null,scale:1.02}):this.spawnMultiLayerImpact({x:t,y:i,z:s,colorHex:"#c084fc",burstShape:"VOID_IMPLOSION",sparkCount:14,smokeKind:"EMBER_SMOKE",smokeCount:2,decalKind:null,scale:1.02})}update(e,t,i){const s=mi(e);this.smokeMat.uniforms.uTime.value=t;let a=0;for(;a<this.flashCount;){const c=a*9;this.flashData[c+4]+=s;const d=this.flashData[c+4],v=this.flashData[c+5];if(d>=v){const p=this.flashCount-1;a!==p&&(this.flashData.copyWithin(c,p*9,p*9+9),this.flashVariantSlot[a]=this.flashVariantSlot[p]),this.flashCount--;continue}const S=d/v,u=this.flashData[c+3]*(.55+Math.sin(S*Math.PI*.65)*.75);B.v3a.set(this.flashData[c],this.flashData[c+1],this.flashData[c+2]),Rn.setFromAxisAngle(Yu,t*3.4+a*1.15),B.qa.copy(i.quaternion).multiply(Rn),B.v3b.setScalar(u),B.m4a.compose(B.v3a,B.qa,B.v3b),this.flashMesh.setMatrixAt(a,B.m4a),B.colA.setRGB(this.flashData[c+6],this.flashData[c+7],this.flashData[c+8]),this.flashMesh.setColorAt(a,B.colA),this.flashAttrProgress.setX(a,S),this.flashAttrVariant.setX(a,this.flashVariantSlot[a]),a++}this.flashMesh.count=this.flashCount,this.flashMesh.visible=this.flashCount>0,this.flashCount>0&&(this.flashMesh.instanceMatrix.needsUpdate=!0,this.flashMesh.instanceColor&&(this.flashMesh.instanceColor.needsUpdate=!0),this.flashAttrProgress.needsUpdate=!0,this.flashAttrVariant.needsUpdate=!0);let o=0;for(;o<this.sparkCount;){const c=o*12;this.sparkData[c+6]+=s;const d=this.sparkData[c+6],v=this.sparkData[c+7];if(d>=v){const R=this.sparkCount-1;o!==R&&this.sparkData.copyWithin(c,R*12,R*12+12),this.sparkCount--;continue}let S=this.sparkData[c+3]*(1-1.6*s),u=this.sparkData[c+4]+Xu*s,p=this.sparkData[c+5]*(1-1.6*s),f=this.sparkData[c]+S*s,M=this.sparkData[c+1]+u*s,g=this.sparkData[c+2]+p*s;M<Mo&&u<0&&(M=Mo,u=-u*.46,S*=.72,p*=.72),this.sparkData[c]=f,this.sparkData[c+1]=M,this.sparkData[c+2]=g,this.sparkData[c+3]=S,this.sparkData[c+4]=u,this.sparkData[c+5]=p;const _=d/v,y=Math.hypot(S,u,p);y>.001?Ct.set(S/y,u/y,p/y):Ct.set(0,1,0),Zt.set(i.position.x-f,i.position.y-M,i.position.z-g);const x=Zt.lengthSq();x>1e-6?Zt.multiplyScalar(1/Math.sqrt(x)):Zt.set(0,0,1),st.crossVectors(Ct,Zt),st.lengthSq()<1e-6&&(st.crossVectors(Ct,_n),st.lengthSq()<1e-6&&st.set(0,0,1)),st.normalize(),fa.crossVectors(st,Ct).normalize();const C=this.sparkData[c+8]*(1-_*.52),b=.25*C,w=(.52+Math.min(1.05,y*.092))*C;st.multiplyScalar(b),Ct.multiplyScalar(w),B.m4a.makeBasis(st,Ct,fa),B.m4a.setPosition(f,M,g),this.sparkMesh.setMatrixAt(o,B.m4a),B.colA.setRGB(this.sparkData[c+9],this.sparkData[c+10],this.sparkData[c+11]),this.sparkMesh.setColorAt(o,B.colA),this.sparkAttrProgress.setX(o,_),o++}this.sparkMesh.count=this.sparkCount,this.sparkMesh.visible=this.sparkCount>0,this.sparkCount>0&&(this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.sparkAttrProgress.needsUpdate=!0);let r=0;for(;r<this.smokeCount;){const c=r*13;this.smokeData[c+6]+=s;const d=this.smokeData[c+6],v=this.smokeData[c+7];if(d>=v){const f=this.smokeCount-1;r!==f&&(this.smokeData.copyWithin(c,f*13,f*13+13),this.smokeVariantSlot[r]=this.smokeVariantSlot[f]),this.smokeCount--;continue}const S=1-1.8*s;this.smokeData[c+3]*=S,this.smokeData[c+5]*=S,this.smokeData[c]+=this.smokeData[c+3]*s,this.smokeData[c+1]+=this.smokeData[c+4]*s,this.smokeData[c+2]+=this.smokeData[c+5]*s;const u=d/v,p=this.smokeData[c+8]+(this.smokeData[c+9]-this.smokeData[c+8])*u;B.v3a.set(this.smokeData[c],this.smokeData[c+1],this.smokeData[c+2]),B.qa.copy(i.quaternion),B.v3b.setScalar(p),B.m4a.compose(B.v3a,B.qa,B.v3b),this.smokeMesh.setMatrixAt(r,B.m4a),B.colA.setRGB(this.smokeData[c+10],this.smokeData[c+11],this.smokeData[c+12]),this.smokeMesh.setColorAt(r,B.colA),this.smokeAttrProgress.setX(r,u),this.smokeAttrVariant.setX(r,this.smokeVariantSlot[r]),r++}this.smokeMesh.count=this.smokeCount,this.smokeMesh.visible=this.smokeCount>0,this.smokeCount>0&&(this.smokeMesh.instanceMatrix.needsUpdate=!0,this.smokeMesh.instanceColor&&(this.smokeMesh.instanceColor.needsUpdate=!0),this.smokeAttrProgress.needsUpdate=!0,this.smokeAttrVariant.needsUpdate=!0);let n=0;for(;n<this.ribbonCount;){const c=n*12;this.ribbonData[c+7]+=s;const d=this.ribbonData[c+7],v=this.ribbonData[c+8];if(d>=v){const T=this.ribbonCount-1;n!==T&&this.ribbonData.copyWithin(c,T*12,T*12+12),this.ribbonCount--;continue}const S=this.ribbonData[c],u=this.ribbonData[c+1],p=this.ribbonData[c+2],f=this.ribbonData[c+3],M=this.ribbonData[c+4],g=this.ribbonData[c+5],_=f-S,y=M-u,x=g-p,C=Math.max(.05,Math.hypot(_,y,x)),b=(S+f)*.5,w=(u+M)*.5,R=(p+g)*.5,D=d/v,I=this.ribbonData[c+6]*1.35*(1-D*.55);Ct.set(_/C,y/C,x/C),Zt.set(i.position.x-b,i.position.y-w,i.position.z-R);const k=Zt.lengthSq();k>1e-6?Zt.multiplyScalar(1/Math.sqrt(k)):Zt.set(0,1,0),st.crossVectors(Ct,Zt),st.lengthSq()<1e-6&&(st.crossVectors(Ct,_n),st.lengthSq()<1e-6&&st.set(1,0,0)),st.normalize(),fa.crossVectors(st,Ct).normalize(),st.multiplyScalar(I),Ct.multiplyScalar(C),B.m4a.makeBasis(st,Ct,fa),B.m4a.setPosition(b,w,R),this.ribbonMesh.setMatrixAt(n,B.m4a),B.colA.setRGB(this.ribbonData[c+9],this.ribbonData[c+10],this.ribbonData[c+11]),this.ribbonMesh.setColorAt(n,B.colA),this.ribbonAttrProgress.setX(n,D),n++}this.ribbonMesh.count=this.ribbonCount,this.ribbonMesh.visible=this.ribbonCount>0,this.ribbonCount>0&&(this.ribbonMesh.instanceMatrix.needsUpdate=!0,this.ribbonMesh.instanceColor&&(this.ribbonMesh.instanceColor.needsUpdate=!0),this.ribbonAttrProgress.needsUpdate=!0);let h=0;for(let c=0;c<this.decalCap;c++){const d=c*8,v=this.decalData[d+5];if(v<0)continue;const S=v+s,u=this.decalData[d+6];if(S>=u){this.decalData[d+5]=-1;continue}this.decalData[d+5]=S;const p=S/u,f=this.decalData[d+3]*2;B.v3a.set(this.decalData[d],this.decalData[d+1],this.decalData[d+2]),B.eulerA.set(0,this.decalData[d+4],0),B.qa.setFromEuler(B.eulerA),B.v3b.set(f,1,f),B.m4a.compose(B.v3a,B.qa,B.v3b),this.decalMesh.setMatrixAt(h,B.m4a),this.decalAttrProgress.setX(h,p),this.decalAttrVariant.setX(h,this.decalData[d+7]),h++}this.decalActiveCount=h,this.decalMesh.count=h,this.decalMesh.visible=h>0,h>0&&(this.decalMesh.instanceMatrix.needsUpdate=!0,this.decalAttrProgress.needsUpdate=!0,this.decalAttrVariant.needsUpdate=!0);const l=this.flashCount+this.sparkCount+this.smokeCount+this.ribbonCount+this.decalActiveCount;l>this.peakTotalActive&&(this.peakTotalActive=l)}clearAll(){this.flashCount=0,this.sparkCount=0,this.smokeCount=0,this.ribbonCount=0,this.decalActiveCount=0,this.flashMesh.count=0,this.sparkMesh.count=0,this.smokeMesh.count=0,this.ribbonMesh.count=0,this.decalMesh.count=0,this.flashMesh.visible=!1,this.sparkMesh.visible=!1,this.smokeMesh.visible=!1,this.ribbonMesh.visible=!1,this.decalMesh.visible=!1;for(let e=0;e<this.decalCap;e++)this.decalData[e*8+5]=-1}getWarmupMaterials(){return[this.flashMat,this.sparkMat,this.smokeMat,this.ribbonMat,this.decalMat]}dispose(){this.unregisterTelemetry(),this.flashGeo.dispose(),this.flashMat.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose(),this.smokeGeo.dispose(),this.smokeMat.dispose(),this.ribbonGeo.dispose(),this.ribbonMat.dispose(),this.decalGeo.dispose(),this.decalMat.dispose()}}function Zl(m){return m==="PERFORMANCE"?0:m==="BALANCED"?1:2}function e0(m,e){const t=Zl(e);m.defines?.OCEAN_QUALITY!==t&&(m.defines={...m.defines,OCEAN_QUALITY:t},m.needsUpdate=!0)}const Pn=new G;function t0(m,e,t){const i=Ys[e]??Ys.SUNLIT_SHALLOWS;m.uHorizonDayColor.value.set(i.palette.skyHorizonHex),Pn.set(i.palette.nightShallowHex),m.uHorizonNightColor.value.set(i.palette.nightDeepHex).lerp(Pn,.22),t&&(m.uNightMix.value=t.nightMix,m.uEclipseMix.value=t.eclipseMix,m.uCloudShadowOffset.value.copy(t.cloudShadowOffset),m.uCloudShadowStrength.value=t.cloudShadowStrength,m.uHorizonLightning.value=t.horizonLightningGlow)}function s0(m="HIGH"){const e=[];for(let S=0;S<at.MAX_ISLAND_FOAM_CENTERS;S++)e.push(new is(0,0,0,0));e[0].set(0,0,2.75,1);const t=[],i=[];for(let S=0;S<4;S++)t.push(new is(0,0,0,0)),i.push(new is(1,.85,.35,0));const s=[],a=[];for(let S=0;S<6;S++)s.push(new is(0,0,0,0)),a.push(new te(.45,.88,1));const o=[],r=[];for(let S=0;S<4;S++)o.push(new is(0,0,8,0)),r.push(new te(1,.72,.28));const n=[];for(let S=0;S<8;S++)n.push(new is(0,0,2.8,0));const h={uTime:{value:0},uNightMix:{value:0},uEclipseMix:{value:0},uSunDir:{value:new te(.64,.68,.36).normalize()},uDayDeep:{value:new G("#062c49")},uDayShallow:{value:new G("#0ea5b7")},uNightDeep:{value:new G("#061a36")},uNightShallow:{value:new G("#1382a3")},uPlanktonColor:{value:new G(at.PLANKTON_COLOR)},uFoamColor:{value:new G("#f0fdfa")},uHorizonDayColor:{value:new G("#38bdf8")},uHorizonNightColor:{value:new G("#082040")},uCloudShadowOffset:{value:new K(0,0)},uCloudShadowStrength:{value:.08},uHorizonLightning:{value:0},uCausticsTex:{value:ic()},uBeaconBeamDir:{value:new K(1,0)},uBeaconBeamColor:{value:new G("#fbbf24")},uBeaconBeamStrength:{value:.85},uExtraBeams:{value:t},uExtraBeamColors:{value:i},uIslandCenters:{value:e},uIslandCount:{value:1},uShockwave:{value:new is(0,0,0,0)},uRipples:{value:s},uRippleColors:{value:a},uBurstLights:{value:o},uBurstLightColors:{value:r},uWhirlpools:{value:n},uMaxShoreBoundSq:{value:1444},uActiveExtraBeamCount:{value:4},uActiveRippleCount:{value:6},uActiveBurstLightCount:{value:4},uActiveWhirlpoolCount:{value:8}},l=`
    uniform float uTime;
    uniform float uNightMix;
    uniform float uEclipseMix;
    uniform vec4 uIslandCenters[${at.MAX_ISLAND_FOAM_CENTERS}];
    uniform int uIslandCount;
    uniform float uMaxShoreBoundSq;
    uniform int uActiveRippleCount;
    uniform int uActiveWhirlpoolCount;
    uniform vec4 uRipples[6];
    uniform vec4 uWhirlpools[8];
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWaveCrest;
    varying float vCoastalDist;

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
        for (int i = 0; i < ${at.MAX_ISLAND_FOAM_CENTERS}; i++) {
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

      // Multi-directional Gerstner swells (2 primary swells on PERFORMANCE, 4 on BALANCED/HIGH/ULTRA)
      offset += gerstnerWave(vec4(0.92, 0.39, 0.135 * stormSwell, 11.4), p, tangent, binormal);
      offset += gerstnerWave(vec4(0.38, 0.92, 0.105 * stormSwell, 7.6), p, tangent, binormal);
      #if OCEAN_QUALITY >= 1
      offset += gerstnerWave(vec4(-0.68, 0.73, 0.080 * stormSwell, 5.1), p, tangent, binormal);
      offset += gerstnerWave(vec4(-0.28, -0.96, 0.055 * stormSwell, 3.4), p, tangent, binormal);
      #endif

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
      vCoastalDist = minCoastalDist;
      vWorldPos = p;
      vNormalW = safeNormalize3(cross(binormal, tangent));

      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    }
  `,c=`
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
    uniform vec4 uIslandCenters[${at.MAX_ISLAND_FOAM_CENTERS}];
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
    varying float vCoastalDist;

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

      // --- 1. Reconstruct Short-Crested 3D Liquid Wave-Facet Normals ---
      #if OCEAN_QUALITY == 0
      vec2 fastRipA = texture2D(uCausticsTex, vWorldPos.xz * 0.095 + vec2(uTime * 0.018, -uTime * 0.014)).rg - vec2(0.5);
      float hCenter = 0.5 + (fastRipA.x + fastRipA.y) * 0.35;
      vec3 N = safeNormalize3(vNormalW + vec3(fastRipA.x, 0.0, fastRipA.y) * 0.24);
      float waveSlope = length(N.xz);
      #else
      float macroAtten = 1.0 - smoothstep(56.0, 102.0, camDist) * 0.42;
      float microWeight = 1.0 - smoothstep(26.0, 58.0, camDist) * 0.55;
      float eps = mix(0.08, 0.15, smoothstep(22.0, 56.0, camDist));
      float hCenter = directionalWaveletHeight(vWorldPos.xz, uTime, microWeight);
      float hDx = directionalWaveletHeight(vWorldPos.xz + vec2(eps, 0.0), uTime, microWeight) - hCenter;
      float hDz = directionalWaveletHeight(vWorldPos.xz + vec2(0.0, eps), uTime, microWeight) - hCenter;
      vec3 facetPerturb = vec3(-hDx / eps, 0.0, -hDz / eps) * (0.145 * macroAtten);
      vec3 N = safeNormalize3(vNormalW * vec3(0.42, 1.0, 0.42) + facetPerturb);
      float waveSlope = length(N.xz);
      #endif

      // --- 2. Smooth Rounded-Hex Archipelago, Sea Nodes, Reefs & Landmarks SDF ---
      #if OCEAN_QUALITY == 0
      // PERFORMANCE mobile fast path: tight central-archipelago AABB/radial cull (80%+ of open sea skips loop completely!)
      // + exact per-pixel rounded-hex check ONLY within 2.2m of a placed island so zero coarse vertex-triangle wedges ever appear!
      float minShoreDist = 999.0;
      float hexCoreDist = 999.0;
      float radialDistSq = radialDist * radialDist;
      if (radialDistSq < uMaxShoreBoundSq) {
        for (int i = 0; i < ${at.MAX_ISLAND_FOAM_CENTERS}; i++) {
          if (i >= uIslandCount) break;
          vec4 isl = uIslandCenters[i];
          if (isl.w < 0.5) continue;
          vec2 rel = vWorldPos.xz - isl.xy;
          float relSq = dot(rel, rel);
          float maxReach = isl.z + 9.8;
          if (relSq > maxReach * maxReach) continue;
          float dCirc = sqrt(relSq) - isl.z * 0.94;
          float d = dCirc;
          if (dCirc < 1.8 && isl.w < 1.5) {
            float dHexBase = sdPointyHex(rel, isl.z * 0.795);
            d = mix(dHexBase - isl.z * 0.165, dCirc, 0.24);
            hexCoreDist = min(hexCoreDist, dHexBase - isl.z * 0.164);
          }
          minShoreDist = smin(minShoreDist, d, 0.58);
        }
        if (hexCoreDist < -0.25) discard;
      }
      for (int wi = 0; wi < 8; wi++) {
        if (wi >= uActiveWhirlpoolCount) break;
        vec4 wp = uWhirlpools[wi];
        if (wp.w <= 0.01) continue;
        vec2 wpRel = vWorldPos.xz - wp.xy;
        float wpReach = wp.z + 8.0;
        float wpSq = dot(wpRel, wpRel);
        if (wpSq > wpReach * wpReach) continue;
        minShoreDist = min(minShoreDist, sqrt(wpSq) - wp.z * 0.98);
      }
      #else
      float minShoreDist = 999.0;
      float hexCoreDist = 999.0;
      float radialDistSq = radialDist * radialDist;
      if (radialDistSq < uMaxShoreBoundSq) {
        for (int i = 0; i < ${at.MAX_ISLAND_FOAM_CENTERS}; i++) {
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

      if (hexCoreDist < -0.25) discard;
      #endif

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
      #if OCEAN_QUALITY >= 2
      float effectiveCloudStrength =
        min(uCloudShadowStrength, 0.06) * (1.0 - smoothstep(0.10, 0.45, uNightMix));
      if (effectiveCloudStrength > 0.002) {
        vec2 cloudUv =
          vWorldPos.xz * ${Zi.CLOUD_SHADOW_WORLD_SCALE.toFixed(4)} +
          uCloudShadowOffset * 0.06 +
          vec2(uTime * 0.012, -uTime * 0.008);
        float cloudDensity = smoothstep(0.48, 0.82, cloudShadowFbm(cloudUv));
        waterCol = mix(waterCol, deepCol * 0.88, cloudDensity * effectiveCloudStrength);
      }
      #endif

      // --- 5. Underwater Reef Caustics (Luminous Archipelago Coral Shelf) ---
      #if OCEAN_QUALITY >= 1
      float causticsMask =
        (1.0 - smoothstep(0.35, 3.9, minShoreDist)) *
        smoothstep(-0.45, 0.02, minShoreDist) *
        (1.0 - smoothstep(36.0, 70.0, camDist));

      if (causticsMask > 0.005) {
        vec2 refractedPos = vWorldPos.xz + N.xz * 0.28;
        float texCausticA = texture2D(uCausticsTex, refractedPos * 0.17 + vec2(uTime * 0.011, -uTime * 0.009)).g;
        float texCausticB = texture2D(uCausticsTex, refractedPos * 0.24 - vec2(uTime * 0.010, uTime * 0.012)).b;
        #if OCEAN_QUALITY >= 2
        float procCaustics = causticsPattern(refractedPos, uTime * 0.42);
        float caustics = mix(procCaustics, (texCausticA + texCausticB) * 0.86, 0.42);
        #else
        float caustics = smoothstep(0.28, 1.15, (texCausticA + texCausticB) * 0.96);
        #endif
        vec3 dayCausticTint = uDayShallow * 1.18;
        vec3 nightCausticTint = mix(uNightShallow * 1.28, uPlanktonColor * 0.46, 0.30);
        vec3 causticCol = mix(dayCausticTint, nightCausticTint, uNightMix);
        waterCol += causticCol * caustics * causticsMask * mix(0.20, 0.18, uNightMix);
      }
      #endif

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
        #if OCEAN_QUALITY >= 2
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
        #else
        // Mobile fast foam lace using prebaked scrolling uCausticsTex (2 texture taps instead of 18-cell dual Voronoi!)
        vec3 foamTexA = texture2D(uCausticsTex, vWorldPos.xz * 0.26 + vec2(uTime * 0.022, -uTime * 0.016)).rgb;
        vec3 foamTexB = texture2D(uCausticsTex, vWorldPos.xz * 0.44 - vec2(uTime * 0.028, uTime * 0.021)).rgb;
        warpA = foamTexA.r;
        warpB = foamTexB.g;
        frothyBreakup = smoothstep(0.22, 0.78, warpA * 0.55 + warpB * 0.45);
        coarseRidge = smoothstep(0.35, 0.88, foamTexA.g + foamTexB.b * 0.5);
        fineRidge = smoothstep(0.42, 0.92, foamTexB.r);
        vFineX = 1.0 - fineRidge * 0.85;
        crispFoamLace = clamp(coarseRidge * 0.68 + fineRidge * 0.36, 0.0, 1.0);
        #endif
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
        ${Zi.HORIZON_MIST_START_RADIUS.toFixed(1)},
        ${Zi.HORIZON_MIST_END_RADIUS.toFixed(1)},
        radialDist
      );
      vec3 horizonCol = mix(uDayDeep * 0.72, uHorizonNightColor * 0.85, max(uNightMix, sunsetBand * 0.42));
      horizonCol = mix(horizonCol, vec3(0.018, 0.005, 0.022), uEclipseMix * 0.45);
      waterCol = mix(waterCol, horizonCol, horizonFade);

      float horizonAlpha = mix(
        0.97,
        0.0,
        smoothstep(140.0, ${Zi.OCEAN_FEATHER_OUTER_RADIUS.toFixed(1)}, radialDist)
      );
      float shoreWaterTranslucency = mix(
        0.58 + totalFoam * 0.40,
        1.0,
        smoothstep(-0.10, 0.34, minShoreDist)
      );
      float outerAlpha = horizonAlpha * clamp(shoreWaterTranslucency, 0.56, 1.0);
      gl_FragColor = vec4(clamp(waterCol, vec3(0.0), vec3(8.5)), clamp(outerAlpha, 0.0, 1.0));
    }
  `,d=Zl(m);return{material:new Se({defines:{OCEAN_QUALITY:d},uniforms:h,vertexShader:l,fragmentShader:c,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),uniforms:h}}function Ht(m){const e=Math.sin(m*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function Tn(m){const e=Math.max(1,Math.floor(m)),t=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(e);for(let d=0;d<e;d++){const v=Ht(d*3.17+1.1),S=Ht(d*7.31+2.7),u=Ht(d*11.53+4.3),p=Ht(d*17.89+8.9),f=Ht(d*23.41+5.2),M=v*Math.PI*2,g=2.2+Math.pow(S,.82)*19.3,_=.95+u*4.4;t[d*3]=Math.cos(M)*g,t[d*3+1]=_,t[d*3+2]=Math.sin(M)*g,i[d]=p*Math.PI*2,s[d]=.68+f*.82,a[d]=Ht(d*31.07+3.6)}const o=new qs;o.setAttribute("position",new je(t,3)),o.setAttribute("aPhase",new je(i,1)),o.setAttribute("aScale",new je(s,1)),o.setAttribute("aColorMix",new je(a,1));const r=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1.5,n={uTime:{value:0},uNightMix:{value:0},uPixelRatio:{value:r}},h=new Se({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ie,vertexShader:`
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
    `}),l=new Di(o,h);l.frustumCulled=!1,l.renderOrder=3;let c=0;return{points:l,update(d,v,S){c+=((v?1:0)-c)*.05,n.uTime.value=d,n.uNightMix.value=c,typeof S=="number"&&S>0?n.uPixelRatio.value=Math.min(S,2):typeof window<"u"&&(n.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)),l.rotation.y=d*.042},dispose(){o.dispose(),h.dispose()}}}function i0(){const m=[],e=[],t=(y,x,C,b,w,R,D,I,k,T,N,H)=>{m.push(y,x,C,w,R,D,k,T,N),e.push(b[0],b[1],b[2],I[0],I[1],I[2],H[0],H[1],H[2])},i=(y,x,C,b,w,R,D,I)=>{t(y[0],y[1],y[2],x,C[0],C[1],C[2],b,w[0],w[1],w[2],R),t(y[0],y[1],y[2],x,w[0],w[1],w[2],R,D[0],D[1],D[2],I)},s=[.98,.99,1],a=[.91,.95,.99],o=[.76,.83,.91],r=[.58,.66,.77],n=[.13,.17,.24],h=[.96,.65,.14],l=[.85,.9,.96],c=[0,-.008,.31],d=[[0,.052,.19],[.042,.008,.19],[0,-.036,.19],[-.042,.008,.19]],v=[[0,.064,.03],[.062,.012,.03],[0,-.056,.03],[-.062,.012,.03]],S=[[0,.036,-.15],[.036,.008,-.15],[0,-.026,-.15],[-.036,.008,-.15]];for(let y=0;y<4;y++){const x=(y+1)%4,C=d[y],b=d[x];t(c[0],c[1],c[2],h,b[0],b[1],b[2],s,C[0],C[1],C[2],s)}const u=(y,x,C,b)=>{for(let w=0;w<4;w++){const R=(w+1)%4,D=w===2?a:x,I=w===2?a:b;i(y[w],D,y[R],D,C[R],I,C[w],I)}};u(d,s,v,o),u(v,o,S,s);const p=[-.095,.022,-.31],f=[0,.026,-.33],M=[.095,.022,-.31];t(S[0][0],S[0][1],S[0][2],s,S[3][0],S[3][1],S[3][2],s,p[0],p[1],p[2],l),t(S[0][0],S[0][1],S[0][2],s,p[0],p[1],p[2],l,f[0],f[1],f[2],l),t(S[0][0],S[0][1],S[0][2],s,f[0],f[1],f[2],l,M[0],M[1],M[2],l),t(S[0][0],S[0][1],S[0][2],s,M[0],M[1],M[2],l,S[1][0],S[1][1],S[1][2],s),t(S[2][0],S[2][1],S[2][2],a,p[0],p[1]-.008,p[2],l,S[3][0],S[3][1],S[3][2],a),t(S[2][0],S[2][1],S[2][2],a,f[0],f[1]-.008,f[2],l,p[0],p[1]-.008,p[2],l),t(S[2][0],S[2][1],S[2][2],a,M[0],M[1]-.008,M[2],l,f[0],f[1]-.008,f[2],l),t(S[2][0],S[2][1],S[2][2],a,S[1][0],S[1][1],S[1][2],a,M[0],M[1]-.008,M[2],l);const g=[{x:.05,yTop:.044,yBot:.012,zLead:.095,zTrail:-.095,colTop:s,colBot:a},{x:.24,yTop:.078,yBot:.052,zLead:.115,zTrail:-.048,colTop:o,colBot:s},{x:.45,yTop:.054,yBot:.036,zLead:.025,zTrail:-.115,colTop:r,colBot:a}];for(const y of[-1,1]){for(let I=0;I<g.length-1;I++){const k=g[I],T=g[I+1],N=[y*k.x,k.yTop,k.zLead],H=[y*k.x,k.yTop*.85,k.zTrail],L=[y*T.x,T.yTop,T.zLead],U=[y*T.x,T.yTop*.85,T.zTrail],F=[y*k.x,k.yBot,k.zLead],j=[y*k.x,k.yBot,k.zTrail],se=[y*T.x,T.yBot,T.zLead],ae=[y*T.x,T.yBot,T.zTrail];y>0?(i(N,k.colTop,H,k.colTop,U,T.colTop,L,T.colTop),i(F,k.colBot,se,T.colBot,ae,T.colBot,j,k.colBot),i(N,k.colTop,L,T.colTop,se,T.colBot,F,k.colBot)):(i(N,k.colTop,L,T.colTop,U,T.colTop,H,k.colTop),i(F,k.colBot,j,k.colBot,ae,T.colBot,se,T.colBot),i(N,k.colTop,F,k.colBot,se,T.colBot,L,T.colTop))}const x=g[g.length-1],C=[y*.67,.016,-.185],b=[y*x.x,x.yTop,x.zLead],w=[y*x.x,x.yTop*.85,x.zTrail],R=[y*x.x,x.yBot,x.zLead],D=[y*x.x,x.yBot,x.zTrail];y>0?(t(b[0],b[1],b[2],x.colTop,w[0],w[1],w[2],x.colTop,C[0],C[1],C[2],n),t(R[0],R[1],R[2],x.colBot,C[0],C[1],C[2],n,D[0],D[1],D[2],x.colBot)):(t(b[0],b[1],b[2],x.colTop,C[0],C[1],C[2],n,w[0],w[1],w[2],x.colTop),t(R[0],R[1],R[2],x.colBot,D[0],D[1],D[2],x.colBot,C[0],C[1],C[2],n))}const _=new qs;return _.setAttribute("position",new ps(m,3)),_.setAttribute("aFeatherColor",new ps(e,3)),_.computeVertexNormals(),_}function a0(m){const e=Math.max(1,Math.floor(m)),t=i0(),i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),r=new Float32Array(e),n=new Float32Array(e),h=new Float32Array(e);for(let u=0;u<e;u++)i[u]=Ht(u*5.71+.9)*Math.PI*2,s[u]=.18+Ht(u*9.13+2.3)*.12,a[u]=21.5+Ht(u*13.37+4.1)*9.5,o[u]=4.6+Ht(u*19.73+1.7)*3.2,r[u]=u%3===0?-1:1,n[u]=(Ht(u*29.11+6.4)-.5)*2.2,h[u]=(Ht(u*37.49+3.2)-.5)*2.2;t.setAttribute("aPhase",new xe(i,1));const l={uTime:{value:0},uSunDir:{value:new te(.55,.72,-.42).normalize()}},c=new Se({uniforms:l,side:Te,vertexShader:`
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
    `}),d=new J(t,c,e);d.frustumCulled=!1;const v=new Un,S=u=>{for(let p=0;p<e;p++){const f=r[p],M=s[p],g=i[p],_=a[p]+Math.sin(u*.35+g)*1.15,y=u*M*f+g,x=n[p]+Math.cos(y)*_,C=h[p]+Math.sin(y)*_,b=Math.sin(u*1.15+g*1.7)*.42,w=o[p]+b,R=-Math.sin(y)*f,D=Math.cos(y)*f,I=Math.atan2(R,D),k=-Math.cos(u*1.15+g*1.7)*.11,T=f*(.24+.08*Math.sin(u*.9+g)),N=.3+p%4*.038;v.position.set(x,w,C),v.rotation.set(k,I,T,"YXZ"),v.scale.setScalar(N),v.updateMatrix(),d.setMatrixAt(p,v.matrix)}d.instanceMatrix.needsUpdate=!0};return S(0),{mesh:d,update(u,p,f){d.visible=p,p&&(l.uTime.value=u,f&&l.uSunDir.value.copy(f),S(u))},dispose(){t.dispose(),c.dispose()}}}const va=new te,Ut={x:0,z:0};function Lo(m){return m&&zh(m)?m:"SOLAR_CLASSIC"}function o0(m,e){for(let t=0;t<e.tracedRays.length;t++){const i=e.tracedRays[t].spectrumMask;if((i&Ki.SINGULARITY)!==0)return"VOID_PURE";if((i&Ki.ARC)!==0)return"ELECTRIC";if((i&Ki.CRYO)!==0)return"CRYO";if((i&Ki.THERMAL)!==0)return"THERMAL"}return m==="#38bdf8"||m==="#22d3ee"?"CRYO":m==="#34d399"?"ELECTRIC":m==="#c084fc"?"VOID_PURE":"THERMAL"}const ga=2.65,r0=5;class n0{activeProjectiles=[];activeTelegraphs=[];activeLavaPools=[];activeGeysers=[];activeSeaEvents=[];activeLightGunboats=[];latestArcs=[];latestSirenTethers=[];coherenceState=cr();waveTelemetry=dr();sparkThrottle={value:0};knownTelegraphIds=new Set;triggeredReactions=[];lastKillAtSec=-10;recentKillStreak=0;streakMilestonesClaimedThisWave=0;lastElapsedCombatSec=0;streakSnapshotOut={streak:0,remainingRatio01:0,tier:0};statusWispTimer=0;geyserSpawnTimer=-1;secondGeyserSpawnTimer=-1;nextGeyserId=1;totemSpawnTimer=-1;brigSpawnTimer=-1;extraBrigTimers=[];hasCustomBrigSchedule=!1;reliquarySpawnTimer=-1;nextSeaEventId=1;nextRaiderId=8e5;parryWindowSec=0;skillOrSnapWindowSec=0;trailEmitTimer=0;fireshipWakeTick=0;pendingCoherencePulse=!1;pendingCoherencePulseIsAuto=!1;coherenceFullHoldSec=0;coherenceWholeSecondsReported=0;pendingBeamUltChargeDt=0;lastReactionUltChargeAtSec=-10;waveElitesSlain=0;waveBossesSlain=0;waveBackstabHits=0;telemetryFlushedThisWave=!1;telemetryWaveCompletedFlushed=!1;lastBeamLockAccentSec=-10;lastBeaconHitSfxSec=-10;lastBurstLightSec=-10;lastRefractionWaveSec=-10;lastRoutineHitStopSec=-10;beamContactExpiryByEnemyId=new Map;announcedPredatorSpeciesThisWave=new Set;aegisShieldAccum=0;actualHullDamageTakenThisWave=0;constructor(){typeof window<"u"&&(window.__getCombatStreakState=()=>this.getCombatStreakSnapshot())}getCombatStreakSnapshot(){const e=this.lastElapsedCombatSec-this.lastKillAtSec;return this.recentKillStreak<2||e<0||e>ga?(this.streakSnapshotOut.streak=0,this.streakSnapshotOut.remainingRatio01=0,this.streakSnapshotOut.tier=0,this.streakSnapshotOut):(this.streakSnapshotOut.streak=this.recentKillStreak,this.streakSnapshotOut.remainingRatio01=Math.max(0,Math.min(1,1-e/ga)),this.streakSnapshotOut.tier=this.recentKillStreak>=30?4:this.recentKillStreak>=20?3:this.recentKillStreak>=12?2:this.recentKillStreak>=5?1:0,this.streakSnapshotOut)}resetForNewWave(e,t=1,i=1,s){this.lastBeaconHitSfxSec=-10,this.lastKillAtSec=-10,this.lastReactionUltChargeAtSec=-10,this.pendingCoherencePulse=!1,this.pendingCoherencePulseIsAuto=!1,this.recentKillStreak=0,this.streakMilestonesClaimedThisWave=0,typeof window<"u"&&(window.__getCombatStreakState=()=>this.getCombatStreakSnapshot()),Za(void 0,this.activeProjectiles,this.activeTelegraphs,this.activeLavaPools,this.activeLightGunboats),this.activeGeysers.length=0,this.activeSeaEvents.length=0,this.latestArcs=[],this.latestSirenTethers=[],this.knownTelegraphIds.clear(),this.triggeredReactions.length=0,Object.assign(this.coherenceState,cr()),Object.assign(this.waveTelemetry,dr());const a=q.getState().weather==="STARRY_CALM";if(this.geyserSpawnTimer=e>0?e*(a?.7:1):a&&t>=2?7.5:-1,this.secondGeyserSpawnTimer=a&&t>=2?this.geyserSpawnTimer>0?this.geyserSpawnTimer+8.5:14.5:-1,s&&s.length>0)this.hasCustomBrigSchedule=!0,this.totemSpawnTimer=-1,this.reliquarySpawnTimer=-1,this.brigSpawnTimer=s[0],this.extraBrigTimers=s.slice(1);else{this.hasCustomBrigSchedule=!1,this.extraBrigTimers=[];const o=ft((i^Math.imul(t,2246822519))>>>0||1),r=q.getState(),n=ya(t,r.runMode,r.currentRegion),h=t===2||t===7||t===12,l=t===3||t===8||t===13,c=t===4||t===9||t===14;this.totemSpawnTimer=t>=3&&(l||!n&&o.next()<.48)?o.nextRange(6.5,9.5):-1,this.brigSpawnTimer=t>=2&&!n&&(h||o.next()<.52)?o.nextRange(10.5,14):-1,this.reliquarySpawnTimer=t>=4&&(c||!n&&o.next()<.48)?o.nextRange(14.5,18.5):-1}this.parryWindowSec=0,this.skillOrSnapWindowSec=0,this.trailEmitTimer=0,this.pendingCoherencePulse=!1,this.coherenceFullHoldSec=0,this.coherenceWholeSecondsReported=0,this.waveElitesSlain=0,this.waveBossesSlain=0,this.waveBackstabHits=0,this.lastBurstLightSec=-10,this.lastRefractionWaveSec=-10,this.lastRoutineHitStopSec=-10,this.telemetryFlushedThisWave=!1,this.telemetryWaveCompletedFlushed=!1,this.lastBeamLockAccentSec=-10,this.beamContactExpiryByEnemyId.clear(),this.announcedPredatorSpeciesThisWave.clear(),this.aegisShieldAccum=0,this.actualHullDamageTakenThisWave=0,ee.setBossPhase2(!1),ee.setCombatTension(.18)}clearAll(e){Za(e,this.activeProjectiles,this.activeTelegraphs,this.activeLavaPools,this.activeLightGunboats),this.activeGeysers.length=0,this.activeSeaEvents.length=0,this.latestArcs=[],this.latestSirenTethers=[],this.knownTelegraphIds.clear(),this.coherenceState.charge01=0,this.coherenceState.lockActiveThisFrame=!1,this.pendingCoherencePulse=!1,this.coherenceFullHoldSec=0,this.lastBeamLockAccentSec=-10,this.lastKillAtSec=-10,this.recentKillStreak=0,this.streakMilestonesClaimedThisWave=0,this.beamContactExpiryByEnemyId.clear(),this.announcedPredatorSpeciesThisWave.clear(),this.aegisShieldAccum=0,this.actualHullDamageTakenThisWave=0,ee.setBossPhase2(!1),ee.setCombatTension(0)}onActiveSkillCast(e,t=!1,i){const s=q.getState();if((e==="SOLAR_SUPERNOVA"||e==="STORM_SURGE")&&(this.parryWindowSec=Ph.PERFECT_PARRY_WINDOW_SEC),i&&i.length>0){const a=Th({buildStats:s.aggregatedBuildStats,wave:s.wave,enemies:i,projectiles:this.activeProjectiles});a.ultimateChargeBonus>0&&s.ultimateActiveTimer<=0&&q.setState(o=>({ultimateCharge:Math.min(100,o.ultimateCharge+a.ultimateChargeBonus)}))}if(e==="SOLAR_SUPERNOVA"){const a=s.modulesMap;for(const o of a.values())(o.dampeningMistTimer??0)>0&&(o.dampeningMistTimer=0);if(t){let o=0;for(const n of s.islandsMap.values()){de(n.q,n.r,Ut);const h=Math.hypot(Ut.x,Ut.z);h>o&&(o=h)}const r=Math.max(5.4,o+3.2);Eh(this.activeLavaPools,r,36,4)}}this.skillOrSnapWindowSec=3.6}onQuickSnapRotated(){this.skillOrSnapWindowSec=3.6}onSecondWindRevive(e,t,i){Za(void 0,this.activeProjectiles);for(let s=0;s<e.length;s++){const a=e[s],o=Math.hypot(a.x,a.z);o<14&&o>.01&&(a.vx+=a.x/o*14,a.vz+=a.z/o*14,a.stunTimer=Math.max(a.stunTimer,1.5))}t.spawnShockwave({x:0,y:.4,z:0,startRadius:1.2,maxRadius:19.5,durationSec:.85,style:"DAWNBREAKER"}),i.triggerShieldRipple(va.set(0,1,0),1.6)}requestCoherenceImpulse(){if(this.coherenceState.charge01<.5)return!1;this.pendingCoherencePulse=!0,this.pendingCoherencePulseIsAuto=!1;const e=q.getState();return e.heliosPrologueStage!=="NONE"&&e.recordHeliosSkillBit(Ai.COHERENCE),!0}forceCoherenceReady(){this.coherenceState.charge01=1}stepNightCombat(e){const{dt:t,elapsedSec:i,state:s,enemies:a,pendingCount:o}=e;let r=0,n=0,h=0;this.parryWindowSec>0&&(this.parryWindowSec=Math.max(0,this.parryWindowSec-t)),this.skillOrSnapWindowSec>0&&(this.skillOrSnapWindowSec=Math.max(0,this.skillOrSnapWindowSec-t));const l=kh(s.islandsMap);if(this.geyserSpawnTimer>0&&(this.geyserSpawnTimer-=t,this.geyserSpawnTimer<=0&&this.activeGeysers.length===0)){const E=ft((s.runSeed^s.wave*48271)+this.nextGeyserId>>>0);this.activeGeysers.push(ur(this.nextGeyserId++,E,l)),ee.playPrismChime(3,!1,this.activeGeysers[0].x)}if(this.secondGeyserSpawnTimer>0&&(this.secondGeyserSpawnTimer-=t,this.secondGeyserSpawnTimer<=0))if(this.activeGeysers.some(A=>A.active))this.secondGeyserSpawnTimer=1.2;else{this.activeGeysers.length=0;const A=ft((s.runSeed^s.wave*73939)+this.nextGeyserId>>>0);this.activeGeysers.push(ur(this.nextGeyserId++,A,l)),ee.playPrismChime(3,!1,this.activeGeysers[0].x)}const c=this.activeGeysers.length>0&&this.activeGeysers[0].active?this.activeGeysers[0]:null;if(s.heliosPrologueStage==="NONE"){if(this.totemSpawnTimer>0&&(this.totemSpawnTimer-=t,this.totemSpawnTimer<=0)){const E=ft((s.runSeed^s.wave*91823)+this.nextSeaEventId>>>0),A=Ih(this.nextSeaEventId++,E,l,s.modulesMap);this.activeSeaEvents.push(A),ee.playBossTelegraph(A.x),s.pushToast(Rs.t("hud.seaEvents.totemSpawnToast"),"#e879f9"),ee.playRadioCueIfIdle("comms_totem_spawn_0",78,{oncePerRun:!0})}if(this.brigSpawnTimer>0){const E=this.hasCustomBrigSchedule&&o===0&&a.length===0?t*3.5:t;if(this.brigSpawnTimer-=E,this.brigSpawnTimer<=0){const A=ft((s.runSeed^s.wave*63197)+this.nextSeaEventId>>>0),P=Dh(this.nextSeaEventId++,A,e.portals,l);this.activeSeaEvents.push(P),ee.playPrismChime(4,!0,P.x),s.pushToast(Rs.t("hud.seaEvents.brigSpottedToast"),"#fde047"),ee.playRadioCueIfIdle("comms_brig_spotted_0",78,{cooldownMs:9e4});const O=Math.atan2(P.z,P.x);for(let V=0;V<3;V++){const Z=O+(V-1)*.2,me={x:Math.cos(Z)*28.5,z:Math.sin(Z)*28.5},ue=Hs(this.nextRaiderId++,V===1?"VOID_MINNOW_SWARM":"SHARD_RAY",s.wave,1,me,A,{ascensionLevel:s.ascensionLevel,dailyMutators:s.dailyStormSetup?.combinedMechanics??Ta,seaRegionId:s.currentRegion,runMode:s.runMode,targetSeaEventId:P.id});a.push(ue)}if(this.extraBrigTimers.length>0){const V=this.extraBrigTimers.shift();this.brigSpawnTimer=Math.max(4,V)}}}if(this.reliquarySpawnTimer>0&&(this.reliquarySpawnTimer-=t,this.reliquarySpawnTimer<=0)){const E=ft((s.runSeed^s.wave*37159)+this.nextSeaEventId>>>0),A=Oh(this.nextSeaEventId++,E,l);this.activeSeaEvents.push(A),ee.playPrismChime(2,!0,A.x),s.pushToast(Rs.t("hud.seaEvents.reliquarySpawnToast"),"#38bdf8"),ee.playRadioCueIfIdle("comms_reliquary_spawn_0",78,{oncePerRun:!0})}}if(!this.pendingCoherencePulse&&this.coherenceState.charge01>=.995&&a.length>0&&s.heliosPrologueStage==="NONE"&&s.tutorialStep===0){this.coherenceFullHoldSec+=t;const E=s.autoGyro?.28:1.45;this.coherenceFullHoldSec>=E&&(this.pendingCoherencePulse=!0,this.pendingCoherencePulseIsAuto=!0,this.coherenceFullHoldSec=0)}else this.coherenceState.charge01<.98&&(this.coherenceFullHoldSec=0);const d=this.pendingCoherencePulse,v=this.pendingCoherencePulseIsAuto;this.pendingCoherencePulse=!1,this.pendingCoherencePulseIsAuto=!1,d&&(this.coherenceFullHoldSec=0);const S=s.ultimateActiveTimer>0,u=xi[Lo(s.save.equippedBeamEffect)].impactBurstShape;if(s.heliosPrologueStage==="NONE")for(let E=0;E<a.length;E++){const A=a[E];this.announcedPredatorSpeciesThisWave.has(A.type)||(A.type==="BARNACLE_DREADNOUGHT"?(this.announcedPredatorSpeciesThisWave.add(A.type),ee.playCreatureAccent("BARNACLE_DREADNOUGHT",A.x),s.triggerAstralComm("DREADNOUGHT_SIEGE")):(A.type==="PRISM_JELLYFISH"||A.type==="GLACIAL_NARWHAL"||A.type==="VOLTAIC_EEL")&&(this.announcedPredatorSpeciesThisWave.add(A.type),ee.playCreatureAccent(A.type,A.x),s.triggerAstralComm("NEW_PREDATORS")))}const p=Nh({dt:t,elapsedTime:i,enemies:a,rays:s.tracedRays,frozenDamageBonus:s.aggregatedBuildStats.frozenTargetDamageBonus,islandObstacles:l,wave:s.wave,projectiles:this.activeProjectiles,bossTelegraphs:this.activeTelegraphs,aetherGeyser:c,seaEvents:this.activeSeaEvents,lavaPools:this.activeLavaPools,coherenceState:this.coherenceState,triggerCoherencePulseNow:d,coherencePulseIsAuto:v,telemetry:this.waveTelemetry,modulesMap:s.modulesMap,islandsMap:s.islandsMap,energizedModuleIds:s.energizedModuleIds,autoGyroActive:s.autoGyro,portals:e.portals,buildStats:s.aggregatedBuildStats,ascensionLevel:s.ascensionLevel,dailyMutatorMechanics:s.dailyStormSetup?.combinedMechanics??Ta,seaRegionId:s.currentRegion,runMode:s.runMode,weather:s.weather,currentGold:s.gold,parryActiveWindowSec:this.parryWindowSec,hasCounterMirrorBlueprint:s.save.unlockedBlueprints.includes("COUNTER_MIRROR"),dawnbreakerActive:S,clearHorizonFastForward:o===0&&a.length===0,snappedModuleKey:s.snappedModuleKey,lightGunboats:this.activeLightGunboats,seaPowerNodes:s.seaPowerNodes,regionalIcebergs:e.icebergColliders,regionalCalderaVents:e.calderaVentColliders,regionalAstralRings:e.astralRingColliders,enemyKillCounts:s.save.enemyKillCounts,islandSiegeEnabled:s.heliosPrologueStage==="NONE"&&s.runMode!=="ARCHITECT_TRIALS"&&s.wave>=Bh.MIN_SIEGE_WAVE&&s.islandSiegeImmunityTimer<=0,isOnboardingWave1:s.heliosPrologueStage==="NONE"&&s.runMode==="CAMPAIGN"&&s.wave===1&&s.ascensionLevel===0&&!wa(s.save)},this.sparkThrottle);if(this.latestArcs=p.arcs,this.latestSirenTethers=p.sirenTethers,e.lightningPool&&p.arcs.length>0){const E=e.qualityTier==="LOW"?2:3,A=Math.min(E,p.arcs.length);for(let P=0;P<A;P++){const O=p.arcs[P],V=O.colorHex||"#10b981";e.lightningPool.spawnBolt(O.fromX,.96,O.fromZ,O.toX,.94,O.toZ,V,{durationSec:.19,width:.18,jitter:.58,forks:2});const Z=O.fromX-O.toX,me=O.fromZ-O.toZ,ue=Math.hypot(Z,me)||1;e.vfxPool.spawnMultiLayerImpact({x:O.toX,y:.92,z:O.toZ,normalX:Z/ue,normalZ:me/ue,colorHex:V,burstShape:"NEBULA_SPARKS",sparkCount:e.qualityTier==="LOW"?4:7,smokeKind:"STEAM",smokeCount:0,decalKind:null,scale:.88})}}this.statusWispTimer+=t;const f=e.qualityTier==="LOW"?.52:.28;if(e.blackbodySmoke&&this.statusWispTimer>=f){this.statusWispTimer=0;let E=0;const A=e.qualityTier==="LOW"?1:2;for(let P=0;P<a.length&&E<A;P++){const O=a[(P+Math.floor(i*5))%a.length];O.hp<=0||(O.burnTimer>.15?(e.blackbodySmoke.spawnPlume({x:O.x,y:.92,z:O.z,vx:(O.vx||0)*.15,vy:1.15,vz:(O.vz||0)*.15,startScale:.42,endScale:1.15,durationSec:.68,initialHeat:.85,maxOpacity:.36,style:"FIRE_SOOT"}),E++):O.status.frozenTimer>.15&&(e.blackbodySmoke.spawnPlume({x:O.x,y:.62,z:O.z,vx:0,vy:.45,vz:0,startScale:.55,endScale:1.32,durationSec:.72,initialHeat:.55,maxOpacity:.3,style:"FROST_MIST"}),E++))}if(e.portals.length>0&&e.qualityTier!=="LOW"){const P=Math.floor(i*3.7)%e.portals.length,O=e.portals[P],V=i*2.3+P*2.1,Z=O.hasBoss?2.55:2.25;e.blackbodySmoke.spawnPlume({x:O.x+Math.cos(V)*Z,y:.32,z:O.z+Math.sin(V)*Z,vx:-Math.sin(V)*.65,vy:O.hasBoss?1.15:.78,vz:Math.cos(V)*.65,startScale:O.hasBoss?.85:.62,endScale:O.hasBoss?2.15:1.55,durationSec:1.05,initialHeat:O.isFlankBreach?.88:.48,maxOpacity:O.hasBoss?.34:.24,style:O.hasBoss?"DAWN_STORM":O.isFlankBreach?"FIRE_SOOT":"FROST_MIST"}),Math.floor(i*3.7)%3===0&&e.spawnOceanRipple?.(O.x,O.z,O.hasBoss?"#c084fc":O.isFlankBreach?"#fb7185":"#38bdf8",O.hasBoss?.72:.48,15)}}if(d){const E=Math.cos(s.beaconAngleRad),A=Math.sin(s.beaconAngleRad);e.kinesthetics.triggerEmitterRecoil(E,A,1.45),e.kinesthetics.triggerDirectionalShake(-E,-A,.42,.08),e.abilityVfxSuite.triggerCoherenceSurge(s.tracedRays,s.modulesMap,s.energizedModuleIds,s.beaconAngleRad),ee.playCoherenceSurge(0)}for(let E=0;E<this.activeTelegraphs.length;E++){const A=this.activeTelegraphs[E];this.knownTelegraphIds.has(A.id)||(this.knownTelegraphIds.add(A.id),ee.playBossTelegraph(A.originX))}if(this.trailEmitTimer+=t,this.trailEmitTimer>=.045){const E=this.trailEmitTimer;this.trailEmitTimer=0,this.fireshipWakeTick=(this.fireshipWakeTick+1)%5;for(let A=0;A<this.activeProjectiles.length;A++){const P=this.activeProjectiles[A];if(P.kind==="SPECTRAL_FIRESHIP"){const O=Math.max(.1,Math.hypot(P.vx,P.vz)),V=P.vx/O,Z=P.vz/O,me=-Z,ue=V,ye=P.x-V*.66,be=P.z-Z*.66,Oe=Math.max(.28,O*E*1.45),tt=.026;e.vfxPool.spawnProjectileTrailSegment(ye-V*Oe-me*.19,tt,be-Z*Oe-ue*.19,ye-me*.06,tt,be-ue*.06,"#bae6fd",.12,.34),e.vfxPool.spawnProjectileTrailSegment(ye-V*Oe+me*.19,tt,be-Z*Oe+ue*.19,ye+me*.06,tt,be+ue*.06,"#bae6fd",.12,.34),this.fireshipWakeTick===0&&e.spawnOceanRipple?.(ye,be,"#7dd3fc",.28,8)}else if(P.kind==="ABYSSAL_TORPEDO"){const O=Math.max(.32,Math.hypot(P.vx,P.vz)*E*1.85),V=Math.max(.1,Math.hypot(P.vx,P.vz)),Z=P.vx/V,me=P.vz/V;e.vfxPool.spawnProjectileTrailSegment(P.x-Z*O,.18,P.z-me*O,P.x-Z*.18,.18,P.z-me*.18,P.isParried?"#fde047":"#fb7185",.22,.3)}else P.kind==="BOSS_METEOR"&&e.vfxPool.spawnProjectileTrailSegment(P.x-P.vx*E*1.95,1.06,P.z-P.vz*E*1.95,P.x,1.06,P.z,P.isParried?"#fde047":P.colorHex,.3,.32)}}(p.floatingHits.length>0||p.reactions.length>0||p.parryEvents.length>0||p.phaseShifts.length>0)&&window.__emitCombatFloatingEvents?.({floatingHits:p.floatingHits,reactions:p.reactions,parryEvents:p.parryEvents,phaseShifts:p.phaseShifts});for(const[E,A]of this.beamContactExpiryByEnemyId)i>A&&this.beamContactExpiryByEnemyId.delete(E);this.lastElapsedCombatSec=i,this.recentKillStreak>0&&i-this.lastKillAtSec>ga&&(this.recentKillStreak=0);let M=0;for(let E=0;E<p.floatingHits.length;E++){const A=p.floatingHits[E];e.kinesthetics.triggerEnemyHit(A.enemyId,A.dirX,A.dirZ,A.isCrit),(A.isCrit||A.isFlankingHit)&&(M++,A.isFlankingHit&&this.waveBackstabHits++)}if(p.floatingHits.length>0){const E=p.floatingHits[0],A=!this.beamContactExpiryByEnemyId.has(E.enemyId);for(let P=0;P<p.floatingHits.length;P++)this.beamContactExpiryByEnemyId.set(p.floatingHits[P].enemyId,i+.45);if((E.isCrit||A||i-this.lastBeamLockAccentSec>=.18)&&p.deaths.length===0){this.lastBeamLockAccentSec=i;const P=E.damageType==="THERMAL"||E.damageType==="CRYO"||E.damageType==="ELECTRIC"||E.damageType==="VOID_PURE"?E.damageType:"SOLAR",O=1+Math.min(.16,this.coherenceState.charge01*.08+Math.min(16,this.recentKillStreak)*.005);ee.playHit(E.isCrit,E.x,P,O)}}M>0&&s.advanceMicroTaskProgress("ARMOR_CRIT_HITS",M);for(let E=0;E<p.sparks.length;E++){const A=p.sparks[E];let P=A.normalX??0,O=A.normalZ??0;const V=Math.hypot(P,O);if(V>.01)P/=V,O/=V;else{const Oe=Math.hypot(A.x,A.z);P=Oe>.01?-A.x/Oe:1,O=Oe>.01?-A.z/Oe:0}const Z=A.elementTag,me=Z==="CRYO"||A.colorHex==="#38bdf8"||A.colorHex==="#22d3ee"||A.colorHex==="#06b6d4"?"FROST_MIST":Z==="THERMAL"||A.isCritResonance?"EMBER_SMOKE":"STEAM",ue=Z==="THERMAL"?"DRAGON_SPIRAL":Z==="CRYO"?"AURORA_CURTAIN":Z==="ELECTRIC"?"NEBULA_SPARKS":Z==="VOID"?"VOID_IMPLOSION":u,ye=Z==="THERMAL"?"#ff5a26":Z==="CRYO"?"#38bdf8":Z==="ELECTRIC"?"#10b981":Z==="VOID"?"#d946ef":A.isCritResonance?"#fde047":A.colorHex,be=e.qualityTier==="LOW";e.vfxPool.spawnMultiLayerImpact({x:A.x,y:.9,z:A.z,normalX:P,normalZ:O,colorHex:ye,burstShape:ue,sparkCount:be?A.isCritResonance?7:5:A.isCritResonance?14:9,smokeKind:me,smokeCount:be?A.isCritResonance?1:0:A.isCritResonance?2:1,decalKind:null,scale:A.isCritResonance?1.24:.96}),A.isCritResonance&&i-this.lastBurstLightSec>=(s.heliosPrologueStage!=="NONE"?.45:.16)&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(A.x,A.z,A.colorHex,4.8,s.heliosPrologueStage!=="NONE"?.48:.78,.22))}const g=s.heliosPrologueStage!=="NONE";for(let E=0;E<p.reactions.length;E++){const A=p.reactions[E];e.vfxPool.spawnElementalReactionVfx(A.reactionId,A.x,.95,A.z);const P=e.qualityTier==="LOW",O=A.reactionId==="PLASMA_DETONATION"?"#e879f9":A.reactionId==="SUPERCONDUCT"?"#38bdf8":A.reactionId==="THERMAL_SHOCK"?"#fb7185":"#a78bfa";if(e.spawnOceanRipple?.(A.x,A.z,O,g?.85:1.12,17),i-this.lastBurstLightSec>=(g?.42:.16)&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(A.x,A.z,O,g?9.5:12,g?.72:1.28,g?.48:.68)),A.reactionId==="PLASMA_DETONATION")e.dissolvePool.spawn3dBurst({kind:"PLASMA_ARCANE_PILLAR",x:A.x,y:.16,z:A.z,scale:g?1.25:1.58,durationSec:.58}),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#c084fc",P||g?4:8),e.blackbodySmoke?.spawnRingBurst(A.x,.72,A.z,P||g?3:5,.85,4,"PLASMA_SOOT",{startScale:.88,endScale:2.45,durationSec:.95,initialHeat:.95,maxOpacity:.54,upwardSpeed:1.15}),!g&&i-this.lastRefractionWaveSec>=.35&&(this.lastRefractionWaveSec=i,e.refractionEffect?.triggerWave(A.x,.9,A.z,{maxRadius:.42,durationSec:.4,amplitude:.016,ringWidth:.065,tintHex:"#c084fc"}));else if(A.reactionId==="SUPERCONDUCT"){if(e.dissolvePool.spawn3dBurst({kind:"CRYO_SPIRE_CLUSTER",x:A.x,y:.16,z:A.z,scale:1.52,accentHex:"#38bdf8",durationSec:.64}),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#7dd3fc",P?4:8),e.lightningPool){let V=0;for(let Z=0;Z<a.length&&V<(P?2:3);Z++){const me=a[Z];if(me.hp<=0)continue;const ue=Math.hypot(me.x-A.x,me.z-A.z);ue>.65&&ue<=7.2&&(e.lightningPool.spawnBolt(A.x,1.05,A.z,me.x,.95,me.z,"#38bdf8",{durationSec:.2,width:.16,jitter:.62,forks:1}),V++)}V===0&&e.lightningPool.spawnBolt(A.x,3.4,A.z,A.x,.4,A.z,"#38bdf8",{durationSec:.2,width:.17,jitter:.58,forks:2})}}else A.reactionId==="THERMAL_SHOCK"?(e.dissolvePool.spawn3dBurst({kind:"THERMAL_STEAM_PLUME",x:A.x,y:.16,z:A.z,scale:1.64,durationSec:.56}),e.dissolvePool.spawn3dBurst({kind:"CRYO_SPIRE_CLUSTER",x:A.x,y:.14,z:A.z,scale:1.12,accentHex:"#7dd3fc",durationSec:.4}),e.blackbodySmoke?.spawnRingBurst(A.x,.72,A.z,P?3:5,.65,3.4,"STEAM_GEYSER",{startScale:.85,endScale:2.45,durationSec:.98,initialHeat:.9,maxOpacity:.52,upwardSpeed:1.75}),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#7dd3fc",P?5:9)):A.reactionId==="GRAVITY_COLLAPSE"&&(e.dissolvePool.spawn3dBurst({kind:"VOID_COLLAPSE_FUNNEL",x:A.x,y:.18,z:A.z,scale:1.68,durationSec:.6}),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#c084fc",P?4:7),e.blackbodySmoke?.spawnPlume({x:A.x,y:.88,z:A.z,vx:0,vy:.25,vz:0,startScale:1.75,endScale:.68,durationSec:.78,initialHeat:.92,maxOpacity:.64,style:"PLASMA_SOOT"}),e.refractionEffect?.triggerWave(A.x,.9,A.z,{maxRadius:.34,durationSec:.36,amplitude:.019,ringWidth:.058,tintHex:"#a78bfa"}));ee.playElementalReaction(A.x),this.triggeredReactions.includes(A.reactionId)||this.triggeredReactions.push(A.reactionId)}p.reactions.length>0&&(s.advanceWaveBountyProgress("ELEMENTAL_REACTIONS",p.reactions.length),s.advanceMicroTaskProgress("ELEMENTAL_REACTIONS",p.reactions.length),i-this.lastReactionUltChargeAtSec>=.5&&(this.lastReactionUltChargeAtSec=i,s.addUltimateCharge("ELEMENTAL_REACTION",1)));for(let E=0;E<p.parryEvents.length;E++){const A=p.parryEvents[E];A.kind==="PERFECT_PARRY"?(ee.playParry(A.x),ee.playComboChime(void 0,A.x),s.triggerAstralComm("PARRY_SUCCESS"),e.hexShield.triggerShieldRipple(va.set(A.x,.35,A.z),1.35),e.shockwavePool.spawnShockwave({x:A.x,y:.85,z:A.z,startRadius:.5,maxRadius:7.5,durationSec:.48,style:"PARRY_DEFLECT"}),e.spawnOceanRipple?.(A.x,A.z,"#38bdf8",1.15,18),e.kinesthetics.triggerHitStop(28,.16)):A.kind==="TORPEDO_DETONATED"?(ee.playTorpedoDetonation(A.x),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#fb7185",12),e.shockwavePool.spawnShockwave({x:A.x,y:.35,z:A.z,startRadius:.5,maxRadius:4.8,durationSec:.45,style:"SOLAR_SUPERNOVA"}),e.spawnOceanRipple?.(A.x,A.z,"#fb7185",.88,15)):A.kind==="AERIAL_SHATTER"?(ee.playAerialShatter(A.x),e.shardPhysics.spawnWaterSplash(A.x,A.z,"#38bdf8",1.45),e.shockwavePool.spawnShockwave({x:A.x,y:.45,z:A.z,startRadius:.4,maxRadius:3.6,durationSec:.38,style:"CRYO_SHATTER"}),e.spawnOceanRipple?.(A.x,A.z,"#38bdf8",.72,14)):A.kind==="BEAM_CLASH_WON"?(ee.playBeamClashWin(A.x),s.triggerAstralComm("BEAM_CLASH_WIN"),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#fde047",18),e.shockwavePool.spawnShockwave({x:A.x,y:1,z:A.z,startRadius:.8,maxRadius:11.5,durationSec:.65,style:"DAWNBREAKER"}),e.spawnOceanRipple?.(A.x,A.z,"#fde047",1.45,22),e.kinesthetics.triggerHitStop(36,.22)):A.kind==="AEGIS_INTERCEPT"?(ee.playAegisIntercept(A.x),e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#38bdf8",7)):A.kind==="MIST_EVAPORATED"||A.kind==="SIREN_CHORD_INTERRUPTED"?ee.playComboChime(void 0,A.x):A.kind==="BOSS_CAST_INTERRUPTED"?ee.playParry(A.x):ee.playCoin(!0,A.x)}if(p.aegisDomeActivated&&s.triggerAstralComm("AEGIS_DOME_ACTIVE"),p.photonWallTriggered&&s.triggerAstralComm("PHOTON_WALL_LINKED"),p.disruptedPrismKeys.length>0&&ee.playRotateTick(0),p.parryEvents.length>0){s.advanceWaveBountyProgress("PROJECTILES_INTERCEPTED",p.parryEvents.length),s.advanceMicroTaskProgress("PROJECTILES_INTERCEPTED",p.parryEvents.length);let E=0;for(let A=0;A<p.parryEvents.length;A++){const P=p.parryEvents[A].kind;P==="PERFECT_PARRY"?E+=1:P==="BEAM_CLASH_WON"?E+=1.5:P==="TORPEDO_DETONATED"||P==="BOSS_CAST_INTERRUPTED"?E+=.6:P==="LASER_VAPORIZE"?E+=.35:P==="AEGIS_INTERCEPT"&&(E+=.15)}E>0&&s.addUltimateCharge("PROJECTILE_INTERCEPTED",E)}if(p.focusSurgedPrismKeys.length>0)for(let E=0;E<p.focusSurgedPrismKeys.length;E++){const A=p.focusSurgedPrismKeys[E];e.kinesthetics.triggerPrismSnap(A,"CRIT_IMPULSE");const P=s.modulesMap.get(A);P&&E===0&&(de(P.q,P.r,Ut),ee.playRotateTick(Ut.x))}if(p.overheatedPrismKeys.length>0)for(let E=0;E<p.overheatedPrismKeys.length;E++){const A=s.modulesMap.get(p.overheatedPrismKeys[E]);A&&(de(A.q,A.r,Ut),e.shockwavePool.spawnShockwave({x:Ut.x,y:.9,z:Ut.z,startRadius:.55,maxRadius:4.8,durationSec:.52,style:"SOLAR_SUPERNOVA"}),e.vfxPool.spawnMultiLayerImpact({x:Ut.x,y:1.25,z:Ut.z,colorHex:"#fb7185",burstShape:"RADIAL_STAR",sparkCount:10,smokeKind:"STEAM",smokeCount:4,decalKind:null,scale:1.25}),ee.playSkill(0,Ut.x))}if(p.seaEventOutcomes.length>0)for(let E=0;E<p.seaEventOutcomes.length;E++){const A=p.seaEventOutcomes[E];A.outcome==="BRIG_RESCUED"?(e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#fde047",16),e.shockwavePool.spawnShockwave({x:A.x,y:.45,z:A.z,startRadius:.6,maxRadius:7.5,durationSec:.75,style:"DAWNBREAKER"}),ee.playVictoryFanfare(),s.grantSeaEventOutcomeReward("BRIG_RESCUED"),s.pushToast(Rs.t("hud.seaEvents.brigRescuedToast"),"#fde047"),ee.playRadioCueIfIdle("comms_brig_rescued_0",78,{oncePerRun:!0})):A.outcome==="BRIG_SUNK"?(e.shardPhysics.spawnWaterSplash(A.x,A.z,"#94a3b8",2.2),ee.playHit(!1,A.x),s.pushToast(Rs.t("hud.seaEvents.brigSunkToast"),"#94a3b8")):A.outcome==="TOTEM_SHATTERED"?(e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#e879f9",22),e.shockwavePool.spawnShockwave({x:A.x,y:.7,z:A.z,startRadius:.9,maxRadius:9.2,durationSec:.78,style:"CRYO_SHATTER"}),ee.playComboChime(void 0,A.x),s.pushToast(Rs.t("hud.seaEvents.totemShatteredToast"),"#e879f9")):A.outcome==="RELIQUARY_CLAIMED"&&(e.shardPhysics.spawnCrystalBurst(A.x,A.z,"#38bdf8",18),e.shockwavePool.spawnShockwave({x:A.x,y:.5,z:A.z,startRadius:.7,maxRadius:8,durationSec:.7,style:"DAWNBREAKER"}),ee.playPrismChime(4,!0,A.x),s.grantSeaEventOutcomeReward("RELIQUARY_CLAIMED"),s.pushToast(Rs.t("hud.seaEvents.reliquaryClaimedToast"),"#38bdf8"))}p.geyserDetonatedThisTick&&c&&(e.shockwavePool.spawnShockwave({x:c.x,y:.35,z:c.z,startRadius:.8,maxRadius:8.2,durationSec:.62,style:"CRYO_SHATTER"}),e.spawnOceanRipple?.(c.x,c.z,"#38bdf8",1.42,20),e.kinesthetics.triggerHitStop(28,.16),e.kinesthetics.triggerDirectionalShake(-c.x,-c.z,.42,.1),ee.playGeyserBlast(c.x),s.triggerAstralComm("GEYSER_DETONATED"),s.advanceMicroTaskProgress("GEYSERS_DETONATED",1));for(let E=0;E<p.phaseShifts.length;E++){const A=p.phaseShifts[E];e.atmosphere.setBossPhase2SkyTint(A.skyTintHex),ee.setBossPhase2(!0),e.shardPhysics.spawnCrystalBurst(A.x,A.z,A.skyTintHex,A.shardBurstCount),e.shockwavePool.spawnShockwave({x:A.x,y:.9,z:A.z,startRadius:1.2,maxRadius:18,durationSec:.9,style:"BOSS_ROAR"}),n=1.2,h=1.4,r=Math.max(r,.0075),s.addUltimateCharge("BOSS_PHASE_OR_PYLON",1)}if(p.beaconDamageTaken>0){e.hexShield.triggerShieldRipple(va.set(p.directionalShakeX||1,.28,p.directionalShakeZ||0),1.25),g||e.kinesthetics.triggerDirectionalShake(p.directionalShakeX||0,p.directionalShakeZ||1,.58,.14);const E=p.beaconHitWorldX,A=p.beaconHitWorldZ;if(e.shockwavePool.spawnShockwave({x:E,y:.46,z:A,startRadius:.35,maxRadius:2.65,durationSec:.38,style:"BOSS_ROAR"}),e.shardPhysics.spawnWaterSplash(E,A,"#fb7185",1.35),i-this.lastBeaconHitSfxSec>=.24){this.lastBeaconHitSfxSec=i;const P=p.beaconDamageTaken>s.beaconShield+.05,V=Math.max(0,s.beaconHp-Math.max(0,p.beaconDamageTaken-s.beaconShield))<=s.beaconMaxHp*.32;ee.playBeaconHullImpact(P,V,E)}g||(r=Math.max(r,.0055))}else!g&&p.directionalShakeStrength>.05&&e.kinesthetics.triggerDirectionalShake(p.directionalShakeX,p.directionalShakeZ,p.directionalShakeStrength,.08);!g&&p.hitStopRequestedMs>0&&(p.phaseShifts.length>0||i-this.lastRoutineHitStopSec>=1.35)&&(this.lastRoutineHitStopSec=i,e.kinesthetics.triggerHitStop(p.hitStopRequestedMs,.2,p.phaseShifts.length>0));let _=p.bonusGoldGained,y=p.bonusShardsGained,x=0,C=0,b=0,w=0,R=0,D=0;const I=[];for(let E=0;E<p.deaths.length;E++){const A=p.deaths[E];_+=A.gold,y+=A.shards,x+=A.score,I.push(A.type);const P=o0(A.colorHex,s),O=P==="CRYO"||P==="THERMAL"||P==="ELECTRIC"||P==="VOID_PURE"?P:"SOLAR";if(ee.playEnemyShatter(A.isBoss,A.x,A.isElite,O),i-this.lastKillAtSec<=ga?this.recentKillStreak+=1:this.recentKillStreak=1,this.lastKillAtSec=i,s.runMode!=="ARCHITECT_TRIALS"&&this.streakMilestonesClaimedThisWave<r0&&(this.recentKillStreak===5||this.recentKillStreak===12||this.recentKillStreak===20||this.recentKillStreak>=30&&(this.recentKillStreak-30)%15===0)){this.streakMilestonesClaimedThisWave+=1;const Ye=this.recentKillStreak>=30?4:this.recentKillStreak>=20?3:this.recentKillStreak>=12?2:1,We=Ye===4?9:Ye===3?7:Ye===2?5:3,mt=Ye===4?300:Ye===3?220:Ye===2?140:75;y+=We,x+=mt,ee.playComboChime(Math.min(7,3+Ye),A.x),window.__emitCombatFloatingEvents?.({kind:"STREAK",streak:this.recentKillStreak,tier:Ye,x:A.x,y:2.25,z:A.z,shardsGranted:We})}else this.recentKillStreak>=2&&E===p.deaths.length-1&&ee.playComboChime(Math.min(7,this.recentKillStreak-2),A.x);const Z=e.qualityTier==="LOW",me=p.deaths.length,ue=Z?4:9,ye=me>ue?Math.max(1,Math.ceil(me/ue)):1,be=A.isBoss||A.isElite||ye===1||E%ye===0,Oe=ye>1&&!A.isBoss&&!A.isElite?1.18:1,tt=P==="CRYO"?"#7dd3fc":P==="THERMAL"?"#fb923c":P==="ELECTRIC"?"#34d399":P==="VOID_PURE"?"#c084fc":"#fde68a";if(be&&(e.shardPhysics.spawnCrystalBurst(A.x,A.z,tt,A.isBoss?10:A.isElite?8:Z?4:6),e.shardPhysics.spawnWaterSplash(A.x,A.z,"#e0f2fe",(A.isBoss?1.85:A.isElite?1.15:.78)*Oe),e.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:A.x,y:.14,z:A.z,scale:(A.isBoss?2.15:A.isElite?1.38:.92)*Oe,accentHex:tt,durationSec:A.isBoss?.56:.42}),P==="CRYO"&&e.dissolvePool.spawn3dBurst({kind:"CRYO_SPIRE_CLUSTER",x:A.x,y:.15,z:A.z,scale:(A.isBoss?1.95:A.isElite?1.35:.95)*Oe,accentHex:"#38bdf8",durationSec:.5}),e.spawnOceanRipple?.(A.x,A.z,P==="SOLAR"?"#7dd3fc":tt,A.isBoss?1.35:A.isElite?.82:.4,A.isBoss?19:A.isElite?14:11)),(be||E%2===0)&&e.vfxPool.spawnMultiLayerImpact({x:A.x,y:A.isBoss?.82:.52,z:A.z,colorHex:tt,burstShape:u,sparkCount:A.isBoss?14:A.isElite?9:Z?3:6,smokeKind:P==="CRYO"?"FROST_MIST":"STEAM",smokeCount:A.isBoss?3:A.isElite?2:Z?0:1,decalKind:null,scale:(A.isBoss?.96:A.isElite?.68:.48)*Oe}),!A.isBoss&&!A.isElite&&be&&(P==="CRYO"&&e.shockwavePool.spawnShockwave({x:A.x,y:.36,z:A.z,startRadius:.24,maxRadius:1.85,durationSec:.28,style:"CRYO_SHATTER"}),!g&&i-this.lastBurstLightSec>=.14&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(A.x,A.z,tt,5.2,.58,.26))),A.killRayDepth>=1&&R++,A.killRayDepth>=2&&w++,A.isElite&&(b++,this.waveElitesSlain++,!A.isBoss&&(g||(i-this.lastRoutineHitStopSec>=1.35&&(this.lastRoutineHitStopSec=i,e.kinesthetics.triggerHitStop(26,.15)),e.kinesthetics.triggerDirectionalShake(-A.x,-A.z,.34,.09),e.kinesthetics.triggerFovPunch(1.4,.07,.3),i-this.lastRefractionWaveSec>=.35&&(this.lastRefractionWaveSec=i,e.refractionEffect?.triggerWave(A.x,.82,A.z,{maxRadius:.44,durationSec:.42,amplitude:.016,ringWidth:.068,tintHex:tt}))),e.blackbodySmoke?.spawnRingBurst(A.x,.58,A.z,Z?3:4,.65,3,P==="CRYO"?"FROST_MIST":P==="VOID_PURE"?"PLASMA_SOOT":"FIRE_SOOT",{startScale:.7,endScale:1.62,durationSec:.66,initialHeat:.88,maxOpacity:.34,upwardSpeed:.95}),i-this.lastBurstLightSec>=(g?.42:.16)&&(this.lastBurstLightSec=i,e.spawnOceanBurstLight?.(A.x,A.z,tt,g?8.5:11,g?.68:1.12,.52)),e.lightningPool)))for(let Ye=0;Ye<(Z?2:3);Ye++){const We=Ye/3*Math.PI*2+i;e.lightningPool.spawnBolt(A.x,1.15,A.z,A.x+Math.cos(We)*2.9,.3,A.z+Math.sin(We)*2.9,tt,{durationSec:.2,width:.15,jitter:.58,forks:1})}if((A.role==="ARTILLERY"||A.role==="SUPPORT"||A.isElite||A.isBoss)&&D++,A.isBoss){if(C++,this.waveBossesSlain++,e.kinesthetics.triggerBossKillHitStop(),e.kinesthetics.triggerFinalKillSlowMo(.55,.32),e.kinesthetics.triggerFovPunch(2.6,.12,.58),e.kinesthetics.triggerDirectionalShake(-A.x,-A.z,.78,.2),e.shockwavePool.spawnShockwave({x:A.x,y:.75,z:A.z,startRadius:.9,maxRadius:16.5,durationSec:.88,style:"BOSS_ROAR"}),e.blackbodySmoke?.spawnRingBurst(A.x,.78,A.z,Z?5:8,1.1,4.8,P==="VOID_PURE"?"PLASMA_SOOT":"FIRE_SOOT",{startScale:1,endScale:2.5,durationSec:1.02,initialHeat:.92,maxOpacity:.42,upwardSpeed:1.25}),e.refractionEffect?.triggerWave(A.x,1,A.z,{maxRadius:.88,durationSec:.68,amplitude:.032,ringWidth:.095,tintHex:"#fde68a"}),e.refractionEffect?.triggerImpactFlash(.22,.1,"#fde68a"),e.spawnOceanBurstLight?.(A.x,A.z,"#fde68a",18,1.48,1.1),e.lightningPool){const Ye=Z?3:5;for(let We=0;We<Ye;We++){const mt=We/Ye*Math.PI*2+i*.5;e.lightningPool.spawnBolt(A.x,3.8,A.z,A.x+Math.cos(mt)*5.2,.32,A.z+Math.sin(mt)*5.2,We%2===0?"#fde68a":"#c084fc",{durationSec:.26,width:.18,jitter:.75,forks:2})}}n=1,h=1.3,r=Math.max(r,.0012)}const fi=s.crimsonMutationStacks?.CHAIN_SUPERNOVA??0;if(fi>0){e.shockwavePool.spawnShockwave({x:A.x,y:.45,z:A.z,startRadius:.5,maxRadius:4.4,durationSec:.42,style:"SOLAR_SUPERNOVA"});const Ye=Math.max(46*fi,Math.round(s.aggregatedBuildStats.baseBeaconDps*.55*fi*(1+(s.crimsonGlobalDamageBonus??0))));for(let We=0;We<a.length;We++){const mt=a[We];if(mt.hp<=0)continue;Math.hypot(mt.x-A.x,mt.z-A.z)<=4.4&&(Ca(mt,Ye,1),ba(mt.status,{damageTypes:["THERMAL"],dt:.1,isBoss:mt.isBoss,instantHeatAdd:35,dotDps:18}))}}}if(p.deaths.length>0&&o===0&&a.length===0&&C===0&&s.runMode!=="CRIMSON_ECLIPSE"){const E=p.deaths[p.deaths.length-1];e.kinesthetics.triggerFinalKillSlowMo(.42,.34),e.spawnOceanRipple?.(E.x,E.z,"#fde047",1.38,20),e.shockwavePool.spawnShockwave({x:E.x,y:.65,z:E.z,startRadius:.5,maxRadius:11.5,durationSec:.62,style:"DAWNBREAKER"}),r=Math.max(r,.0052)}if(w>0&&s.advanceWaveBountyProgress("DEEP_REFRACTION_KILLS",w),R>0&&s.advanceMicroTaskProgress("REFRACTED_BEAM_KILLS",R),D>0&&s.advanceMicroTaskProgress("PRIORITY_TARGETS_SLAIN",D),p.deaths.length>0&&(this.skillOrSnapWindowSec>0||S)&&s.advanceMicroTaskProgress("SKILL_OR_SNAP_KILLS",p.deaths.length),b>0&&s.addUltimateCharge("ELITE_ENEMY_KILL",b),this.coherenceState.lockActiveThisFrame&&a.length>0){this.pendingBeamUltChargeDt+=t;const E=s.ultimateCharge>=Lh.MAX_CHARGE-1.5;if(this.pendingBeamUltChargeDt>=.2||E){const P=this.pendingBeamUltChargeDt;this.pendingBeamUltChargeDt=0,s.addUltimateCharge(s.energizedModuleIds.length>0?"REFRACTED_BEAM_CONTACT":"DIRECT_BEAM_CONTACT",P)}const A=Math.floor(this.coherenceState.totalFocusedSecThisWave);A>this.coherenceWholeSecondsReported&&(s.advanceMicroTaskProgress("COHERENCE_FOCUS_SECONDS",A-this.coherenceWholeSecondsReported),this.coherenceWholeSecondsReported=A)}else if(this.pendingBeamUltChargeDt>.02){const E=this.pendingBeamUltChargeDt;this.pendingBeamUltChargeDt=0,s.addUltimateCharge(s.energizedModuleIds.length>0?"REFRACTED_BEAM_CONTACT":"DIRECT_BEAM_CONTACT",E)}if(p.skillCooldownRefundSec>0){const E=q.getState().skillCooldowns;q.setState({skillCooldowns:{SOLAR_SUPERNOVA:Math.max(0,E.SOLAR_SUPERNOVA-p.skillCooldownRefundSec),STORM_SURGE:Math.max(0,E.STORM_SURGE-p.skillCooldownRefundSec),PRISM_OVERDRIVE:Math.max(0,E.PRISM_OVERDRIVE-p.skillCooldownRefundSec)}})}let k=26,T=null;for(let E=0;E<a.length;E++){const A=a[E],P=Math.hypot(A.x,A.z);P<k&&(k=P),A.isBoss&&!T&&(T={hp:Math.max(0,Math.ceil(A.hp)),maxHp:A.maxHp})}const N=Math.max(0,Math.min(1,(20-k)/16)),H=1-Math.max(0,Math.min(1,s.beaconHp/Math.max(1,s.beaconMaxHp)));ee.setCombatTension(Math.min(1,.18+N*.55+Math.min(.25,a.length*.02)+H*.25)),p.aegisShieldGenerated>0&&(this.aegisShieldAccum+=p.aegisShieldGenerated);const L=Math.floor(this.aegisShieldAccum);if(L>=1&&(this.aegisShieldAccum-=L),p.beaconHullHealed>0){const E=q.getState();E.beaconHp>0&&E.beaconHp<E.beaconMaxHp&&q.setState({beaconHp:Math.min(E.beaconMaxHp,E.beaconHp+p.beaconHullHealed)})}if(p.islandDeltaEvents.length>0){const E=q.getState().applyIslandCombatDeltas(p.islandDeltaEvents);for(let A=0;A<E.newlyRuinedKeys.length;A++){const P=E.newlyRuinedKeys[A],O=p.islandDeltaEvents.find(V=>V.hexKey===P);O&&(e.spawnOceanRipple?.(O.x,O.z,"#fb7185",1.45,18),e.vfxPool.spawnMultiLayerImpact({x:O.x,y:.72,z:O.z,colorHex:"#fb7185",burstShape:"RADIAL_STAR",sparkCount:18,smokeKind:"EMBER_SMOKE",smokeCount:4,decalKind:null,scale:1.32}),e.kinesthetics.triggerDirectionalShake(-O.x,-O.z,.45,.11))}for(let A=0;A<E.newlyRestoredKeys.length;A++){const P=E.newlyRestoredKeys[A],O=p.islandDeltaEvents.find(V=>V.hexKey===P);O&&(e.spawnOceanRipple?.(O.x,O.z,"#fde047",1.35,16),e.vfxPool.spawnMultiLayerImpact({x:O.x,y:.85,z:O.z,colorHex:"#fde047",burstShape:"RADIAL_STAR",sparkCount:16,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1.18}))}}const U=a.length;if(p.beaconDamageTaken>0||L>=1||p.deaths.length>0||_>0||y>0||U!==s.enemiesAlive||o!==s.enemiesPending||!!T!=!!s.bossHud||T&&s.bossHud&&Math.abs(T.hp-s.bossHud.hp)>=1){const E=q.getState().beaconHp,A=q.getState().applyCombatOutcome({beaconDamage:p.beaconDamageTaken,aegisShieldGained:L,goldGained:_,shardsGained:y,scoreGained:x,enemiesSlainCount:p.deaths.length,elitesSlainCount:b,bossesSlainCount:C,slainTypes:I,aliveCount:U,pendingCount:o,bossInfo:T}),P=Math.max(0,E-q.getState().beaconHp);if(P>0&&(this.actualHullDamageTakenThisWave+=P),A){Hh(this.activeProjectiles,8.2);for(let O=0;O<a.length;O++){const V=a[O];if(V.hp<=0||V.isAbyssalPylon)continue;const Z=Math.hypot(V.x,V.z);Z<=9.6&&Z>.01&&bo(V,V.x/Z*10.5,V.z/Z*10.5,1.35)}e.shockwavePool.spawnShockwave({x:0,y:.45,z:0,startRadius:1,maxRadius:11.8,durationSec:.65,style:"PARRY_DEFLECT"}),e.hexShield.triggerShieldRipple(va.set(0,1,0),1.55),n=Math.max(n,1.1),h=Math.max(h,1.25),ee.playReactiveAegisNova(),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"REACTIVE_AEGIS_NOVA",x:0,y:2.1,z:0,colorHex:"#38bdf8"})}}let F=!1,j=!1;for(let E=0;E<this.activeSeaEvents.length;E++){const A=this.activeSeaEvents[E];A.active&&(A.kind==="SURVIVOR_BRIG_ESCORT"?F=!0:A.kind==="SUNKEN_RELIQUARY_BUOY"&&(A.focusProgressSec>.08||A.beingBeamedThisFrame)&&(j=!0))}const se=this.hasCustomBrigSchedule&&(this.brigSpawnTimer>0||this.extraBrigTimers.length>0),ae=q.getState(),oe=ae.heliosPrologueStage==="NONE"&&o===0&&U===0&&!F&&!j&&!se&&ae.phase==="NIGHT_SIEGE";return oe?this.flushWaveTelemetryToStore(ae,!0):(ae.phase==="GAME_OVER"||ae.phase==="SECOND_CHANCE_REVIVE")&&this.flushWaveTelemetryToStore(ae,!1),{chromaticBoost:r,oceanShockwaveRadius:n,oceanShockwaveIntensity:h,waveVictoryReady:oe}}flushWaveTelemetryToStore(e,t){if(t){if(this.telemetryWaveCompletedFlushed)return;const i=this.telemetryFlushedThisWave;if(this.telemetryWaveCompletedFlushed=!0,this.telemetryFlushedThisWave=!0,i){e.recordCombatTelemetryAndCheckTrophies({waveCleared:e.wave,hullDamageTaken:Math.round(this.actualHullDamageTakenThisWave),repairedOrRerolledThisAct:(e.harborAlchemistPurchases.QUARTZ_PATCH??0)>0||(e.harborAlchemistPurchases.BASTION_REINFORCEMENT??0)>0||e.rerollCount>0});return}}else{if(this.telemetryFlushedThisWave)return;this.telemetryFlushedThisWave=!0}e.recordCombatTelemetryAndCheckTrophies({elitesSlain:this.waveElitesSlain,bossesSlain:this.waveBossesSlain,waveCleared:t?e.wave:void 0,hullDamageTaken:Math.round(this.actualHullDamageTakenThisWave),perfectParries:this.waveTelemetry.perfectParriesThisWave+this.waveTelemetry.projectilesInterceptedThisWave,parryKillsEliteOrBoss:this.waveTelemetry.parryKillsEliteOrBoss,deepRefractionKills:this.waveTelemetry.deepRefractionKillsThisWave,frozenEnemiesShattered:this.waveTelemetry.frozenEnemiesShatteredThisWave,reactionsTriggered:this.triggeredReactions,coherenceSurgeSeconds:Math.floor(this.coherenceState.totalFocusedSecThisWave),bruteBackstabHits:this.waveBackstabHits,repairedOrRerolledThisAct:(e.harborAlchemistPurchases.QUARTZ_PATCH??0)>0||(e.harborAlchemistPurchases.BASTION_REINFORCEMENT??0)>0||e.rerollCount>0})}}class l0{lastReport=null;getLastReport(){return this.lastReport}async warmupAll(e,t,i,s={}){const a=typeof performance<"u"?performance.now():Date.now(),o=new fe;o.name="__agy_shader_warmup_rig__",i.updateMatrixWorld();const r=new te(0,0,-1).applyQuaternion(i.quaternion);o.position.copy(i.position).addScaledVector(r,2.5),o.scale.setScalar(1e-4);const n=[],h=[],l=new Bt(.5,0),c=l.attributes.position.count,d=new Float32Array(c*3);d.fill(1),l.setAttribute("color",new ps(d,3)),l.setAttribute("aPartRole",new ps(new Float32Array(c),1)),l.setAttribute("aWindPhase",new ps(new Float32Array(c),1)),l.setAttribute("aSheet",new ps(new Float32Array(c),1));const v=new xe(new Float32Array([.35]),1),S=new xe(new Float32Array([0]),1),u=new xe(new Float32Array([.2]),1),p=new xe(new Float32Array([10,1]),2),f=new xe(new Float32Array([1,1,1]),3),M=new xe(new Float32Array([.5,.7,3,1]),4),g=new xe(new Float32Array([10,1,.5,1]),4),_=new Float32Array(c).fill(1);l.setAttribute("aColor",new ps(d,3)),l.setAttribute("aAlpha",new ps(_,1)),l.setAttribute("aProgress",v),l.setAttribute("aVariant",S),l.setAttribute("aCoreColor",f),l.setAttribute("aHaloColor",f),l.setAttribute("aSecondaryColor",f),l.setAttribute("aBeamParams",g),l.setAttribute("aShellParams",M),l.setAttribute("aRingParams",f),l.setAttribute("aVoidSpineParams",p),l.setAttribute("aOrbParams",p),l.setAttribute("aWakeParams",f),l.setAttribute("aFlareParams",f),l.setAttribute("aWakeOpacity",v),l.setAttribute("aCrescentA",M),l.setAttribute("aCrescentB",M),l.setAttribute("aSleeveMeta",M),l.setAttribute("aPlumeState",M),l.setAttribute("aDarkColor",f),l.setAttribute("aGlowColor",f),l.setAttribute("aShardFade",v),l.setAttribute("aRippleProgress",v),l.setAttribute("aArchetype",S),l.setAttribute("aFrostIntensity",v),l.setAttribute("aSporeEnvelope",v),l.setAttribute("aShockProgress",v),l.setAttribute("aInnerColor",f),l.setAttribute("aOuterColor",f),n.push(l);const y=l.clone();y.setAttribute("aWindPhase",u),y.setAttribute("aProgress",v),y.setAttribute("aVariant",S),y.setAttribute("aCoreColor",f),y.setAttribute("aHaloColor",f),y.setAttribute("aSecondaryColor",f),y.setAttribute("aBeamParams",g),y.setAttribute("aShellParams",M),y.setAttribute("aRingParams",f),y.setAttribute("aVoidSpineParams",p),y.setAttribute("aOrbParams",p),y.setAttribute("aWakeParams",f),y.setAttribute("aFlareParams",f),y.setAttribute("aWakeOpacity",v),y.setAttribute("aCrescentA",M),y.setAttribute("aCrescentB",M),y.setAttribute("aSleeveMeta",M),y.setAttribute("aPlumeState",M),y.setAttribute("aDarkColor",f),y.setAttribute("aGlowColor",f),y.setAttribute("aShardFade",v),y.setAttribute("aRippleProgress",v),y.setAttribute("aArchetype",S),y.setAttribute("aFrostIntensity",v),y.setAttribute("aSporeEnvelope",v),y.setAttribute("aShockProgress",v),y.setAttribute("aInnerColor",f),y.setAttribute("aOuterColor",f),n.push(y);const x=[],C=[],b=[],w=[];if(s.pbrLibrary)for(const P of s.pbrLibrary.getWarmupMaterials())x.push(P),C.push(P),b.push(P);const R=ac(new Lt({color:"#1e1b4b",roughness:.25,metalness:.58}),"#fb7185");if(h.push(R.material),x.push(R.material),s.dissolvePool)x.push(s.dissolvePool.getWarmupMaterial());else{const P=oc("THERMAL");h.push(P.material),x.push(P.material)}if(s.hexShield)x.push(s.hexShield.mesh.material);else{const P=rc("#38bdf8");h.push(P.material),x.push(P.material)}if(s.shockwavePool)b.push(s.shockwavePool.getWarmupMaterial());else{const P=nc();h.push(P.material),b.push(P.material)}const D=lc("SOLAR_CLASSIC"),I=hc("SOLAR_CLASSIC");if(h.push(D.material,I),x.push(D.material,I),C.push(D.material),s.vfxPool)for(const P of s.vfxPool.getWarmupMaterials())C.push(P);if(s.extraMaterials)for(const P of s.extraMaterials)x.push(P);if(s.extraInstancedMaterials)for(const P of s.extraInstancedMaterials)C.push(P);if(s.extraInstancedMaterialsNoColor)for(const P of s.extraInstancedMaterialsNoColor)b.push(P);const k=new Y,T=new G(1,1,1);let N=0;const H=new Set,L=new Set,U=P=>{if(typeof e.initTexture!="function")return;const O=Array.isArray(P)?P:[P];for(let V=0;V<O.length;V++){const Z=O[V],me=[Z.map,Z.normalMap,Z.roughnessMap,Z.metalnessMap,Z.emissiveMap,Z.aoMap];for(let ue=0;ue<me.length;ue++){const ye=me[ue];if(ye&&ye.image&&!L.has(ye.uuid)){L.add(ye.uuid);try{e.initTexture(ye)}catch{}}}}},F=P=>{P.traverse(O=>{if(O!==o){if(O instanceof J){const V=O.material,Z=O.geometry;if(!V||!Z)return;U(V);const me=O.instanceColor!==null,ue=Array.isArray(V)?V.map(Oe=>Oe.uuid).join(","):V.uuid,ye=`IM:${Z.uuid}:${ue}:${me?1:0}:${O.castShadow?1:0}:${O.receiveShadow?1:0}`;if(H.has(ye))return;H.add(ye);const be=new J(Z,V,1);be.setMatrixAt(0,k),me&&be.setColorAt(0,T),be.count=1,be.castShadow=O.castShadow,be.receiveShadow=O.receiveShadow,be.frustumCulled=!1,o.add(be),w.push(be),N++}else if(O instanceof le){const V=O.material,Z=O.geometry;if(!V||!Z)return;U(V);const me=Array.isArray(V)?V.map(be=>be.uuid).join(","):V.uuid,ue=`M:${Z.uuid}:${me}:${O.castShadow?1:0}:${O.receiveShadow?1:0}`;if(H.has(ue))return;H.add(ue);const ye=new le(Z,V);ye.castShadow=O.castShadow,ye.receiveShadow=O.receiveShadow,ye.frustumCulled=!1,o.add(ye),N++}else if(O instanceof Va){const V=O.material,Z=O.geometry;if(!V||!Z)return;const me=Array.isArray(V)?V.map(be=>be.uuid).join(","):V.uuid,ue=`LS:${Z.uuid}:${me}`;if(H.has(ue))return;H.add(ue);const ye=new Va(Z,V);ye.frustumCulled=!1,o.add(ye),N++}else if(O instanceof Di){const V=O.material,Z=O.geometry;if(!V||!Z)return;const me=Array.isArray(V)?V.map(be=>be.uuid).join(","):V.uuid,ue=`PT:${Z.uuid}:${me}`;if(H.has(ue))return;H.add(ue);const ye=new Di(Z,V);ye.frustumCulled=!1,o.add(ye),N++}}})};if(s.includeLiveSceneObjects!==!1&&F(t),s.extraObjectRoots)for(let P=0;P<s.extraObjectRoots.length;P++)F(s.extraObjectRoots[P]);const j=new Set;for(let P=0;P<w.length;P++){const O=w[P].material;Array.isArray(O)||j.add(O.uuid)}for(let P=0;P<x.length;P++){const O=x[P];if(!(j.has(O.uuid)&&(!s.pbrLibrary||!s.pbrLibrary.getWarmupMaterials().includes(O))))if(O instanceof eh){const V=new Va(l,O);V.frustumCulled=!1,o.add(V)}else{const V=new le(l,O);V.receiveShadow=!0,V.frustumCulled=!1,o.add(V)}}for(let P=0;P<C.length;P++){const O=new J(y,C[P],1);O.setMatrixAt(0,k),O.setColorAt(0,T),O.count=1,O.frustumCulled=!1,o.add(O),w.push(O)}for(let P=0;P<b.length;P++){const O=new J(y,b[P],1);O.setMatrixAt(0,k),O.count=1,O.frustumCulled=!1,o.add(O),w.push(O)}const se=new Vn;se.environment=t.environment,se.fog=t.fog;const ae=[];if(t.traverse(P=>{if(P instanceof th&&P.visible){const O=P.clone();if(O.castShadow=P.castShadow,O instanceof Ma&&P instanceof Ma){O.shadow.mapSize.copy(P.shadow.mapSize);const V=P.target.clone();se.add(O,V),O.target=V,ae.push(O,V)}else se.add(O),ae.push(O)}}),ae.length===0){const P=new sh(16777215,.5),O=new Xn(8965375,1122867,.6),V=new Ma(16774358,1.4);V.position.set(12,24,10),se.add(P,O,V),ae.push(P,O,V)}se.add(o),se.updateMatrixWorld(!0);let oe=!1;try{typeof e.compileAsync=="function"?(await e.compileAsync(se,i),oe=!0):e.compile(se,i)}catch{e.compile(se,i)}finally{se.remove(o,...ae);for(const P of w)P.dispose();for(const P of n)P.dispose();for(const P of h)P.dispose()}const E=typeof performance<"u"?performance.now():Date.now(),A={compiledStandardCount:x.length,compiledInstancedCount:C.length+b.length,compiledSceneProxyCount:N,durationMs:Math.max(0,Math.round((E-a)*100)/100),usedAsyncCompile:oe};return this.lastReport=A,A}}async function h0(m,e,t,i){return new l0().warmupAll(m,e,t,i)}const ti=96,us=48,c0=-15.8,En=.14,kn=Ee.HEX_SIZE*1.05,In=.88,Dn=.68,yo={x:0,z:0},On=new Ho(0,0,0,"XYZ"),Nn=new te(0,1,0),Sa=new te,Bn=new Wi;function d0(){const m=new Bt(.086,0);return m.scale(.68,2.35,.68),m}function u0(){return new Se({transparent:!0,depthWrite:!1,blending:Ie,side:ih,vertexShader:`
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
    `})}function p0(){return new Se({transparent:!0,depthWrite:!1,blending:ns,side:Te,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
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
    `})}class m0{group=new fe;ready=!1;shardPool;activeShards=[];instancedShards;shardGeo;shardMat;shardFadeAttr;rippleSlots=[];rippleWriteCursor=0;activeRippleCount=0;peakRippleCount=0;instancedRipples;rippleGeo;rippleMat;rippleProgressAttr;islandColliders=[];unregisterRippleTelemetry;maxAllowedShards=48;dawnMagnetBoost=!1;magneticStormStacks=0;constructor(){this.shardPool=new Gh({name:"shard_physics_crystals",initialCapacity:ti,maxCapacity:ti,factory:()=>({px:0,py:0,pz:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,color:new G(1,1,1),scale:1,age:0,maxAge:.48,splashed:!1,bouncedRock:!1,magnetPhase:!1,swirlSign:1,zapCooldown:0}),reset:i=>{i.age=0,i.maxAge=.48,i.splashed=!1,i.bouncedRock=!1,i.magnetPhase=!1,i.zapCooldown=0}}),this.shardGeo=d0();const e=new Float32Array(ti).fill(1);this.shardFadeAttr=new xe(e,1),this.shardFadeAttr.setUsage(ie),this.shardGeo.setAttribute("aShardFade",this.shardFadeAttr),this.shardMat=u0(),this.instancedShards=new J(this.shardGeo,this.shardMat,ti),this.instancedShards.instanceMatrix.setUsage(ie),this.instancedShards.setColorAt(0,B.colA.setRGB(1,1,1)),this.instancedShards.instanceColor&&this.instancedShards.instanceColor.setUsage(ie),this.instancedShards.count=0,this.instancedShards.frustumCulled=!1,this.instancedShards.renderOrder=4,this.group.add(this.instancedShards),this.rippleGeo=new et(.96,.96),this.rippleGeo.rotateX(-Math.PI/2);const t=new Float32Array(us);this.rippleProgressAttr=new xe(t,1),this.rippleProgressAttr.setUsage(ie),this.rippleGeo.setAttribute("aRippleProgress",this.rippleProgressAttr),this.rippleMat=p0(),this.instancedRipples=new J(this.rippleGeo,this.rippleMat,us),this.instancedRipples.instanceMatrix.setUsage(ie),this.instancedRipples.setColorAt(0,B.colA.setRGB(.85,.95,1)),this.instancedRipples.instanceColor&&this.instancedRipples.instanceColor.setUsage(ie),this.instancedRipples.count=0,this.instancedRipples.frustumCulled=!1,this.instancedRipples.renderOrder=3,this.group.add(this.instancedRipples);for(let i=0;i<us;i++)this.rippleSlots.push({x:0,z:0,r:.88,g:.95,b:1,age:1,maxAge:.85,baseScale:1});this.unregisterRippleTelemetry=Vi({name:"shard_water_ripples",getStats:()=>({name:"shard_water_ripples",activeCount:this.activeRippleCount,freeCount:us-this.activeRippleCount,capacity:us,peakActive:this.peakRippleCount,expansionCount:0})})}async init(){this.ready=!0}setMaxShards(e){this.maxAllowedShards=Math.max(4,Math.min(ti,Math.floor(e)))}syncIslandColliders(e){const t=Ee.HEX_SIZE*.92;if(this.islandColliders.length=0,Array.isArray(e)){for(let s=0;s<e.length;s++){const a=e[s];this.islandColliders.push({x:a.x,z:a.z,radius:a.radius??t,topY:Dn})}return}const i=e;for(const[,s]of i)de(s.q,s.r,yo),this.islandColliders.push({x:yo.x,z:yo.z,radius:t,topY:Dn})}spawnCrystalBurst(e,t,i,s){if(!this.ready||s<=0)return;const a=Math.min(Math.min(s,9),this.maxAllowedShards);B.colA.set(i);const o=Math.min(1.25,B.colA.r*1.05+.14),r=Math.min(1.25,B.colA.g*1.05+.16),n=Math.min(1.25,B.colA.b*1.05+.18);for(let h=0;h<a;h++){if(this.activeShards.length>=this.maxAllowedShards){let S=0,u=-1;for(let f=0;f<this.activeShards.length;f++)this.activeShards[f].age>u&&(u=this.activeShards[f].age,S=f);const p=Fh(this.activeShards,S);p&&this.shardPool.release(p)}const l=h/Math.max(1,a)*Math.PI*2+(Math.random()-.5)*.65,c=1.65+Math.random()*2.85,d=2.6+Math.random()*2.9,v=this.shardPool.acquire();v.px=e+(Math.random()-.5)*.36,v.py=.44+Math.random()*.34,v.pz=t+(Math.random()-.5)*.36,v.vx=Math.cos(l)*c,v.vy=d,v.vz=Math.sin(l)*c,v.rx=0,v.ry=l,v.rz=0,v.avx=(Math.random()-.5)*5,v.avy=(Math.random()-.5)*5,v.avz=(Math.random()-.5)*5,h%3===0?v.color.setRGB(.76,.94,1.04):v.color.setRGB(o,r,n),v.scale=.52+Math.random()*.46,v.age=0,v.maxAge=.36+Math.random()*.19,v.splashed=!1,v.bouncedRock=!1,v.magnetPhase=!1,v.swirlSign=h%2===0?1:-1,v.zapCooldown=.06,this.activeShards.push(v)}}spawnWaterSplash(e,t,i="#e0f2fe",s=1){const a=this.rippleSlots[this.rippleWriteCursor];this.rippleWriteCursor=(this.rippleWriteCursor+1)%us,B.colB.set(i),a.x=e,a.z=t,a.r=B.colB.r,a.g=B.colB.g,a.b=B.colB.b,a.age=0,a.maxAge=.72,a.baseScale=Math.max(.25,s)}accelerateAllToBeacon(){this.dawnMagnetBoost=!0}setMagneticStormStacks(e){this.magneticStormStacks=Math.max(0,Math.floor(e))}step(e,t){const i=mi(e);if(!this.ready||i<=0)return;const s=this.magneticStormStacks>0,a=Math.exp(-1.45*i);for(let l=this.activeShards.length-1;l>=0;l--){const c=this.activeShards[l];if(c.age+=i,c.zapCooldown>0&&(c.zapCooldown=Math.max(0,c.zapCooldown-i)),s&&c.age>=.14&&c.zapCooldown<=0&&t&&t(c.px,c.pz,26*this.magneticStormStacks)&&(c.zapCooldown=.24),c.age>=c.maxAge){this.shardPool.releaseSwapPop(this.activeShards,l);continue}c.vy+=c0*i,c.vx*=a,c.vz*=a,c.px+=c.vx*i,c.py+=c.vy*i,c.pz+=c.vz*i;let d=!1;if(c.px*c.px+c.pz*c.pz<=kn*kn&&c.py<=In&&c.vy<0)c.py=In,c.vy=Math.abs(c.vy)*.45,d=!0;else for(let S=0;S<this.islandColliders.length;S++){const u=this.islandColliders[S],p=c.px-u.x,f=c.pz-u.z;if(p*p+f*f<=u.radius*u.radius&&c.py<=u.topY&&c.vy<0){c.py=u.topY,c.vy=Math.abs(c.vy)*.42,d=!0;break}}d?c.bouncedRock=!0:c.py<=En&&c.vy<0&&(c.py=En,c.vy=Math.abs(c.vy)*.28,c.vx*=.55,c.vz*=.55,c.splashed||(c.splashed=!0,this.spawnWaterSplash(c.px,c.pz,"#7dd3fc",.48))),c.rx+=c.avx*i,c.ry+=c.avy*i,c.rz+=c.avz*i}const o=Math.min(this.activeShards.length,ti);o===0&&this.dawnMagnetBoost&&(this.dawnMagnetBoost=!1),this.instancedShards.count=o,this.instancedShards.visible=o>0;const r=this.shardFadeAttr.array;for(let l=0;l<o;l++){const c=this.activeShards[l],d=Math.min(1,c.age/Math.max(.1,c.maxAge)),v=Math.pow(1-d,1.45),S=1-.35*d;B.v3a.set(c.px,c.py,c.pz),Sa.set(c.vx,c.vy,c.vz);const u=Sa.length();u>.05?(Sa.multiplyScalar(1/u),B.qa.setFromUnitVectors(Nn,Sa),Bn.setFromAxisAngle(Nn,c.ry),B.qa.multiply(Bn)):(On.set(c.rx,c.ry,c.rz),B.qa.setFromEuler(On));const p=.85+Math.min(.65,u*.08);B.v3b.set(c.scale*S,c.scale*S*p,c.scale*S),B.m4a.compose(B.v3a,B.qa,B.v3b),this.instancedShards.setMatrixAt(l,B.m4a),this.instancedShards.setColorAt(l,c.color),r[l]=v}o>0&&(this.instancedShards.instanceMatrix.needsUpdate=!0,this.shardFadeAttr.needsUpdate=!0,this.instancedShards.instanceColor&&(this.instancedShards.instanceColor.needsUpdate=!0));let n=0;const h=this.rippleProgressAttr.array;B.qa.identity();for(let l=0;l<us;l++){const c=this.rippleSlots[l];if(c.age>=c.maxAge||(c.age+=i,c.age>=c.maxAge))continue;const d=c.age/c.maxAge,v=(.5+d*3.4)*c.baseScale;B.v3a.set(c.x,.16,c.z),B.v3b.set(v,1,v),B.m4a.compose(B.v3a,B.qa,B.v3b),this.instancedRipples.setMatrixAt(n,B.m4a),B.colC.setRGB(c.r,c.g,c.b),this.instancedRipples.setColorAt(n,B.colC),h[n]=d,n++}this.activeRippleCount=n,n>this.peakRippleCount&&(this.peakRippleCount=n),this.instancedRipples.count=n,this.instancedRipples.visible=n>0,n>0&&(this.instancedRipples.instanceMatrix.needsUpdate=!0,this.rippleProgressAttr.needsUpdate=!0,this.instancedRipples.instanceColor&&(this.instancedRipples.instanceColor.needsUpdate=!0))}clearAll(){this.dawnMagnetBoost=!1,this.magneticStormStacks=0,this.shardPool.resetAll(this.activeShards),this.instancedShards.count=0,this.instancedShards.visible=!1;for(let e=0;e<us;e++)this.rippleSlots[e].age=this.rippleSlots[e].maxAge;this.activeRippleCount=0,this.instancedRipples.count=0,this.instancedRipples.visible=!1}getWarmupMaterials(){return[this.shardMat,this.rippleMat]}dispose(){this.clearAll(),this.unregisterRippleTelemetry(),this.islandColliders.length=0,this.ready=!1,this.shardGeo.dispose(),this.shardMat.dispose(),this.rippleGeo.dispose(),this.rippleMat.dispose()}}const Ln=new G;function f0(m,e,t){const i=Ys[e]??Ys.SUNLIT_SHALLOWS;m.uRegionDayZenith.value.set(i.palette.skyZenithHex),m.uRegionDayHorizon.value.set(i.palette.skyHorizonHex),Ln.set(i.palette.nightShallowHex),m.uRegionNightHorizon.value.set(i.palette.nightDeepHex).lerp(Ln,.22),t?(m.uNightMix.value=t.nightMix,m.uEclipseMix.value=t.eclipseMix,m.uHorizonLightningGlow.value=t.horizonLightningGlow,m.uHorizonLightningAzimuth.value=t.horizonLightningAzimuthRad,m.uPostgameDawnMix.value=t.worldEvolution.distantHorizonBeaconsLit?1:e==="ASTRAL_HORIZON"?.78:0):m.uPostgameDawnMix.value=e==="ASTRAL_HORIZON"?.65:0}function v0(){const m={uTime:{value:0},uNightMix:{value:0},uEclipseMix:{value:0},uSunDir:{value:new te(.64,.68,.36).normalize()},uAuroraPrimary:{value:new G("#2dd4bf")},uAuroraSecondary:{value:new G("#38bdf8")},uRegionDayZenith:{value:new G("#0a3d62")},uRegionDayHorizon:{value:new G("#38bdf8")},uRegionNightHorizon:{value:new G("#041528")},uHorizonLightningGlow:{value:0},uHorizonLightningAzimuth:{value:1.1},uPostgameDawnMix:{value:0}},e=new Fn(260,48,32),t=new Se({side:ah,depthWrite:!1,uniforms:m,vertexShader:`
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
    `}),i=new le(e,t);return i.renderOrder=-10,i.frustumCulled=!1,{mesh:i,uniforms:m}}const W={x:0,z:0},Hn=new Map,zn=[],Gn=new G("#fbbf24"),wo=new G("#38bdf8"),g0=new G("#34d399"),S0=new G("#10b981"),M0=new G("#d97706");class _0{container;renderer;scene;camera;composer;bloomEffect;shockwaveRefractionEffect;chromaticEffect;chromaticPass;vignetteEffect;smaaPass;envMap;sunLight;hemiLight;beaconPointLight;focusBeamLight;abilityFlashLight;baseCameraFov=46;oceanMesh;oceanUniforms;skyMesh;skyUniforms;beaconRig;beaconLightConeMesh=null;beaconLightConeMat=null;ambientMotesPoints=null;ambientMotesMat=null;oceanBeamColorScratch=new G;oceanRippleColorScratch=new G;oceanRipples=Array.from({length:6},()=>({x:0,z:0,radius:0,intensity:0,speed:15,r:.45,g:.88,b:1}));oceanRippleCursor=0;prevEnergizedPrismKeys=new Set;currentEnergizedPrismKeys=new Set;spawnOceanRippleBound=(e,t,i,s=1,a=15)=>{const o=this.oceanRipples[this.oceanRippleCursor%this.oceanRipples.length];this.oceanRippleCursor=(this.oceanRippleCursor+1)%this.oceanRipples.length,this.oceanRippleColorScratch.set(i||"#38bdf8"),o.x=e,o.z=t,o.radius=.65,o.intensity=Math.max(.15,Math.min(1.85,s)),o.speed=Math.max(8,Math.min(30,a)),o.r=this.oceanRippleColorScratch.r*1.25,o.g=this.oceanRippleColorScratch.g*1.25,o.b=this.oceanRippleColorScratch.b*1.25};oceanBurstLights=Array.from({length:4},()=>({x:0,z:0,radius:12,intensity:0,peakIntensity:0,ageSec:99,durationSec:1,r:1,g:.72,b:.25}));oceanBurstLightCursor=0;spawnOceanBurstLightBound=(e,t,i,s=14,a=1.8,o=.9)=>{const r=this.oceanBurstLights[this.oceanBurstLightCursor%this.oceanBurstLights.length];this.oceanBurstLightCursor=(this.oceanBurstLightCursor+1)%this.oceanBurstLights.length,this.oceanRippleColorScratch.set(i||"#fbbf24"),r.x=e,r.z=t,r.radius=Math.max(3,Math.min(36,s)),r.peakIntensity=Math.max(.2,Math.min(3.5,a)),r.intensity=r.peakIntensity,r.ageSec=0,r.durationSec=Math.max(.18,o),r.r=this.oceanRippleColorScratch.r,r.g=this.oceanRippleColorScratch.g,r.b=this.oceanRippleColorScratch.b};lightningPool;blackbodySmoke;pbrLibrary;dioramaBatcher;atmosphere=new tu;dprScaler;fixedAccumulator=new cc(dc,uc,pc);hitStopController=new qn;kinesthetics;smaaRelievedByDpr=!1;isWebglContextLost=!1;vfxPool;dissolvePool;hexShield;shockwavePool;abilityVfxSuite;arenaSubRenderers;combatBridge=new n0;menuDioramaGroup=new fe;menuIslandsMap=new Map;menuModulesMap=new Map;menuIslandHandles=[];menuBridgeMeshes=[];menuModuleHandle=null;menuSailboat=null;wasMenuDioramaActive=!1;lastHydratedRunSig="";suppressNextBoardHydrationVfx=!0;islandsGroup=new fe;islandMeshes=new Map;islandRotations=new Map;islandBiomes=new Map;bridgesGroup=new fe;dockedBridgeMeshes=new Map;archipelagoBatchContainer=new fe;archipelagoStaticBatch=null;archipelagoBatchDirty=!0;unsubscribeModelLoaded=null;modulesGroup=new fe;moduleMeshes=new Map;orbitalMirrorMeshes=[];knownModuleMeta=new Map;seaNodesGroup=new fe;seaNodeMeshes=new Map;oceanStaticShoreCount=1;lastOceanShoreRegion="";lightGunboatsGroup=new fe;lightGunboatMeshes=new Map;prismCollectorGroup=new fe;prismCollectorInstanced;prismCollectorGeo;prismCollectorMat;prismCollectorAlphaAttr;prismCollectorIds=[];collectorDummyMat=new Y;slotRingsGroup=new fe;slotRingTimeUniform={value:0};hoverPreviewGroup=new fe;aimReticleGroup=new fe;aimReticleOuter;aimReticleInner;aimReticleShaderMat;aimReticleJewelMat;ftueHighlightGroup=new fe;ftueRingOuter;ftueChevron;ftueRingShaderMat;ftueJewelMat;signalCapsuleMesh=null;signalCapsulePos={x:10,z:3};lastSignalCapsuleSig="";sailboatsGroup=new fe;sailboatRoutes=[];seagulls;fireflies;laserRenderer;enemyRenderer;shardPhysics;activeWaveEnemies=[];spawnQueue=null;spawnPendingCursor=0;peakWaveChainRayDps=0;loneStragglerSec=0;nextEnemyId=1;waveCombatStarted=!1;waveCompletingGuard=!1;wasNarrativeFrozenInSiege=!1;siegeEchelon=1;siegeWaveElapsedSec=0;crimsonPortals=[];crimsonSpawnTimer=.8;lastCrimsonSectorIndex=-1;autoGyroEvalTimer=0;cachedAutoGyroAngle=null;autoGyroLockedEnemyId=null;camBasePos=new te(0,14,18);camLookTarget=new te(0,1.5,0);camDesiredPos=new te(0,14,18);camDesiredLook=new te(0,1.5,0);desiredOrbitYaw=0;visualOrbitYaw=0;desiredOrbitRadius=22;visualOrbitRadius=22;desiredOrbitHeight=22;visualOrbitHeight=22;useCylindricalTacticalOrbit=!1;orbitInertiaVelRad=0;ftuePosScratch=new te;aliveEnemyIdSet=new Set;camDampLambda=5.5;visualTurretYaw=0;menuOrbitAngle=.4;menuSwipeVel=0;lastSwipePointerX=0;chromaticPulse=0;chromaticAllowedByQuality=!0;oceanStaticMaxShoreBoundSq=1444;shockwaveRadius=0;shockwaveIntensity=0;currentQuality="HIGH";combatAimPlane=new Xa(new te(0,1,0),-.92);buildWaterPlane=new Xa(new te(0,1,0),-.24);panWaterPlane=new Xa(new te(0,1,0),-.5);raycaster=new oh;pointerNdc=new K;projScratch=new te;camSpaceScratch=new te;seaHitScratch=new te;panHitPrevScratch=new te;panHitCurrScratch=new te;pinchMidScratch={x:0,y:0};lastAimCursorWorld=new te(10,.92,0);hasAimCursorWorld=!1;projectFn;enemiesSnapshotFn;seaEventsSnapshotFn;coherenceStateFn;coherenceTriggerFn;memoryDiagFn;rotateWardrobeFn;unsubModelStreamingIdle;activeWarmupCount=0;energizedIdSet=new Set;seenBoatIdsScratch=new Set;moduleIdToHexKey=new Map;lastSeaNodesHash=-1;lastSeaNodesLen=-1;loopSpireClusterIds=new Set;emptyShowcaseModulesMap=new Map;lastOceanBeamEffectId="";menuSweepRayMods={baseDps:45,baseRange:28,refractionDamageBonus:.25,splitterExtraPower:.2,cryoSlowBonus:0,thermalDotMultiplier:1,arcExtraChain:0,arcRangeBonus:0,overdriveMultiplier:1};menuSweepProbeOpts={isSimulationProbe:!0,arena:Uh};laserRenderOpts={beamEffectId:"SOLAR_CLASSIC",coherenceCharge01:0,dawnbreakerActive:!1,reduceFlashes:!1};arenaSyncParams;abilityUpdateParams;skillInfusionScratch={dominant:"SOLAR",hasCryo:!1,hasStorm:!1,hasPlasma:!1,hasVoid:!1,prismCount:0,primaryHex:"#f59e0b",secondaryHex:"#fef08a"};skillTargetScratch={targetX:0,targetZ:9.8,aimAngleRad:Math.PI*.5,targetDist:9.8,usedCursorAim:!1};autoGyroDecisionScratch={angleRad:null,lockedEnemyId:null,routedViaPrismKey:null,interceptingProjectile:!1};skillWaveFronts=Array.from({length:4},()=>({active:!1,skillId:"SOLAR_SUPERNOVA",ageSec:0,detonationDelaySec:.095,detonatedImpulseFired:!1,meteorTouchdownFired:!1,travelDurationSec:.85,startRadius:1.5,maxRadius:22,coneMaxRadius:22.5,targetX:0,targetZ:9.8,aimAngleRad:0,scaledDamage:100,pushbackForce:12,accentHex:"#38bdf8",burstShape:"RADIAL_STAR",hasCryo:!1,hasStorm:!1,hasPlasma:!1,rippleBudget:5,hitEnemyIds:new Set}));skillWaveFrontCursor=0;heliosLastSeenStage="NONE";heliosStageSec=0;heliosDialogueReadyElapsedSec=0;heliosInitialAimRad=0;heliosAimTravelAccum=0;heliosLastTrackedAimRad=0;heliosCataclysmSpawned=!1;heliosCataclysmBarrageTimer=1.1;heliosRealDt=0;heliosFocusTimeScale=1;heliosFocusTarget=1;heliosSceneMarkSec=-1;heliosSceneMark2Sec=-1;heliosPrismHoldSec=0;heliosEvacSec=0;heliosFinalSec=0;heliosFinalCastsBase=0;heliosFallSec=-1;heliosObjectivePushSec=0;heliosLordIntroDone=!1;heliosLordRefs=[];heliosCamOverrideActive=!1;heliosCamOverrideYaw=0;heliosCamOverrideZoom=1;lastPrismEnergizeVfxSec=new Map;isPointerDown=!1;pointerDownButton=0;pointerDownAltKey=!1;pointerDownPos={x:0,y:0};isPanningCamera=!1;isOrbitingCamera=!1;panSuppressedClick=!1;panLastClientX=0;panLastClientY=0;orbitLastClientX=0;activeTouchPointers=new Map;lastPinchDistance=0;lastPinchMidX=0;lastPinchMidY=0;lastPinchAngle=0;pinchTwistUnlocked=!1;pinchTwistAccumRad=0;pinchSuppressedClick=!1;nativeMultiTouchActive=!1;lastTouchPairSig="";lastPinchMoveTs=0;touchCombatAimCommitted=!1;pinchSuppressClearTimer=null;photoOrbitYaw=0;rafId=0;resizeObserver=null;lastResizeWidth=0;lastResizeHeight=0;lastResizeDpr=0;canvasRectLeft=0;canvasRectTop=0;canvasRectWidth=0;canvasRectHeight=0;pendingChromaticWarmup=!1;lastFrameMs=0;elapsedSec=0;disposed=!1;devManualStepActive=!1;unsubStore;unsubSystemPause;lastPhase="BOOT";lastIslandsRef=null;lastModulesRef=null;lastSelectedModuleHex=null;lastSlotsRef=null;lastPortalsRef=null;lastCameraZoom=1;lastCameraPanX=0;lastCameraPanZ=0;lastCameraYawRad=0;lastHoveredKey="";lastHandCardSig="";lastAppliedSkin="";lastHarborSig="";neighborKeysScratch=[];constructor(e){this.container=e}async init(){const e=q.getState();this.currentQuality=e.save.settings.quality;const t=Vt[this.currentQuality];br(this.currentQuality),Ae.setTextureAnisotropy(this.currentQuality==="PERFORMANCE"?2:this.currentQuality==="BALANCED"?4:8),this.renderer=new rh({antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0});const i=ql(),s=Math.min(i,t.maxDpr),a=Math.max(1,this.container.clientWidth),o=Math.max(1,this.container.clientHeight);this.renderer.setPixelRatio(s),this.renderer.setSize(a,o),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.lastResizeWidth=a,this.lastResizeHeight=o,this.lastResizeDpr=s,this.renderer.toneMapping=nh,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=t.enableShadows,this.renderer.shadowMap.type=lh,this.renderer.info.autoReset=!1,this.renderer.domElement.addEventListener("webglcontextlost",this.handleWebglContextLost,!1),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleWebglContextRestored,!1),this.container.appendChild(this.renderer.domElement),this.dprScaler=new Au({initialPreset:this.currentQuality,floorDpr:t.minDynamicDpr,onFeatureReliefChange:g=>this.handleDprReliefChange(g)}),this.scene=new Vn,this.scene.fog=new hh("#07142b",.0085),this.camera=new ch(46,Math.max(.2,this.container.clientWidth/Math.max(1,this.container.clientHeight)),.5,460),this.registerScreenProjectionHelper(),this.envMap=Ar(this.renderer),this.scene.environment=this.envMap,this.pbrLibrary=new mc(this.currentQuality,this.envMap),this.dioramaBatcher=new Lu(this.pbrLibrary),this.scene.add(this.dioramaBatcher.root),this.kinesthetics=new Uu(e.save.settings.cameraShake),this.atmosphere.setReduceFlashes(!!e.save.settings.reduceFlashes),this.atmosphere.setRegion(e.preferredRegion??"SUNLIT_SHALLOWS",!0),this.atmosphere.setPhase("DAY",!0);const r=v0();this.skyMesh=r.mesh,this.skyUniforms=r.uniforms,this.scene.add(this.skyMesh),this.hemiLight=new Xn("#bae6fd","#0f172a",1.15),this.scene.add(this.hemiLight),this.sunLight=new Ma("#fef3c7",2.08),this.sunLight.position.set(18,26,-16),this.sunLight.castShadow=t.enableShadows,this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=75;const n=24;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.035,this.scene.add(this.sunLight,this.sunLight.target),this.beaconPointLight=new Ya("#fbbf24",2.55,25,1.45),this.beaconPointLight.position.set(0,4.65,0),this.scene.add(this.beaconPointLight),this.focusBeamLight=new Ya("#fbbf24",0,17,1.5),this.focusBeamLight.position.set(3.5,2.2,0),this.scene.add(this.focusBeamLight),this.abilityFlashLight=new Ya("#fb923c",0,28,1.35),this.abilityFlashLight.position.set(0,4.2,0),this.scene.add(this.abilityFlashLight);const h=this.currentQuality==="PERFORMANCE"?56:108,l=new Float32Array(h*3),c=new Float32Array(h*3);for(let g=0;g<h;g++){const _=g*2.3999632%(Math.PI*2),y=2.4+Math.sqrt((g+.5)/h)*23.5;l[g*3]=Math.cos(_)*y,l[g*3+1]=.7+g*.6180339%1*5.8,l[g*3+2]=Math.sin(_)*y,c[g*3]=g*.371%1,c[g*3+1]=.55+g*.733%1*.95,c[g*3+2]=g*.917%1*6.283185}const d=new qs;d.setAttribute("position",new je(l,3)),d.setAttribute("aSeed",new je(c,3)),this.ambientMotesMat=new Se({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uTime:{value:0},uNightMix:{value:0},uEclipseMix:{value:0},uPixelRatio:{value:Math.min(2,i)}},vertexShader:`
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
      `}),this.ambientMotesPoints=new Di(d,this.ambientMotesMat),this.ambientMotesPoints.frustumCulled=!1,this.ambientMotesPoints.renderOrder=6,this.scene.add(this.ambientMotesPoints);const v=s0(this.currentQuality);this.oceanUniforms=v.uniforms;const S=new et(at.PLANE_SIZE,at.PLANE_SIZE,t.oceanSegments,t.oceanSegments);S.rotateX(-Math.PI/2),this.oceanMesh=new le(S,v.material),this.oceanMesh.position.y=0,this.oceanMesh.renderOrder=0,this.scene.add(this.oceanMesh),Ae.setEnvMap(this.envMap),this.unsubscribeModelLoaded=Ae.onTemplateLoaded(g=>{if(this.invalidateArchipelagoStaticBatch(),this.archipelagoBatchDirty=!0,g.startsWith("island_")&&this.dioramaBatcher){const _=q.getState(),y=_.phase==="MAIN_MENU"?this.menuIslandsMap:_.islandsMap;this.dioramaBatcher.syncArchipelagoIslands(y)}if(g.startsWith("citadel_")){for(const _ of this.islandMeshes.values())_.citadelId&&(_.citadelId=void 0);this.lastIslandsRef=null}else if(g.startsWith("archprism_")){for(const[_,y]of this.moduleMeshes.entries())y.archPrismId&&(this.modulesGroup.remove(y.group),this.disposeTransientObjectTree(y.group),this.moduleMeshes.delete(_));this.lastModulesRef=null}else g.startsWith("node_")?(this.clearAndDisposeGroup(this.seaNodesGroup),this.seaNodeMeshes.clear(),this.lastSeaNodesHash=-1,this.lastSeaNodesLen=-1):g==="ship_light_gunboat"&&(this.clearAndDisposeGroup(this.lightGunboatsGroup),this.lightGunboatMeshes.clear())});const u=fc[e.save.equippedSkin]??"beacon_classic",p=kc.filter(g=>g!=="beacon_classic"&&g!==u);if(Ae.preloadKeysStaggered(p,[],4),await Ae.preloadKeysAsync([u],850),this.disposed)return;this.beaconRig=vc(this.envMap),this.beaconRig.shieldSphere.visible=!1,this.scene.add(this.beaconRig.root);const f=new Je(.32,2.75,16,24,1,!0);f.rotateZ(Math.PI/2),f.translate(1.42+8,0,0),this.beaconLightConeMat=new Se({transparent:!0,depthWrite:!1,blending:Ie,side:Te,uniforms:{uColor:{value:new G("#fde68a")},uOpacity:{value:.12},uTime:{value:0}},vertexShader:`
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
      `}),this.beaconLightConeMesh=new le(f,this.beaconLightConeMat),this.beaconLightConeMesh.position.set(0,0,0),this.beaconLightConeMesh.rotation.z=-.15,this.beaconLightConeMesh.renderOrder=4,this.beaconLightConeMesh.frustumCulled=!1,this.beaconRig.turretHead.add(this.beaconLightConeMesh),this.hexShield=new gc(2.85,"#38bdf8"),this.hexShield.mesh.position.set(0,2.35,0),this.hexShield.setShieldState(0),this.scene.add(this.hexShield.mesh),this.buildPrismCollectorInstanced(),this.buildMenuDiorama(),this.buildAimReticle(),this.buildFtueHighlightRing(),this.signalCapsuleMesh=Sc(this.envMap),this.signalCapsuleMesh.visible=!1,this.scene.add(this.menuDioramaGroup,this.islandsGroup,this.seaNodesGroup,this.bridgesGroup,this.archipelagoBatchContainer,this.modulesGroup,this.prismCollectorGroup,this.slotRingsGroup,this.hoverPreviewGroup,this.aimReticleGroup,this.ftueHighlightGroup,this.signalCapsuleMesh,this.sailboatsGroup,this.lightGunboatsGroup),this.buildAmbientWildlife(t.ambientParticleCount),this.laserRenderer=new Mc,this.enemyRenderer=new yc,this.enemyRenderer.bindOceanUniforms(this.oceanUniforms),this.arenaSubRenderers=this.enemyRenderer.arenaSubRenderers,this.dissolvePool=new wc(28),this.shockwavePool=new Cc(14),this.abilityVfxSuite=new Ss,this.vfxPool=new Ju,this.lightningPool=new hu,this.blackbodySmoke=new au,this.blackbodySmoke.setFastMobileMode(this.currentQuality==="PERFORMANCE"),this.scene.add(this.laserRenderer.group,this.enemyRenderer.group,this.dissolvePool.group,this.shockwavePool.group,this.abilityVfxSuite.group,this.vfxPool.group,this.lightningPool.mesh,this.blackbodySmoke.mesh),this.shardPhysics=new m0,await this.shardPhysics.init(),this.shardPhysics.setMaxShards(t.maxPhysicsShards),this.shardPhysics.syncIslandColliders(this.menuIslandsMap),this.scene.add(this.shardPhysics.group),this.setupPostprocessing(t.bloomIntensity,t.enableSmaa,t.enableChromaticAberration),this.syncArchipelagoMeshes(),this.syncCameraForPhase("MAIN_MENU",!0),this.camera.position.copy(this.camBasePos),this.camera.lookAt(this.camLookTarget),this.camera.updateMatrixWorld();const M=[this.enemyRenderer.group,this.dissolvePool.group,this.shockwavePool.group,this.abilityVfxSuite.group,this.vfxPool.group,this.lightningPool.mesh,this.blackbodySmoke.mesh,this.shardPhysics.group];for(let g=0;g<M.length;g++)M[g].visible=!1;this.renderer.compile(this.scene,this.camera);for(let g=0;g<M.length;g++)M[g].visible=!0;this.bindEvents(),this.unsubSystemPause=xs.subscribeSystemPause(g=>{g||(this.lastFrameMs=performance.now())}),this.unsubStore=q.subscribe((g,_)=>{if(g.save.settings.quality!==this.currentQuality&&this.applyQualityPreset(g.save.settings.quality),g.save.settings.cameraShake!==_.save.settings.cameraShake&&this.kinesthetics.setCameraShakeEnabled(g.save.settings.cameraShake),g.save.settings.reduceFlashes!==_.save.settings.reduceFlashes&&this.atmosphere.setReduceFlashes(!!g.save.settings.reduceFlashes),g.phase!==this.lastPhase){const x=this.lastPhase;this.lastPhase=g.phase,(x==="MAIN_MENU"||x==="BOOT"||x==="COLD_OPEN")&&g.phase!=="MAIN_MENU"&&g.phase!=="BOOT"&&g.phase!=="COLD_OPEN"&&(this.suppressNextBoardHydrationVfx=!0),this.onPhaseChanged(g.phase,x)}g.runSeed!==_.runSeed&&(this.suppressNextBoardHydrationVfx=!0,this.lastIslandsRef=null,this.lastPortalsRef=null,g.phase==="NIGHT_SIEGE"&&g.phase===_.phase?this.onPhaseChanged("NIGHT_SIEGE","MAIN_MENU"):g.phase!=="NIGHT_SIEGE"&&this.clearCombatRuntime()),g.phase==="NIGHT_SIEGE"&&_.phase==="NIGHT_SIEGE"&&g.runSeed===_.runSeed&&(g.skillCooldowns.SOLAR_SUPERNOVA>_.skillCooldowns.SOLAR_SUPERNOVA+1&&this.executeActiveSkillEffect("SOLAR_SUPERNOVA"),g.skillCooldowns.STORM_SURGE>_.skillCooldowns.STORM_SURGE+1&&this.executeActiveSkillEffect("STORM_SURGE"),g.skillCooldowns.PRISM_OVERDRIVE>_.skillCooldowns.PRISM_OVERDRIVE+1&&this.executeActiveSkillEffect("PRISM_OVERDRIVE"),g.ultimateActiveTimer>0&&_.ultimateActiveTimer<=0&&this.executeDawnbreakerCastEffect()),g.reviveUsed&&!_.reviveUsed&&g.runSeed===_.runSeed&&(_.phase==="SECOND_CHANCE_REVIVE"||_.phase==="NIGHT_SIEGE"||_.phase==="GAME_OVER")&&(this.combatBridge.onSecondWindRevive(this.activeWaveEnemies,this.shockwavePool,this.hexShield),this.shockwaveRadius=1.4,this.shockwaveIntensity=1.45)}),this.lastFrameMs=performance.now(),this.loop(this.lastFrameMs),this.unsubModelStreamingIdle=Ae.onStreamingIdle(()=>{this.disposed||this.isWebglContextLost||this.runDeferredShaderWarmup(!1)}),window.setTimeout(()=>{this.disposed||this.isWebglContextLost||this.runDeferredShaderWarmup(!0)},140)}runDeferredShaderWarmup(e=!1){this.disposed||this.isWebglContextLost||(this.activeWarmupCount++,h0(this.renderer,this.scene,this.camera,{pbrLibrary:this.pbrLibrary,vfxPool:this.vfxPool,dissolvePool:this.dissolvePool,hexShield:this.hexShield,shockwavePool:this.shockwavePool,includeLiveSceneObjects:!0,extraObjectRoots:Ae.getLoadedTemplateRoots(),extraMaterials:[...this.laserRenderer.getWarmupMaterials(),...this.enemyRenderer.getWarmupMaterials(),...this.abilityVfxSuite.getWarmupMaterials(),...this.lightningPool.getWarmupMaterials()],extraInstancedMaterials:[...this.laserRenderer.getInstancedWarmupMaterials(),...this.enemyRenderer.getInstancedWarmupMaterials(),...this.abilityVfxSuite.getInstancedWarmupMaterials(),...this.shardPhysics.getWarmupMaterials()],extraInstancedMaterialsNoColor:[...this.laserRenderer.getInstancedNoColorWarmupMaterials(),...this.enemyRenderer.getInstancedNoColorWarmupMaterials(),...this.abilityVfxSuite.getInstancedNoColorWarmupMaterials(),...this.blackbodySmoke.getWarmupMaterials()]}).finally(()=>{this.activeWarmupCount=Math.max(0,this.activeWarmupCount-1),!(this.disposed||this.isWebglContextLost)&&(this.composer&&this.chromaticPass&&this.chromaticEffect&&this.chromaticAllowedByQuality&&(this.pendingChromaticWarmup=!0),e&&Ae.preloadKeysStaggered(bc,Object.keys(Ac),3))}))}syncPostprocessingRenderToScreen(){if(!this.composer)return;const e=this.composer.passes;let t=-1;for(let i=e.length-1;i>=0;i--)if(e[i]?.enabled){t=i;break}for(let i=0;i<e.length;i++)e[i].renderToScreen=i===t}handleDprReliefChange(e){if(this.disposed)return;this.smaaRelievedByDpr=e.disableSmaa;const t=Vt[this.currentQuality];if(this.smaaPass&&(this.smaaPass.enabled=t.enableSmaa&&!e.disableSmaa),this.syncPostprocessingRenderToScreen(),t.enableShadows){const i=!e.disableShadows;this.renderer.shadowMap.autoUpdate!==i&&(this.renderer.shadowMap.autoUpdate=i,i&&(this.renderer.shadowMap.needsUpdate=!0))}}setupPostprocessing(e,t,i=!0){this.chromaticAllowedByQuality=i;const s=this.currentQuality==="PERFORMANCE"?3:this.currentQuality==="BALANCED"?4:5;if(this.composer){this.bloomEffect.intensity=e,this.bloomEffect.mipmapBlurPass.levels!==s&&(this.bloomEffect.mipmapBlurPass.levels=s,this.composer.setSize(Math.max(1,this.container.clientWidth),Math.max(1,this.container.clientHeight))),this.chromaticPass&&(this.chromaticPass.enabled=i&&this.chromaticPulse>Et.CHROMATIC_REST+18e-5),this.smaaPass&&(this.smaaPass.enabled=t),this.syncPostprocessingRenderToScreen();return}this.composer=new Sh(this.renderer,{frameBufferType:dh});const a=new Mh(this.scene,this.camera);this.composer.addPass(a),this.bloomEffect=new yh({mipmapBlur:!0,levels:s,luminanceThreshold:Et.BLOOM_LUMINANCE_THRESHOLD,luminanceSmoothing:Et.BLOOM_LUMINANCE_SMOOTHING,intensity:e,radius:.72}),this.chromaticEffect=new wh({offset:new K(Et.CHROMATIC_REST,Et.CHROMATIC_REST),radialModulation:!0,modulationOffset:.2}),this.shockwaveRefractionEffect=new bu,this.vignetteEffect=new Ch({offset:Et.VIGNETTE_OFFSET,darkness:Et.VIGNETTE_DARKNESS}),this.composer.addPass(new qa(this.camera,this.shockwaveRefractionEffect,this.bloomEffect,this.vignetteEffect)),this.chromaticPass=new qa(this.camera,this.chromaticEffect),this.chromaticPass.enabled=!1,this.composer.addPass(this.chromaticPass);const o=new bh;this.smaaPass=new qa(this.camera,o),this.smaaPass.enabled=t,this.composer.addPass(this.smaaPass),this.syncPostprocessingRenderToScreen(),this.composer.setSize(Math.max(1,this.container.clientWidth),Math.max(1,this.container.clientHeight))}disposeTransientObjectTree(e){const t=new Set,i=new Set;e.traverse(s=>{if(s instanceof J&&s.dispose(),s instanceof le||s instanceof uh||s instanceof Di||s instanceof ph){const a=s.geometry;a&&!a.userData?.sharedCachedGeometry&&!t.has(a)&&(t.add(a),a.dispose());const o=s.material,r=Array.isArray(o)?o:[o];for(const n of r)n&&!n.userData?.sharedCachedMaterial&&!i.has(n)&&(i.add(n),n.dispose())}})}clearAndDisposeGroup(e){e.children.length!==0&&(this.disposeTransientObjectTree(e),e.clear())}applyQualityPreset(e){this.currentQuality=e,this.smaaRelievedByDpr=!1;const t=Vt[e];if(br(e),Ae.setTextureAnisotropy(e==="PERFORMANCE"?2:e==="BALANCED"?4:8),this.pbrLibrary?.setQualityPreset(e),this.blackbodySmoke?.setFastMobileMode(e==="PERFORMANCE"),this.renderer.shadowMap.enabled=t.enableShadows,this.renderer.shadowMap.autoUpdate=!0,this.sunLight.castShadow=t.enableShadows,(this.sunLight.shadow.mapSize.x!==t.shadowMapSize||this.sunLight.shadow.mapSize.y!==t.shadowMapSize)&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null)),this.oceanMesh){e0(this.oceanMesh.material,e);const s=this.oceanMesh.geometry,a=new et(at.PLANE_SIZE,at.PLANE_SIZE,t.oceanSegments,t.oceanSegments);a.rotateX(-Math.PI/2),this.oceanMesh.geometry=a,s.dispose()}this.invalidateArchipelagoStaticBatch();for(const s of this.islandMeshes.values())this.islandsGroup.remove(s.group),this.disposeTransientObjectTree(s.group);this.islandMeshes.clear(),this.islandRotations.clear(),this.islandBiomes.clear(),this.lastIslandsRef=null;for(const s of this.moduleMeshes.values())this.modulesGroup.remove(s.group),this.disposeTransientObjectTree(s.group);if(this.moduleMeshes.clear(),this.lastModulesRef=null,this.menuModuleHandle){this.menuDioramaGroup.remove(this.menuModuleHandle.group),this.disposeTransientObjectTree(this.menuModuleHandle.group);const s=Ze(1,0),a=Ji("SPLITTER",3,0,!1,this.envMap);a.group.position.set(s.x,.66,s.z),this.menuDioramaGroup.add(a.group),this.menuModuleHandle=a}this.shardPhysics.setMaxShards(t.maxPhysicsShards),this.fireflies&&(this.scene.remove(this.fireflies.points),this.fireflies.dispose()),this.fireflies=Tn(t.ambientParticleCount),this.scene.add(this.fireflies.points),this.setupPostprocessing(t.bloomIntensity,t.enableSmaa&&!this.smaaRelievedByDpr,t.enableChromaticAberration),this.dprScaler?.setQualityPreset(e,this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight);const i=q.getState();this.rebuildGameplayOceanShoreCenters(i.islandsMap,i.seaPowerNodes),this.handleResize(),this.runDeferredShaderWarmup(!1)}buildAmbientWildlife(e){this.seagulls=a0(14),this.scene.add(this.seagulls.mesh),this.fireflies=Tn(e),this.scene.add(this.fireflies.points)}buildPrismCollectorInstanced(){this.prismCollectorGeo=new Wn(Pa.MODULE_HIT_RADIUS*.95,Pa.MODULE_HIT_RADIUS*.99,36),this.prismCollectorGeo.rotateX(-Math.PI/2),this.prismCollectorAlphaAttr=new xe(new Float32Array(48).fill(.34),1),this.prismCollectorAlphaAttr.setUsage(ie),this.prismCollectorGeo.setAttribute("aRingAlpha",this.prismCollectorAlphaAttr),this.prismCollectorMat=new Se({transparent:!0,depthWrite:!1,blending:ns,side:Te,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`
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
      `}),this.prismCollectorInstanced=new J(this.prismCollectorGeo,this.prismCollectorMat,48),this.prismCollectorInstanced.instanceMatrix.setUsage(ie),this.prismCollectorInstanced.setColorAt(0,wo),this.prismCollectorInstanced.count=0,this.prismCollectorInstanced.visible=!1,this.prismCollectorInstanced.frustumCulled=!1,this.prismCollectorInstanced.renderOrder=7,this.prismCollectorGroup.add(this.prismCollectorInstanced)}buildMenuDiorama(){const e=[{q:1,r:0,biome:"RUNIC_PLATEAU",rotationSteps:0},{q:0,r:1,biome:"AMBER_VILLAGE",rotationSteps:4},{q:-1,r:1,biome:"AMBER_VILLAGE",rotationSteps:5},{q:-1,r:0,biome:"EMERALD_GROVE",rotationSteps:1},{q:0,r:-1,biome:"CRYSTAL_REEF",rotationSteps:2}];this.menuIslandsMap.clear(),this.menuModulesMap.clear(),this.menuIslandHandles.length=0;let t=1;for(const h of e){const l=nt(h.q,h.r);this.menuIslandsMap.set(l,{q:h.q,r:h.r,biome:h.biome,rotationSteps:h.rotationSteps,isGreatSpire:!1,clusterId:t++,placedAtWave:0});const c=Ja(h.biome,h.rotationSteps,!1,this.envMap),d=Ze(h.q,h.r);c.group.position.set(d.x,0,d.z);for(const v of c.villageWindows)v.color.setRGB(1.08,.74,.28);this.menuDioramaGroup.add(c.group),this.menuIslandHandles.push(c)}for(const h of e){const l=this.menuIslandHandles.find((c,d)=>e[d]===h);l&&this.syncIslandHarborPierVisibility(l,h.q,h.r,this.menuIslandsMap)}const i=Ze(1,0),s={id:"menu_splitter_1_0",hexKey:nt(1,0),q:1,r:0,type:"SPLITTER",level:3,rotationRad:0};this.menuModulesMap.set(s.hexKey,s);const a=Ji(s.type,s.level,s.rotationRad,!1,this.envMap);a.group.position.set(i.x,.66,i.z),this.menuDioramaGroup.add(a.group),this.menuModuleHandle=a,this.menuBridgeMeshes.length=0;const o=pr(this.menuIslandsMap);for(let h=0;h<o.length;h++){const l=ea(o[h].biomeA,o[h].biomeB,this.envMap);gi(l,o[h],0),this.menuDioramaGroup.add(l),this.menuBridgeMeshes.push(l)}const r=xr(),n=Ze(0,1);r.position.set(0,.24,n.z+3.28),this.menuDioramaGroup.add(r),this.menuSailboat=r}syncIslandHarborPierVisibility(e,t,i,s){if(!e.harborPierGroup||e.harborPierWorldDirIndex===void 0)return;const a=_s[e.harborPierWorldDirIndex];if(!a)return;const o=t+a.q,r=i+a.r,n=o===0&&r===0||s.has(nt(o,r));e.harborPierGroup.visible=!n}computeOceanShoreBoundSq(e,t){let i=16;for(let s=0;s<t;s++){const a=e[s];if(!a)continue;const o=Math.hypot(a.x,a.y)+Math.max(.5,a.z)+11.8;o>i&&(i=o)}return i*i}applyMenuOceanFoamCenters(){const e=this.oceanUniforms.uIslandCenters.value;e[0].set(0,0,2.75,1);let t=1;for(const i of this.menuIslandsMap.values()){if(t>=at.MAX_ISLAND_FOAM_CENTERS)break;const s=Ze(i.q,i.r);e[t].set(s.x,s.z,Ee.HEX_SIZE*.96,1),t++}this.dioramaBatcher&&(t=this.dioramaBatcher.appendOceanShorelineAnchors(e,t,at.MAX_ISLAND_FOAM_CENTERS)),this.oceanStaticShoreCount=t,this.oceanStaticMaxShoreBoundSq=this.computeOceanShoreBoundSq(e,t),this.oceanUniforms.uIslandCount.value=t,this.oceanUniforms.uMaxShoreBoundSq.value=this.oceanStaticMaxShoreBoundSq}rebuildGameplayOceanShoreCenters(e,t){const i=this.oceanUniforms.uIslandCenters.value;i[0].set(0,0,2.75,1);let s=1;const a=at.MAX_ISLAND_FOAM_CENTERS-18;for(const o of e.values()){if(s>=a)break;let r=!1;for(let n=0;n<_s.length;n++){const h=_s[n],l=o.q+h.q,c=o.r+h.r;if((l!==0||c!==0)&&!e.has(nt(l,c))){r=!0;break}}r&&(de(o.q,o.r,W),i[s].set(W.x,W.z,Ee.HEX_SIZE*.96,1),s++)}if(s<a)for(const o of e.values()){if(s>=a)break;let r=!1;for(let n=0;n<_s.length;n++){const h=_s[n],l=o.q+h.q,c=o.r+h.r;if((l!==0||c!==0)&&!e.has(nt(l,c))){r=!0;break}}r||(de(o.q,o.r,W),i[s].set(W.x,W.z,Ee.HEX_SIZE*.96,1),s++)}for(let o=0;o<t.length&&s<at.MAX_ISLAND_FOAM_CENTERS-10;o++){const r=t[o];de(r.q,r.r,W),i[s++].set(W.x,W.z,1.88,1)}this.dioramaBatcher&&this.currentQuality!=="PERFORMANCE"&&(s=this.dioramaBatcher.appendOceanShorelineAnchors(i,s,at.MAX_ISLAND_FOAM_CENTERS-5)),this.oceanStaticShoreCount=s,this.oceanStaticMaxShoreBoundSq=this.computeOceanShoreBoundSq(i,s),this.oceanUniforms.uIslandCount.value=s,this.oceanUniforms.uMaxShoreBoundSq.value=this.oceanStaticMaxShoreBoundSq}buildAimReticle(){this.aimReticleShaderMat=new Se({transparent:!0,depthWrite:!1,blending:ns,side:Te,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uTime:{value:0},uColor:{value:new G("#fbbf24")},uLocked:{value:0}},vertexShader:`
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
      `});const e=new et(2,2);e.rotateX(-Math.PI/2),this.aimReticleOuter=new le(e,this.aimReticleShaderMat),this.aimReticleOuter.renderOrder=9;const t=new Bt(.16,0);t.scale(.85,1.35,.85);const i=t.toNonIndexed();t.dispose(),i.computeVertexNormals(),this.aimReticleJewelMat=new Lt({color:"#fef3c7",emissive:"#d97706",emissiveIntensity:.62,roughness:.14,metalness:.24,flatShading:!0}),this.aimReticleInner=new le(i,this.aimReticleJewelMat),this.aimReticleInner.position.y=.28,this.aimReticleInner.renderOrder=9;const s=new Lt({color:"#fbbf24",emissive:"#92400e",emissiveIntensity:.2,roughness:.25,metalness:.78}),a=new le(new as(.22,.018,6,20),s);a.rotation.x=Math.PI/2,this.aimReticleInner.add(a),this.aimReticleGroup.add(this.aimReticleOuter,this.aimReticleInner),this.aimReticleGroup.position.y=.22,this.aimReticleGroup.visible=!1}buildFtueHighlightRing(){this.ftueRingShaderMat=new Se({transparent:!0,depthWrite:!1,blending:ns,side:Te,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uTime:{value:0},uColor:{value:new G("#fbbf24")}},vertexShader:`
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
      `});const e=new et(3.1,3.1);e.rotateX(-Math.PI/2),this.ftueRingOuter=new le(e,this.ftueRingShaderMat),this.ftueRingOuter.renderOrder=10,this.ftueChevron=new fe,this.ftueChevron.position.y=1.58;const t=new Gs(.24,.56,6);t.rotateX(Math.PI);const i=t.toNonIndexed();t.dispose(),i.computeVertexNormals();const s=new Gs(.24,.22,6),a=s.toNonIndexed();s.dispose(),a.computeVertexNormals(),this.ftueJewelMat=new Lt({color:"#fef08a",emissive:"#d97706",emissiveIntensity:.68,roughness:.14,metalness:.2,flatShading:!0});const o=new Lt({color:"#fbbf24",emissive:"#92400e",emissiveIntensity:.22,roughness:.25,metalness:.78}),r=new le(i,this.ftueJewelMat),n=new le(a,this.ftueJewelMat);n.position.y=.39;const h=new le(new as(.28,.024,6,20),o);h.rotation.x=Math.PI/2,h.position.y=.28,r.renderOrder=10,n.renderOrder=10,h.renderOrder=10,this.ftueChevron.add(r,n,h),this.ftueHighlightGroup.add(this.ftueRingOuter,this.ftueChevron),this.ftueHighlightGroup.visible=!1}refreshCachedCanvasRect=()=>{if(this.disposed||!this.renderer)return;const e=this.renderer.domElement.getBoundingClientRect();this.canvasRectLeft=e.left,this.canvasRectTop=e.top,this.canvasRectWidth=e.width||window.innerWidth||1,this.canvasRectHeight=e.height||window.innerHeight||1};registerScreenProjectionHelper(){const e=(n,h,l,c)=>{const d=c??{x:0,y:0,visible:!1};if(this.disposed||!this.camera||!this.renderer)return d.x=window.innerWidth*.5,d.y=window.innerHeight*.5,d.visible=!1,d;(this.canvasRectWidth<=1||this.canvasRectHeight<=1)&&this.refreshCachedCanvasRect();const v=this.canvasRectLeft,S=this.canvasRectTop,u=this.canvasRectWidth,p=this.canvasRectHeight;if(this.camSpaceScratch.set(n,h,l).applyMatrix4(this.camera.matrixWorldInverse),this.camSpaceScratch.z>-.35){const f=v+u*.5,M=S+p*.5,g=Math.hypot(this.camSpaceScratch.x,this.camSpaceScratch.y),_=g>1e-4?this.camSpaceScratch.x/g:0,y=g>1e-4?-this.camSpaceScratch.y/g:1;return d.x=f+_*2400,d.y=M+y*2400,d.visible=!1,d}return this.projScratch.set(n,h,l).project(this.camera),d.x=v+(this.projScratch.x*.5+.5)*u,d.y=S+(-this.projScratch.y*.5+.5)*p,d.visible=this.projScratch.z>=-1&&this.projScratch.z<=1&&this.projScratch.x>=-1.04&&this.projScratch.x<=1.04&&this.projScratch.y>=-1.04&&this.projScratch.y<=1.04,d};this.projectFn=e,window.__projectWorldToScreen=e;const t=()=>this.activeWaveEnemies;this.enemiesSnapshotFn=t,window.__getActiveEnemiesSnapshot=t;const i=()=>this.combatBridge.activeSeaEvents;this.seaEventsSnapshotFn=i,window.__getActiveSeaEventsSnapshot=i;const s=()=>this.combatBridge.coherenceState;this.coherenceStateFn=s,window.__getCoherenceState=s;const a=n=>{const h=Math.max(320,window.innerWidth||800),l=-(n/h)*Math.PI*1.65;this.menuOrbitAngle+=l,this.menuSwipeVel=l*38};this.rotateWardrobeFn=a,window.__rotateWardrobeCamera=a;const o=()=>{if(!this.combatBridge.requestCoherenceImpulse())return!1;const h=q.getState();this.abilityVfxSuite?.triggerCoherenceSurge(h.tracedRays,h.modulesMap,h.energizedModuleIds,h.beaconAngleRad);const l=h.heliosPrologueStage!=="NONE";if(this.spawnOceanRippleBound(0,0,"#fde047",1.38,22),this.spawnOceanBurstLightBound(0,0,"#fde047",18,l?.85:2.05,.85),l||(this.shockwaveRefractionEffect?.triggerAnticipationDip(.5,.11),this.shockwaveRefractionEffect?.triggerWave(0,1.4,0,{maxRadius:.92,durationSec:.62,amplitude:.036,ringWidth:.095,tintHex:"#67e8f9"}),this.shockwaveRefractionEffect?.triggerImpactFlash(.55,.09,"#fde047"),this.kinesthetics.triggerFovPunch(1.9,.09,.36)),this.lightningPool){let c=0;for(let d=0;d<h.tracedRays.length&&c<8;d++){const v=h.tracedRays[d];if(v.isSpireCelestialBeam||v.isTeslaSeaFence)continue;const S=v.depth===0&&Math.hypot(v.startX,v.startZ)<1.8;this.lightningPool.spawnBolt(S?0:v.startX,S?4.55:1.72,S?0:v.startZ,v.endX,v.hitModuleId?1.72:.55,v.endZ,v.haloHex||"#67e8f9",{durationSec:.34,width:.28,jitter:.88,forks:2}),c++}}this.shockwavePool.spawnShockwave({x:0,y:.42,z:0,startRadius:.9,maxRadius:15.5,durationSec:.65,style:"PARRY_DEFLECT"}),l||(this.kinesthetics.triggerHitStop(24,.16),this.kinesthetics.triggerDirectionalShake(Math.cos(h.beaconAngleRad),Math.sin(h.beaconAngleRad),.34,.09)),this.chromaticPulse=Math.max(this.chromaticPulse,8e-4);for(const c of h.modulesMap.values()){if(h.energizedModuleIds.length>0&&!h.energizedModuleIds.includes(c.id))continue;de(c.q,c.r,W);const d=Wt[c.type].beamHaloHex;this.spawnOceanRippleBound(W.x,W.z,d,.92,16),this.vfxPool.spawnMultiLayerImpact({x:W.x,y:1.42,z:W.z,colorHex:d,burstShape:"RADIAL_STAR",sparkCount:12,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1.15})}return h.heliosPrologueStage!=="NONE"&&h.recordHeliosSkillBit(Ai.COHERENCE),!0};this.coherenceTriggerFn=o,window.__triggerCoherenceImpulse=o;const r=()=>{const n=this.dprScaler?.getTelemetry();return{avgFps:n?n.fps:60,p95FrameMs:n?n.p95FrameMs:16.67,activeQualityPreset:this.currentQuality,geometries:this.renderer?.info.memory.geometries??0,textures:this.renderer?.info.memory.textures??0,programs:this.renderer?.info.programs?.length??0,drawCalls:this.renderer?.info.render.calls??0,triangles:this.renderer?.info.render.triangles??0,currentDpr:this.dprScaler?this.dprScaler.getCurrentDpr():this.renderer?.getPixelRatio()??1,islandMeshes:this.islandMeshes.size,moduleMeshes:this.moduleMeshes.size,collectorRings:this.prismCollectorIds.length,activeEnemies:this.activeWaveEnemies.length}};this.memoryDiagFn=r,window.__getEngineMemoryDiagnostics=r}onPhaseChanged(e,t){if((t==="MAIN_MENU"||t==="COLD_OPEN")&&e!=="MAIN_MENU"&&e!=="COLD_OPEN"&&(this.lastIslandsRef=null,this.lastPortalsRef=null),e==="COLD_OPEN"){this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null),this.atmosphere.setPhase("STORM_NIGHT",!1),this.syncCameraForPhase("COLD_OPEN",!1);return}if(e==="MAIN_MENU"){this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null),this.syncCameraForPhase("MAIN_MENU",!1);return}if(e!=="NIGHT_SIEGE"&&(this.heliosLastSeenStage="NONE"),e==="DAY_BUILD"){this.clearCombatRuntime(),this.lastPortalsRef=null,this.orbitInertiaVelRad=0,this.isPanningCamera=!1,this.isOrbitingCamera=!1,t==="NIGHT_SIEGE"&&q.getState().bossHud!==null&&q.setState({bossHud:null,enemiesAlive:0}),this.atmosphere.setBossPhase2SkyTint(null),this.syncCameraForPhase("DAY_BUILD",!1);return}if(e==="OPTICS_SETUP"){t!=="DAY_BUILD"&&(this.orbitInertiaVelRad=0,this.isPanningCamera=!1,this.isOrbitingCamera=!1),(t==="MAIN_MENU"||t==="COLD_OPEN"||t==="BOOT")&&(this.clearCombatRuntime(),this.lastPortalsRef=null),this.atmosphere.setBossPhase2SkyTint(null),this.syncCameraForPhase("OPTICS_SETUP",!1);return}if(e==="NIGHT_SIEGE"){this.syncCameraForPhase("NIGHT_SIEGE",!1),t!=="GAME_OVER"&&t!=="SECOND_CHANCE_REVIVE"&&this.startWaveCombatRuntime();return}if(e==="CAMPAIGN_VICTORY"){this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null),this.atmosphere.setActNumber(4),this.atmosphere.setPhase("DAY",!1),this.shockwavePool.spawnShockwave({x:0,y:.34,z:0,startRadius:1.5,maxRadius:30,durationSec:1.45,style:"DAWNBREAKER"}),this.shockwaveRadius=1.5,this.shockwaveIntensity=1.55,this.syncCameraForPhase("CAMPAIGN_VICTORY",!1);return}e==="RELIC_DRAFT"&&(this.clearCombatRuntime(),this.atmosphere.setBossPhase2SkyTint(null))}isPortraitViewport(){const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);return e<t}getPortraitScaleFactor(){const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),i=e/t;return i>=1?1:Math.min(1.68,1/Math.pow(i,.55))}computeMenuCameraPose(e,t,i,s=!1){if(i){const r=window.__wardrobeShowcaseShift;if(s&&!r){const l=(t?16:14.9)*e,c=Math.cos(this.menuOrbitAngle),d=-Math.sin(this.menuOrbitAngle),v=t?1.95:3.05;return{tx:Math.sin(this.menuOrbitAngle)*l+c*(v*.48),ty:t?8*Math.min(1.35,e):6.85,tz:Math.cos(this.menuOrbitAngle)*l+d*(v*.48),lx:c*v,ly:t?1.95:2.85,lz:d*v}}const n=(t?13.8:13.2)*e,h={tx:Math.sin(this.menuOrbitAngle)*n,ty:t?8.2*Math.min(1.35,e):7.4,tz:Math.cos(this.menuOrbitAngle)*n,lx:0,ly:t?1.8:2.8,lz:0};return r?this.applyWardrobeShowcaseShift(h,r):h}const a=!t&&Math.max(1,this.container.clientHeight)<=520,o=(t?17.8:a?17.6:17.2)*e;return{tx:Math.sin(this.menuOrbitAngle)*o,ty:t?11.4*e:a?10.2:10.4,tz:Math.cos(this.menuOrbitAngle)*o,lx:0,ly:t?1.95:a?1.85:2.05,lz:0}}applyWardrobeShowcaseShift(e,t){const i=Math.max(.55,Math.min(1.4,t.zoom||1)),s=e.lx+(e.tx-e.lx)*i,a=e.ly+(e.ty-e.ly)*i,o=e.lz+(e.tz-e.lz)*i,r=e.lx-s,n=e.ly-a,h=e.lz-o,l=Math.hypot(r,n,h)||1,c=r/l,d=n/l,v=h/l;let S=-v,u=c;const p=Math.hypot(S,u)||1;S/=p,u/=p;const f=-u*d,M=u*c-S*v,g=S*d,_=Math.max(1,this.container.clientHeight),y=(this.camera.fov||45)*Math.PI/180,x=2*l*Math.tan(y/2)/_,C=-t.dx*x,b=t.dy*x,w=S*C+f*b,R=M*b,D=u*C+g*b;return{tx:s+w,ty:a+R,tz:o+D,lx:e.lx+w,ly:e.ly+R,lz:e.lz+D}}computePrologueCameraPose(e,t){const i=Math.sin(this.elapsedSec*.35)*1.4;return e<=0?{tx:-14.5*t+i,ty:6.4*t,tz:-11.5*t,lx:-2.5,ly:2.6,lz:-2}:e===1?{tx:10.5*t+i*.6,ty:8.2*t,tz:12.8*t,lx:0,ly:3.4,lz:0}:{tx:i*.5,ty:13.8*t,tz:17.5*t,lx:0,ly:2.3,lz:0}}getArchipelagoCameraPullback(){const e=q.getState();let t=4;for(const a of e.islandsMap.values()){de(a.q,a.r,W);const o=Math.hypot(W.x,W.z);o>t&&(t=o)}const i=Math.max(0,t-5),s=Math.min(this.container.clientWidth||9999,this.container.clientHeight||9999);return Math.min(s<=540?4.4:7.8,i)}syncCameraForPhase(e,t,i=1.15){const s=this.getPortraitScaleFactor(),a=this.isPortraitViewport(),o=!a&&Math.max(1,this.container.clientHeight)<=520,r=o?1.12:1,n=q.getState(),h=this.heliosCamOverrideActive&&n.heliosPrologueStage!=="NONE",l=(h?this.heliosCamOverrideZoom:n.cameraZoom)*r,c=this.getArchipelagoCameraPullback(),d=a?1.6:o?.65:0,v=h?this.heliosCamOverrideYaw:n.cameraYawRad,S=Math.sin(v),u=Math.cos(v);this.baseCameraFov=s>1.08?53:46,this.camera.fov=this.baseCameraFov+(this.kinesthetics?.getFovOffsetDeg()??0),this.camera.updateProjectionMatrix();let p=0,f=22*s,M=23*s,g=0,_=1,y=d,x=!1,C=22;if(e==="COLD_OPEN"){const b=this.computePrologueCameraPose(n.prologueFrameIndex,s);p=b.tx,f=b.ty,M=b.tz,g=b.lx,_=b.ly,y=b.lz}else if(e==="MAIN_MENU"||e==="BOOT"){const b=n.activeModal==="SKINS"||n.activeModal==="WARDROBE",w=this.computeMenuCameraPose(s,a,b);p=w.tx,f=w.ty,M=w.tz,g=w.lx,_=w.ly,y=w.lz}else if(e==="CAMPAIGN_VICTORY"){const b=19.5*s;p=Math.sin(this.menuOrbitAngle)*b,f=13.5*s,M=Math.cos(this.menuOrbitAngle)*b,_=1.8,y=0}else if(e==="DAY_BUILD"){x=!0;const b=o?1.07:1,w=1.15+d,R=(19.6+c*.45)*s*l*b;C=Math.max(4,R-w),f=(19.2+c*.45)*s*l*b,_=.72,g=n.cameraPanX+S*w,y=n.cameraPanZ+u*w,p=g+S*C,M=y+u*C}else if(e==="OPTICS_SETUP"){x=!0;const b=.8+d,w=(18.4+c*.45)*s*l;C=Math.max(4,w-b),f=(21.6+c*.45)*s*l,_=.78,g=n.cameraPanX+S*b,y=n.cameraPanZ+u*b,p=g+S*C,M=y+u*C}else{x=!0;const b=a?1.08:1,w=1+d,R=(23.8+c*.5)*s*l*b;C=Math.max(4,R-w),f=(25.2+c*.5)*s*l*b,_=.72,g=n.cameraPanX+S*w,y=n.cameraPanZ+u*w,p=g+S*C,M=y+u*C}if(x){if(!this.useCylindricalTacticalOrbit){const b=this.camBasePos.x-this.camLookTarget.x,w=this.camBasePos.z-this.camLookTarget.z,R=Math.hypot(b,w);this.visualOrbitYaw=R>.1?Math.atan2(b,w):v,this.visualOrbitRadius=R>.5?R:C,this.visualOrbitHeight=this.camBasePos.y}this.desiredOrbitYaw=v,this.desiredOrbitRadius=C,this.desiredOrbitHeight=f}this.useCylindricalTacticalOrbit=x,this.camDesiredPos.set(p,f,M),this.camDesiredLook.set(g,_,y),this.camDampLambda=i<=.08?28:i<=.35?12.5:3.6/Math.max(.25,i),t&&(this.camBasePos.copy(this.camDesiredPos),this.camLookTarget.copy(this.camDesiredLook),this.visualOrbitYaw=this.desiredOrbitYaw,this.visualOrbitRadius=this.desiredOrbitRadius,this.visualOrbitHeight=this.desiredOrbitHeight)}startWaveCombatRuntime(){const e=q.getState(),t=xs.getFlagNumber("DIFFICULTY_SCALE",1),i=e.dailyStormSetup?.combinedMechanics??Ta,s=e.runMode==="DAILY_STORM"?e.dailySeedCode+e.wave*7919>>>0:(e.runSeed^Math.imul(e.wave,2654435761))>>>0||1,a=ft(s);this.combatBridge.clearAll(this.activeWaveEnemies);const o=e.upcomingWaveQueue??Wh(e.wave,t,a,e.islandsMap,{mode:e.runMode,ascensionLevel:e.ascensionLevel,dailyMutators:i,preferredRegion:e.currentRegion,includeCapsuleChallengeWarlord:e.pendingCapsuleChallenge});this.spawnQueue={pending:o.pending,spawnTimer:o.spawnTimer,spawnInterval:o.spawnInterval,whirlpools:[...o.whirlpools],scheduledGeyserSpawnSec:o.scheduledGeyserSpawnSec,echelon1EndIndex:o.echelon1EndIndex,echelon2EndIndex:o.echelon2EndIndex,echelon1TargetSec:o.echelon1TargetSec,echelon2TargetSec:o.echelon2TargetSec,rewardScale:o.rewardScale,flankBreachPortal:o.flankBreachPortal?{...o.flankBreachPortal}:void 0},this.spawnPendingCursor=0,this.peakWaveChainRayDps=0,this.loneStragglerSec=0,this.siegeEchelon=1,this.siegeWaveElapsedSec=0,this.crimsonSpawnTimer=.85,this.lastCrimsonSectorIndex=-1,this.crimsonPortals=[...this.spawnQueue.whirlpools],e.setSiegeEscalationState(1,this.spawnQueue.pending.length,!1);const r=e.runMode==="ARCHITECT_TRIALS"&&Vh(e.activeTrialId)?Xh[e.activeTrialId].customBrigScheduleSec:void 0;this.combatBridge.resetForNewWave(o.scheduledGeyserSpawnSec??0,e.wave,e.runSeed,r),this.atmosphere.setBossPhase2SkyTint(null),this.enemyRenderer.setWhirlpools(this.spawnQueue.whirlpools,!1,e.currentRegion),this.lastPortalsRef=this.spawnQueue.whirlpools;let n=0;for(const h of e.islandsMap.values()){de(h.q,h.r,W);const l=Math.hypot(W.x,W.z);l>n&&(n=l)}this.dioramaBatcher.setArchipelagoMaxRadius(n,e.seaPowerNodes,this.spawnQueue.whirlpools),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes),this.waveCombatStarted=!0,this.waveCompletingGuard=!1,this.wasNarrativeFrozenInSiege=Ka(e),this.autoGyroEvalTimer=0,this.cachedAutoGyroAngle=null,this.autoGyroLockedEnemyId=null}clearCombatRuntime(){this.combatBridge.clearAll(this.activeWaveEnemies),this.arenaSubRenderers?.clearAll(),this.dissolvePool?.clearAll(),this.abilityVfxSuite?.clearAll(),this.lightningPool?.clearAll(),this.blackbodySmoke?.clearAll(),this.shockwaveRefractionEffect?.clearAll(),this.shockwavePool?.clearAll(),this.vfxPool?.clearAll();for(let e=0;e<this.skillWaveFronts.length;e++)this.skillWaveFronts[e].active=!1,this.skillWaveFronts[e].hitEnemyIds.clear();this.shockwaveRadius=0,this.shockwaveIntensity=0,this.chromaticPulse=0;for(let e=0;e<this.oceanRipples.length;e++)this.oceanRipples[e].intensity=0,this.oceanRipples[e].radius=0;for(let e=0;e<this.oceanBurstLights.length;e++)this.oceanBurstLights[e].intensity=0,this.oceanBurstLights[e].ageSec=99;this.spawnQueue=null,this.spawnPendingCursor=0,this.peakWaveChainRayDps=0,this.crimsonPortals.length=0,this.lastCrimsonSectorIndex=-1,this.waveCombatStarted=!1,this.waveCompletingGuard=!1,this.lastPortalsRef=null,this.enemyRenderer?.clearAll()}executeActiveSkillEffect(e){const t=q.getState(),i=Ls[e],s=Lo(t.previewBeamEffectId??t.save.equippedBeamEffect),a=xi[s].impactBurstShape,o=Ss.summarizeBuildInfusion(t.modulesMap,this.skillInfusionScratch);this.combatBridge.onActiveSkillCast(e,!!t.aggregatedBuildStats.hasSupernovaEchoRing,this.activeWaveEnemies),this.chromaticPulse=7e-4;let r=0;for(const p of t.islandsMap.values()){de(p.q,p.r,W);const f=Math.hypot(W.x,W.z);f>r&&(r=f)}const n=r>0?r+Ee.HEX_SIZE:0,h=e==="SOLAR_SUPERNOVA"?Math.min(15.2,Math.max(it.SUPERNOVA_BEACON_MIN_RADIUS,n+2.8)):Math.min(15.5,Math.max(it.TSUNAMI_INNER_REEF_MIN_RADIUS,n+3.2)),l=$d({castSource:t.lastSkillCastSource??"HUD_BUTTON",autoGyro:t.autoGyro,isHeliosPrologue:t.heliosPrologueStage!=="NONE",hasCursorWorld:this.hasAimCursorWorld,cursorWorldX:this.lastAimCursorWorld.x,cursorWorldZ:this.lastAimCursorWorld.z,beaconAngleRad:t.beaconAngleRad,beaconAimDistance:t.beaconAimDistance,enemies:this.activeWaveEnemies,projectiles:this.combatBridge.activeProjectiles},this.skillTargetScratch),c=Math.cos(l.aimAngleRad),d=Math.sin(l.aimAngleRad);this.kinesthetics.triggerEmitterRecoil(c,d,1.38);const v=Math.max(1,t.aggregatedBuildStats.overdriveMultiplier??1),S=mr(t.tracedRays,t.aggregatedBuildStats.baseBeaconDps,v);S>this.peakWaveChainRayDps&&(this.peakWaveChainRayDps=S);const u=t.heliosPrologueStage!=="NONE";if(e==="SOLAR_SUPERNOVA"){const p=this.abilityVfxSuite.triggerSolarSupernova({effectiveRadius:h,aimRad:l.aimAngleRad,targetEpicenterXZ:{x:l.targetX,z:l.targetZ},modulesMap:t.modulesMap,enemyPositionsXZ:this.activeWaveEnemies});u||this.shockwaveRefractionEffect?.triggerAnticipationDip(.46,.1),ee.playSkillInfusionLayer(0,p,o.dominant,o.prismCount),this.queueSkillWaveFront("SOLAR_SUPERNOVA",h,h,l.targetX,l.targetZ,l.aimAngleRad,fr("SOLAR_SUPERNOVA",t.aggregatedBuildStats.baseBeaconDps,this.peakWaveChainRayDps),i.pushbackForce,o.dominant==="VOID"?"#c084fc":i.accentHex,a,o)}else if(e==="STORM_SURGE"){const p=Math.max(h+4.5,it.TSUNAMI_CONE_MAX_RADIUS),f=this.abilityVfxSuite.triggerTidalTsunami({effectiveRadius:h,coneMaxRadius:p,aimRad:l.aimAngleRad,modulesMap:t.modulesMap});u||this.shockwaveRefractionEffect?.triggerAnticipationDip(.36,.1),this.shockwaveRefractionEffect?.triggerWaterEdgeRipple(u?.42:.68),ee.playSkillInfusionLayer(1,f,o.dominant,o.prismCount),this.queueSkillWaveFront("STORM_SURGE",h,p,l.targetX,l.targetZ,l.aimAngleRad,fr("STORM_SURGE",t.aggregatedBuildStats.baseBeaconDps,this.peakWaveChainRayDps),i.pushbackForce,o.hasCryo?"#7dd3fc":i.accentHex,a,o)}else if(e==="PRISM_OVERDRIVE"){const p=this.abilityVfxSuite.triggerPrismOverdriveCast(t.modulesMap,t.beaconAngleRad);if(ee.playSkillInfusionLayer(2,p,o.dominant,o.prismCount),this.shockwaveRadius=1.4,this.shockwaveIntensity=u?.85:1.15,this.hexShield.triggerShieldRipple(this.ftuePosScratch.set(0,1,0),.98),this.spawnOceanRippleBound(0,0,o.primaryHex,1.05,19),this.spawnOceanBurstLightBound(0,0,o.primaryHex,16,u?.78:1.28,.98),u||(this.shockwaveRefractionEffect?.triggerWave(0,2.2,0,{maxRadius:.78,durationSec:.52,amplitude:.022,ringWidth:.082,tintHex:o.primaryHex}),this.shockwaveRefractionEffect?.triggerImpactFlash(.16,.08,o.secondaryHex),this.kinesthetics.triggerFovPunch(1.6,.09,.38),this.kinesthetics.triggerDirectionalShake(-c,-d,.36,.1)),this.lightningPool){let f=0;for(const M of t.modulesMap.values()){if(f>=12)break;de(M.q,M.r,W);const g=Wt[M.type]?.beamHaloHex??"#c084fc",_=Math.atan2(W.z,W.x);this.lightningPool.spawnBolt(Math.cos(_)*1.32,4.54,Math.sin(_)*1.32,W.x,1.72,W.z,g,{durationSec:.25,width:.16,jitter:.58,forks:2}),f++}}}}queueSkillWaveFront(e,t,i,s,a,o,r,n,h,l,c){const d=this.skillWaveFronts[this.skillWaveFrontCursor];this.skillWaveFrontCursor=(this.skillWaveFrontCursor+1)%this.skillWaveFronts.length,d.active=!0,d.skillId=e,d.ageSec=0,d.detonationDelaySec=.095,d.detonatedImpulseFired=!1,d.meteorTouchdownFired=!1,d.travelDurationSec=e==="SOLAR_SUPERNOVA"?.72:.9,d.startRadius=e==="SOLAR_SUPERNOVA"?1.45:1.65,d.maxRadius=t,d.coneMaxRadius=i,d.targetX=s,d.targetZ=a,d.aimAngleRad=o,d.scaledDamage=Math.max(1,Math.round(r)),d.pushbackForce=n,d.accentHex=h,d.burstShape=l,d.hasCryo=c.hasCryo,d.hasStorm=c.hasStorm,d.hasPlasma=c.hasPlasma,d.rippleBudget=6,d.hitEnemyIds.clear()}stepActiveSkillWaveFronts(e){for(let t=0;t<this.skillWaveFronts.length;t++){const i=this.skillWaveFronts[t];if(!i.active||(i.ageSec+=e,i.ageSec<i.detonationDelaySec))continue;const s=i.skillId==="STORM_SURGE",a=Math.cos(i.aimAngleRad),o=Math.sin(i.aimAngleRad);if(!i.detonatedImpulseFired){i.detonatedImpulseFired=!0,this.shockwaveRadius=1.45,this.shockwaveIntensity=s?1.42:1.25;const p=ja(this.combatBridge.activeProjectiles,0,0,Math.min(10.5,i.maxRadius*.85));p.count>0&&(q.getState().applyCombatOutcome({beaconDamage:0,aegisShieldGained:0,goldGained:0,shardsGained:p.count*4,scoreGained:p.count*35,enemiesSlainCount:0,elitesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:q.getState().enemiesPending,bossInfo:q.getState().bossHud}),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"PERFECT_PARRY",x:p.lastX,y:1.9,z:p.lastZ,shardsGranted:p.count*4,colorHex:s?"#38bdf8":"#fde047"})),q.getState().heliosPrologueStage!=="NONE"||(s?(this.shockwaveRefractionEffect?.triggerWave(0,.9,0,{maxRadius:1.12,durationSec:.84,amplitude:.026,ringWidth:.1,tintHex:i.accentHex}),this.kinesthetics.triggerFovPunch(2,.1,.46),this.kinesthetics.triggerDirectionalShake(-a,-o,.44,.12)):(this.kinesthetics.triggerFovPunch(2.3,.11,.48),this.kinesthetics.triggerHitStop(26,.16),this.kinesthetics.triggerDirectionalShake(-a,-o,.46,.13)))}if(!s&&!i.meteorTouchdownFired&&i.ageSec>=it.SUPERNOVA_METEOR_TOUCHDOWN_SEC){i.meteorTouchdownFired=!0;const p=i.targetX,f=i.targetZ,M=it.SUPERNOVA_METEOR_RADIUS,g=M*M;this.shockwavePool.spawnShockwave({x:p,y:.36,z:f,startRadius:.65,maxRadius:M+1.4,durationSec:.56,style:"SOLAR_SUPERNOVA"}),this.shardPhysics.spawnCrystalBurst(p,f,i.accentHex,14),this.spawnOceanRippleBound(p,f,i.accentHex,1.32,M+2.5),this.spawnOceanBurstLightBound(p,f,i.accentHex,16.5,1.35,.85),this.vfxPool.spawnMultiLayerImpact({x:p,y:.88,z:f,normalX:0,normalZ:1,colorHex:i.accentHex,burstShape:i.burstShape,sparkCount:18,smokeKind:"EMBER_SMOKE",smokeCount:4,decalKind:null,scale:1.55}),Yh(this.combatBridge.activeLavaPools,p,f,it.SUPERNOVA_CRATER_RADIUS,Math.max(32,Math.round(i.scaledDamage*.34)),it.SUPERNOVA_CRATER_DURATION_SEC);const _=ja(this.combatBridge.activeProjectiles,p,f,M+.5);_.count>0&&(q.getState().applyCombatOutcome({beaconDamage:0,aegisShieldGained:0,goldGained:0,shardsGained:_.count*4,scoreGained:_.count*35,enemiesSlainCount:0,elitesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:q.getState().enemiesPending,bossInfo:q.getState().bossHud}),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"PERFECT_PARRY",x:_.lastX,y:1.9,z:_.lastZ,shardsGranted:_.count*4,colorHex:"#fde047"}));const y=Math.round(i.scaledDamage*it.SUPERNOVA_METEOR_DAMAGE_MULT);for(let x=0;x<this.activeWaveEnemies.length;x++){const C=this.activeWaveEnemies[x];if(C.hp<=0||i.hitEnemyIds.has(C.id))continue;const b=C.x-p,w=C.z-f;if(b*b+w*w>g)continue;i.hitEnemyIds.add(C.id);const D=Math.max(1,Math.round(y*(1-Math.max(0,C.baseArmor)*.4))),I=Ca(C,D,-1/0,!1),k=Math.hypot(C.x,C.z),T=k>.05?C.x/k:a,N=k>.05?C.z/k:o;I>0&&vr(C,I,"THERMAL",!0,!1,T,N),ba(C.status,{damageTypes:["THERMAL"],dt:.1,isBoss:C.isBoss,instantHeatAdd:it.SUPERNOVA_METEOR_HEAT_STACKS,dotDps:Math.max(28,Math.round(i.scaledDamage*.34))}),bo(C,T*i.pushbackForce*1.15,N*i.pushbackForce*1.15),this.kinesthetics.triggerEnemyHit(C.id,T,N,!0),ee.playSkillWaveEnemyImpact(!1,C.x,i.hasStorm,i.hasCryo)}}const r=(i.ageSec-i.detonationDelaySec)/i.travelDurationSec,n=r>=1,h=Math.min(1,Math.max(0,r)),l=s?2.35:2.55,c=1-Math.pow(1-h,l),d=n?i.maxRadius+.35:i.startRadius+(i.maxRadius-i.startRadius)*c;if(s&&this.combatBridge.activeProjectiles.length>0){let p=0,f=0,M=0;for(let g=this.combatBridge.activeProjectiles.length-1;g>=0;g--){const _=this.combatBridge.activeProjectiles[g];if(_.isPlayerOwned)continue;Yr(_.x,_.z,n?1:c,i.maxRadius,i.coneMaxRadius,i.aimAngleRad).hit&&(f=_.x,M=_.z,p++,this.shardPhysics.spawnWaterSplash(_.x,_.z,"#7dd3fc",1.1),ja(this.combatBridge.activeProjectiles,_.x,_.z,.45))}p>0&&(q.getState().applyCombatOutcome({beaconDamage:0,aegisShieldGained:0,goldGained:0,shardsGained:p*4,scoreGained:p*35,enemiesSlainCount:0,elitesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:q.getState().enemiesPending,bossInfo:q.getState().bossHud}),window.__emitCombatFloatingEvents?.({kind:"PARRY",subKind:"PERFECT_PARRY",x:f,y:1.85,z:M,shardsGranted:p*4,colorHex:"#38bdf8"}))}const v=this.currentQuality==="PERFORMANCE"||this.currentQuality==="BALANCED";let S=v?4:8,u=v?6:14;for(let p=0;p<this.activeWaveEnemies.length;p++){const f=this.activeWaveEnemies[p];if(f.hp<=0||i.hitEnemyIds.has(f.id))continue;const M=Math.hypot(f.x,f.z);let g=!1;if(s){const I=Yr(f.x,f.z,n?1:c,i.maxRadius,i.coneMaxRadius,i.aimAngleRad);if(!I.hit)continue;g=I.inDirectionalBreakerCone}else if(M>d)continue;i.hitEnemyIds.add(f.id);const _=s&&g?it.TSUNAMI_CONE_DAMAGE_MULT:1,y=Math.max(1,Math.round(i.scaledDamage*_*(1-Math.max(0,f.baseArmor)*.45))),x=Ca(f,y,-1/0,!1),C=M>.01?f.x/M:a,b=M>.01?f.z/M:o;x>0&&vr(f,x,s?"CRYO":"THERMAL",!0,!1,C,b);const w=s&&g?it.TSUNAMI_CONE_STAGGER_SEC:0;s?ba(f.status,{damageTypes:["CRYO"],dt:.1,isBoss:f.isBoss,instantChillAdd:g?it.TSUNAMI_CONE_CHILL_STACKS:50}):ba(f.status,{damageTypes:["THERMAL"],dt:.1,isBoss:f.isBoss,instantHeatAdd:60,dotDps:Math.max(24,Math.round(i.scaledDamage*.28))});const R=s&&g?it.TSUNAMI_CONE_PUSHBACK_MULT:1;bo(f,C*i.pushbackForce*R,b*i.pushbackForce*R,w),this.kinesthetics.triggerEnemyHit(f.id,C,b,!0);const D=f.isBoss||f.isElite||S>0;D&&!f.isBoss&&!f.isElite&&S--,s?(D&&(this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:f.x,y:.14,z:f.z,scale:f.isBoss?1.55:f.isElite?1.24:.96,accentHex:i.hasCryo?"#bae6fd":"#38bdf8",durationSec:.48}),this.shardPhysics.spawnWaterSplash(f.x,f.z,"#e0f2fe",f.isBoss?1.5:1.08)),i.rippleBudget>0&&(i.rippleBudget--,this.spawnOceanRippleBound(f.x,f.z,i.accentHex,.78,4.8))):i.rippleBudget>0&&(i.rippleBudget--,this.spawnOceanBurstLightBound(f.x,f.z,i.accentHex,5.5,1.05,.42)),i.hasStorm&&this.lightningPool&&D&&this.lightningPool.spawnBolt(f.x-C*1.4,2.15,f.z-b*1.4,f.x,.75,f.z,s?"#7dd3fc":"#fde047",{durationSec:.16,width:.14,jitter:.48,forks:1}),(f.isBoss||f.isElite||u>0)&&(!f.isBoss&&!f.isElite&&u--,this.vfxPool.spawnMultiLayerImpact({x:f.x,y:.92,z:f.z,normalX:C,normalZ:b,colorHex:i.accentHex,burstShape:i.burstShape,sparkCount:f.isBoss?16:v?6:11,smokeKind:s?i.hasPlasma?"STEAM":"FROST_MIST":"EMBER_SMOKE",smokeCount:v?1:2,decalKind:null,scale:f.isBoss?1.45:1.12})),ee.playSkillWaveEnemyImpact(s,f.x,i.hasStorm,i.hasCryo)}n&&(i.active=!1,i.hitEnemyIds.clear())}}executeDawnbreakerCastEffect(){const e=q.getState(),t=e.heliosPrologueStage!=="NONE",i=Ss.summarizeBuildInfusion(e.modulesMap,this.skillInfusionScratch),s=Math.cos(e.beaconAngleRad),a=Math.sin(e.beaconAngleRad);this.kinesthetics.triggerEmitterRecoil(s,a,t?1.15:1.78),t||(this.kinesthetics.triggerDirectionalShake(-s,-a,.68,.18),this.hitStopController.triggerHitStop(32,.18)),this.shockwaveRadius=1.6,this.shockwaveIntensity=t?.95:1.35,this.chromaticPulse=t?4e-4:8e-4;const o=this.abilityVfxSuite.triggerDawnbreakerCast(e.modulesMap);ee.playSkillInfusionLayer(3,o,i.dominant,i.prismCount),t||(this.shockwaveRefractionEffect?.triggerAnticipationDip(.44,.12),this.kinesthetics.triggerFovPunch(2.5,.14,.56)),this.spawnOceanRippleBound(0,0,"#fde68a",1.35,25),this.shockwavePool.spawnShockwave({x:0,y:.34,z:0,startRadius:1.4,maxRadius:23,durationSec:1.05,style:"DAWNBREAKER"})}computeTotalMetaRanks(e){let t=e.paragonLevels.might+e.paragonLevels.aegis+e.paragonLevels.wealth;for(const i of Object.values(e.talentRanks))t+=i;if(!e.legacyWorkshopRefunded)for(const i of Object.values(e.workshopLevels))t+=i;return t}resolveSignalCapsulePosition(e,t){let i=0;for(const o of t.values()){de(o.q,o.r,W);const r=Math.hypot(W.x,W.z);r>i&&(i=r)}const s=Math.max(9.2,i+3.4),a=e*2.3999632%(Math.PI*2)+.45;for(let o=0;o<12;o++){const r=a+o*.52,n=s+o%3*1.15,h=Math.cos(r)*n,l=Math.sin(r)*n;let c=!0;for(const d of t.values())if(de(d.q,d.r,W),Math.hypot(h-W.x,l-W.z)<3.4){c=!1;break}if(c){this.signalCapsulePos.x=h,this.signalCapsulePos.z=l;return}}this.signalCapsulePos.x=Math.cos(a)*(s+1.2),this.signalCapsulePos.z=Math.sin(a)*(s+1.2)}syncDockedEdgeBridges(e){const t=pr(e),i=new Set;for(let s=0;s<t.length;s++)i.add(t[s].id);for(const[s,a]of this.dockedBridgeMeshes.entries())i.has(s)||(this.bridgesGroup.remove(a),this.disposeTransientObjectTree(a),this.dockedBridgeMeshes.delete(s));for(let s=0;s<t.length;s++){const a=t[s],o=0;let r=this.dockedBridgeMeshes.get(a.id);r?gi(r,a,o):(r=ea(a.biomeA,a.biomeB,this.envMap),gi(r,a,o),r.scale.set(.1,.1,.1),Ra.to(r.scale,{x:1,y:1,z:1,duration:.55,ease:"elastic.out(1, 0.55)"}),this.bridgesGroup.add(r),this.dockedBridgeMeshes.set(a.id,r))}}invalidateArchipelagoStaticBatch(){this.archipelagoStaticBatch&&(this.archipelagoBatchContainer.remove(this.archipelagoStaticBatch.group),this.archipelagoStaticBatch.restoreAndDispose(),this.archipelagoStaticBatch=null),this.archipelagoBatchDirty=!0}syncArchipelagoMeshes(){const e=q.getState(),t=e.previewSkinId??e.save.equippedSkin;t!==this.lastAppliedSkin&&(this.beaconRig.applySkin(t),this.lastAppliedSkin=t);const i=e.phase==="MAIN_MENU"||e.phase==="BOOT"||e.phase==="COLD_OPEN",s=e.phase==="MAIN_MENU"||e.phase==="BOOT",a=this.computeTotalMetaRanks(e.save),o=`${s?1:0}_${e.save.unlockedBlueprints.length}_${a}`;if(o!==this.lastHarborSig&&(this.lastHarborSig=o,this.dioramaBatcher.syncHarborFromSave(e.save.unlockedBlueprints,a,s)),i){this.wasMenuDioramaActive?this.menuDioramaGroup.visible=e.phase!=="COLD_OPEN":(this.wasMenuDioramaActive=!0,this.invalidateArchipelagoStaticBatch(),this.archipelagoBatchContainer.visible=!1,this.menuDioramaGroup.visible=e.phase!=="COLD_OPEN",this.islandsGroup.visible=!1,this.seaNodesGroup.visible=!1,this.bridgesGroup.visible=!1,this.modulesGroup.visible=!1,this.prismCollectorGroup.visible=!1,this.slotRingsGroup.visible=!1,this.hoverPreviewGroup.visible=!1,this.aimReticleGroup.visible=!1,this.ftueHighlightGroup.visible=!1,this.sailboatsGroup.visible=!1,this.lightGunboatsGroup.visible=!1,this.signalCapsuleMesh&&(this.signalCapsuleMesh.visible=!1),this.dioramaBatcher.syncArchipelagoIslands(Hn),this.dioramaBatcher.setArchipelagoMaxRadius(5),this.shardPhysics.syncIslandColliders(this.menuIslandsMap),this.applyMenuOceanFoamCenters());return}this.wasMenuDioramaActive&&(this.wasMenuDioramaActive=!1,this.suppressNextBoardHydrationVfx=!0,this.invalidateArchipelagoStaticBatch(),this.archipelagoBatchContainer.visible=!0,this.menuDioramaGroup.visible=!1,this.islandsGroup.visible=!0,this.seaNodesGroup.visible=!0,this.bridgesGroup.visible=!0,this.modulesGroup.visible=!0,this.prismCollectorGroup.visible=!0,this.slotRingsGroup.visible=!0,this.hoverPreviewGroup.visible=!0,this.lastIslandsRef=null,this.lastModulesRef=null,this.lastSeaNodesHash=-1,this.lastSeaNodesLen=-1,this.lastSlotsRef=null,this.lastPortalsRef=null,this.lastSignalCapsuleSig="__force__",this.lastHoveredKey="__force_refresh__");const r=`${e.runMode}_${e.runSeed}`;if(r!==this.lastHydratedRunSig){this.lastHydratedRunSig=r,this.suppressNextBoardHydrationVfx=!0,this.lastIslandsRef=null,this.lastModulesRef=null,this.prevEnergizedPrismKeys.clear();for(let C=0;C<e.energizedModuleIds.length;C++)this.prevEnergizedPrismKeys.add(e.energizedModuleIds[C])}const n=this.suppressNextBoardHydrationVfx;if((e.cameraZoom!==this.lastCameraZoom||e.cameraPanX!==this.lastCameraPanX||e.cameraPanZ!==this.lastCameraPanZ||e.cameraYawRad!==this.lastCameraYawRad)&&(e.cameraYawRad===0&&Math.abs(this.lastCameraYawRad)>.01&&!this.isOrbitingCamera&&(this.orbitInertiaVelRad=0),this.lastCameraZoom=e.cameraZoom,this.lastCameraPanX=e.cameraPanX,this.lastCameraPanZ=e.cameraPanZ,this.lastCameraYawRad=e.cameraYawRad,this.syncCameraForPhase(e.phase,!1,this.isPanningCamera||this.isOrbitingCamera||this.nativeMultiTouchActive?.05:.22)),(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP")&&e.upcomingPortals!==this.lastPortalsRef){this.lastPortalsRef=e.upcomingPortals,this.enemyRenderer.setWhirlpools(e.upcomingPortals,!0,e.currentRegion);let C=0;for(const b of e.islandsMap.values()){de(b.q,b.r,W);const w=Math.hypot(W.x,W.z);w>C&&(C=w)}this.dioramaBatcher.setArchipelagoMaxRadius(C,e.seaPowerNodes,e.upcomingPortals),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes)}const h=(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP")&&e.activeSignalCapsule?`${e.wave}_${e.activeSignalCapsule}_${e.islandsMap.size}`:"";h!==this.lastSignalCapsuleSig&&this.signalCapsuleMesh&&(this.lastSignalCapsuleSig=h,h?(this.resolveSignalCapsulePosition(e.wave,e.islandsMap),this.signalCapsuleMesh.position.set(this.signalCapsulePos.x,0,this.signalCapsulePos.z),this.signalCapsuleMesh.visible=!0):this.signalCapsuleMesh.visible=!1);let l=!1,c=2166136261;for(let C=0;C<e.seaPowerNodes.length;C++){const b=e.seaPowerNodes[C],w=e.islandsMap.get(b.hexKey),R=e.modulesMap.has(b.hexKey)?1:0,D=b.kind.charCodeAt(0);for(let k=0;k<b.hexKey.length;k++)c=Math.imul(c^b.hexKey.charCodeAt(k),16777619)>>>0;const I=D<<8|(b.captured?1:0)<<6|(w?w.tier??1:0)<<3|(w?.ruined?1:0)<<1|R;c=Math.imul(c^I,16777619)>>>0}if(c!==this.lastSeaNodesHash||e.seaPowerNodes.length!==this.lastSeaNodesLen){this.lastSeaNodesHash=c,this.lastSeaNodesLen=e.seaPowerNodes.length,l=!0,(e.seaPowerNodes.length>0||e.wave>=4)&&Ae.preloadKeys(["node_satellite_beacon","node_mirror_monolith","node_astral_fountain","citadel_sky_shipyard","citadel_celestial_observatory","citadel_emerald_sanctuary","citadel_golden_treasury","ship_light_gunboat"]);const C=new Set(e.seaPowerNodes.map(b=>b.hexKey));for(const[b,w]of this.seaNodeMeshes.entries())C.has(b)||(this.seaNodesGroup.remove(w.group),this.disposeTransientObjectTree(w.group),this.seaNodeMeshes.delete(b));for(const b of e.seaPowerNodes){const w=e.islandsMap.get(b.hexKey),R=!!w,D=e.modulesMap.has(b.hexKey),I=w?w.tier??1:0,k=b.captured&&!w?.ruined,T=this.seaNodeMeshes.get(b.hexKey);if(T&&T.kind===b.kind&&T.captured===k&&T.onIsland===R&&T.tier===I&&T.hasPrism===D)continue;T&&(this.seaNodesGroup.remove(T.group),this.disposeTransientObjectTree(T.group),this.seaNodeMeshes.delete(b.hexKey));const N=xc(b.kind,k,this.envMap,R),H=Ze(b.q,b.r);let L=H.x,U=H.z;if(D){const se=Math.hypot(L,U);se>.1&&(L+=L/se*1.14,U+=U/se*1.14),N.scale.setScalar(.76)}const F=R?.66+(Math.max(1,I)-1)*Ee.ISLAND_TIER_Y_STEP+(w?.ruined?-.18:0):0;if(N.position.set(L,F,U),this.seaNodesGroup.add(N),this.seaNodeMeshes.set(b.hexKey,{group:N,kind:b.kind,captured:k,onIsland:R,tier:I,hasPrism:D}),k&&(!T||!T.captured)&&!n){const se=b.kind==="SATELLITE_BEACON"?"#fde047":b.kind==="MIRROR_MONOLITH"?"#38bdf8":"#34d399";this.spawnOceanRippleBound(H.x,H.z,se,1.55,20),this.vfxPool.spawnMultiLayerImpact({x:H.x,y:F+1.45,z:H.z,colorHex:se,burstShape:"RADIAL_STAR",sparkCount:22,smokeKind:"STEAM",smokeCount:4,decalKind:null,scale:1.42})}}}let d=!1;if(e.islandsMap!==this.lastIslandsRef){if(this.lastIslandsRef=e.islandsMap,this.hasStructuralArchipelagoChange(e.islandsMap)){this.invalidateArchipelagoStaticBatch();for(const[b,w]of this.islandMeshes.entries()){const R=e.islandsMap.get(b);(!R||this.islandRotations.get(b)!==R.rotationSteps||this.islandBiomes.get(b)!==R.biome)&&(this.islandsGroup.remove(w.group),this.disposeTransientObjectTree(w.group),this.islandMeshes.delete(b),this.islandRotations.delete(b),this.islandBiomes.delete(b))}for(const[b,w]of e.islandsMap.entries()){const R=this.islandMeshes.get(b),D=w.tier??1,I=(D-1)*Ee.ISLAND_TIER_Y_STEP,k=w.stackedLayers?w.stackedLayers.map(T=>`${T.biome}:${T.rotationSteps}`).join("|"):"";if(R){if((R.tier??1)!==D||(R.stackedLayersSig??"")!==k||R.citadelId!==w.citadelId){if(d=!0,R.tier=D,R.citadelId=w.citadelId,R.stackedLayersSig=k,R.baseElevY=0,R.group.position.y=0,R.tierTerraceGroup&&(R.group.remove(R.tierTerraceGroup),this.disposeTransientObjectTree(R.tierTerraceGroup),R.tierTerraceGroup=null),D>=2){const T=_r(D,w.biome,w.rotationSteps,w.stackedLayers,this.envMap,w.citadelId);n||(T.scale.set(.75,.35,.75),Ra.to(T.scale,{x:1,y:1,z:1,duration:.46,ease:"back.out(1.65)"})),R.group.add(T),R.tierTerraceGroup=T}if(R.spireCrown&&(R.spireCrown.position.y=.66+I),!n){const T=Ze(w.q,w.r);this.kinesthetics.triggerIslandPlacement(b,[]),this.spawnOceanRippleBound(T.x,T.z,D===3?"#fde047":"#38bdf8",1.32,16),this.shardPhysics.spawnWaterSplash(T.x,T.z,"#e0f2fe",1.65),this.vfxPool.spawnMultiLayerImpact({x:T.x,y:.72+I,z:T.z,normalX:0,normalZ:1,colorHex:D===3?"#fde047":"#38bdf8",burstShape:"RADIAL_STAR",sparkCount:14,smokeKind:"STEAM",smokeCount:3,decalKind:null,scale:1.35})}}if(w.isGreatSpire&&!R.isGreatSpire){R.isGreatSpire=!0;const T=_c(Co[w.biome].accentColor,this.envMap);T.position.y=.66+I,T.rotation.y=w.rotationSteps*Math.PI/3,n||(T.scale.setScalar(.05),Ra.to(T.scale,{x:1,y:1,z:1,duration:.85,ease:"elastic.out(1.1, 0.5)"})),R.group.add(T),R.spireCrown=T}}else{const T=Ja(w.biome,w.rotationSteps,w.isGreatSpire,this.envMap);if(T.tier=D,T.citadelId=w.citadelId,T.stackedLayersSig=k,T.baseElevY=0,D>=2){const H=_r(D,w.biome,w.rotationSteps,w.stackedLayers,this.envMap,w.citadelId);T.group.add(H),T.tierTerraceGroup=H}T.spireCrown&&(T.spireCrown.position.y=.66+I);const N=Ze(w.q,w.r);if(T.group.position.set(N.x,0,N.z),!n){this.neighborKeysScratch.length=0;for(const U of ji(w.q,w.r)){const F=nt(U.q,U.r);e.islandsMap.has(F)&&this.neighborKeysScratch.push(F)}this.kinesthetics.triggerIslandPlacement(b,this.neighborKeysScratch),this.spawnOceanRippleBound(N.x,N.z,e.phase==="NIGHT_SIEGE"?"#38bdf8":"#7dd3fc",1.15,13),e.phase==="DAY_BUILD"&&this.kinesthetics.triggerDirectionalShake(0,1,.18,.07);const H=e.phase==="NIGHT_SIEGE"?"#7dd3fc":"#e0f2fe",L=Ee.HEX_SIZE*.86;for(let U=0;U<_s.length;U++){const F=_s[U],j=w.q+F.q,se=w.r+F.r;if(j===0&&se===0||e.islandsMap.has(nt(j,se)))continue;de(j,se,W);let ae=W.x-N.x,oe=W.z-N.z;const E=Math.hypot(ae,oe)||1;ae/=E,oe/=E;const A=N.x+ae*L,P=N.z+oe*L;this.vfxPool.spawnDirectionalSparks(A,.24,P,ae,oe,4,H,.82),U%2===0&&(this.vfxPool.spawnSmokeWisps(A,.22,P,"STEAM",1,.85),this.shardPhysics.spawnWaterSplash(A,P,"#e0f2fe",.85))}this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:N.x,y:.12,z:N.z,scale:Ee.HEX_SIZE*.92,accentHex:H,durationSec:.46})}this.islandsGroup.add(T.group),this.islandMeshes.set(b,T),this.islandRotations.set(b,w.rotationSteps),this.islandBiomes.set(b,w.biome)}}for(const[b,w]of this.islandMeshes.entries()){const R=e.islandsMap.get(b);if(R){this.syncIslandHarborPierVisibility(w,R.q,R.r,e.islandsMap);const D=R.ruined?-.18:0;w.baseElevY!==D&&(w.baseElevY=D,w.group.position.y=D,d=!0)}}this.dioramaBatcher.syncArchipelagoIslands(Hn);let C=0;for(const b of e.islandsMap.values()){de(b.q,b.r,W);const w=Math.hypot(W.x,W.z);w>C&&(C=w)}this.dioramaBatcher.setArchipelagoMaxRadius(C,e.seaPowerNodes,e.upcomingPortals),this.shardPhysics.syncIslandColliders(e.islandsMap),this.syncDockedEdgeBridges(e.islandsMap),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes),this.rebuildSailboatRoutes(e.islandsMap),(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE")&&this.syncCameraForPhase(e.phase,!1,.65)}else if(l){let C=0;for(const b of e.islandsMap.values()){de(b.q,b.r,W);const w=Math.hypot(W.x,W.z);w>C&&(C=w)}this.dioramaBatcher.setArchipelagoMaxRadius(C,e.seaPowerNodes,e.upcomingPortals),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes)}}else if(l){let C=0;for(const b of e.islandsMap.values()){de(b.q,b.r,W);const w=Math.hypot(W.x,W.z);w>C&&(C=w)}this.dioramaBatcher.setArchipelagoMaxRadius(C,e.seaPowerNodes,e.upcomingPortals),this.rebuildGameplayOceanShoreCenters(e.islandsMap,e.seaPowerNodes)}const v=Math.min(4,(e.crimsonMutationStacks?.ORBITAL_MIRRORS??0)*2);for(;this.orbitalMirrorMeshes.length>v;){const C=this.orbitalMirrorMeshes.pop();C&&(this.modulesGroup.remove(C.group),this.disposeTransientObjectTree(C.group))}for(;this.orbitalMirrorMeshes.length<v;){const C=this.orbitalMirrorMeshes.length,b=Ji(C%2===0?"SPLITTER":"ARC_TESLA",3,0,!1,this.envMap,!1);b.group.scale.setScalar(.76),this.modulesGroup.add(b.group),this.orbitalMirrorMeshes.push(b)}for(let C=0;C<this.orbitalMirrorMeshes.length;C++){const b=this.orbitalMirrorMeshes[C],w=this.elapsedSec*.78+C/this.orbitalMirrorMeshes.length*Math.PI*2;b.group.position.set(Math.cos(w)*2.38,.88+.12*Math.sin(this.elapsedSec*3.4+C*1.5),Math.sin(w)*2.38),b.rotatableBody.rotation.y=-w,b.azimuthRing.rotation.y=-w,b.updateEnergyState(.016,this.elapsedSec,!0,!0,.45,!0,!1)}if(e.modulesMap!==this.lastModulesRef||e.selectedPlacedHexKey!==this.lastSelectedModuleHex||d){this.lastModulesRef=e.modulesMap,this.lastSelectedModuleHex=e.selectedPlacedHexKey;for(const b of this.knownModuleMeta.keys())e.modulesMap.has(b)||this.knownModuleMeta.delete(b);for(const[b,w]of this.moduleMeshes.entries()){const R=e.modulesMap.get(b),D=!!(R?.isMythicFacet||R?.mythicTier5||R?.archPrismId),I=R?.fusedType??null,k=R?.specialization??null,T=R?.archPrismId??null;(!R||w.type!==R.type||w.level!==R.level||w.mythicCrown.visible!==D||(w.fusedType??null)!==I||(w.specialization??null)!==k||(w.archPrismId??null)!==T)&&(this.invalidateArchipelagoStaticBatch(),this.modulesGroup.remove(w.group),this.disposeTransientObjectTree(w.group),this.moduleMeshes.delete(b))}this.prismCollectorIds.length=0,this.moduleIdToHexKey.clear();for(const[b,w]of e.modulesMap.entries()){this.moduleIdToHexKey.set(w.id,b);const R=b===e.selectedPlacedHexKey,D=!!(w.isMythicFacet||w.mythicTier5),I=w.fusedType??null,k=w.specialization??null,T=w.archPrismId??null,N=e.islandsMap.get(b),H=N?.tier??1,L=(H-1)*Ee.ISLAND_TIER_Y_STEP+(N?.ruined?-.18:0),U=this.knownModuleMeta.get(b);if(!n)if(U)if(U.level!==w.level||U.mythic!==D||U.fusedType!==I||U.specialization!==k||U.archPrismId!==T){this.kinesthetics.triggerPrismSnap(b,"MERGE");const oe=Ze(w.q,w.r),E=I?Wt[I].beamHaloHex:Wt[w.type].beamHaloHex;this.spawnOceanRippleBound(oe.x,oe.z,E,1.18,17),this.vfxPool.spawnMultiLayerImpact({x:oe.x,y:1.48+L,z:oe.z,colorHex:E,burstShape:"RADIAL_STAR",sparkCount:18,smokeKind:"EMBER_SMOKE",smokeCount:3,decalKind:null,scale:1.35})}else Math.abs(U.rot-w.rotationRad)>.01&&this.kinesthetics.triggerPrismSnap(b,"ROTATE");else{this.kinesthetics.triggerPrismSnap(b,"PLACE");const oe=Ze(w.q,w.r),E=Wt[w.type].beamHaloHex;this.spawnOceanRippleBound(oe.x,oe.z,E,.85,14),this.vfxPool.spawnMultiLayerImpact({x:oe.x,y:1.72+L,z:oe.z,colorHex:E,burstShape:"RADIAL_STAR",sparkCount:12,smokeKind:"STEAM",smokeCount:2,decalKind:null,scale:1.05})}this.knownModuleMeta.set(b,{level:w.level,rot:w.rotationRad,mythic:D,fusedType:I,specialization:k,archPrismId:T});let F=this.moduleMeshes.get(b);if(F)F.group.position.y=.66+L,F.rotatableBody.rotation.y=-w.rotationRad,F.azimuthRing.rotation.y=-w.rotationRad,F.azimuthVisualGroup.visible=R,F.selectionRing.visible=R,F.selectionRing.material.opacity=R?.92:0;else{this.invalidateArchipelagoStaticBatch(),F=Ji(w.type,w.level,w.rotationRad,R,this.envMap,D,I,k,T);const oe=Ze(w.q,w.r);F.group.position.set(oe.x,.66+L,oe.z),this.modulesGroup.add(F.group),this.moduleMeshes.set(b,F)}const j=H>=4?.5:H===3?.58:H===2?.76:1,se=H>=4?.72:H===3?.8:H===2?.92:1;F.observatorySocketGroup.scale.set(j,H>=4?.84:H===3?.88:H===2?.94:1,j);const ae=F.rotatableBody.getObjectByName(`GlbPrismMount_${T??w.type}`);if(ae&&ae.scale.set(se,1,se),F.selectionRing.scale.set(j,j,1),this.prismCollectorIds.length<48){const oe=this.prismCollectorIds.length;this.prismCollectorIds.push(w.id),de(w.q,w.r,W),this.collectorDummyMat.makeScale(j,1,j),this.collectorDummyMat.setPosition(W.x,.695+L,W.z),this.prismCollectorInstanced.setMatrixAt(oe,this.collectorDummyMat),this.prismCollectorInstanced.setColorAt(oe,wo),this.prismCollectorAlphaAttr.setX(oe,.34)}}const C=this.prismCollectorIds.length;this.prismCollectorInstanced.count=C,this.prismCollectorInstanced.visible=C>0,C>0&&(this.prismCollectorInstanced.instanceMatrix.needsUpdate=!0,this.prismCollectorInstanced.instanceColor&&(this.prismCollectorInstanced.instanceColor.needsUpdate=!0),this.prismCollectorAlphaAttr.needsUpdate=!0)}this.suppressNextBoardHydrationVfx=!1;const S=e.phase==="DAY_BUILD"&&e.selectedHandIdx>=0&&e.selectedHandIdx<e.islandHand.length?e.islandHand[e.selectedHandIdx]:void 0,u=!!S,p=e.phase==="OPTICS_SETUP";let f=0;for(const C of e.islandsMap.values())f=f*31+(C.tier??1)|0;const M=`${e.phase}_${u}_${e.islandsMap.size}_${f}_${e.modulesMap.size}_${S?.biome??""}_${S?.rotationSteps??0}`;if(e.availableSlots!==this.lastSlotsRef||this.slotRingsGroup.userData.mode!==M){this.lastSlotsRef=e.availableSlots,this.slotRingsGroup.userData.mode=M,this.clearAndDisposeGroup(this.slotRingsGroup);const C=this.slotRingTimeUniform,b=(w,R,D,I,k,T=!1)=>new Se({transparent:!0,depthWrite:!1,blending:ns,side:Te,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uColor:{value:new G(w)},uAccent:{value:new G(R)},uInradius:{value:D},uOpacity:{value:I},uSynergy:{value:k?1:0},uRimOnly:{value:T?1:0},uTime:C},vertexShader:`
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
          `});if(u&&S){const w=Ee.HEX_SIZE*(Math.sqrt(3)/2)*.88,R=Ee.HEX_SIZE*(Math.sqrt(3)/2)*.94,D=Ee.HEX_SIZE*2.26,I=new et(D,D);I.rotateX(-Math.PI/2);let k=null,T=null,N=null,H=null;for(const U of e.availableSlots){let F=!1;for(const oe of ji(U.q,U.r)){const E=e.islandsMap.get(nt(oe.q,oe.r));if(E&&E.biome===S.biome){F=!0;break}}F||Qi(U.q,U.r,S.biome,S.rotationSteps,e.islandsMap).length>0&&(F=!0);let j;F?(T||(T=b("#fde047","#ffffff",w,.96,!0,!1)),j=T):(k||(k=b("#38bdf8","#fef3c7",w,.94,!1,!1)),j=k);const se=Ze(U.q,U.r),ae=new le(I,j);ae.position.set(se.x,.31,se.z),ae.renderOrder=5,this.slotRingsGroup.add(ae)}const L=e.wave>=4||wa(e.save);if(Qa(e.islandsMap,e.availableSlots.length,L)){const U=gr(e.wave,e.islandsMap);for(const F of e.islandsMap.values()){const j=F.tier??1;if(j>=Ee.MAX_ISLAND_TIER||j===3&&!U)continue;const se=Qi(F.q,F.r,S.biome,S.rotationSteps,e.islandsMap).length>0,ae=F.biome===S.biome||j===3||se;let oe;ae?(H||(H=b("#fde047","#ffffff",R,.94,!0,!0)),oe=H):(N||(N=b("#38bdf8","#e0f2fe",R,.82,!1,!0)),oe=N);const E=Ze(F.q,F.r),A=(j-1)*Ee.ISLAND_TIER_Y_STEP,P=j>=3?Si[3].scaleXZ:j===2?Si[2].scaleXZ:1,O=new le(I,oe);O.position.set(E.x,.674+A,E.z),O.scale.set(P,1,P),O.renderOrder=6,this.slotRingsGroup.add(O)}}this.slotRingsGroup.children.length===0&&I.dispose()}else if(p){const w=new et(1.44,1.44);w.rotateX(-Math.PI/2);let R=null;for(const[D,I]of e.islandsMap.entries()){if(e.modulesMap.has(D))continue;R||(R=b("#fde047","#fffbeb",.49,.92,!0,!1));const k=Ze(I.q,I.r),T=I.tier??1,N=(T-1)*Ee.ISLAND_TIER_Y_STEP,H=T>=4?.54:T===3?.62:T===2?.78:1,L=new le(w,R);L.position.set(k.x,.678+N,k.z),L.scale.set(H,1,H),L.renderOrder=6,this.slotRingsGroup.add(L)}this.slotRingsGroup.children.length===0&&w.dispose()}}for(const[C,b]of this.islandMeshes.entries())if(b.spireCrown){const R=!!e.islandsMap.get(C)?.pinnedGreatSpire;b.spireCrown.visible=!e.modulesMap.has(C)&&!p&&R}const g=e.selectedHandIdx>=0&&e.selectedHandIdx<e.islandHand.length?e.islandHand[e.selectedHandIdx]:void 0,_=Qa(e.islandsMap,e.availableSlots.length,e.wave>=4||wa(e.save)),y=e.hoveredWaterHex?e.islandsMap.get(nt(e.hoveredWaterHex.q,e.hoveredWaterHex.r))?.tier??0:0,x=e.phase==="DAY_BUILD"&&e.hoveredWaterHex&&g?`${e.hoveredWaterHex.q},${e.hoveredWaterHex.r}_${g.biome}_${g.rotationSteps}_${_?1:0}_${y}`:"";if((x!==this.lastHoveredKey||this.lastHandCardSig!==(g?.uid??""))&&(this.lastHoveredKey=x,this.lastHandCardSig=g?.uid??"",this.clearAndDisposeGroup(this.hoverPreviewGroup),e.phase==="DAY_BUILD"&&e.hoveredWaterHex&&g)){const{q:C,r:b}=e.hoveredWaterHex,w=nt(C,b),R=e.islandsMap.get(w),D=e.availableSlots.some(I=>I.q===C&&I.r===b);if(R&&_&&(R.tier??1)<Ee.MAX_ISLAND_TIER&&((R.tier??1)<3||gr(e.wave,e.islandsMap))){const I=Ze(C,b),k=(R.tier??1)+1,T=R.biome===g.biome||k===4,N=k===4?qh(R,g.biome):void 0,H=Rc(k,g.biome,g.rotationSteps,T,N);H.position.set(I.x,0,I.z),this.hoverPreviewGroup.add(H);const L=Qi(C,b,g.biome,g.rotationSteps,e.islandsMap);for(let U=0;U<L.length;U++){const F=L[U],j=ea(F.biomeA,F.biomeB,this.envMap);gi(j,F,.08),this.hoverPreviewGroup.add(j)}}else if(D){const I=Ze(C,b);Co[g.biome];const k=Ja(g.biome,g.rotationSteps,!1,this.envMap);k.group.position.set(I.x,.14,I.z),k.group.scale.setScalar(.95),this.hoverPreviewGroup.add(k.group);for(const N of ji(C,b)){const H=e.islandsMap.get(nt(N.q,N.r));if(H&&H.biome===g.biome){const L=Ze(N.q,N.r),U=new mh(new te(I.x,.9,I.z),new te((I.x+L.x)*.5,2.6,(I.z+L.z)*.5),new te(L.x,.9,L.z)),F=new fh(U,16,.07,6,!1),j=new si({color:new G(2.2,1.9,.6),transparent:!0,opacity:.9,blending:Ie});this.hoverPreviewGroup.add(new le(F,j))}}const T=Qi(C,b,g.biome,g.rotationSteps,e.islandsMap);for(let N=0;N<T.length;N++){const H=T[N],L=ea(H.biomeA,H.biomeB,this.envMap);gi(L,H,.08),this.hoverPreviewGroup.add(L)}}}}rebuildSailboatRoutes(e){this.clearAndDisposeGroup(this.sailboatsGroup),this.sailboatRoutes=[];const t=(s,a)=>{if(Math.hypot(s,a)<3.15)return!1;for(const o of e.values()){const r=Ze(o.q,o.r);if(Math.hypot(s-r.x,a-r.z)<2.82)return!1}return!0},i=this.currentQuality==="PERFORMANCE"?2:6;for(const s of e.values()){if(s.biome!=="AMBER_VILLAGE")continue;if(this.sailboatRoutes.length>=i)break;const a=Ze(s.q,s.r);for(const o of ji(s.q,s.r)){if(o.q===0&&o.r===0||e.has(nt(o.q,o.r)))continue;const r=Ze(o.q,o.r),n=r.x-a.x,h=r.z-a.z,l=Math.hypot(n,h)||1,c=n/l,d=h/l,v=-d,S=c,u=a.x+c*3.35,p=a.z+d*3.35,f=u-v*1.15,M=p-S*1.15,g=u+v*1.15,_=p+S*1.15;if(t(u,p)&&t(f,M)&&t(g,_)){const y=xr();this.sailboatsGroup.add(y),this.sailboatRoutes.push({mesh:y,ax:f,az:M,bx:g,bz:_,phase:(s.q*1.7+s.r*2.3)%(Math.PI*2)});break}}}}computeAutoGyroSuggestion(e){let t=null;if(this.autoGyroLockedEnemyId){for(let o=0;o<this.activeWaveEnemies.length;o++){const r=this.activeWaveEnemies[o];if(r.id===this.autoGyroLockedEnemyId){r.hp>0&&!r.isAbyssalPylon&&r.emergenceTimer<=0&&(t=r);break}}t||(this.autoGyroLockedEnemyId=null)}this.autoGyroEvalTimer-=e;const i=this.combatBridge.activeProjectiles.some(o=>!o.isPlayerOwned);if(this.autoGyroEvalTimer>0&&t&&!i&&this.cachedAutoGyroAngle!==null)return this.autoGyroDecisionScratch.routedViaPrismKey||(this.cachedAutoGyroAngle=Math.atan2(t.z,t.x)),this.cachedAutoGyroAngle;this.autoGyroEvalTimer=.2;const s=q.getState(),a=Jd({enemies:this.activeWaveEnemies,projectiles:this.combatBridge.activeProjectiles,geysers:this.combatBridge.activeGeysers,modulesMap:s.modulesMap,islandsMap:s.islandsMap,lockedEnemyId:this.autoGyroLockedEnemyId},this.autoGyroDecisionScratch);return this.autoGyroLockedEnemyId=a.lockedEnemyId,this.cachedAutoGyroAngle=a.angleRad,this.cachedAutoGyroAngle}heliosSpawnPack(e,t,i,s,a,o,r,n,h=!1){const l=ft((n^r)>>>0),c=h?["SHARD_RAY","VOID_MINNOW_SWARM","VOLTAIC_EEL"]:["SHARD_RAY","VOID_MINNOW_SWARM","OBSIDIAN_CRAB","VOLTAIC_EEL"];for(let d=0;d<e;d++){const v=e<=1?.5:d/e,S=s+v*a+(l.next()-.5)*.12,u=t+d%3*(i/3)+l.next()*.4,p=Hs(this.nextEnemyId++,c[d%c.length],h?2:6,1,{x:Math.cos(S)*u,z:Math.sin(S)*u},l,{isElite:!h&&d%5===0,seaRegionId:"OBSIDIAN_CALDERA",rewardScale:0});p.hp*=o,p.maxHp=p.hp,this.activeWaveEnemies.push(p)}}pushHeliosObjective(e,t=!1){!t&&this.heliosStageSec-this.heliosObjectivePushSec<.1||(this.heliosObjectivePushSec=this.heliosStageSec,q.getState().setHeliosDirectorState({heliosObjectiveProgress:e}))}stepHeliosPrologueDirector(e,t){const i=t.heliosPrologueStage;if(i==="NONE"){this.heliosLastSeenStage="NONE",this.heliosDialogueReadyElapsedSec=0,this.heliosFocusTarget=1;return}if(i==="PHASE4_FALL_CINEMATIC"){this.heliosFocusTarget=1;return}const s=Math.max(0,Math.min(.25,this.heliosRealDt));if(i!==this.heliosLastSeenStage){const c=this.heliosLastSeenStage;if(this.heliosLastSeenStage=i,this.heliosStageSec=0,this.heliosDialogueReadyElapsedSec=0,this.heliosSceneMarkSec=-1,this.heliosSceneMark2Sec=-1,this.heliosPrismHoldSec=0,this.heliosObjectivePushSec=-1,this.heliosFocusTarget=1,c==="NONE"&&(this.heliosInitialAimRad=t.beaconAngleRad,this.heliosLastTrackedAimRad=t.beaconAngleRad,this.heliosAimTravelAccum=0,this.heliosCataclysmSpawned=!1,this.heliosCataclysmBarrageTimer=1.25,this.heliosLordIntroDone=!1,this.heliosLordRefs=[],this.heliosEvacSec=0,this.heliosFinalSec=0,this.heliosFallSec=-1,this.heliosCamOverrideActive=!0,this.heliosCamOverrideYaw=-.95,this.heliosCamOverrideZoom=.8,Ae.preloadKeysStaggered(["beacon_eternal_sun_crown","citadel_sky_shipyard","citadel_celestial_observatory","citadel_emerald_sanctuary","citadel_golden_treasury","archprism_solar_crown","archprism_tempest_core","archprism_aurora_star","archprism_black_sun","archprism_plasma_furnace","archprism_aegis_bastion","node_satellite_beacon","node_mirror_monolith","node_astral_fountain","ship_light_gunboat","boss_eclipse_leviathan","boss_arch_siren","boss_solar_archon"],[],1),this.heliosSpawnPack(7,14.5,2.2,this.heliosInitialAimRad-1.1,2.2,.38,30481,t.runSeed,!0),this.atmosphere.setBossPhase2SkyTint("#9a3412")),i==="PHASE1_BEAM"){this.heliosCamOverrideActive=!1,this.heliosAimTravelAccum=0,this.heliosLastTrackedAimRad=t.beaconAngleRad;for(let d=0;d<this.activeWaveEnemies.length;d++){const v=this.activeWaveEnemies[d];!v.isBoss&&v.hp>115&&(v.hp=115,v.maxHp=Math.min(v.maxHp,115))}this.activeWaveEnemies.length<8&&this.heliosSpawnPack(5,10.2,2.4,this.heliosInitialAimRad-.95,1.9,.38,30482,t.runSeed,!0)}if(i==="PHASE1_PRISM"&&(this.shockwavePool.spawnShockwave({x:0,y:.72,z:0,startRadius:1.2,maxRadius:9.5,durationSec:.75,style:"PARRY_DEFLECT"}),this.spawnOceanBurstLightBound(0,0,"#fde68a",9.5,.65,.65)),i==="PHASE2_SKILLS_AB"&&this.heliosSpawnPack(14,7.4,2.2,.15,Math.PI*2,.5,8705,t.runSeed),i==="PHASE2_SKILLS_CD"){const d=this.heliosInitialAimRad+Math.PI*.35;this.heliosSpawnPack(12,9,2.6,d-.9,1.8,.55,8706,t.runSeed)}if(i==="PHASE3_CATACLYSM"&&!this.heliosCataclysmSpawned){this.heliosCataclysmSpawned=!0,this.heliosLordIntroDone=!1,this.heliosLordRefs=[],this.heliosEvacSec=0,this.heliosFinalSec=0,this.heliosFallSec=-1,this.atmosphere.setBossPhase2SkyTint("#9f1239"),this.shockwavePool.spawnShockwave({x:0,y:.6,z:0,startRadius:2,maxRadius:24,durationSec:1.1,style:"BOSS_ROAR"}),this.spawnOceanBurstLightBound(0,0,"#fb7185",18,.85,.95),this.kinesthetics.triggerDirectionalShake(0,1,.28,.14);const d=[.18,2.26,-1.94],v=15,S=d.map(f=>({x:Math.cos(f)*v,z:Math.sin(f)*v,angle:f,enemyCount:10,hasArmored:!0,hasBoss:!0,isFlankBreach:!0,openedAtElapsedSec:this.elapsedSec}));this.spawnQueue&&(this.spawnQueue.whirlpools=S),this.enemyRenderer.setWhirlpools(S,!1,"OBSIDIAN_CALDERA"),this.lastPortalsRef=S,q.setState({upcomingPortals:[...S]});const u=[{type:"ECLIPSE_LEVIATHAN",wave:5},{type:"ARCH_SIREN_BOSS",wave:10},{type:"SOLAR_ARCHON_BOSS",wave:15}],p=ft((t.runSeed^39321)>>>0);for(let f=0;f<u.length;f++){const M=S[f],g=Hs(this.nextEnemyId++,u[f].type,u[f].wave,1,M,p,{seaRegionId:"OBSIDIAN_CALDERA",rewardScale:0});g.hp=35e5,g.maxHp=35e5,g.immortalMinHpRatio=.35,g.bossPhase=2,g.speed*=1.35,this.activeWaveEnemies.push(g),this.heliosLordRefs.push(g),this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:M.x,y:.14,z:M.z,scale:2.35,accentHex:"#fb7185",durationSec:.65}),this.spawnOceanRippleBound(M.x,M.z,"#fb7185",1.45,21)}}}this.heliosStageSec+=s;const a=t.heliosDialogueReadyForStage===i;a&&(this.heliosDialogueReadyElapsedSec+=s);const o=Math.atan2(Math.sin(t.beaconAngleRad-this.heliosLastTrackedAimRad),Math.cos(t.beaconAngleRad-this.heliosLastTrackedAimRad));this.heliosAimTravelAccum+=Math.abs(o),this.heliosLastTrackedAimRad=t.beaconAngleRad;const r=i==="PHASE0_INTRO"||i==="PHASE1_BEAM",n=i==="PHASE3_CATACLYSM",h=n?24:r?9:14;if(this.activeWaveEnemies.length<h){const c=["SHARD_RAY","VOLTAIC_EEL","OBSIDIAN_CRAB","PRISM_JELLYFISH","GLACIAL_NARWHAL","BARNACLE_DREADNOUGHT"],d=n?4:3;let v=0;for(;this.activeWaveEnemies.length<h&&v<d;){v++;const S=ft((this.nextEnemyId*2654435761^t.runSeed)>>>0);let u=0,p=0;if(n){const g=this.spawnQueue?.whirlpools,_=g&&g.length>0?g[this.nextEnemyId%g.length]:null,y=Math.min(1,this.heliosEvacSec/Math.max(1,Sr)),x=_?Math.atan2(_.z,_.x)+(S.next()-.5)*.72:this.nextEnemyId*2.1%(Math.PI*2),C=14.8-y*3.4+(S.next()-.5)*1.8;u=Math.cos(x)*C,p=Math.sin(x)*C}else{const g=r?this.heliosInitialAimRad+(this.nextEnemyId*.618%1*2-1)*1.15:this.nextEnemyId*2.1%(Math.PI*2),_=r?12.8:16;u=Math.cos(g)*_,p=Math.sin(g)*_}const f=n?c[this.nextEnemyId%c.length]:this.nextEnemyId%2===0?"SHARD_RAY":"VOLTAIC_EEL",M=Hs(this.nextEnemyId++,f,r?2:n?9:5,1,{x:u,z:p},S,{isElite:n&&this.nextEnemyId%4===0,seaRegionId:"OBSIDIAN_CALDERA",rewardScale:0});M.hp*=r?.36:n?.85:.45,M.maxHp=M.hp,n&&(M.speed*=1.22),this.activeWaveEnemies.push(M)}}const l=t.heliosSkillsUsedMask;if(i==="PHASE0_INTRO"){const c=Math.min(1,this.heliosStageSec/7.5),d=c*c*(3-2*c);this.heliosCamOverrideActive=!0,this.heliosCamOverrideYaw=-.95*(1-d),this.heliosCamOverrideZoom=.8+.28*d,this.syncCameraForPhase("NIGHT_SIEGE",!1,.12),(a&&this.heliosDialogueReadyElapsedSec>=.45&&this.heliosStageSec>=2.2||this.heliosStageSec>=11.5)&&(this.heliosCamOverrideActive=!1,t.advanceHeliosPrologueStage("PHASE1_BEAM"))}else if(i==="PHASE1_BEAM")this.heliosSceneMarkSec<0?(t.heliosKillCount>=Zh&&this.heliosAimTravelAccum>=.45&&(a||this.heliosStageSec>=7.5)||this.heliosStageSec>=24)&&(this.heliosSceneMarkSec=this.heliosStageSec):this.heliosStageSec-this.heliosSceneMarkSec>=.55&&t.advanceHeliosPrologueStage("PHASE1_PRISM");else if(i==="PHASE1_PRISM")if(this.heliosSceneMarkSec<0){(t.energizedModuleIds.length>0||t.tracedRays.length>1)&&(this.heliosPrismHoldSec+=s);const c=Math.min(1,this.heliosPrismHoldSec/Kh);this.pushHeliosObjective(c),(c>=1&&(a||this.heliosStageSec>=7.5)||this.heliosStageSec>=18)&&(this.heliosSceneMarkSec=this.heliosStageSec,this.pushHeliosObjective(1,!0),this.spawnOceanBurstLightBound(0,0,"#fde047",12,.65,.75))}else this.heliosStageSec-this.heliosSceneMarkSec>=.65&&t.advanceHeliosPrologueStage("PHASE2_SKILLS_AB");else if(i==="PHASE2_SKILLS_AB"){const c=(l&Ai.SUPERNOVA)!==0;this.heliosFocusTarget=c?1:.2,c&&this.heliosSceneMarkSec<0&&(this.heliosSceneMarkSec=this.heliosStageSec),this.heliosSceneMarkSec>=0&&this.heliosStageSec-this.heliosSceneMarkSec>=1.35&&t.advanceHeliosPrologueStage("PHASE2_SKILLS_CD")}else if(i==="PHASE2_SKILLS_CD"){const c=(l&Ai.TSUNAMI)!==0,d=(l&Ai.DAWNBREAKER)!==0;c&&this.heliosSceneMarkSec<0&&(this.heliosSceneMarkSec=this.heliosStageSec,this.heliosSpawnPack(14,10.5,3,this.heliosInitialAimRad-.7,1.4,.55,8707,t.runSeed)),d&&this.heliosSceneMark2Sec<0&&(this.heliosSceneMark2Sec=this.heliosStageSec),c?d?this.heliosFocusTarget=1:this.heliosFocusTarget=this.heliosStageSec-this.heliosSceneMarkSec<1.1?1:.3:this.heliosFocusTarget=.25,this.heliosSceneMark2Sec>=0&&this.heliosStageSec-this.heliosSceneMark2Sec>=1.5&&t.advanceHeliosPrologueStage("PHASE3_CATACLYSM")}else if(i==="PHASE3_CATACLYSM"){const c=Mr*3;if(this.heliosStageSec<c){const d=Math.min(2,Math.floor(this.heliosStageSec/Mr)),v=Math.min(1,this.heliosStageSec/Math.max(.5,c*.55)),S=v*v*(3-2*v);this.heliosCamOverrideActive=!0,this.heliosCamOverrideYaw=0,this.heliosCamOverrideZoom=1.08+.16*S,this.syncCameraForPhase("NIGHT_SIEGE",!1,.18),t.heliosLordIntroIdx!==d&&t.setHeliosDirectorState({heliosLordIntroIdx:d}),this.heliosFocusTarget=.65}else this.heliosLordIntroDone||(this.heliosLordIntroDone=!0,this.heliosCamOverrideActive=!1,this.heliosFocusTarget=1,q.setState({cameraPanX:0,cameraPanZ:0,cameraZoom:1.16,cameraYawRad:0}),t.setHeliosDirectorState({heliosLordIntroIdx:-1}));for(let d=0;d<this.heliosLordRefs.length;d++){const v=this.heliosLordRefs[d];v.immortalMinHpRatio=.35;const S=Math.ceil(v.maxHp*.35);v.hp<S&&(v.hp=S),this.activeWaveEnemies.includes(v)||this.activeWaveEnemies.push(v)}if(this.combatBridge.forceCoherenceReady(),!t.heliosFinalVolley&&t.ultimateActiveTimer<=0&&t.ultimateCharge<100){const d=Math.min(100,t.ultimateCharge+s*14);(d>=100||d-t.ultimateCharge>=1)&&q.setState({ultimateCharge:d})}if(this.heliosLordIntroDone&&!t.heliosFinalVolley&&this.heliosFallSec<0){this.heliosEvacSec+=s;const d=Math.min(1,this.heliosEvacSec/Sr);this.pushHeliosObjective(d),d>=1&&(this.pushHeliosObjective(1,!0),this.heliosFinalCastsBase=t.heliosDawnbreakerCasts,this.heliosFinalSec=0,t.setHeliosDirectorState({heliosFinalVolley:!0}))}if(t.heliosFinalVolley&&this.heliosFallSec<0&&(this.heliosFinalSec+=s,this.heliosFocusTarget=.35,(t.heliosDawnbreakerCasts>this.heliosFinalCastsBase||t.heliosFinalVolleyReady&&this.heliosFinalSec>=10||this.heliosFinalSec>=15)&&(this.heliosFallSec=0,this.heliosFocusTarget=1,this.atmosphere.setBossPhase2SkyTint(null),this.kinesthetics.triggerFinalKillSlowMo(1.5,.24),this.shockwavePool.spawnShockwave({x:0,y:.85,z:0,startRadius:1.4,maxRadius:26,durationSec:1.15,style:"DAWNBREAKER"}),this.spawnOceanBurstLightBound(0,0,"#fde047",24,1.65,1.25))),this.heliosFallSec>=0){this.heliosFallSec+=s;const d=!ee.isVoiceoverPlaying()||this.heliosFallSec>=4.8;if(this.heliosFallSec>=2.2&&d){q.getState().advanceHeliosPrologueStage("PHASE4_FALL_CINEMATIC");return}}if(this.heliosLordIntroDone&&this.heliosFallSec<0&&(this.heliosCataclysmBarrageTimer-=s,this.heliosCataclysmBarrageTimer<=0)){this.heliosCataclysmBarrageTimer=1.32;let d=10,v=0;const S=this.heliosLordRefs.filter(u=>u.hp>0);if(S.length>0){const u=S[Math.floor(this.heliosStageSec*2)%S.length];d=u.x,v=u.z}this.lightningPool.spawnBolt(d,2.6,v,0,3.4,0,"#fb7185",{durationSec:.34,width:.32,jitter:.92,forks:2}),this.hexShield.triggerShieldRipple(this.ftuePosScratch.set(d*.1,1.2,v*.1),.72),this.spawnOceanRippleBound(0,0,"#fb7185",.78,16),q.getState().applyCombatOutcome({beaconDamage:230,goldGained:0,shardsGained:0,scoreGained:0,enemiesSlainCount:0,bossesSlainCount:0,slainTypes:[],aliveCount:this.activeWaveEnemies.length,pendingCount:0,bossInfo:{hp:95e4,maxHp:95e4}})}}}stepNightCombat(e){const t=q.getState();if(t.heliosPrologueStage==="NONE"&&this.heliosLastSeenStage!=="NONE"&&(this.heliosLastSeenStage="NONE",this.heliosCamOverrideActive=!1,this.atmosphere.setBossPhase2SkyTint(null)),!this.waveCombatStarted||Ft(t))return;if(this.siegeWaveElapsedSec+=e,this.stepActiveSkillWaveFronts(e),t.heliosPrologueStage!=="NONE"&&this.stepHeliosPrologueDirector(e,t),t.runMode==="CRIMSON_ECLIPSE"){const a=jh(t.crimsonElapsedSec);if(a.sectorIndex!==this.lastCrimsonSectorIndex){this.lastCrimsonSectorIndex=a.sectorIndex;const d=[],v=a.sectorIndex*.92+.35;let S=0;for(const p of t.islandsMap.values()){de(p.q,p.r,W);const f=Math.hypot(W.x,W.z);f>S&&(S=f)}const u=Math.max(wr.SPAWN_RADIUS_MIN+2.2,S+7.4);for(let p=0;p<a.portalCount;p++){const f=v+p/a.portalCount*Math.PI*2;d.push({angle:f,x:Math.cos(f)*u,z:Math.sin(f)*u,enemyCount:10+a.sectorIndex*2,hasArmored:a.sectorIndex>=1,hasBoss:a.sectorIndex===5||a.sectorIndex===10||a.sectorIndex>=15,openedAtElapsedSec:a.sectorIndex>0?this.elapsedSec:0})}this.crimsonPortals=d,this.enemyRenderer.setWhirlpools(this.crimsonPortals,!1,t.currentRegion),this.lastPortalsRef=this.crimsonPortals,q.setState({upcomingPortals:[...this.crimsonPortals]})}const o=xs.getFlagNumber("DIFFICULTY_SCALE",1);for(let d=0;d<$i.length;d++){const v=$i[d];if(t.crimsonElapsedSec>=v.triggerSec&&!t.crimsonSpawnedBossMilestones.includes(v.triggerSec)){t.markCrimsonBossMilestoneSpawned(v.triggerSec),ee.playNightHorn(!0),this.kinesthetics.triggerDirectionalShake(0,1,.65,.18);const S=this.crimsonPortals[0]??{x:20,z:0},u=ft((t.runSeed^v.triggerSec*7919)>>>0),p=v.bossType==="ECLIPSE_LEVIATHAN"?5:v.bossType==="ARCH_SIREN_BOSS"?10:15,f=Hs(this.nextEnemyId++,v.bossType,p,o,S,u,{ascensionLevel:t.ascensionLevel,seaRegionId:t.currentRegion,runMode:"CRIMSON_ECLIPSE"});this.activeWaveEnemies.push(f)}}if(t.crimsonElapsedSec<yr.TOTAL_DURATION_SEC&&(this.crimsonSpawnTimer-=e,this.crimsonSpawnTimer<=0&&this.activeWaveEnemies.length<28)){this.crimsonSpawnTimer=a.baseSpawnIntervalSec;const d=ft(this.nextEnemyId*1664525+t.runSeed>>>0),v=a.enemyPool[Math.floor(d.next()*a.enemyPool.length)%a.enemyPool.length],S=this.crimsonPortals[this.nextEnemyId%Math.max(1,this.crimsonPortals.length)]??{x:20,z:0},u=d.next()<a.eliteChance,p=!u&&(Math.abs(t.crimsonElapsedSec-105)<2||Math.abs(t.crimsonElapsedSec-250)<2)&&!this.activeWaveEnemies.some(_=>_.isWarlord),f=Math.max(1,Math.floor(a.waveEquivalent));let M=u?$a[Math.floor(d.next()*$a.length)%$a.length]:void 0;M==="MIRROR_CARAPACE"&&t.crimsonElapsedSec<120&&(M="SPLITTING_CORE");const g=Hs(this.nextEnemyId++,v,a.waveEquivalent,o,S,d,{isElite:u,isWarlord:p,warlordTitleId:p?tc(v,f):void 0,eliteAffixes:M?[M]:void 0,ascensionLevel:t.ascensionLevel,seaRegionId:t.currentRegion,runMode:"CRIMSON_ECLIPSE"});if(this.activeWaveEnemies.push(g),g.isBoss||g.isElite||this.nextEnemyId%2===0){const _=g.isBoss?"#c084fc":S.isFlankBreach?"#fb7185":"#7dd3fc";this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:g.x,y:.12,z:g.z,scale:g.isBoss?1.95:g.isElite?1.25:.78,accentHex:_,durationSec:g.isBoss?.52:.38}),this.shardPhysics.spawnCrystalBurst(g.x,g.z,"#bae6fd",g.isBoss?7:g.isElite?5:3)}}const r=$i[$i.length-1]?.triggerSec??450,n=q.getState().crimsonSpawnedBossMilestones.includes(r);let h=!1;for(let d=0;d<this.activeWaveEnemies.length;d++)if(this.activeWaveEnemies[d].isBoss&&this.activeWaveEnemies[d].hp>0){h=!0;break}const l=n&&!h?0:99,c=this.combatBridge.stepNightCombat({dt:e,elapsedSec:this.elapsedSec,state:t,enemies:this.activeWaveEnemies,pendingCount:l,portals:this.crimsonPortals,enableDecals:Vt[this.currentQuality].enableSurfaceDecals,vfxPool:this.vfxPool,dissolvePool:this.dissolvePool,hexShield:this.hexShield,shockwavePool:this.shockwavePool,abilityVfxSuite:this.abilityVfxSuite,kinesthetics:this.kinesthetics,shardPhysics:this.shardPhysics,atmosphere:this.atmosphere,spawnOceanRipple:this.spawnOceanRippleBound,spawnOceanBurstLight:this.spawnOceanBurstLightBound,lightningPool:this.lightningPool,blackbodySmoke:this.blackbodySmoke,refractionEffect:this.shockwaveRefractionEffect,icebergColliders:this.dioramaBatcher.getActiveIcebergColliders(),calderaVentColliders:this.dioramaBatcher.getActiveCalderaVentColliders(),astralRingColliders:this.dioramaBatcher.getActiveAstralRingColliders(),qualityTier:this.currentQuality==="PERFORMANCE"?"LOW":this.currentQuality==="BALANCED"?"MEDIUM":"HIGH"});c.chromaticBoost>0&&(this.chromaticPulse=Math.max(this.chromaticPulse,Math.min(.0012,c.chromaticBoost))),c.oceanShockwaveIntensity>0&&(this.shockwaveRadius=c.oceanShockwaveRadius,this.shockwaveIntensity=Math.max(this.shockwaveIntensity,c.oceanShockwaveIntensity)),n&&!h&&!this.waveCompletingGuard&&t.beaconHp>0&&(this.waveCompletingGuard=!0,this.shardPhysics.accelerateAllToBeacon(),this.combatBridge.flushWaveTelemetryToStore(q.getState(),!0),q.getState().completeCrimsonEclipseVictory());return}if(this.spawnQueue){const a=this.spawnQueue.pending.length,o=this.spawnQueue.echelon1EndIndex??a,r=this.spawnQueue.echelon2EndIndex??a;let n=0,h=1,l=!1;for(let f=0;f<this.activeWaveEnemies.length;f++){const M=this.activeWaveEnemies[f];M.hp<=0||M.isAbyssalPylon||(n++,M.isBoss&&M.maxHp>0&&(l=!0,h=Math.min(h,M.hp/M.maxHp)))}const c=ya(t.wave,t.runMode,t.currentRegion),d=this.spawnQueue.echelon1TargetSec??(c?15:13),v=this.spawnQueue.echelon2TargetSec??(c?19:15);if(this.siegeEchelon===1&&o<a){const f=this.spawnPendingCursor>=o,M=t.wave<=3,g=M?Math.max(3,d*.45):Math.max(4.8,d*.62),_=M?Math.max(4.2,d*.6):Math.max(6,d*.78),y=f&&(n===0&&this.siegeWaveElapsedSec>=g||n<=Math.max(1,Math.floor(o*.22))&&this.siegeWaveElapsedSec>=_);if(this.siegeWaveElapsedSec>=d+4.5||y){this.siegeEchelon=2,this.loneStragglerSec=0,this.spawnQueue.spawnTimer=n===0?.9:1.35;const x=this.spawnQueue.flankBreachPortal;if(x){if(t.runMode!=="ARCHITECT_TRIALS"&&t.modulesMap.size>0){let b=0,w=0;for(const L of t.modulesMap.values())de(L.q,L.r,W),b+=W.x,w+=W.z;const R=Math.atan2(w/t.modulesMap.size,b/t.modulesMap.size),D=t.wave%2===0?-1:1,k=t.runMode==="CAMPAIGN"&&t.wave===1&&t.ascensionLevel===0||t.wave===1&&t.modulesMap.size<=1?Math.PI*36/180:Math.PI*(105+t.wave*17%40)/180,T=R+k*D;let N=0;for(const L of t.islandsMap.values()){de(L.q,L.r,W);const U=Math.hypot(W.x,W.z);U>N&&(N=U)}const H=Math.max(wr.SPAWN_RADIUS_MIN+1,N+7.4,Math.hypot(x.x,x.z));x.angle=T,x.x=Math.cos(T)*H,x.z=Math.sin(T)*H}x.openedAtElapsedSec=this.elapsedSec,this.spawnQueue.whirlpools.push(x),this.enemyRenderer.setWhirlpools(this.spawnQueue.whirlpools,!1,t.currentRegion),this.lastPortalsRef=this.spawnQueue.whirlpools;let C=0;for(const b of t.islandsMap.values()){de(b.q,b.r,W);const w=Math.hypot(W.x,W.z);w>C&&(C=w)}this.dioramaBatcher.setArchipelagoMaxRadius(C,t.seaPowerNodes,this.spawnQueue.whirlpools),this.rebuildGameplayOceanShoreCenters(t.islandsMap,t.seaPowerNodes),q.setState({upcomingPortals:[...this.spawnQueue.whirlpools]}),ee.playParry(x.x),this.kinesthetics.triggerDirectionalShake(x.x,x.z,.42,.12)}t.setSiegeEscalationState(2,a,!0)}}if(this.siegeEchelon===2&&r<a){const f=Math.max(1,r-o),M=Math.max(0,this.spawnPendingCursor-o)/f,_=this.spawnPendingCursor>=r&&(n===0&&this.siegeWaveElapsedSec>=d+v*.58||n<=Math.max(1,Math.floor(f*.22))&&this.siegeWaveElapsedSec>=d+v*.76),y=l&&h<=.34&&M>=.65;(this.siegeWaveElapsedSec>=d+v+5||_||y)&&(this.siegeEchelon=3,this.loneStragglerSec=0,this.spawnQueue.spawnTimer=n===0?.9:1.35,ee.playNightHorn(!0),this.kinesthetics.triggerDirectionalShake(0,1,.48,.14),t.setSiegeEscalationState(3,a,!1))}const S=this.siegeEchelon===1?o:this.siegeEchelon===2?r:a,u=Math.max(1,t.aggregatedBuildStats.overdriveMultiplier??1),p=mr(t.tracedRays,t.aggregatedBuildStats.baseBeaconDps,u);if(p>this.peakWaveChainRayDps?this.peakWaveChainRayDps=p:this.peakWaveChainRayDps=Math.max(p,this.peakWaveChainRayDps*Math.max(.9,1-e*.08)),n===1&&!l?this.loneStragglerSec+=e:this.loneStragglerSec=0,this.spawnPendingCursor<S&&(!l&&t.heliosPrologueStage==="NONE"&&t.runMode!=="ARCHITECT_TRIALS"&&(n===0||n===1&&this.loneStragglerSec>=2.2)&&this.spawnQueue.spawnTimer>.82&&(this.spawnQueue.spawnTimer=.82,this.loneStragglerSec=0),this.spawnQueue.spawnTimer-=e,this.spawnQueue.spawnTimer<=0)){const f=this.spawnQueue.pending[this.spawnPendingCursor++];this.spawnQueue.spawnTimer=f.spawnDelayAfterPrevSec??this.spawnQueue.spawnInterval;const M=this.spawnQueue.whirlpools[f.portalIndex%Math.max(1,this.spawnQueue.whirlpools.length)]??{x:18,z:0},g=xs.getFlagNumber("DIFFICULTY_SCALE",1),_=t.dailyStormSetup?.combinedMechanics??Ta,y=ft(this.nextEnemyId*1103515245+t.wave>>>0),x=t.heliosPrologueStage!=="NONE",C=t.heliosPrologueStage==="PHASE0_INTRO"||t.heliosPrologueStage==="PHASE1_BEAM",b=C&&(f.type==="OBSIDIAN_CRAB"||f.type==="GLACIAL_NARWHAL"||f.type==="PRISM_JELLYFISH")?"SHARD_RAY":f.type,w=C?2:x?6:t.wave,R=Hs(this.nextEnemyId++,b,w,g,M,y,{isElite:C?!1:f.isElite,isWarlord:x?!1:f.isWarlord,warlordTitleId:f.warlordTitleId,eliteAffixes:f.eliteAffixes,ascensionLevel:t.ascensionLevel,dailyMutators:_,seaRegionId:t.currentRegion,runMode:t.runMode,isTrialMode:t.runMode==="ARCHITECT_TRIALS",isOpeningCampaignWave1:!x&&t.runMode==="CAMPAIGN"&&t.wave===1&&t.ascensionLevel===0,rewardScale:t.runMode==="ARCHITECT_TRIALS"?1:this.spawnQueue.rewardScale??1,hpMultiplier:f.hpMultiplier});if(C?(R.hp*=.38,R.maxHp=R.hp):x&&(R.hp*=.65,R.maxHp=R.hp),this.activeWaveEnemies.push(R),R.isBoss||R.isElite||this.nextEnemyId%2===0){const D=R.isBoss?"#c084fc":M.isFlankBreach?"#fb7185":"#7dd3fc";this.dissolvePool.spawn3dBurst({kind:"WATER_SPLASH_CROWN",x:R.x,y:.12,z:R.z,scale:R.isBoss?1.95:R.isElite?1.25:.78,accentHex:D,durationSec:R.isBoss?.52:.38}),this.shardPhysics.spawnCrystalBurst(R.x,R.z,"#bae6fd",R.isBoss?7:R.isElite?5:3)}}}const i=this.spawnQueue?Math.max(0,this.spawnQueue.pending.length-this.spawnPendingCursor):0,s=this.combatBridge.stepNightCombat({dt:e,elapsedSec:this.elapsedSec,state:t,enemies:this.activeWaveEnemies,pendingCount:i,portals:this.spawnQueue?.whirlpools??[],enableDecals:Vt[this.currentQuality].enableSurfaceDecals,vfxPool:this.vfxPool,dissolvePool:this.dissolvePool,hexShield:this.hexShield,shockwavePool:this.shockwavePool,abilityVfxSuite:this.abilityVfxSuite,kinesthetics:this.kinesthetics,shardPhysics:this.shardPhysics,atmosphere:this.atmosphere,spawnOceanRipple:this.spawnOceanRippleBound,spawnOceanBurstLight:this.spawnOceanBurstLightBound,lightningPool:this.lightningPool,blackbodySmoke:this.blackbodySmoke,refractionEffect:this.shockwaveRefractionEffect,icebergColliders:this.dioramaBatcher.getActiveIcebergColliders(),calderaVentColliders:this.dioramaBatcher.getActiveCalderaVentColliders(),astralRingColliders:this.dioramaBatcher.getActiveAstralRingColliders(),qualityTier:this.currentQuality==="PERFORMANCE"?"LOW":this.currentQuality==="BALANCED"?"MEDIUM":"HIGH"});s.chromaticBoost>0&&(this.chromaticPulse=Math.max(this.chromaticPulse,Math.min(.0012,s.chromaticBoost))),s.oceanShockwaveIntensity>0&&(this.shockwaveRadius=s.oceanShockwaveRadius,this.shockwaveIntensity=Math.max(this.shockwaveIntensity,s.oceanShockwaveIntensity)),s.waveVictoryReady&&!this.waveCompletingGuard&&t.heliosPrologueStage==="NONE"&&(this.waveCompletingGuard=!0,this.shardPhysics.accelerateAllToBeacon(),q.getState().beginDawnAftermath())}updateFtueHighlight(e){if(!(!e.save.tutorialCompleted&&e.tutorialStep>0&&!e.photoMode&&e.activeModal==="NONE"&&(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE"))){this.ftueHighlightGroup.visible=!1;return}let i=!1;const s=this.ftuePosScratch;let a="#fbbf24";if(e.tutorialStep===1&&e.phase==="DAY_BUILD"){const o=e.availableSlots.find(r=>r.q===1&&r.r===0)??e.availableSlots[0];o&&(de(o.q,o.r,W),s.set(W.x,.24,W.z),a="#38bdf8",i=!0)}else if(e.tutorialStep===2){for(const[o,r]of e.islandsMap.entries())if(!e.modulesMap.has(o)){de(r.q,r.r,W),s.set(W.x,.72,W.z),a="#fbbf24",i=!0;break}}else if(e.tutorialStep===3)if(e.phase==="NIGHT_SIEGE"&&this.activeWaveEnemies.length>0){let o=this.activeWaveEnemies[0],r=Math.hypot(o.x,o.z);for(let n=1;n<this.activeWaveEnemies.length;n++){const h=this.activeWaveEnemies[n],l=Math.hypot(h.x,h.z);l<r&&(r=l,o=h)}s.set(o.x,.24,o.z),a="#fb7185",i=!0}else{const o=e.modulesMap.values().next().value;o&&(de(o.q,o.r,W),s.set(W.x,.74,W.z),a="#fbbf24",i=!0)}this.ftueHighlightGroup.visible=i,i&&(this.ftueHighlightGroup.position.copy(s),this.ftueRingShaderMat.uniforms.uTime.value=this.elapsedSec,this.ftueRingShaderMat.uniforms.uColor.value.set(a),this.ftueJewelMat.emissive.set(a),this.ftueRingOuter.scale.setScalar(1+.05*Math.sin(this.elapsedSec*4.5)),this.ftueChevron.position.y=1.55+Math.sin(this.elapsedSec*4.2)*.18,this.ftueChevron.rotation.y=this.elapsedSec*2.1)}loop=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.max(5e-4,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,!document.hidden&&this.stepFrame(t,!1)};stepFrame(e,t){t||this.dprScaler.applyPendingChanges(this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight);const i=mi(e),s=q.getState(),a=!t&&xs.isSystemSuspended(),r=s.phase!=="MAIN_MENU"&&s.phase!=="BOOT"&&(Ft(s)||a);r&&(this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.hasAimCursorWorld=!1,this.orbitInertiaVelRad=0);const n=a||r||s.activeModal==="PAUSE"||s.activeModal==="SETTINGS"||s.activeModal==="HANDBOOK"||s.activeModal==="REVIVE_PROMPT",h=this.kinesthetics.update(r?0:i),l=t?{timeScale:1}:this.hitStopController.update(r?0:i),c=Ka(s);c&&s.tacticalSimSpeed>1.05&&s.resetTacticalSimSpeedForAlert();const d=s.runMode==="CRIMSON_ECLIPSE"&&s.phase==="NIGHT_SIEGE"&&s.crimsonDraftChoices.length>0,v=d?yr.BULLET_TIME_SCALE:1,S=d||c||s.phase!=="NIGHT_SIEGE"?1:s.tacticalSimSpeed;this.heliosRealDt=r||n?0:Math.min(.25,e);const u=s.heliosPrologueStage==="NONE"?1:this.heliosFocusTarget;this.heliosFocusTimeScale+=(u-this.heliosFocusTimeScale)*Math.min(1,i*7),Math.abs(u-this.heliosFocusTimeScale)<.002&&(this.heliosFocusTimeScale=u);const p=n?0:Math.min(h.timeScale,l.timeScale)*v*S*this.heliosFocusTimeScale,f=i*p;if(this.elapsedSec+=r?0:n?i*.15:f,this.shardPhysics.setMagneticStormStacks(s.crimsonMutationStacks?.MAGNETIC_SHARD_STORM??0),!n){const z=this.fixedAccumulator.advance(i,p);for(let X=0;X<z.steps;X++)this.shardPhysics.step(z.stepDt,(Q,ge,Re)=>{for(let Ne=0;Ne<this.activeWaveEnemies.length;Ne++){const re=this.activeWaveEnemies[Ne];if(re.hp<=0)continue;if(Math.hypot(re.x-Q,re.z-ge)<=3.3)return Ca(re,Re,1),re.burnDps=Math.max(re.burnDps,Math.max(16,Re*.45)),re.burnTimer=Math.max(re.burnTimer,.35),re.status.shockedTimer=Math.max(re.status.shockedTimer,1.4),this.combatBridge.latestArcs.push({fromX:Q,fromZ:ge,toX:re.x,toZ:re.z,colorHex:"#38bdf8"}),!0}return!1})}this.syncArchipelagoMeshes();const M=s.phase==="MAIN_MENU"||s.phase==="BOOT"||s.phase==="COLD_OPEN",g=M?s.preferredRegion??"SUNLIT_SHALLOWS":s.currentRegion,_=s.activeModal==="WARDROBE"&&s.previewBeamEffectId!==null,y=ya(s.wave,s.runMode,s.currentRegion)||!!s.bossHud,x=s.phase==="CAMPAIGN_VICTORY"||s.dawnAftermathRemaining>0||s.postVictoryPendingTransition!==null,C=_?"STORM_NIGHT":x?"DAY":eu(s.phase,y,s.weather);this.atmosphere.setRegion(g,!1),this.atmosphere.setWaveAndAct(s.phase==="CAMPAIGN_VICTORY"?16:s.wave),this.atmosphere.setWeather(s.weather),this.atmosphere.setPhase(C,!1);const b=this.atmosphere.update(i,{sunLight:this.sunLight,hemiLight:this.hemiLight,beaconPointLight:this.beaconPointLight,fog:this.scene.fog,oceanUniforms:this.oceanUniforms,skyUniforms:this.skyUniforms,windUniforms:this.pbrLibrary.windUniforms,renderer:this.renderer,shadowFocusTarget:this.camLookTarget});t0(this.oceanUniforms,g,b),f0(this.skyUniforms,g,b),Pc(i,this.elapsedSec,b.windGust,b.windAngleRad),this.pbrLibrary.updateWind(i,this.elapsedSec,b.windGust,b.windAngleRad),this.oceanUniforms.uTime.value=this.elapsedSec,this.skyUniforms.uTime.value=this.elapsedSec,this.slotRingTimeUniform.value=this.elapsedSec,this.ambientMotesMat&&(this.ambientMotesMat.uniforms.uTime.value=this.elapsedSec,this.ambientMotesMat.uniforms.uNightMix.value=b.nightMix,this.ambientMotesMat.uniforms.uEclipseMix.value=b.eclipseMix);const w=this.oceanUniforms.uRipples.value,R=this.oceanUniforms.uRippleColors.value;let D=0;for(let z=0;z<this.oceanRipples.length;z++){const X=this.oceanRipples[z];X.intensity>.01?(X.radius+=i*X.speed,X.intensity=Math.max(0,X.intensity-i*1.18),w[z].set(X.x,X.z,X.radius,X.intensity),R[z].set(X.r,X.g,X.b),X.intensity>.01&&(D=z+1)):w[z].set(0,0,0,0)}this.oceanUniforms.uActiveRippleCount.value=D;const I=this.oceanUniforms.uBurstLights.value,k=this.oceanUniforms.uBurstLightColors.value;let T=0,N=-1,H=0;const L=s.save.settings.reduceFlashes?.35:1;for(let z=0;z<this.oceanBurstLights.length;z++){const X=this.oceanBurstLights[z];if(X.ageSec<X.durationSec&&X.peakIntensity>.01){X.ageSec+=i;const Q=Math.min(1,X.ageSec/X.durationSec),ge=(Q<.08?.65+Q/.08*.35:Math.pow(1-(Q-.08)/.92,1.75))*L;X.intensity=X.peakIntensity*ge,I[z].set(X.x,X.z,X.radius*(.78+.35*Q),X.intensity),k[z].set(X.r,X.g,X.b),X.intensity>.01&&(H=z+1),X.intensity>T&&(T=X.intensity,N=z)}else X.intensity=0,I[z].set(0,0,8,0)}this.oceanUniforms.uActiveBurstLightCount.value=H;const U=!!s.save.settings.reduceFlashes||s.heliosPrologueStage!=="NONE";if(N>=0&&T>.02){const z=this.oceanBurstLights[N];this.abilityFlashLight.position.set(z.x,4.4,z.z),this.abilityFlashLight.color.setRGB(z.r,z.g,z.b),this.abilityFlashLight.distance=Math.max(18,z.radius*1.35),this.abilityFlashLight.intensity=Math.min(U?1.15:2.35,T*(U?1.05:2.05))}else this.abilityFlashLight.intensity=0;this.shockwaveIntensity>.005?(this.shockwaveRadius+=i*24,this.shockwaveIntensity=Math.max(0,this.shockwaveIntensity-i*1.15),this.oceanUniforms.uShockwave.value.set(0,0,this.shockwaveRadius,this.shockwaveIntensity)):this.oceanUniforms.uShockwave.value.set(0,0,0,0),this.loopSpireClusterIds.clear();for(const z of s.islandsMap.values())z.isGreatSpire&&this.loopSpireClusterIds.add(z.clusterId);this.dioramaBatcher.setRegion(g),g!==this.lastOceanShoreRegion&&(this.lastOceanShoreRegion=g,M?this.applyMenuOceanFoamCenters():this.rebuildGameplayOceanShoreCenters(s.islandsMap,s.seaPowerNodes)),this.dioramaBatcher.setActAndSpireState(b.actNumber,this.loopSpireClusterIds.size,s.save.campaignCompleted||s.phase==="CAMPAIGN_VICTORY"),this.dioramaBatcher.update(i,this.elapsedSec,this.camera);const F=s.phase==="NIGHT_SIEGE"&&s.dawnAftermathRemaining<=0&&s.postVictoryPendingTransition===null,j=F&&(s.overdriveRemaining>0||s.ultimateActiveTimer>0),se=j?2.6:1;this.beaconRig.astrolabeRingOuter.rotation.x=this.elapsedSec*.48*se,this.beaconRig.astrolabeRingInner.rotation.x=-this.elapsedSec*.78*se,this.beaconRig.coreCrystal.rotation.y=this.elapsedSec*1.2*se;const ae=_?-this.menuOrbitAngle+.06*Math.sin(this.elapsedSec*.65):-.24+this.elapsedSec*.3,oe=M||s.phase==="CAMPAIGN_VICTORY"?-ae:-s.beaconAngleRad,E=s.autoGyro&&s.phase==="NIGHT_SIEGE"?12:26;this.visualTurretYaw=Rr(this.visualTurretYaw,oe,E,i),this.beaconRig.turretHead.rotation.y=this.visualTurretYaw,this.kinesthetics.applyToBeaconRig(this.beaconRig,4.55),s.invulnerabilityTimer>0?this.hexShield.setShieldState(.62,"#fde047"):s.beaconShield>0?this.hexShield.setShieldState(.34+.06*Math.sin(this.elapsedSec*5),"#38bdf8"):this.hexShield.setShieldState(0),this.hexShield.update(i,this.elapsedSec);for(let z=0;z<this.menuBridgeMeshes.length;z++)this.menuBridgeMeshes[z].updatePulse(this.elapsedSec);for(const z of this.dockedBridgeMeshes.values())z.updatePulse(this.elapsedSec);this.signalCapsuleMesh&&this.signalCapsuleMesh.visible&&this.signalCapsuleMesh.updateBob(this.elapsedSec),this.updateFtueHighlight(s);const A=b.cottageWindowHdrIntensity;if(M){for(let z=0;z<this.menuIslandHandles.length;z++){const X=this.menuIslandHandles[z];for(let Q=0;Q<X.windmillBlades.length;Q++)X.windmillBlades[Q].rotation.z=-this.elapsedSec*2.2;for(let Q=0;Q<X.swayingTrees.length;Q++)X.swayingTrees[Q].rotation.z=Math.sin(this.elapsedSec*1.8+Q)*.045;if(X.mooredBoats)for(let Q=0;Q<X.mooredBoats.length;Q++){const ge=X.mooredBoats[Q];ge.position.y=-.42+Math.sin(this.elapsedSec*2.5+z+Q)*.032,ge.rotation.z=Math.sin(this.elapsedSec*1.9+z+Q)*.048}}if(this.menuSailboat&&s.phase!=="COLD_OPEN"){de(0,1,W);const z=W.x*.78,X=W.z+3.28;de(-1,1,W);const Q=W.x*.78,ge=W.z+3.28,Re=this.elapsedSec*.62,Ne=.5+.44*Math.sin(Re),re=.44*.62*Math.cos(Re),$=z+(Q-z)*Ne,qe=X+(ge-X)*Ne+Math.sin(Ne*Math.PI)*.36,Jt=(Q-z)*re,js=(ge-X+Math.cos(Ne*Math.PI)*Math.PI*.36)*re;this.menuSailboat.position.set($,.24+Math.sin(this.elapsedSec*3.1)*.038,qe),Math.hypot(Jt,js)>.001&&(this.menuSailboat.rotation.y=Math.atan2(Jt,js))}this.sailboatsGroup.visible=!1}else{this.kinesthetics.applyIslandOffsets(this.islandMeshes,0),this.kinesthetics.applyToOpticalModules(this.moduleMeshes),this.kinesthetics.hasActiveIslandSprings()?this.archipelagoStaticBatch&&this.invalidateArchipelagoStaticBatch():(this.archipelagoBatchDirty||!this.archipelagoStaticBatch)&&this.islandMeshes.size>0&&(this.invalidateArchipelagoStaticBatch(),this.archipelagoStaticBatch=Tc(this.islandMeshes.values(),this.dockedBridgeMeshes.values(),this.moduleMeshes.values()),this.archipelagoBatchContainer.visible=!0,this.archipelagoBatchContainer.add(this.archipelagoStaticBatch.group),this.archipelagoBatchDirty=!1);const X=this.currentQuality!=="PERFORMANCE"||!this.archipelagoStaticBatch;let Q=0;for(const re of this.islandMeshes.values()){for(let $=0;$<re.windmillBlades.length;$++)re.windmillBlades[$].rotation.z=-this.elapsedSec*2.2;for(let $=0;$<re.swayingTrees.length;$++)re.swayingTrees[$].rotation.z=Math.sin(this.elapsedSec*1.8+$)*.045;if(X&&re.mooredBoats)for(let $=0;$<re.mooredBoats.length;$++){const qe=re.mooredBoats[$];qe.position.y=-.42+Math.sin(this.elapsedSec*2.5+Q+$)*.032,qe.rotation.z=Math.sin(this.elapsedSec*1.9+Q+$)*.048}for(let $=0;$<re.villageWindows.length;$++)re.villageWindows[$].color.setRGB(A*.94,A*.64,A*.24);if(X&&re.spireCrown){const $=re.spireCrown.userData?.haloPivot??re.spireCrown;$.rotation.y=this.elapsedSec*.85}Q++}const ge=s.phase!=="NIGHT_SIEGE"&&s.phase!=="SECOND_CHANCE_REVIVE";if(this.sailboatsGroup.visible=ge,ge)for(let re=0;re<this.sailboatRoutes.length;re++){const $=this.sailboatRoutes[re],qe=.5+.42*Math.sin(this.elapsedSec*.65+$.phase),Jt=Math.cos(this.elapsedSec*.65+$.phase)>=0?1:-1,js=$.ax+($.bx-$.ax)*qe,jl=$.az+($.bz-$.az)*qe;$.mesh.position.set(js,.24+Math.sin(this.elapsedSec*3+$.phase)*.038,jl);const Ql=Math.atan2(($.bz-$.az)*Jt,($.bx-$.ax)*Jt);$.mesh.rotation.y=-Ql+Math.PI/2}for(const re of this.seaNodeMeshes.values()){const $=re.group.userData?.heartCrystal;$&&($.rotation.y=this.elapsedSec*(re.captured?1.85:.65),$.position.y=1.75+Math.sin(this.elapsedSec*(re.captured?3.2:1.6))*.08)}const Re=s.phase==="NIGHT_SIEGE"?this.combatBridge.activeLightGunboats:[];this.lightGunboatsGroup.visible=Re.length>0;const Ne=this.seenBoatIdsScratch;Ne.clear();for(let re=0;re<Re.length;re++){const $=Re[re];Ne.add($.id);let qe=this.lightGunboatMeshes.get($.id);qe||(qe=Ec(this.envMap),this.lightGunboatsGroup.add(qe),this.lightGunboatMeshes.set($.id,qe));const Jt=.06+Math.sin(this.elapsedSec*3.8+$.id*1.7)*.048;qe.position.set($.x,Jt,$.z),qe.rotation.set(Math.sin(this.elapsedSec*3.1+$.id)*.04,-$.facingRad,Math.cos(this.elapsedSec*2.6+$.id)*.055)}for(const[re,$]of this.lightGunboatMeshes.entries())Ne.has(re)||(this.lightGunboatsGroup.remove($),this.disposeTransientObjectTree($),this.lightGunboatMeshes.delete(re))}const P=s.phase==="NIGHT_SIEGE"||s.phase==="SECOND_CHANCE_REVIVE";this.seagulls.update(this.elapsedSec,!P&&s.phase!=="COLD_OPEN",this.oceanUniforms.uSunDir.value),this.fireflies.update(this.elapsedSec,P||s.phase==="COLD_OPEN",this.renderer.getPixelRatio()),s.toasts.length>0&&s.pruneToasts(),s.activeAstralComm&&s.phase!=="NIGHT_SIEGE"&&s.tickTimers(0);const O=Ka(s);if(s.phase==="NIGHT_SIEGE"?O?this.wasNarrativeFrozenInSiege=!0:this.wasNarrativeFrozenInSiege&&s.dawnAftermathRemaining<=0&&!s.postVictoryPendingTransition&&(this.wasNarrativeFrozenInSiege=!1,ee.playNightHorn(ya(s.wave,s.runMode,s.currentRegion))):this.wasNarrativeFrozenInSiege=!1,s.phase==="NIGHT_SIEGE"&&!r)if(s.dawnAftermathRemaining>0&&!n&&!O&&s.tickDawnAftermath(i),!O&&s.dawnAftermathRemaining<=0&&!s.postVictoryPendingTransition&&f>0){const z=s.autoGyro?this.computeAutoGyroSuggestion(f):null;s.stepBeaconAim(f,z,this.activeWaveEnemies),s.tickTimers(f),this.stepNightCombat(f),this.aliveEnemyIdSet.clear();for(let X=0;X<this.activeWaveEnemies.length;X++)this.aliveEnemyIdSet.add(this.activeWaveEnemies[X].id);this.kinesthetics.pruneDeadEnemies(this.aliveEnemyIdSet)}else!n&&!s.postVictoryPendingTransition&&(s.stepBeaconAim(i,null,this.activeWaveEnemies),s.activeAstralComm&&s.tickTimers(0));const V=this.prismCollectorIds.length,Z=V>0&&!r&&(s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE");if(this.prismCollectorGroup.visible=Z,Z&&this.prismCollectorInstanced){this.energizedIdSet.clear();for(let Q=0;Q<s.energizedModuleIds.length;Q++)this.energizedIdSet.add(s.energizedModuleIds[Q]);const z=.34+.1*Math.sin(this.elapsedSec*7.5),X=s.phase==="OPTICS_SETUP"?.11:0;for(let Q=0;Q<V;Q++){const ge=this.prismCollectorIds[Q];this.energizedIdSet.has(ge)?(this.prismCollectorInstanced.setColorAt(Q,Gn),this.prismCollectorAlphaAttr.setX(Q,z)):(this.prismCollectorInstanced.setColorAt(Q,wo),this.prismCollectorAlphaAttr.setX(Q,X))}this.prismCollectorInstanced.instanceColor&&(this.prismCollectorInstanced.instanceColor.needsUpdate=!0),this.prismCollectorAlphaAttr.needsUpdate=!0}const me=!M&&!r&&!s.photoMode&&(s.phase==="NIGHT_SIEGE"&&!s.autoGyro&&this.hasAimCursorWorld||s.phase==="OPTICS_SETUP"&&this.isPointerDown&&this.hasAimCursorWorld);if(this.aimReticleGroup.visible=me,me){this.aimReticleShaderMat.uniforms.uTime.value=this.elapsedSec;const z=this.aimReticleShaderMat.uniforms.uColor.value,X=s.snappedModuleKey?s.modulesMap.get(s.snappedModuleKey):void 0;X?(de(X.q,X.r,W),this.aimReticleGroup.position.set(W.x,.72,W.z),this.aimReticleGroup.scale.setScalar(1.16+.05*Math.sin(this.elapsedSec*9)),z.copy(g0),this.aimReticleShaderMat.uniforms.uLocked.value=1,this.aimReticleJewelMat.emissive.copy(S0)):(this.aimReticleGroup.position.set(this.lastAimCursorWorld.x,.22,this.lastAimCursorWorld.z),this.aimReticleGroup.scale.setScalar(.96+.03*Math.sin(this.elapsedSec*6)),z.copy(Gn),this.aimReticleShaderMat.uniforms.uLocked.value=0,this.aimReticleJewelMat.emissive.copy(M0)),this.aimReticleOuter.rotation.y=this.elapsedSec*.65,this.aimReticleInner.position.y=.28+Math.sin(this.elapsedSec*4.2)*.04,this.aimReticleInner.rotation.y=-this.elapsedSec*2.4}const ue=Lo(s.previewBeamEffectId??s.save.equippedBeamEffect),ye=s.heliosPrologueStage==="PHASE4_FALL_CINEMATIC"||s.phase==="SECOND_CHANCE_REVIVE"||s.phase==="GAME_OVER"||s.phase==="RELIC_DRAFT"||s.phase==="CAMPAIGN_VICTORY"||s.pendingDawnSupplyCache&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP")||s.astralBlessingChoices.length>0,be=s.phase==="MAIN_MENU"||s.phase==="BOOT"||s.phase==="COLD_OPEN"&&s.prologueFrameIndex>=2,Oe=!ye&&(s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE"||be),tt=-this.visualTurretYaw;if(this.oceanUniforms.uBeaconBeamDir.value.set(Math.cos(tt),Math.sin(tt)),ue!==this.lastOceanBeamEffectId&&(this.lastOceanBeamEffectId=ue,this.oceanUniforms.uBeaconBeamColor.value.set(xi[ue].haloColorHex)),this.oceanUniforms.uBeaconBeamStrength.value=Oe?F&&s.ultimateActiveTimer>0?1.22:.92:.08,this.beaconLightConeMesh&&this.beaconLightConeMat){const z=Oe&&!s.photoMode;if(this.beaconLightConeMesh.visible=z,z){this.beaconLightConeMat.uniforms.uTime.value=this.elapsedSec,this.beaconLightConeMat.uniforms.uColor.value.copy(this.oceanUniforms.uBeaconBeamColor.value);const X=s.phase==="NIGHT_SIEGE"?F&&s.ultimateActiveTimer>0?.22:.145:s.phase==="OPTICS_SETUP"?.115:.08,Q=ue==="SOLAR_CLASSIC"?.85:.16;this.beaconLightConeMat.uniforms.uOpacity.value=X*Q}}const fi=this.oceanUniforms.uExtraBeams.value,Ye=this.oceanUniforms.uExtraBeamColors.value;let We=0;if(Oe&&!be){const z=s.tracedRays;for(let X=0;X<z.length&&We<4;X++){const Q=z[X];fi[We].set(Q.startX,Q.startZ,Q.endX,Q.endZ);const ge=Q.depth===0&&Q.synergyId==="SOLAR_PURE"?xi[ue].haloColorHex:Q.haloHex||Q.coreHex||"#fbbf24";this.oceanBeamColorScratch.set(ge),Ye[We].set(this.oceanBeamColorScratch.r,this.oceanBeamColorScratch.g,this.oceanBeamColorScratch.b,.95),We++}}for(let z=We;z<4;z++)Ye[z].w=0;if(this.oceanUniforms.uActiveExtraBeamCount.value=We,this.currentEnergizedPrismKeys.clear(),Oe&&!be){let z=Math.cos(tt)*8.5,X=Math.sin(tt)*8.5,Q=xi[ue].haloColorHex,ge=!1;for(let Ne=0;Ne<s.energizedModuleIds.length;Ne++){const re=s.energizedModuleIds[Ne],$=this.moduleIdToHexKey.get(re),qe=$?s.modulesMap.get($):void 0;if(!(!$||!qe)&&(this.currentEnergizedPrismKeys.add($),de(qe.q,qe.r,W),ge||(z=W.x,X=W.z,Q=Wt[qe.type].beamHaloHex,ge=!0),!this.prevEnergizedPrismKeys.has($)&&s.phase==="NIGHT_SIEGE")){const Jt=this.lastPrismEnergizeVfxSec.get($)??-10,js=s.heliosPrologueStage!=="NONE"?1.4:.45;this.elapsedSec-Jt>=js&&(this.lastPrismEnergizeVfxSec.set($,this.elapsedSec),s.heliosPrologueStage==="NONE"&&this.kinesthetics.triggerPrismSnap($,"CRIT_IMPULSE"),this.vfxPool.spawnMultiLayerImpact({x:W.x,y:1.45,z:W.z,colorHex:Wt[qe.type].beamHaloHex,burstShape:"RADIAL_STAR",sparkCount:s.heliosPrologueStage!=="NONE"?4:7,smokeKind:"STEAM",smokeCount:0,decalKind:null,scale:s.heliosPrologueStage!=="NONE"?.52:.72}))}}this.focusBeamLight.position.x=Ce(this.focusBeamLight.position.x,z,14,i),this.focusBeamLight.position.y=ge?2.15:1.75,this.focusBeamLight.position.z=Ce(this.focusBeamLight.position.z,X,14,i),this.oceanBeamColorScratch.set(Q),this.focusBeamLight.color.lerp(this.oceanBeamColorScratch,Math.min(1,i*12));const Re=s.phase==="NIGHT_SIEGE"?ge?4.6:2.9:2.2;this.focusBeamLight.intensity=Ce(this.focusBeamLight.intensity,Re,10,i)}else this.focusBeamLight.intensity=Ce(this.focusBeamLight.intensity,0,10,i);this.prevEnergizedPrismKeys.clear();for(const z of this.currentEnergizedPrismKeys)this.prevEnergizedPrismKeys.add(z);if(be){this.menuSweepRayMods.baseRange=_?9.4:28;const z=Qh(ae,_?this.emptyShowcaseModulesMap:s.phase==="CAMPAIGN_VICTORY"?s.modulesMap:this.menuModulesMap,s.phase==="CAMPAIGN_VICTORY"?s.islandsMap:this.menuIslandsMap,this.menuSweepRayMods,void 0,this.menuSweepProbeOpts);this.energizedIdSet.clear();for(let X=0;X<z.energizedModuleIds.length;X++)this.energizedIdSet.add(z.energizedModuleIds[X]);if(s.phase==="CAMPAIGN_VICTORY")for(const[X,Q]of this.moduleMeshes.entries()){const ge=s.modulesMap.get(X),Re=!!(ge&&this.energizedIdSet.has(ge.id));Q.updateEnergyState(i,this.elapsedSec,Re,!0)}else this.menuModuleHandle&&this.menuModuleHandle.updateEnergyState(i,this.elapsedSec,this.energizedIdSet.has("menu_splitter_1_0"),!1);this.laserRenderOpts.beamEffectId=ue,this.laserRenderOpts.coherenceCharge01=s.phase==="CAMPAIGN_VICTORY"?1:0,this.laserRenderOpts.dawnbreakerActive=s.phase==="CAMPAIGN_VICTORY",this.laserRenderOpts.reduceFlashes=!!s.save.settings.reduceFlashes,this.laserRenderer.update(z.segments,zn,this.elapsedSec,!0,this.laserRenderOpts)}else{if(this.energizedIdSet.clear(),Oe)for(let z=0;z<s.energizedModuleIds.length;z++)this.energizedIdSet.add(s.energizedModuleIds[z]);for(const[z,X]of this.moduleMeshes.entries()){const Q=s.modulesMap.get(z),ge=!!(Q&&Oe&&this.energizedIdSet.has(Q.id));X.updateEnergyState(i,this.elapsedSec,ge,j,Q?.prismHeat01??0,!!Q?.prismResonant,(Q?.prismOverheatTimer??0)>0)}this.laserRenderOpts.beamEffectId=ue,this.laserRenderOpts.coherenceCharge01=P?this.combatBridge.coherenceState.charge01:0,this.laserRenderOpts.dawnbreakerActive=F&&s.ultimateActiveTimer>0,this.laserRenderOpts.reduceFlashes=U,this.laserRenderer.update(s.tracedRays,P?this.combatBridge.latestArcs:zn,this.elapsedSec,Oe,this.laserRenderOpts)}this.enemyRenderer.syncEnemies(this.activeWaveEnemies,this.camera,this.elapsedSec,void 0,n?0:i,this.kinesthetics);const mt=P||s.phase==="OPTICS_SETUP";this.arenaSubRenderers.group.visible=mt,mt&&(this.arenaSyncParams?(this.arenaSyncParams.telegraphs=P?this.combatBridge.activeTelegraphs:void 0,this.arenaSyncParams.projectiles=P?this.combatBridge.activeProjectiles:void 0,this.arenaSyncParams.modules=s.modulesMap,this.arenaSyncParams.geysers=P?this.combatBridge.activeGeysers:void 0,this.arenaSyncParams.seaEvents=P?this.combatBridge.activeSeaEvents:void 0,this.arenaSyncParams.lavaPools=P?this.combatBridge.activeLavaPools:void 0,this.arenaSyncParams.sirenTethers=P?this.combatBridge.latestSirenTethers:void 0,this.arenaSyncParams.raySegments=s.tracedRays,this.arenaSyncParams.enemies=P?this.activeWaveEnemies:void 0,this.arenaSyncParams.camera=this.camera,this.arenaSyncParams.elapsedTime=this.elapsedSec):this.arenaSyncParams={telegraphs:P?this.combatBridge.activeTelegraphs:void 0,projectiles:P?this.combatBridge.activeProjectiles:void 0,modules:s.modulesMap,geysers:P?this.combatBridge.activeGeysers:void 0,seaEvents:P?this.combatBridge.activeSeaEvents:void 0,lavaPools:P?this.combatBridge.activeLavaPools:void 0,sirenTethers:P?this.combatBridge.latestSirenTethers:void 0,raySegments:s.tracedRays,enemies:P?this.activeWaveEnemies:void 0,camera:this.camera,elapsedTime:this.elapsedSec},this.arenaSubRenderers.syncAll(this.arenaSyncParams));let Ks=this.oceanStaticShoreCount,vi=this.oceanStaticMaxShoreBoundSq;if(P){const z=this.oceanUniforms.uIslandCenters.value,X=this.combatBridge.activeGeysers;for(let ge=0;ge<X.length&&Ks<at.MAX_ISLAND_FOAM_CENTERS;ge++){const Re=X[ge];if(!Re.active||Re.detonated)continue;z[Ks++].set(Re.x,Re.z,1.32,2);const Ne=Math.hypot(Re.x,Re.z)+1.32+11.8;Ne*Ne>vi&&(vi=Ne*Ne)}const Q=this.combatBridge.activeSeaEvents;for(let ge=0;ge<Q.length&&Ks<at.MAX_ISLAND_FOAM_CENTERS;ge++){const Re=Q[ge];if(!Re.active||Re.kind==="SURVIVOR_BRIG_ESCORT")continue;const Ne=Re.kind==="SPECTRUM_ECLIPSE_TOTEM"?1.24:.96;z[Ks++].set(Re.x,Re.z,Ne,2);const re=Math.hypot(Re.x,Re.z)+Ne+11.8;re*re>vi&&(vi=re*re)}}this.oceanUniforms.uIslandCount.value=Ks,this.oceanUniforms.uMaxShoreBoundSq.value=vi,this.dissolvePool.update(f,this.elapsedSec),this.shockwavePool.update(i,this.elapsedSec);const ar=this.currentQuality==="PERFORMANCE"?"LOW":this.currentQuality==="BALANCED"?"MEDIUM":"HIGH";this.abilityUpdateParams?(this.abilityUpdateParams.dt=i,this.abilityUpdateParams.elapsedSec=this.elapsedSec,this.abilityUpdateParams.visible=!M,this.abilityUpdateParams.overdriveRemaining=F?s.overdriveRemaining:0,this.abilityUpdateParams.ultimateActiveTimer=F?s.ultimateActiveTimer:0,this.abilityUpdateParams.reduceFlashes=U,this.abilityUpdateParams.qualityTier=ar,this.abilityUpdateParams.modulesMap=s.modulesMap,this.abilityUpdateParams.raySegments=s.tracedRays,this.abilityUpdateParams.lightningPool=this.lightningPool,this.abilityUpdateParams.blackbodySmoke=this.blackbodySmoke,this.abilityUpdateParams.refractionEffect=this.shockwaveRefractionEffect,this.abilityUpdateParams.onSpawnOceanBurstLight=this.spawnOceanBurstLightBound,this.abilityUpdateParams.onSpawnOceanRipple=this.spawnOceanRippleBound):this.abilityUpdateParams={dt:i,elapsedSec:this.elapsedSec,visible:!M,overdriveRemaining:F?s.overdriveRemaining:0,ultimateActiveTimer:F?s.ultimateActiveTimer:0,reduceFlashes:U,qualityTier:ar,modulesMap:s.modulesMap,raySegments:s.tracedRays,lightningPool:this.lightningPool,blackbodySmoke:this.blackbodySmoke,refractionEffect:this.shockwaveRefractionEffect,onSpawnOceanBurstLight:this.spawnOceanBurstLightBound,onSpawnOceanRipple:this.spawnOceanRippleBound},this.abilityVfxSuite.update(this.abilityUpdateParams);const or=this.abilityVfxSuite.getTransientLightBoost(U);Math.abs(or)>.001&&(this.beaconPointLight.intensity=Math.max(.15,this.beaconPointLight.intensity+or)),this.vfxPool.update(f,this.elapsedSec,this.camera),this.lightningPool.update(r?0:i,this.elapsedSec,U),this.blackbodySmoke.update(f,this.elapsedSec,this.camera);const Yi=this.getPortraitScaleFactor(),Kl=this.isPortraitViewport();if(s.phase==="COLD_OPEN"){const z=this.computePrologueCameraPose(s.prologueFrameIndex,Yi);this.camDesiredPos.set(z.tx,z.ty,z.tz),this.camDesiredLook.set(z.lx,z.ly,z.lz),this.camDampLambda=3.2}else if(s.phase==="MAIN_MENU"||s.phase==="BOOT"||s.activeModal==="SKINS"||s.activeModal==="WARDROBE"){Math.abs(this.menuSwipeVel)>.005?(this.menuOrbitAngle+=this.menuSwipeVel*i,this.menuSwipeVel*=Math.exp(-4.2*i)):(this.menuSwipeVel=0,this.menuOrbitAngle+=i*.18);const z=this.computeMenuCameraPose(Yi,Kl,s.activeModal==="SKINS"||s.activeModal==="WARDROBE",_);this.camDesiredPos.set(z.tx,z.ty,z.tz),this.camDesiredLook.set(z.lx,z.ly,z.lz),this.camDampLambda=this.isPointerDown?14:5.5}else if(s.phase==="CAMPAIGN_VICTORY"){r||(this.menuOrbitAngle+=i*.24);const z=19.5*Yi;this.camDesiredPos.set(Math.sin(this.menuOrbitAngle)*z,13.5*Yi,Math.cos(this.menuOrbitAngle)*z),this.camDesiredLook.set(0,1.8,0)}else if(s.photoMode){this.photoOrbitYaw+=i*.28;const z=Math.hypot(this.camBasePos.x-this.camLookTarget.x,this.camBasePos.z-this.camLookTarget.z)||22;this.camera.position.set(this.camLookTarget.x+Math.sin(this.photoOrbitYaw)*z,this.camBasePos.y*.72,this.camLookTarget.z+Math.cos(this.photoOrbitYaw)*z),this.camera.lookAt(this.camLookTarget),this.composer.render(i),this.dprScaler.recordFrame(e,this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight,n);return}if(this.useCylindricalTacticalOrbit&&!M&&s.phase!=="CAMPAIGN_VICTORY"){const z=this.nativeMultiTouchActive||this.activeTouchPointers.size>=2;!this.isOrbitingCamera&&!z&&!r&&!s.photoMode&&Math.abs(this.orbitInertiaVelRad)>.008&&(s.rotateCameraBy(this.orbitInertiaVelRad*i),this.orbitInertiaVelRad*=Math.exp(-7.5*i),Math.abs(this.orbitInertiaVelRad)<=.008&&(this.orbitInertiaVelRad=0)),eo(this.camLookTarget,this.camDesiredLook,this.camDampLambda,i);const X=this.isOrbitingCamera||z?32:Math.max(this.camDampLambda,14);this.visualOrbitYaw=Rr(this.visualOrbitYaw,this.desiredOrbitYaw,X,i),this.visualOrbitRadius=Ce(this.visualOrbitRadius,this.desiredOrbitRadius,this.camDampLambda,i),this.visualOrbitHeight=Ce(this.visualOrbitHeight,this.desiredOrbitHeight,this.camDampLambda,i),this.camBasePos.set(this.camLookTarget.x+Math.sin(this.visualOrbitYaw)*this.visualOrbitRadius,this.visualOrbitHeight,this.camLookTarget.z+Math.cos(this.visualOrbitYaw)*this.visualOrbitRadius)}else eo(this.camBasePos,this.camDesiredPos,this.camDampLambda,i),eo(this.camLookTarget,this.camDesiredLook,this.camDampLambda,i);this.camera.position.set(this.camBasePos.x+h.cameraShakeOffset.x,this.camBasePos.y+h.cameraShakeOffset.y,this.camBasePos.z+h.cameraShakeOffset.z);const rr=this.baseCameraFov+this.kinesthetics.getFovOffsetDeg();Math.abs(this.camera.fov-rr)>.01&&(this.camera.fov=rr,this.camera.updateProjectionMatrix()),this.camera.lookAt(this.camLookTarget),this.camera.updateMatrixWorld(),this.shockwaveRefractionEffect?.tick(i,this.camera,this.currentQuality!=="PERFORMANCE",!!s.save.settings.reduceFlashes),this.chromaticPulse>Et.CHROMATIC_REST+1e-6&&(this.chromaticPulse=Ce(this.chromaticPulse,Et.CHROMATIC_REST,6.5,i),this.chromaticPulse<=Et.CHROMATIC_REST+1e-5&&(this.chromaticPulse=Et.CHROMATIC_REST));const qi=this.pendingChromaticWarmup&&!!this.chromaticPass;if(this.chromaticPass){const z=qi||this.chromaticAllowedByQuality&&this.chromaticPulse>Et.CHROMATIC_REST+18e-5&&this.dprScaler.getTelemetry().emaFrameMs<16.2;this.chromaticPass.enabled!==z&&(this.chromaticPass.enabled=z,this.syncPostprocessingRenderToScreen()),qi?this.chromaticEffect.offset.set(0,0):z&&this.chromaticEffect.offset.set(this.chromaticPulse,this.chromaticPulse)}this.isWebglContextLost||(this.renderer.info.reset(),this.currentQuality==="PERFORMANCE"&&!t&&!qi?this.renderer.render(this.scene,this.camera):this.composer.render(i),qi&&(this.pendingChromaticWarmup=!1),t||this.dprScaler.recordFrame(e,this.renderer,this.composer,this.container.clientWidth,this.container.clientHeight,n))}handleWebglContextLost=e=>{e.preventDefault(),this.isWebglContextLost=!0};handleWebglContextRestored=()=>{this.isWebglContextLost=!1,this.renderer&&(this.envMap&&this.envMap.dispose(),this.envMap=Ar(this.renderer),this.scene.environment=this.envMap,this.pbrLibrary?.setEnvMap(this.envMap)),this.handleResize();const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.renderer?.setSize(e,t,!1),this.composer?.setSize(e,t)};screenToSeaWorld(e,t,i){const s=this.renderer.domElement.getBoundingClientRect();if(s.width<=0||s.height<=0)return null;this.pointerNdc.x=(e-s.left)/s.width*2-1,this.pointerNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const a=i?this.combatAimPlane:this.buildWaterPlane;return this.raycaster.ray.intersectPlane(a,this.seaHitScratch)?this.seaHitScratch:null}resolvePointerAxialHex(e,t){const i=this.raycaster.ray,s=i.direction.y;if(Math.abs(s)>1e-4&&t.islandsMap.size>0){let a=1/0,o=0,r=0;const n=Ee.HEX_SIZE*.8660254;for(const[h,l]of t.islandsMap.entries()){const c=l.tier??1,d=(c-1)*Ee.ISLAND_TIER_Y_STEP,v=Ee.HEX_SIZE*(1.7320508*l.q+.8660254*l.r),S=Ee.HEX_SIZE*(1.5*l.r);if(t.modulesMap.has(h)){const f=(.66+d+.72-i.origin.y)/s;if(f>0&&f<a){const M=i.origin.x+i.direction.x*f-v,g=i.origin.z+i.direction.z*f-S;M*M+g*g<=.96*.96&&(a=f,o=l.q,r=l.r)}}if(c>=2){const f=(.66+d-i.origin.y)/s;if(f>0&&f<a){const M=Math.abs(i.origin.x+i.direction.x*f-v),g=Math.abs(i.origin.z+i.direction.z*f-S),_=c>=4?Si[4].scaleXZ:c===3?Si[3].scaleXZ:Si[2].scaleXZ;Math.max(M,M*.5+g*.8660254)<=n*(_+.06)&&(a=f,o=l.q,r=l.r)}}const u=(.66-i.origin.y)/s;if(u>0&&u<a){const p=Math.abs(i.origin.x+i.direction.x*u-v),f=Math.abs(i.origin.z+i.direction.z*u-S);Math.max(p,p*.5+f*.8660254)<=n*1.005&&(a=u,o=l.q,r=l.r)}}if(a<1/0)return{q:o,r}}return $h(e.x,e.z)}tryCollectSignalCapsuleAt(e,t,i,s){if(s.phase!=="DAY_BUILD"&&s.phase!=="OPTICS_SETUP"||!s.activeSignalCapsule||!this.signalCapsuleMesh||!this.signalCapsuleMesh.visible)return!1;const a=this.renderer.domElement.getBoundingClientRect();let o=!1;if(a.width>0&&a.height>0&&(this.pointerNdc.x=(e-a.left)/a.width*2-1,this.pointerNdc.y=-((t-a.top)/a.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),o=this.raycaster.intersectObject(this.signalCapsuleMesh.hitCollider,!1).length>0),!o&&i&&Math.hypot(i.x-this.signalCapsulePos.x,i.z-this.signalCapsulePos.z)<=1.45&&(o=!0),!o)return!1;const r=s.activeSignalCapsule;return s.collectSignalCapsule(r),this.shardPhysics.spawnWaterSplash(this.signalCapsulePos.x,this.signalCapsulePos.z,"#38bdf8",1.75),this.vfxPool.spawnMultiLayerImpact({x:this.signalCapsulePos.x,y:.55,z:this.signalCapsulePos.z,normalX:0,normalZ:1,colorHex:"#38bdf8",burstShape:"RADIAL_STAR",sparkCount:12,smokeKind:"STEAM",smokeCount:3,decalKind:null,scale:1.15}),ee.playPrismChime(4,!0,this.signalCapsulePos.x),!0}tryCombatQuickSnapAt(e,t=1){if(!e)return!1;const i=q.getState();if(i.phase!=="NIGHT_SIEGE"||Ft(i))return!1;const s=i.modulesMap.get(e);if(!s)return!1;const a=i.save.unlockedBlueprints.includes("GYRO_DRIVE"),o=Jh(s,a,t);if(!o)return!1;const r=new Map(i.modulesMap);return r.set(e,o),q.setState({modulesMap:r,selectedPlacedHexKey:e}),q.getState().stepBeaconAim(.07,null,this.activeWaveEnemies),de(s.q,s.r,W),this.kinesthetics.triggerPrismSnap(e,"ROTATE"),this.combatBridge.onQuickSnapRotated(),ee.playRotateTick(W.x),!0}getCurrentPinchDistance(){if(this.activeTouchPointers.size<2)return 0;const e=this.activeTouchPointers.values(),t=e.next().value,i=e.next().value;return!t||!i?0:Math.hypot(i.x-t.x,i.y-t.y)}getCurrentPinchMidpoint(){const e=this.activeTouchPointers.values(),t=e.next().value,i=e.next().value;return!t||!i?(this.pinchMidScratch.x=0,this.pinchMidScratch.y=0,this.pinchMidScratch):(this.pinchMidScratch.x=(t.x+i.x)*.5,this.pinchMidScratch.y=(t.y+i.y)*.5,this.pinchMidScratch)}getCurrentPinchAngle(){if(this.activeTouchPointers.size<2)return 0;const e=this.activeTouchPointers.values(),t=e.next().value,i=e.next().value;return!t||!i?0:Math.atan2(i.y-t.y,i.x-t.x)}intersectPanPlane(e,t,i){const s=this.renderer.domElement.getBoundingClientRect();return s.width<=0||s.height<=0?!1:(this.pointerNdc.x=(e-s.left)/s.width*2-1,this.pointerNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.ray.direction.y>-.14&&(this.raycaster.ray.direction.y=-.14,this.raycaster.ray.direction.normalize()),this.raycaster.ray.intersectPlane(this.panWaterPlane,i)!==null)}applyScreenPanDelta(e,t,i,s){if(!this.intersectPanPlane(e,t,this.panHitPrevScratch)||!this.intersectPanPlane(i,s,this.panHitCurrScratch))return;const a=this.panHitPrevScratch.x-this.panHitCurrScratch.x,o=this.panHitPrevScratch.z-this.panHitCurrScratch.z;(Math.abs(a)>1e-4||Math.abs(o)>1e-4)&&q.getState().panCameraBy(a,o)}zoomCameraTowardScreenPoint(e,t,i){const s=q.getState(),a=s.cameraZoom,o=Math.max(.42,Math.min(1.65,Number((a+e).toFixed(3))));if(Math.abs(o-a)<1e-4)return;const r=this.renderer.domElement.getBoundingClientRect();if(r.width>0&&r.height>0){const n=r.left+r.width*.5,h=r.top+r.height*.5;if(this.intersectPanPlane(t,i,this.panHitCurrScratch)&&this.intersectPanPlane(n,h,this.panHitPrevScratch)){const l=o/a,c=(this.panHitCurrScratch.x-this.panHitPrevScratch.x)*(1-l),d=(this.panHitCurrScratch.z-this.panHitPrevScratch.z)*(1-l);s.focusCameraOnWorld(s.cameraPanX+c,s.cameraPanZ+d,o);return}}s.adjustCameraZoom(o-a)}shouldOrbitWithPointerDrag(e){return e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE"?this.pointerDownButton===2||this.pointerDownButton===0&&this.pointerDownAltKey:!1}shouldPanWithPointerDrag(e){return!(e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"||e.phase==="NIGHT_SIEGE")||this.shouldOrbitWithPointerDrag(e)?!1:this.pointerDownButton===1||e.phase==="DAY_BUILD"||e.phase==="OPTICS_SETUP"?!0:e.phase==="NIGHT_SIEGE"&&(e.combatCameraPanMode||e.autoGyro)}handleContextMenu=e=>{e.preventDefault()};handlePreventSafariGesture=e=>{e.cancelable&&e.preventDefault()};isInteractiveUiTouchTarget(e){const t=e;return!t||t===this.renderer?.domElement||typeof t.closest!="function"?!1:!!t.closest('button, a, input, select, textarea, [role="dialog"]')}extractBattlefieldTouches(e){let t=null;for(let i=0;i<e.length;i++){const s=e[i];if(!this.isInteractiveUiTouchTarget(s.target))if(!t)t=s;else return[t,s]}return null}applyMultiTouchCameraStep(e,t,i,s,a){if(a.phase==="MAIN_MENU"&&a.activeModal==="NONE"||a.activeModal==="SKINS"||a.activeModal==="WARDROBE"){if(this.lastPinchMidX!==0||this.lastPinchMidY!==0){const r=t-this.lastPinchMidX,n=s-this.lastPinchAngle,h=Math.atan2(Math.sin(n),Math.cos(n)),l=Math.max(320,window.innerWidth||800),c=-(r/l)*Math.PI*1.45+(Math.abs(h)<.85?h*.85:0);Math.abs(c)>1e-4&&(this.menuOrbitAngle+=c,this.menuSwipeVel=c*34)}return}if(!(a.phase!=="DAY_BUILD"&&a.phase!=="OPTICS_SETUP"&&a.phase!=="NIGHT_SIEGE")){if(this.isPanningCamera=!0,a.phase==="DAY_BUILD"&&a.hoveredWaterHex&&a.setHoveredWaterHex(null),(this.lastPinchMidX!==0||this.lastPinchMidY!==0)&&this.applyScreenPanDelta(this.lastPinchMidX,this.lastPinchMidY,t,i),this.lastPinchDistance>8&&e>8){const r=this.lastPinchDistance/e;if(Math.abs(r-1)>.002){const n=q.getState().cameraZoom,h=n*r;this.zoomCameraTowardScreenPoint(h-n,t,i)}}if(e>22){const r=s-this.lastPinchAngle,n=Math.atan2(Math.sin(r),Math.cos(r));if(Math.abs(n)<.85&&(this.pinchTwistUnlocked||(this.pinchTwistAccumRad+=n,Math.abs(this.pinchTwistAccumRad)>=.026&&(this.pinchTwistUnlocked=!0)),this.pinchTwistUnlocked&&Math.abs(n)>1e-4)){const h=performance.now(),l=this.lastPinchMoveTs>0?Math.max(.008,Math.min(.06,(h-this.lastPinchMoveTs)*.001)):.016;this.lastPinchMoveTs=h;const c=Math.max(-4.5,Math.min(4.5,n/l));this.orbitInertiaVelRad=this.orbitInertiaVelRad*.5+c*.5,q.getState().rotateCameraBy(n)}}}}commitCombatBeamAimAt(e,t,i){const s=this.screenToSeaWorld(e,t,!0);if(!s)return;const a=this.resolvePointerAxialHex(s,i),o=nt(a.q,a.r),r=i.modulesMap.has(o)||i.seaPowerNodes.some(h=>h.hexKey===o)||!!i.islandsMap.get(o)?.ruined,n=Math.hypot(s.x,s.z);this.lastAimCursorWorld.copy(s),this.hasAimCursorWorld=!0,r||(i.autoGyro&&i.toggleAutoGyro(),n>.65&&i.setTargetBeaconAngle(Math.atan2(s.z,s.x),n))}handleTouchStart=e=>{ee.unlock(),this.pinchSuppressClearTimer!==null&&(window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=null);const t=q.getState();if(!(t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE")&&(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Ft(t)))return;const a=this.extractBattlefieldTouches(e.touches);if(!a)return;const[o,r]=a;this.nativeMultiTouchActive=!0,this.pinchSuppressedClick=!0,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1,this.orbitInertiaVelRad=0,this.lastTouchPairSig=`${o.identifier}_${r.identifier}`,this.lastPinchDistance=Math.hypot(r.clientX-o.clientX,r.clientY-o.clientY),this.lastPinchMidX=(o.clientX+r.clientX)*.5,this.lastPinchMidY=(o.clientY+r.clientY)*.5,this.lastPinchAngle=Math.atan2(r.clientY-o.clientY,r.clientX-o.clientX),this.lastPinchMoveTs=performance.now(),this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0,t.phase==="DAY_BUILD"&&t.hoveredWaterHex&&t.setHoveredWaterHex(null)};handleTouchMove=e=>{if(e.touches.length<2)return;const t=q.getState();if(!(t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE")&&(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Ft(t)))return;const a=this.extractBattlefieldTouches(e.touches);if(!a)return;e.cancelable&&e.preventDefault();const[o,r]=a,n=`${o.identifier}_${r.identifier}`,h=Math.hypot(r.clientX-o.clientX,r.clientY-o.clientY),l=(o.clientX+r.clientX)*.5,c=(o.clientY+r.clientY)*.5,d=Math.atan2(r.clientY-o.clientY,r.clientX-o.clientX);if(this.nativeMultiTouchActive=!0,this.pinchSuppressedClick=!0,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1,n!==this.lastTouchPairSig||this.lastPinchDistance<=0){this.lastTouchPairSig=n,this.lastPinchDistance=h,this.lastPinchMidX=l,this.lastPinchMidY=c,this.lastPinchAngle=d,this.lastPinchMoveTs=performance.now(),this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0;return}this.applyMultiTouchCameraStep(h,l,c,d,t),this.lastPinchDistance=h,this.lastPinchMidX=l,this.lastPinchMidY=c,this.lastPinchAngle=d};handleTouchEnd=e=>{this.lastPinchMoveTs>0&&performance.now()-this.lastPinchMoveTs>75&&(this.orbitInertiaVelRad=0);const t=e.touches.length>=2?this.extractBattlefieldTouches(e.touches):null;if(t){const[i,s]=t;this.lastTouchPairSig=`${i.identifier}_${s.identifier}`,this.lastPinchDistance=Math.hypot(s.clientX-i.clientX,s.clientY-i.clientY),this.lastPinchMidX=(i.clientX+s.clientX)*.5,this.lastPinchMidY=(i.clientY+s.clientY)*.5,this.lastPinchAngle=Math.atan2(s.clientY-i.clientY,s.clientX-i.clientX),this.lastPinchMoveTs=performance.now();return}this.lastTouchPairSig="",this.lastPinchDistance=0,this.lastPinchMidX=0,this.lastPinchMidY=0,this.lastPinchAngle=0,this.lastPinchMoveTs=0,this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0,this.isPanningCamera=!1,e.touches.length===0&&(this.activeTouchPointers.clear(),this.nativeMultiTouchActive=!1,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1,this.pinchSuppressedClick&&(this.pinchSuppressClearTimer!==null&&window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=window.setTimeout(()=>{this.pinchSuppressClearTimer=null,this.activeTouchPointers.size===0&&!this.nativeMultiTouchActive&&(this.pinchSuppressedClick=!1)},32)))};handlePointerMove=e=>{const t=q.getState();if((t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE")&&this.isPointerDown&&!this.nativeMultiTouchActive&&this.activeTouchPointers.size<2){const r=e.clientX-this.lastSwipePointerX;if(this.lastSwipePointerX=e.clientX,Math.abs(r)>.2){const n=Math.max(320,window.innerWidth||800),h=-(r/n)*Math.PI*1.65;this.menuOrbitAngle+=h,this.menuSwipeVel=h*38}return}if(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Ft(t))return;const s=e.target;if(!this.isPointerDown&&s&&s!==this.renderer.domElement&&typeof s.closest=="function"&&s.closest('button, a, input, select, textarea, [role="dialog"]'))return;if(e.pointerType==="touch"&&this.activeTouchPointers.has(e.pointerId)){const r=this.activeTouchPointers.get(e.pointerId);if(r.x=e.clientX,r.y=e.clientY,this.nativeMultiTouchActive)return;if(this.activeTouchPointers.size>=2){const n=this.getCurrentPinchDistance(),h=this.getCurrentPinchMidpoint(),l=this.getCurrentPinchAngle();this.applyMultiTouchCameraStep(n,h.x,h.y,l,t),this.lastPinchDistance=n,this.lastPinchMidX=h.x,this.lastPinchMidY=h.y,this.lastPinchAngle=l;return}}if(this.nativeMultiTouchActive||this.pinchSuppressedClick)return;if(this.isPointerDown&&this.shouldOrbitWithPointerDrag(t)){const r=Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y);if(this.isOrbitingCamera||r>5){if(!this.isOrbitingCamera){this.isOrbitingCamera=!0,this.panSuppressedClick=!0,this.orbitLastClientX=e.clientX,t.phase==="DAY_BUILD"&&t.hoveredWaterHex&&t.setHoveredWaterHex(null);return}const n=e.clientX-this.orbitLastClientX;if(this.orbitLastClientX=e.clientX,Math.abs(n)>.15){const h=Math.max(320,window.innerWidth||800),l=-(n/h)*Math.PI*1.65;this.orbitInertiaVelRad=l*34,t.rotateCameraBy(l)}return}}if(this.isPointerDown&&this.shouldPanWithPointerDrag(t)){const r=Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y);if(this.isPanningCamera||r>7){if(!this.isPanningCamera){this.isPanningCamera=!0,this.panSuppressedClick=!0,this.panLastClientX=e.clientX,this.panLastClientY=e.clientY,t.phase==="DAY_BUILD"&&t.hoveredWaterHex&&t.setHoveredWaterHex(null);return}this.applyScreenPanDelta(this.panLastClientX,this.panLastClientY,e.clientX,e.clientY),this.panLastClientX=e.clientX,this.panLastClientY=e.clientY;return}}const a=t.phase!=="DAY_BUILD",o=this.screenToSeaWorld(e.clientX,e.clientY,a);if(o){if(t.phase==="DAY_BUILD"){if(!this.isPointerDown){const r=this.resolvePointerAxialHex(o,t),n=t.hoveredWaterHex;(!n||n.q!==r.q||n.r!==r.r)&&t.setHoveredWaterHex(r)}}else if(t.phase==="NIGHT_SIEGE"){if(e.pointerType==="touch"){if(this.isPointerDown&&this.activeTouchPointers.size<=1&&!t.combatCameraPanMode){const r=Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y);if(!this.touchCombatAimCommitted&&r>4)this.touchCombatAimCommitted=!0,this.commitCombatBeamAimAt(e.clientX,e.clientY,t);else if(this.touchCombatAimCommitted&&!t.autoGyro){const n=Math.hypot(o.x,o.z);this.lastAimCursorWorld.copy(o),this.hasAimCursorWorld=!0,n>.65&&t.setTargetBeaconAngle(Math.atan2(o.z,o.x),n)}}}else if(!t.autoGyro&&!t.combatCameraPanMode&&(e.pointerType==="mouse"||this.isPointerDown)){const r=Math.hypot(o.x,o.z);this.lastAimCursorWorld.copy(o),this.hasAimCursorWorld=!0,r>.65&&t.setTargetBeaconAngle(Math.atan2(o.z,o.x),r)}}}};handlePointerDown=e=>{ee.unlock();const t=q.getState(),i=t.phase==="MAIN_MENU"&&t.activeModal==="NONE"||t.activeModal==="SKINS"||t.activeModal==="WARDROBE";if(!i&&(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Ft(t))){this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1;return}if(e.pointerType==="touch"){if(this.pinchSuppressClearTimer!==null&&(window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=null),this.activeTouchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.nativeMultiTouchActive||this.activeTouchPointers.size>=2){if(!this.nativeMultiTouchActive){this.lastPinchDistance=this.getCurrentPinchDistance();const a=this.getCurrentPinchMidpoint();this.lastPinchMidX=a.x,this.lastPinchMidY=a.y,this.lastPinchAngle=this.getCurrentPinchAngle(),this.lastPinchMoveTs=performance.now(),this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0}this.pinchSuppressedClick=!0,this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isOrbitingCamera=!1;return}this.pinchSuppressedClick=!1,this.touchCombatAimCommitted=!1}this.isPointerDown=!0,this.pointerDownButton=e.button??0,this.pointerDownAltKey=!!e.altKey,this.pointerDownPos={x:e.clientX,y:e.clientY},this.panLastClientX=e.clientX,this.panLastClientY=e.clientY,this.orbitLastClientX=e.clientX,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1,this.lastSwipePointerX=e.clientX,this.shouldOrbitWithPointerDrag(t)&&(this.orbitInertiaVelRad=0),!i&&e.pointerType!=="touch"&&t.phase==="NIGHT_SIEGE"&&!this.shouldPanWithPointerDrag(t)&&!this.shouldOrbitWithPointerDrag(t)&&this.commitCombatBeamAimAt(e.clientX,e.clientY,t)};handlePointerCancel=e=>{e.pointerType==="touch"&&(this.activeTouchPointers.delete(e.pointerId),this.activeTouchPointers.size<2&&!this.nativeMultiTouchActive&&(this.lastPinchDistance=0,this.lastPinchMidX=0,this.lastPinchMidY=0,this.lastPinchAngle=0,this.lastPinchMoveTs=0,this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0),this.activeTouchPointers.size===0&&!this.nativeMultiTouchActive&&(this.pinchSuppressedClick=!1,this.touchCombatAimCommitted=!1)),this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1};handlePointerUp=e=>{if(e.pointerType==="touch"&&(this.activeTouchPointers.delete(e.pointerId),this.activeTouchPointers.size<2&&!this.nativeMultiTouchActive&&(this.lastPinchDistance=0,this.lastPinchMidX=0,this.lastPinchMidY=0,this.lastPinchAngle=0,this.lastPinchMoveTs=0,this.pinchTwistUnlocked=!1,this.pinchTwistAccumRad=0,this.isPanningCamera=!1),this.pinchSuppressedClick||this.nativeMultiTouchActive)){this.activeTouchPointers.size===0&&!this.nativeMultiTouchActive&&(this.pinchSuppressedClick=!1),this.touchCombatAimCommitted=!1,this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1;return}const t=this.touchCombatAimCommitted;this.touchCombatAimCommitted=!1;const i=this.isPointerDown,s=this.panSuppressedClick,a=this.pointerDownButton;if(this.isPointerDown=!1,this.isPanningCamera=!1,this.isOrbitingCamera=!1,this.panSuppressedClick=!1,!i||s||a!==0||Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>14)return;const r=q.getState();if(r.activeModal!=="NONE"||r.photoMode||r.phase!=="MAIN_MENU"&&r.phase!=="BOOT"&&Ft(r))return;const n=r.phase!=="DAY_BUILD",h=this.screenToSeaWorld(e.clientX,e.clientY,n);if(this.tryCollectSignalCapsuleAt(e.clientX,e.clientY,h,r)||!h)return;const l=this.resolvePointerAxialHex(h,r);if(r.phase==="DAY_BUILD"){const c=nt(l.q,l.r),d=r.islandPlacementsRemaining>0&&r.selectedHandIdx>=0&&r.selectedHandIdx<r.islandHand.length,v=r.islandsMap.get(c),S=r.modulesMap.has(c),u=!wa(r.save),p=!d&&r.islandPlacementsRemaining>0&&r.islandHand.length>0&&r.runMode!=="ARCHITECT_TRIALS"&&(v?!S&&!v.ruined&&(v.tier??1)<2&&!(r.save.seenTutorials??[]).includes("DIEGETIC_ISLAND_ELEVATION")&&!ec(r.save)&&Qa(r.islandsMap,r.availableSlots.length,r.wave>=4||!u):r.runMode==="CAMPAIGN"&&u&&r.availableSlots.some(g=>g.q===l.q&&g.r===l.r));p&&r.selectHandCard(0);const f=d||p,M=S||r.seaPowerNodes.some(g=>g.hexKey===c)||!!v?.ruined;f?!q.getState().placeSelectedIslandAt(l.q,l.r)&&M&&(S&&q.getState().goToOpticsPhase(),q.getState().selectPlacedModuleHex(c)):M&&(S&&r.goToOpticsPhase(),q.getState().selectPlacedModuleHex(c))}else if(r.phase==="OPTICS_SETUP"){const c=nt(l.q,l.r),d=Math.hypot(h.x,h.z);r.islandsMap.has(c)?r.placeOrMergeModuleAt(l.q,l.r):d>1.8&&(this.lastAimCursorWorld.copy(h),this.hasAimCursorWorld=!0,r.setTargetBeaconAngle(Math.atan2(h.z,h.x),d))}else if(r.phase==="NIGHT_SIEGE"&&r.heliosPrologueStage==="NONE"){const c=nt(l.q,l.r);r.modulesMap.has(c)?r.selectedPlacedHexKey!==c?r.selectPlacedModuleHex(c):this.tryCombatQuickSnapAt(c,1):r.seaPowerNodes.some(d=>d.hexKey===c)||r.islandsMap.get(c)?.ruined?r.selectPlacedModuleHex(r.selectedPlacedHexKey===c?null:c):e.pointerType==="touch"&&!t&&!r.combatCameraPanMode&&this.commitCombatBeamAimAt(e.clientX,e.clientY,r)}else r.phase==="NIGHT_SIEGE"&&e.pointerType==="touch"&&!t&&!r.combatCameraPanMode&&this.commitCombatBeamAimAt(e.clientX,e.clientY,r)};handleWheel=e=>{const t=q.getState();if(!(t.activeModal!=="NONE"||t.photoMode||t.phase!=="MAIN_MENU"&&t.phase!=="BOOT"&&Ft(t))){if(e.shiftKey){t.phase==="DAY_BUILD"?t.rotateSelectedHandCard():t.phase==="OPTICS_SETUP"&&t.selectedPlacedHexKey?t.rotateSelectedModule(e.deltaY>0?1:-1):t.phase==="NIGHT_SIEGE"&&t.selectedPlacedHexKey&&this.tryCombatQuickSnapAt(t.selectedPlacedHexKey,e.deltaY>0?1:-1);return}(t.phase==="DAY_BUILD"||t.phase==="OPTICS_SETUP"||t.phase==="NIGHT_SIEGE")&&this.zoomCameraTowardScreenPoint(e.deltaY>0?.085:-.085,e.clientX,e.clientY)}};handleKeyDown=e=>{if(xs.isSystemSuspended()||typeof document<"u"&&document.hidden)return;const t=e.target,i=t!==null&&t.tagName==="INPUT"&&t.type==="range";if(t&&!i&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;if(e.key==="F9"){xs.isDevToolsAllowed()&&(e.preventDefault(),q.getState().toggleDevPanel());return}const s=q.getState();if(e.key==="Escape"||e.code==="Escape"){if(i&&typeof t?.blur=="function"&&t.blur(),s.photoMode){e.preventDefault(),s.setPhotoMode(!1);return}if(s.activeModal!=="NONE"){s.activeModal!=="PROLOGUE"&&s.activeModal!=="CAMPAIGN_VICTORY"&&s.activeModal!=="REVIVE_PROMPT"&&s.activeModal!=="DAWN_CACHE"&&(e.preventDefault(),s.setModal("NONE"));return}if(typeof window<"u"&&window.__astreaHudPopupOpen)return;if(s.activeActBanner){e.preventDefault(),s.dismissActBanner(),(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")&&s.setModal("PAUSE");return}if(Ft(s))return;(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")&&(e.preventDefault(),s.setModal("PAUSE"));return}const a=e.code;if(s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices.length>0&&s.activeModal==="NONE"){if(Date.now()-(s.crimsonDraftOpenedAtMs??0)<480)return;a==="Digit1"&&s.crimsonDraftChoices[0]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[0]):a==="Digit2"&&s.crimsonDraftChoices[1]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[1]):a==="Digit3"&&s.crimsonDraftChoices[2]&&s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[2]);return}if(!(s.activeModal!=="NONE"||s.phase!=="MAIN_MENU"&&s.phase!=="BOOT"&&Ft(s)))if(a==="KeyR")s.phase==="DAY_BUILD"?s.rotateSelectedHandCard():s.phase==="OPTICS_SETUP"?s.rotateSelectedModule(1):s.phase==="NIGHT_SIEGE"&&this.tryCombatQuickSnapAt(s.selectedPlacedHexKey??s.snappedModuleKey);else if(a==="KeyF"&&s.phase==="NIGHT_SIEGE")this.combatBridge.requestCoherenceImpulse();else if(a==="KeyQ")s.phase==="OPTICS_SETUP"?s.rotateSelectedModule(-1):s.phase==="NIGHT_SIEGE"&&this.tryCombatQuickSnapAt(s.selectedPlacedHexKey??s.snappedModuleKey,-1);else if(a==="KeyE")s.phase==="OPTICS_SETUP"?s.rotateSelectedModule(1):s.phase==="NIGHT_SIEGE"&&this.tryCombatQuickSnapAt(s.selectedPlacedHexKey??s.snappedModuleKey,1);else if(a==="Tab"){if(s.phase==="DAY_BUILD"&&s.islandHand.length>0)e.preventDefault(),s.selectHandCard((Math.max(-1,s.selectedHandIdx)+1)%s.islandHand.length);else if((s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")&&s.modulesMap.size>0){e.preventDefault();const o=Array.from(s.modulesMap.keys()),r=s.selectedPlacedHexKey?o.indexOf(s.selectedPlacedHexKey):-1,n=o[(r+1)%o.length];s.selectPlacedModuleHex(n);const h=s.modulesMap.get(n);if(h&&(s.phase==="OPTICS_SETUP"||!s.autoGyro)){de(h.q,h.r,W);const l=Math.hypot(W.x,W.z);s.setTargetBeaconAngle(Math.atan2(W.z,W.x),l)}}}else if(a==="Equal"||a==="NumpadAdd")s.adjustCameraZoom(-.12);else if(a==="Minus"||a==="NumpadSubtract")s.adjustCameraZoom(.12);else if(a==="Digit0"||a==="Home")this.orbitInertiaVelRad=0,s.resetCameraView();else if((a==="BracketLeft"||a==="KeyZ")&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE"))ee.playRotateTick(),this.orbitInertiaVelRad=0,s.rotateCameraBy(-Math.PI/6);else if((a==="BracketRight"||a==="KeyC")&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE"))ee.playRotateTick(),this.orbitInertiaVelRad=0,s.rotateCameraBy(Math.PI/6);else if((a==="KeyW"||a==="KeyA"||a==="KeyS"||a==="KeyD"||a==="ArrowUp"||a==="ArrowDown"||a==="ArrowLeft"||a==="ArrowRight")&&(s.phase==="DAY_BUILD"||s.phase==="OPTICS_SETUP"||s.phase==="NIGHT_SIEGE")){const o=2.6*s.cameraZoom,r=a==="KeyA"||a==="ArrowLeft"?-o:a==="KeyD"||a==="ArrowRight"?o:0,n=a==="KeyW"||a==="ArrowUp"?-o:a==="KeyS"||a==="ArrowDown"?o:0;s.panCameraScreenRelative(r,n)}else a==="Digit1"?s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices[0]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[0]):s.phase==="NIGHT_SIEGE"?s.triggerActiveSkill("SOLAR_SUPERNOVA","HOTKEY"):s.phase==="DAY_BUILD"&&s.islandHand.length>=1&&s.selectHandCard(0):a==="Digit2"?s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices[1]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[1]):s.phase==="NIGHT_SIEGE"?s.triggerActiveSkill("STORM_SURGE","HOTKEY"):s.phase==="DAY_BUILD"&&s.islandHand.length>=2&&s.selectHandCard(1):a==="Digit3"?s.runMode==="CRIMSON_ECLIPSE"&&s.crimsonDraftChoices[2]?s.chooseCrimsonAscensionCard(s.crimsonDraftChoices[2]):s.phase==="NIGHT_SIEGE"?s.triggerActiveSkill("PRISM_OVERDRIVE"):s.phase==="DAY_BUILD"&&s.islandHand.length>=3&&s.selectHandCard(2):a==="Digit4"&&s.phase==="NIGHT_SIEGE"?s.triggerUltimateSkill():a==="Space"&&(s.phase==="DAY_BUILD"?(e.preventDefault(),s.islandHand.length>0?s.goToOpticsPhase():s.igniteNightSiege()):s.phase==="OPTICS_SETUP"?(e.preventDefault(),s.igniteNightSiege()):s.phase==="NIGHT_SIEGE"&&(e.preventDefault(),s.toggleAutoGyro()))};hasStructuralArchipelagoChange(e){if(e.size!==this.islandMeshes.size)return!0;for(const[t,i]of e.entries()){const s=this.islandMeshes.get(t);if(!s||this.islandRotations.get(t)!==i.rotationSteps||this.islandBiomes.get(t)!==i.biome)return!0;const a=i.tier??1;if((s.tier??1)!==a||!!s.isGreatSpire!=!!i.isGreatSpire||s.citadelId!==i.citadelId)return!0;const o=i.ruined?-.18:0;if(s.baseElevY!==o)return!0;const r=i.stackedLayers?i.stackedLayers.map(n=>`${n.biome}:${n.rotationSteps}`).join("|"):"";if((s.stackedLayersSig??"")!==r)return!0}return!1}handleResize=()=>{if(this.disposed||!this.renderer)return;this.refreshCachedCanvasRect();const e=Math.max(1,Math.round(this.container.clientWidth)),t=Math.max(1,Math.round(this.container.clientHeight));this.camera.aspect=e/t,this.syncCameraForPhase(q.getState().phase,!0),this.dprScaler?.refreshDeviceCeiling();const i=this.dprScaler?this.dprScaler.getCurrentDpr():this.renderer.getPixelRatio();e===this.lastResizeWidth&&t===this.lastResizeHeight&&Math.abs(i-this.lastResizeDpr)<.005||(this.lastResizeWidth=e,this.lastResizeHeight=t,this.lastResizeDpr=i,this.renderer.setPixelRatio(i),this.renderer.setSize(e,t),this.composer?.setSize(e,t))};bindEvents(){const e=this.renderer.domElement;e.style.touchAction="none",e.style.userSelect="none",e.style.setProperty("-webkit-user-select","none"),e.style.setProperty("-webkit-touch-callout","none"),window.addEventListener("pointermove",this.handlePointerMove),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel),e.addEventListener("touchstart",this.handleTouchStart,{passive:!0}),window.addEventListener("touchmove",this.handleTouchMove,{passive:!1}),window.addEventListener("touchend",this.handleTouchEnd,{passive:!0}),window.addEventListener("touchcancel",this.handleTouchEnd,{passive:!0}),e.addEventListener("gesturestart",this.handlePreventSafariGesture,{passive:!1}),e.addEventListener("gesturechange",this.handlePreventSafariGesture,{passive:!1}),e.addEventListener("gestureend",this.handlePreventSafariGesture,{passive:!1}),e.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("resize",this.handleResize),window.addEventListener("scroll",this.refreshCachedCanvasRect,{capture:!0,passive:!0}),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container))}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.unsubStore?.(),this.unsubSystemPause?.(),this.resizeObserver?.disconnect(),window.__projectWorldToScreen===this.projectFn&&delete window.__projectWorldToScreen,window.__getActiveEnemiesSnapshot===this.enemiesSnapshotFn&&delete window.__getActiveEnemiesSnapshot,window.__getActiveSeaEventsSnapshot===this.seaEventsSnapshotFn&&delete window.__getActiveSeaEventsSnapshot,window.__getCoherenceState===this.coherenceStateFn&&delete window.__getCoherenceState,window.__triggerCoherenceImpulse===this.coherenceTriggerFn&&delete window.__triggerCoherenceImpulse,window.__getEngineMemoryDiagnostics===this.memoryDiagFn&&delete window.__getEngineMemoryDiagnostics,window.__rotateWardrobeCamera===this.rotateWardrobeFn&&delete window.__rotateWardrobeCamera,this.unsubModelStreamingIdle?.(),this.unsubModelStreamingIdle=void 0,this.pinchSuppressClearTimer!==null&&(window.clearTimeout(this.pinchSuppressClearTimer),this.pinchSuppressClearTimer=null);const e=this.renderer?.domElement;e&&(e.removeEventListener("pointerdown",this.handlePointerDown),e.removeEventListener("contextmenu",this.handleContextMenu),e.removeEventListener("touchstart",this.handleTouchStart),e.removeEventListener("gesturestart",this.handlePreventSafariGesture),e.removeEventListener("gesturechange",this.handlePreventSafariGesture),e.removeEventListener("gestureend",this.handlePreventSafariGesture),e.removeEventListener("wheel",this.handleWheel),e.removeEventListener("webglcontextlost",this.handleWebglContextLost,!1),e.removeEventListener("webglcontextrestored",this.handleWebglContextRestored,!1),e.parentElement?.removeChild(e)),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel),window.removeEventListener("touchmove",this.handleTouchMove),window.removeEventListener("touchend",this.handleTouchEnd),window.removeEventListener("touchcancel",this.handleTouchEnd),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("resize",this.handleResize),window.removeEventListener("scroll",this.refreshCachedCanvasRect,!0),this.unsubscribeModelLoaded?.(),this.unsubscribeModelLoaded=null,this.invalidateArchipelagoStaticBatch(),this.clearAndDisposeGroup(this.menuDioramaGroup),this.menuBridgeMeshes.length=0,this.clearAndDisposeGroup(this.islandsGroup),this.islandMeshes.clear(),this.clearAndDisposeGroup(this.bridgesGroup),this.dockedBridgeMeshes.clear(),this.clearAndDisposeGroup(this.modulesGroup),this.moduleMeshes.clear(),this.orbitalMirrorMeshes.length=0,this.clearAndDisposeGroup(this.seaNodesGroup),this.seaNodeMeshes.clear(),this.clearAndDisposeGroup(this.lightGunboatsGroup),this.prismCollectorInstanced?.dispose(),this.prismCollectorGroup.clear(),this.prismCollectorGeo?.dispose(),this.prismCollectorMat?.dispose(),this.prismCollectorIds.length=0,this.clearAndDisposeGroup(this.slotRingsGroup),this.clearAndDisposeGroup(this.hoverPreviewGroup),this.clearAndDisposeGroup(this.sailboatsGroup),this.beaconRig&&this.disposeTransientObjectTree(this.beaconRig.root),this.signalCapsuleMesh&&this.disposeTransientObjectTree(this.signalCapsuleMesh),this.clearAndDisposeGroup(this.aimReticleGroup),this.clearAndDisposeGroup(this.ftueHighlightGroup),this.oceanMesh&&this.disposeTransientObjectTree(this.oceanMesh),this.skyMesh&&this.disposeTransientObjectTree(this.skyMesh),this.ambientMotesPoints&&(this.scene.remove(this.ambientMotesPoints),this.ambientMotesPoints.geometry.dispose(),this.ambientMotesMat?.dispose(),this.ambientMotesPoints=null,this.ambientMotesMat=null),this.dprScaler?.dispose(),this.dioramaBatcher?.dispose(),this.pbrLibrary?.dispose(),this.laserRenderer?.dispose(),this.enemyRenderer?this.enemyRenderer.dispose():this.arenaSubRenderers?.dispose(),this.dissolvePool?.dispose(),this.hexShield?.dispose(),this.shockwavePool?.dispose(),this.abilityVfxSuite?.dispose(),this.vfxPool?.dispose(),this.lightningPool?.dispose(),this.blackbodySmoke?.dispose(),this.shardPhysics?.dispose(),this.beaconLightConeMesh&&(this.beaconLightConeMesh.geometry.dispose(),this.beaconLightConeMesh=null),this.beaconLightConeMat?.dispose(),this.beaconLightConeMat=null,this.fireflies?.dispose(),this.seagulls?.dispose(),this.composer?.dispose(),this.envMap?.dispose(),this.renderer?.dispose(),this.renderer?.forceContextLoss()}}export{_0 as SceneManager,l0 as ShaderWarmupRig};

import{dj as rn,e3 as Xa,e4 as Nn,a1 as zn,a2 as Un,n as Lo,B as Yn,e5 as Vn,H as xt,Q as ln,bs as qn,e6 as Ms,E as Na,dk as g,dd as Oo,e7 as Xn,dh as cn,bj as sa,bl as Zn,a7 as Ss,e8 as jn,f as $n}from"./index-CWvIWNBi.js";import{at as Ta,au as Dt,av as na,S as ko,k as to,aw as ao,L as oo,ax as Eo,I as le,C as $,V as F,ay as Ua,h as Ze,g as Me,a5 as et,az as Kt,aA as Kn,aB as Qn,G as E,u as Jn,q as R,M as u,$ as $e,ar as Zt,as as Rt,J as we,X as Ft,ac as Ae,K as fe,z as Ya,a0 as mt,_ as wt,r as Ee,aC as dn,n as kt,o as dt,a6 as Sa,a7 as Qt,aD as ba,Y as Ea,ae as Pt,aa as ia,ab as ra,aE as hn,aF as un,a3 as Jt,aG as ei,e as ti,f as ai,a4 as nt,a2 as Oe,a1 as Et,af as pn,ag as mn,aH as Ho,Z as fn,Q as Wo,s as oi,i as si}from"./three-DHxApSdb.js";const xs=1/60,Ao=.05,ni=4,Do=Math.PI*2,Cs=35,_s=.22,No=.08;function so(t,e=Ao){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function ii(t){if(!Number.isFinite(t))return 0;let e=t%Do;return e>Math.PI&&(e-=Do),e<-Math.PI&&(e+=Do),e}function ns(t,e){return!Number.isFinite(t)||!Number.isFinite(e)||t<=0||e<=0?0:1-Math.exp(-t*e)}function is(t,e,o,a){const i=ns(o,a);return i===0?t:t+(e-t)*i}function vn(t,e,o,a){const i=ns(o,a);if(i===0)return t;const r=ii(e-t);return t+r*i}function ll(t,e,o,a){const i=ns(o,a);i!==0&&(t.x+=(e.x-t.x)*i,t.y+=(e.y-t.y)*i,t.z+=(e.z-t.z)*i)}class cl{fixedDt;maxFrameDt;maxSubsteps;accumulator=0;result;constructor(e=xs,o=Ao,a=ni){this.fixedDt=e>0?e:xs,this.maxFrameDt=o>0?o:Ao,this.maxSubsteps=Math.max(1,Math.floor(a)),this.result={steps:0,stepDt:this.fixedDt,alpha:0,clampedFrameDt:0}}advance(e,o=1){const a=so(e,this.maxFrameDt),i=Number.isFinite(o)&&o>0?o:0;this.accumulator+=a*i;let r=0;for(;this.accumulator>=this.fixedDt&&r<this.maxSubsteps;)this.accumulator-=this.fixedDt,r++;this.accumulator>=this.fixedDt&&(this.accumulator%=this.fixedDt);const n=Math.min(1,Math.max(0,this.accumulator/this.fixedDt));return this.result.steps=r,this.result.stepDt=this.fixedDt,this.result.alpha=n,this.result.clampedFrameDt=a,this.result}step(e,o=1){return this.advance(e,o)}getAlpha(){return Math.min(1,Math.max(0,this.accumulator/this.fixedDt))}reset(){this.accumulator=0,this.result.steps=0,this.result.alpha=0,this.result.clampedFrameDt=0}}class dl{holdRemainingSec=0;recoveryElapsedSec=0;recoveryDurationSec=0;currentTimeScale=1;enabled=!0;output={simDt:0,uiDt:0,timeScale:1,active:!1};setEnabled(e){this.enabled=e,e||this.reset()}isEnabled(){return this.enabled}isActive(){return this.holdRemainingSec>0||this.recoveryDurationSec>0&&this.recoveryElapsedSec<this.recoveryDurationSec}getTimeScale(){return this.currentTimeScale}triggerHitStop(e=Cs,o=_s){if(!this.enabled)return;const a=Number.isFinite(e)?Math.max(0,Math.min(.25,e/1e3)):Cs/1e3,i=Number.isFinite(o)?Math.max(0,Math.min(1,o)):_s;a<=0&&i<=0||a>=this.holdRemainingSec&&(this.holdRemainingSec=a,this.recoveryDurationSec=Math.max(i,this.recoveryDurationSec-this.recoveryElapsedSec),this.recoveryElapsedSec=0,this.currentTimeScale=a>0?0:No)}update(e){const o=so(e,Ao);if(!this.enabled||!this.isActive()||o===0){this.currentTimeScale=this.isActive()?this.currentTimeScale:1;const i=this.isActive()?this.currentTimeScale:1;return this.output.uiDt=o,this.output.simDt=o*i,this.output.timeScale=i,this.output.active=this.isActive(),this.output}let a=o;if(this.holdRemainingSec>0){if(a<=this.holdRemainingSec)return this.holdRemainingSec-=a,this.currentTimeScale=0,this.output.uiDt=o,this.output.simDt=0,this.output.timeScale=0,this.output.active=!0,this.output;a-=this.holdRemainingSec,this.holdRemainingSec=0}if(this.recoveryDurationSec>0&&this.recoveryElapsedSec<this.recoveryDurationSec){this.recoveryElapsedSec=Math.min(this.recoveryDurationSec,this.recoveryElapsedSec+a);const i=this.recoveryElapsedSec/this.recoveryDurationSec,r=1-(1-i)*(1-i)*(1-i);return this.currentTimeScale=No+(1-No)*r,this.recoveryElapsedSec>=this.recoveryDurationSec&&(this.recoveryDurationSec=0,this.recoveryElapsedSec=0,this.currentTimeScale=1),this.output.uiDt=o,this.output.simDt=a*this.currentTimeScale,this.output.timeScale=this.currentTimeScale,this.output.active=this.isActive(),this.output}return this.currentTimeScale=1,this.output.uiDt=o,this.output.simDt=o,this.output.timeScale=1,this.output.active=!1,this.output}scaleDt(e){return this.update(e).simDt}reset(){this.holdRemainingSec=0,this.recoveryElapsedSec=0,this.recoveryDurationSec=0,this.currentTimeScale=1,this.output.simDt=0,this.output.uiDt=0,this.output.timeScale=1,this.output.active=!1}}const rs=256,ri=8;let la=null,ca=null,oa=null;function Ha(t,e,o,a){const i=(t%o+o)%o,r=(e%o+o)%o;let n=Math.imul(i*374761393+r*668265263+a*1442695041,1274126177);n=(n^n>>>13)>>>0;let c=Math.imul(i*2246822519+r*3266489917+a*747796405,2891336453);return c=(c^c>>>15)>>>0,[(n&65535)/65535,(c&65535)/65535]}function li(t,e,o,a){const i=t*o,r=e*o,n=Math.floor(i),c=Math.floor(r),l=i-n,h=r-c,s=l*l*(3-2*l),p=h*h*(3-2*h),[m]=Ha(n,c,o,a),[v]=Ha(n+1,c,o,a),[w]=Ha(n,c+1,o,a),[d]=Ha(n+1,c+1,o,a),f=m+(v-m)*s,x=w+(d-w)*s;return f+(x-f)*p}function Ma(t,e,o,a,i){let r=0,n=.5,c=0,l=o;for(let h=0;h<a;h++)r+=n*li(t,e,l,i+h*97),c+=n,n*=.5,l*=2;return r/c}function Ja(t,e,o,a){const i=t*o,r=e*o,n=Math.floor(i),c=Math.floor(r);let l=999,h=999,s=0;for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++){const v=n+m,w=c+p,[d,f]=Ha(v,w,o,a),x=v+.12+d*.76,y=w+.12+f*.76,b=x-i,S=y-r,P=Math.hypot(b,S);P<l?(h=l,l=P,s=d):P<h&&(h=P)}return{f1:l,f2:h,cellId:s}}function Wt(t){return t<0?0:t>1?1:t}function ua(t,e,o){const a=Wt((o-t)/(e-t));return a*a*(3-2*a)}function ea(t,e){return t.wrapS=na,t.wrapT=na,t.anisotropy=ri,t.colorSpace=e?ko:to,t.minFilter=ao,t.magFilter=oo,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Ro(){const t=new Uint8Array([215,224,236,255]),e=new Uint8Array([128,128,255,255]),o=new Uint8Array([165,165,165,255]);return{map:ea(new Dt(t,1,1),!0),normalMap:ea(new Dt(e,1,1),!1),roughnessMap:ea(new Dt(o,1,1),!1)}}function ls(t,e,o,a,i,r){const n=i.getContext("2d"),c=r.getContext("2d");if(!n||!c)return;const l=n.createImageData(o,o),h=c.createImageData(o,o),s=l.data,p=h.data,m=(v,w)=>{const d=(v%o+o)%o,f=(w%o+o)%o;return t[f*o+d]};for(let v=0;v<o;v++)for(let w=0;w<o;w++){const d=v*o+w,f=d*4,x=m(w-1,v-1),y=m(w,v-1),b=m(w+1,v-1),S=m(w-1,v),P=m(w+1,v),k=m(w-1,v+1),A=m(w,v+1),C=m(w+1,v+1),O=b+2*P+C-(x+2*S+k),G=k+2*A+C-(x+2*y+b);let U=-O*a,W=G*a,L=1;const q=1/Math.hypot(U,W,L);U*=q,W*=q,L*=q,s[f]=Math.round((U*.5+.5)*255),s[f+1]=Math.round((W*.5+.5)*255),s[f+2]=Math.round((L*.5+.5)*255),s[f+3]=255;const j=Math.round(Wt(e[d])*255);p[f]=j,p[f+1]=j,p[f+2]=j,p[f+3]=255}n.putImageData(l,0,0),c.putImageData(h,0,0)}function gn(t,e,o,a,i,r,n,c,l,h){new Eo().load(t,p=>{try{const m=p.image;if(!m){p.dispose();return}const v=document.createElement("canvas");v.width=e,v.height=e;const w=v.getContext("2d"),d=r.getContext("2d");if(!w||!d){p.dispose();return}w.drawImage(m,0,0,e,e);const f=w.getImageData(0,0,e,e).data,x=d.getImageData(0,0,e,e),y=x.data,b=new Float32Array(e*e),S=new Float32Array(e*e);for(let P=0;P<e*e;P++){const k=P*4,A=f[k]/255,C=f[k+1]/255,O=f[k+2]/255,G=A*.299+C*.587+O*.114,U=y[k]/255,W=y[k+1]/255,L=y[k+2]/255,q=h+A*(1-h),j=h+C*(1-h),_=h+O*(1-h);y[k]=Math.round(Wt(U*.42+q*.58)*255),y[k+1]=Math.round(Wt(W*.42+j*.58)*255),y[k+2]=Math.round(Wt(L*.42+_*.58)*255),y[k+3]=255,b[P]=o[P]*.65+G*.35,S[P]=Wt(a[P]*.7+(1-G*.45)*.3)}d.putImageData(x,0,0),ls(b,S,e,i,n,c),l.map.needsUpdate=!0,l.normalMap.needsUpdate=!0,l.roughnessMap.needsUpdate=!0}finally{p.dispose()}},void 0,()=>{})}function no(){if(la)return la;if(typeof document>"u")return la=Ro(),la;const t=rs,e=document.createElement("canvas"),o=document.createElement("canvas"),a=document.createElement("canvas");e.width=o.width=a.width=t,e.height=o.height=a.height=t;const i=e.getContext("2d");if(!i)return la=Ro(),la;const r=i.createImageData(t,t),n=r.data,c=new Float32Array(t*t),l=new Float32Array(t*t);for(let h=0;h<t;h++){const s=h/t;for(let p=0;p<t;p++){const m=p/t,v=h*t+p,w=v*4,d=Ma(m,s,4,3,17)-.5,f=Ma(m,s,4,3,53)-.5,x=((m+d*.065)%1+1)%1,y=((s+f*.065)%1+1)%1,b=Ja(x,y,7,101),S=Ja(x,y,16,307),P=Ma(m,s,12,4,709),k=ua(0,.11,b.f2-b.f1),A=ua(0,.09,S.f2-S.f1),C=ua(.16,.03,Math.abs(b.f2-b.f1-.07)),O=.72+b.cellId*.28,G=k*(.58*O)+A*.24+P*.18+C*.06;c[v]=Wt(G);const U=k*(.72+.28*A),W=.52+U*.36+(P-.5)*.12+C*.1,L=(b.cellId-.5)*.06;n[w]=Math.round(Wt(W-.03-L*.4)*255),n[w+1]=Math.round(Wt(W+L*.2+C*.04)*255),n[w+2]=Math.round(Wt(W+.04+L*.6+C*.07)*255),n[w+3]=255,l[v]=Wt(.92-U*.24-C*.18+(P-.5)*.14)}}return i.putImageData(r,0,0),ls(c,l,t,2.85,o,a),la={map:ea(new Ta(e),!0),normalMap:ea(new Ta(o),!1),roughnessMap:ea(new Ta(a),!1)},gn("./textures/basalt-rock.jpg",t,c,l,2.85,e,o,a,la,.46),la}function xa(){if(ca)return ca;if(typeof document>"u")return ca=Ro(),ca;const t=rs,e=document.createElement("canvas"),o=document.createElement("canvas"),a=document.createElement("canvas");e.width=o.width=a.width=t,e.height=o.height=a.height=t;const i=e.getContext("2d");if(!i)return ca=Ro(),ca;const r=i.createImageData(t,t),n=r.data,c=new Float32Array(t*t),l=new Float32Array(t*t),h=8,s=4;for(let p=0;p<t;p++){const m=p/t;for(let v=0;v<t;v++){const w=v/t,d=p*t+v,f=d*4,x=(Ma(w,m,8,3,401)-.5)*.012,y=(Ma(w,m,8,3,613)-.5)*.012,b=((m+y)*h%h+h)%h,S=Math.floor(b),P=b-S,k=S%2*.5,A=(((w+x)*s+k)%s+s)%s,C=Math.floor(A),O=A-C,[G,U]=Ha(C,S,16,887),W=Ma(w,m,16,4,947),L=Ja(w,m,24,1223),q=Math.min(P,1-P),j=Math.min(O,1-O)*(h/s),_=Math.min(j,q),I=ua(.032,.085,_),Y=ua(.06,.11,_)*(1-ua(.11,.19,_)),V=(1-ua(0,.12,L.f1))*.08,T=.72+G*.18+W*.12-V,X=I*T+(1-I)*(.12+W*.08);c[d]=Wt(X);const K=I*(.78+G*.14+(W-.5)*.09+Y*.08)+(1-I)*.48,Z=(U-.5)*.04;n[f]=Math.round(Wt(K+Z+Y*.03)*255),n[f+1]=Math.round(Wt(K+Z*.4+Y*.03)*255),n[f+2]=Math.round(Wt(K-Z*.5+.02)*255),n[f+3]=255,l[d]=Wt((1-I)*.94+I*(.58-Y*.18+(W-.5)*.14+V*1.2))}}return i.putImageData(r,0,0),ls(c,l,t,3.15,o,a),ca={map:ea(new Ta(e),!0),normalMap:ea(new Ta(o),!1),roughnessMap:ea(new Ta(a),!1)},gn("./textures/beacon-stone.jpg",t,c,l,3.15,e,o,a,ca,.58),ca}function hl(){if(oa)return oa;if(typeof document>"u"){const n=new Uint8Array([56,189,248,255]);return oa=ea(new Dt(n,1,1),!0),oa}const t=rs,e=document.createElement("canvas");e.width=t,e.height=t;const o=e.getContext("2d");if(!o){const n=new Uint8Array([56,189,248,255]);return oa=ea(new Dt(n,1,1),!0),oa}const a=o.createImageData(t,t),i=a.data;for(let n=0;n<t;n++){const c=n/t;for(let l=0;l<t;l++){const h=l/t,s=(n*t+l)*4,p=(Ma(h,c,4,3,211)-.5)*.08,m=(Ma(h,c,4,3,509)-.5)*.08,v=((h+p)%1+1)%1,w=((c+m)%1+1)%1,d=Ja(v,w,6,1451),f=Ja((v+.37)%1,(w+.61)%1,10,1789),x=Math.pow(1-ua(0,.16,d.f2-d.f1),2.2),y=Math.pow(1-ua(0,.14,f.f2-f.f1),2.6),b=Wt(x*.85+y*.55+x*y*.9);i[s]=Math.round(Wt(b*b*.85+b*.18)*255),i[s+1]=Math.round(Wt(b*.88+b*b*.25)*255),i[s+2]=Math.round(Wt(b*1.08)*255),i[s+3]=255}}return o.putImageData(a,0,0),oa=ea(new Ta(e),!0),new Eo().load("./textures/water-caustics.jpg",n=>{try{const c=n.image;if(!c)return;o.drawImage(c,0,0,t,t),oa&&(oa.needsUpdate=!0)}finally{n.dispose()}},void 0,()=>{}),oa}function wn(){return{uWindTime:{value:0},uWindGust:{value:.18},uWindDir:{value:new F(.82,.57).normalize()}}}function io(t,e,o={}){const a=o.anchorY??.05,i=Math.max(a+.05,o.fullSwayY??1.25),r=o.amplitude??.16,n=o.frequency??2.35,c=o.flutter??.028,l=`agy_wind_v1_${a.toFixed(2)}_${i.toFixed(2)}_${r.toFixed(3)}_${n.toFixed(2)}_${c.toFixed(3)}`,h=t.customProgramCacheKey.bind(t);t.customProgramCacheKey=()=>`${h()}|${l}`;const s=t.onBeforeCompile.bind(t);return t.onBeforeCompile=(p,m)=>{s(p,m),p.uniforms.uWindTime=e.uWindTime,p.uniforms.uWindGust=e.uWindGust,p.uniforms.uWindDir=e.uWindDir,p.vertexShader=p.vertexShader.replace("#include <common>",`
      #include <common>
      uniform float uWindTime;
      uniform float uWindGust;
      uniform vec2 uWindDir;
      attribute float aWindPhase;
      `),p.vertexShader=p.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      {
        float windMask = smoothstep(${a.toFixed(4)}, ${i.toFixed(4)}, transformed.y);
        windMask = windMask * windMask;

        vec3 instanceOrigin = modelMatrix[3].xyz;
        #ifdef USE_INSTANCING
          instanceOrigin += instanceMatrix[3].xyz;
        #endif

        float spatialPhase = dot(instanceOrigin.xz, vec2(0.73, 0.59)) + aWindPhase * 6.2831853;
        float gustStrength = clamp(uWindGust, 0.0, 1.5);
        float primaryWave = sin(uWindTime * ${n.toFixed(4)} + spatialPhase);
        float secondaryWave = cos(uWindTime * ${(n*1.63).toFixed(4)} + spatialPhase * 1.37) * 0.42;
        float stormLean = gustStrength * gustStrength * 0.58;

        float swayAmount = (primaryWave * (0.35 + 0.65 * gustStrength) + secondaryWave * gustStrength + stormLean) * ${r.toFixed(4)} * windMask;
        float flutterWave = sin(uWindTime * ${(n*4.1).toFixed(4)} + transformed.x * 9.0 + transformed.z * 9.0 + spatialPhase) * ${c.toFixed(4)} * (0.3 + 0.7 * gustStrength) * windMask;

        float dirLenSq = dot(uWindDir, uWindDir);
        vec2 dirNorm = dirLenSq > 1e-8 ? uWindDir * inversesqrt(dirLenSq) : vec2(1.0, 0.0);
        vec2 perpDir = vec2(-dirNorm.y, dirNorm.x);

        transformed.x += dirNorm.x * swayAmount + perpDir.x * flutterWave;
        transformed.z += dirNorm.y * swayAmount + perpDir.y * flutterWave;
        // Subtle arc-preserving vertical dip when heavily bent by storm gusts
        transformed.y -= abs(swayAmount) * 0.16 * windMask;
      }
      `)},t.needsUpdate=!0,t}function Ga(t,e={}){const o=e.waterlineMinY??0,a=Math.max(o+.02,e.waterlineMaxY??.35),i=e.wetAlbedoScale??.48,r=e.wetRoughnessScale??.28,n=`agy_wetline_v1_${o.toFixed(2)}_${a.toFixed(2)}_${i.toFixed(2)}_${r.toFixed(2)}`,c=t.customProgramCacheKey.bind(t);t.customProgramCacheKey=()=>`${c()}|${n}`;const l=t.onBeforeCompile.bind(t);return t.onBeforeCompile=(h,s)=>{l(h,s),h.vertexShader=h.vertexShader.replace("#include <common>",`
      #include <common>
      varying float vAgyWorldY;
      `),h.vertexShader=h.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      {
        vec4 agyLocalPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          agyLocalPos = instanceMatrix * agyLocalPos;
        #endif
        vec4 agyWp = modelMatrix * agyLocalPos;
        vAgyWorldY = agyWp.y;
      }
      `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`
      #include <common>
      varying float vAgyWorldY;
      `),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      {
        float agyWetness = 1.0 - smoothstep(${o.toFixed(4)}, ${a.toFixed(4)}, vAgyWorldY);
        diffuseColor.rgb *= mix(1.0, ${i.toFixed(4)}, agyWetness);
      }
      `),h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      {
        float agyWetRough = 1.0 - smoothstep(${o.toFixed(4)}, ${a.toFixed(4)}, vAgyWorldY);
        roughnessFactor = clamp(roughnessFactor * mix(1.0, ${r.toFixed(4)}, agyWetRough), 0.08, 1.0);
      }
      `),h.fragmentShader=h.fragmentShader.replace("#include <dithering_fragment>",`
      gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(8.5));
      #include <dithering_fragment>
      `)},t.needsUpdate=!0,t}function ul(t,e="#fb7185",o=2.6,a=1.35){const i={uRimColor:{value:new $(e)},uRimPower:{value:o},uRimIntensity:{value:a},uHitFlash:{value:0}},r=t.customProgramCacheKey.bind(t);t.customProgramCacheKey=()=>`${r()}|agy_enemy_fresnel_rim_v1`;const n=t.onBeforeCompile.bind(t);return t.onBeforeCompile=(c,l)=>{n(c,l),c.uniforms.uRimColor=i.uRimColor,c.uniforms.uRimPower=i.uRimPower,c.uniforms.uRimIntensity=i.uRimIntensity,c.uniforms.uHitFlash=i.uHitFlash,c.fragmentShader=c.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uRimColor;
      uniform float uRimPower;
      uniform float uRimIntensity;
      uniform float uHitFlash;
      `),c.fragmentShader=c.fragmentShader.replace("#include <dithering_fragment>",`
      {
        float agyVLenSq = dot(vViewPosition, vViewPosition);
        vec3 agyV = agyVLenSq > 1e-8 ? vViewPosition * inversesqrt(agyVLenSq) : vec3(0.0, 0.0, 1.0);
        float agyNLenSq = dot(normal, normal);
        vec3 agyN = agyNLenSq > 1e-8 ? normal * inversesqrt(agyNLenSq) : vec3(0.0, 1.0, 0.0);
        float agyNdotV = clamp(abs(dot(agyN, agyV)), 0.0, 1.0);
        float agyRim = pow(max(1.0 - agyNdotV, 0.0001), max(uRimPower, 0.1)) * uRimIntensity;
        gl_FragColor.rgb += uRimColor * agyRim;
        // 70ms warm-white tactical Hit-Flash impulse
        vec3 flashRgb = vec3(2.25, 2.12, 1.85);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, flashRgb, clamp(uHitFlash, 0.0, 1.0) * 0.86);
        gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(8.5));
      }
      #include <dithering_fragment>
      `)},t.needsUpdate=!0,{material:t,uniforms:i}}const ci=256;let Za=null,uo=null;function Ht(t){return t<0?0:t>1?1:t}function $a(t,e,o,a){const i=(t%o+o)%o,r=(e%o+o)%o;let n=Math.imul(i*374761393+r*668265263+a*1442695041,1274126177);return n=(n^n>>>13)>>>0,(n&65535)/65535}function $o(t,e,o,a){const i=t*o,r=e*o,n=Math.floor(i),c=Math.floor(r),l=i-n,h=r-c,s=l*l*(3-2*l),p=h*h*(3-2*h),m=$a(n,c,o,a),v=$a(n+1,c,o,a),w=$a(n,c+1,o,a),d=$a(n+1,c+1,o,a);return m+(v-m)*s+(w-m)*p+(m-v-w+d)*s*p}function Ko(t,e,o,a,i){let r=0,n=.5,c=0,l=o;for(let h=0;h<a;h++)r+=n*$o(t,e,l,i+h*71),c+=n,n*=.5,l*=2;return r/c}function za(t,e){return t.wrapS=na,t.wrapT=na,t.anisotropy=8,t.colorSpace=e?ko:to,t.minFilter=ao,t.magFilter=oo,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Qo(t,e,o,a,i,r){const n=(c,l)=>{const h=(c%o+o)%o,s=(l%o+o)%o;return t[s*o+h]};for(let c=0;c<o;c++)for(let l=0;l<o;l++){const h=c*o+l,s=h*4,p=n(l-1,c-1),m=n(l,c-1),v=n(l+1,c-1),w=n(l-1,c),d=n(l+1,c),f=n(l-1,c+1),x=n(l,c+1),y=n(l+1,c+1),b=(v+2*d+y-(p+2*w+f))*a,S=(f+2*x+y-(p+2*m+v))*a,P=1/Math.hypot(b,S,1);i[s]=Math.round((-b*P*.5+.5)*255),i[s+1]=Math.round((-S*P*.5+.5)*255),i[s+2]=Math.round((P*.5+.5)*255),i[s+3]=255;const k=Math.round(Ht(e[h])*255);r[s]=k,r[s+1]=k,r[s+2]=k,r[s+3]=255}}function di(){if(Za)return Za;const t=ci,e=new Float32Array(t*t),o=new Float32Array(t*t),a=new Uint8Array(t*t*4),i=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4),n=6;for(let s=0;s<t;s++){const p=s/t;for(let m=0;m<t;m++){const v=m/t,w=s*t+m,d=w*4,f=v*n,x=Math.floor(f),y=f-x,b=Math.min(y,1-y),S=Ht(b/.065),P=$a(x,2,n,313),k=Ko(v,p,6,3,419),A=.5+.5*Math.sin((p*22+k*4.2+P*3)*Math.PI),C=Ko(v*2,p,24,3,521),O=S*(.64+A*.18+C*.18);e[w]=Ht(O);const G=(.48+.36*S)*(.86+.24*P)+(A-.5)*.08;a[d]=Math.round(Ht(G*1.12)*255),a[d+1]=Math.round(Ht(G*.88)*255),a[d+2]=Math.round(Ht(G*.68)*255),a[d+3]=255,o[w]=Ht((1-S)*.82+S*(.24+C*.18))}}Qo(e,o,t,2.35,i,r);const c=new Dt(a,t,t,Kt),l=new Dt(i,t,t,Kt),h=new Dt(r,t,t,Kt);return Za={map:za(c,!0),normalMap:za(l,!1),roughnessMap:za(h,!1)},typeof document<"u"&&new Eo().load("./textures/wet_timber_albedo.jpg",p=>{try{const m=p.image;if(!m||!Za)return;const v=document.createElement("canvas");v.width=t,v.height=t;const w=v.getContext("2d");if(!w)return;w.drawImage(m,0,0,t,t);const d=w.getImageData(0,0,t,t).data,f=new Float32Array(t*t),x=new Float32Array(t*t);for(let y=0;y<t*t;y++){const b=y*4,S=d[b]/255,P=d[b+1]/255,k=d[b+2]/255,A=S*.299+P*.587+k*.114,C=a[b]/255,O=a[b+1]/255,G=a[b+2]/255;a[b]=Math.round(Ht(C*.35+(.28+S*.72)*.65)*255),a[b+1]=Math.round(Ht(O*.35+(.26+P*.74)*.65)*255),a[b+2]=Math.round(Ht(G*.35+(.24+k*.76)*.65)*255),f[y]=Ht(e[y]*.62+A*.38),x[y]=Ht(o[y]*.68+(1-A*.55)*.32)}Qo(f,x,t,2.45,i,r),c.needsUpdate=!0,l.needsUpdate=!0,h.needsUpdate=!0}finally{p.dispose()}},void 0,()=>{}),Za}function yn(){if(uo)return uo;const t=128,e=new Float32Array(t*t),o=new Float32Array(t*t),a=new Uint8Array(t*t*4),i=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4);for(let n=0;n<t;n++){const c=n/t;for(let l=0;l<t;l++){const h=l/t,s=n*t+l,p=s*4,m=$o(h,c*4,32,733)*.55+$o(h*2,c*8,64,811)*.45,v=Ko(h,c,6,3,907),w=Ht((.44-v)*3.1);e[s]=Ht(.55+(m-.5)*.18+(v-.5)*.32-w*.18);const d=.96-w*.42,f=.88-w*.14,x=.68+w*.08;a[p]=Math.round(Ht(d)*255),a[p+1]=Math.round(Ht(f)*255),a[p+2]=Math.round(Ht(x)*255),a[p+3]=255,o[s]=Ht(.2+(m-.5)*.08+w*.42)}}return Qo(e,o,t,1.55,i,r),uo={map:za(new Dt(a,t,t,Kt),!0),normalMap:za(new Dt(i,t,t,Kt),!1),roughnessMap:za(new Dt(r,t,t,Kt),!1)},uo}function Da(t={}){const e=t.variant??"BASALT",o=e==="LIMESTONE"?xa():no(),a=t.normalScale??(e==="LIMESTONE"?.85:.95),i=new le({color:new $(t.colorHex??(e==="LIMESTONE"?"#cbd5e1":"#243449")),map:o.map,normalMap:o.normalMap,normalScale:new F(a,a),roughnessMap:o.roughnessMap,roughness:.86,metalness:.02,envMap:t.envMap??null,envMapIntensity:.55});return t.enableWaterlineWetness!==!1&&Ga(i,t),i}function Fa(t={}){const e=di(),o=t.normalScale??.88;return new Ua({color:new $(t.colorHex??"#6b442a"),map:e.map,normalMap:e.normalMap,normalScale:new F(o,o),roughnessMap:e.roughnessMap,roughness:t.roughness??.28,metalness:.04,clearcoat:t.clearcoat??.72,clearcoatRoughness:t.clearcoatRoughness??.18,envMap:t.envMap??null,envMapIntensity:1.15})}function _t(t={}){const e=yn(),o=t.variant??"BRASS",a=o==="BRONZE"?"#9a5b2d":o==="GILDED_GOLD"?"#fbbf24":o==="VERDIGRIS"?"#4d8b86":"#d4943a";return new le({color:new $(t.colorHex??a),map:e.map,normalMap:e.normalMap,normalScale:new F(.45,.45),roughnessMap:e.roughnessMap,metalness:.8,roughness:.44,emissive:new $(t.emissiveHex??"#000000"),emissiveIntensity:t.emissiveIntensity??0,envMap:t.envMap??null,envMapIntensity:.9})}function bn(t={}){const e=t.tintHex??"#e0f2fe",o=t.quality??"HIGH";if(!rn[o].enableTransmissionGlass){const r=new le({color:new $(e),roughness:.08,metalness:.16,envMap:t.envMap??null,envMapIntensity:1.85,transparent:!0,opacity:.78,depthWrite:!1}),n=new $(e),c=r.customProgramCacheKey.bind(r);return r.customProgramCacheKey=()=>`${c()}|agy_fast_fresnel_crystal_v1`,r.onBeforeCompile=l=>{l.uniforms.uCrystalTint={value:n},l.fragmentShader=l.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uCrystalTint;
        `),l.fragmentShader=l.fragmentShader.replace("#include <dithering_fragment>",`
        {
          float cVLenSq = dot(vViewPosition, vViewPosition);
          vec3 cView = cVLenSq > 1e-8 ? vViewPosition * inversesqrt(cVLenSq) : vec3(0.0, 0.0, 1.0);
          float cNLenSq = dot(normal, normal);
          vec3 cNorm = cNLenSq > 1e-8 ? normal * inversesqrt(cNLenSq) : vec3(0.0, 1.0, 0.0);
          float cNdotV = clamp(abs(dot(cNorm, cView)), 0.0, 1.0);
          float cFresnel = pow(max(1.0 - cNdotV, 0.0001), 2.8);
          // Fake jewel iridescence & internal caustic glint for mobile BALANCED preset
          vec3 prismEdge = vec3(
            0.55 + 0.45 * sin(cNdotV * 9.0 + 0.2),
            0.62 + 0.38 * sin(cNdotV * 9.0 + 2.1),
            0.70 + 0.30 * sin(cNdotV * 9.0 + 4.2)
          );
          gl_FragColor.rgb += mix(uCrystalTint, prismEdge, 0.55) * cFresnel * 1.15;
          gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(8.5));
          gl_FragColor.a = clamp(0.46 + cFresnel * 0.52, 0.0, 0.96);
        }
        #include <dithering_fragment>
        `)},r.needsUpdate=!0,r}const a=new Ua({color:new $(e),transmission:t.transmission??.93,ior:t.ior??1.62,thickness:t.thickness??1.35,iridescence:t.iridescence??.85,iridescenceIOR:1.38,roughness:Xa.roughness,metalness:Xa.metalness,clearcoat:Xa.clearcoat,clearcoatRoughness:Xa.clearcoatRoughness,envMap:t.envMap??null,envMapIntensity:Xa.envMapIntensity}),i=a.customProgramCacheKey.bind(a);return a.customProgramCacheKey=()=>`${i()}|agy_phys_clamp_v1`,a.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`
      gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(8.5));
      #include <dithering_fragment>
      `)},a.needsUpdate=!0,a}function Xt(t={}){const e=new $(t.colorHex??"#38bdf8"),o=t.hdrIntensity??1.58;return new le({color:e.clone().lerp(new $("#ffffff"),.42),emissive:e,emissiveIntensity:o,roughness:.14,metalness:.08,toneMapped:!0})}function ka(t={}){const e=t.baseColorHex??"#15803d",o=t.crownHighlightHex??"#86efac",a=t.underShadowScale??.58,i=t.crownMinY??-.18,r=Math.max(i+.05,t.crownMaxY??.24),n=new le({color:new $(e),roughness:t.roughness??.68,metalness:.02,flatShading:!1,envMap:t.envMap??null,envMapIntensity:.48}),c=new $(o),l=`agy_canopy_v2_${o}_${a.toFixed(2)}_${i.toFixed(2)}_${r.toFixed(2)}`,h=n.customProgramCacheKey.bind(n);n.customProgramCacheKey=()=>`${h()}|${l}`;const s=n.onBeforeCompile.bind(n);return n.onBeforeCompile=(p,m)=>{s(p,m),p.uniforms.uCanopyHighlight={value:c},p.vertexShader=p.vertexShader.replace("#include <common>",`
      #include <common>
      varying float vAgyCanopyH;
      varying float vAgyUpNorm;
      `),p.vertexShader=p.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      float vAgyLocalNUp = clamp(objectNormal.y * 0.5 + 0.5, 0.0, 1.0);
      `),p.vertexShader=p.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vAgyCanopyH = smoothstep(${i.toFixed(4)}, ${r.toFixed(4)}, transformed.y);
      vAgyUpNorm = vAgyLocalNUp;
      `),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uCanopyHighlight;
      varying float vAgyCanopyH;
      varying float vAgyUpNorm;
      `),p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      {
        float crownSun = clamp(vAgyCanopyH * 0.62 + pow(vAgyUpNorm, 1.45) * 0.58, 0.0, 1.0);
        float underAo = mix(${a.toFixed(4)}, 1.0, smoothstep(0.08, 0.72, crownSun));
        diffuseColor.rgb *= underAo;
        diffuseColor.rgb = mix(diffuseColor.rgb, uCanopyHighlight, pow(crownSun, 2.2) * 0.36);
      }
      `),p.fragmentShader=p.fragmentShader.replace("#include <dithering_fragment>",`
      gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(8.5));
      #include <dithering_fragment>
      `)},t.windUniforms?io(n,t.windUniforms,t.windOptions):n.needsUpdate=!0,n}function As(t={}){const e=new $(t.rootColorHex??"#1e1b4b"),o=new $(t.midColorHex??"#0284c7"),a=new $(t.tipColorHex??"#2dd4bf"),i=t.minY??0,r=Math.max(i+.05,t.maxY??1),n=t.quality??"HIGH",c=rn[n].enableTransmissionGlass?new Ua({color:new $("#ffffff"),transmission:.82,ior:1.58,thickness:1.15,iridescence:.72,iridescenceIOR:1.36,roughness:.08,metalness:.04,clearcoat:.9,clearcoatRoughness:.08,envMap:t.envMap??null,envMapIntensity:1.65}):new le({color:new $("#ffffff"),roughness:.09,metalness:.14,envMap:t.envMap??null,envMapIntensity:1.75,transparent:!0,opacity:.86,depthWrite:!1}),l=`agy_grad_quartz_v1_${n}_${i.toFixed(2)}_${r.toFixed(2)}`,h=c.customProgramCacheKey.bind(c);return c.customProgramCacheKey=()=>`${h()}|${l}`,c.onBeforeCompile=s=>{s.uniforms.uQuartzRoot={value:e},s.uniforms.uQuartzMid={value:o},s.uniforms.uQuartzTip={value:a},s.vertexShader=s.vertexShader.replace("#include <common>",`
      #include <common>
      varying float vQuartzH01;
      `),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vQuartzH01 = clamp((transformed.y - ${i.toFixed(4)}) / ${(r-i).toFixed(4)}, 0.0, 1.0);
      `),s.fragmentShader=s.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uQuartzRoot;
      uniform vec3 uQuartzMid;
      uniform vec3 uQuartzTip;
      varying float vQuartzH01;
      `),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      {
        vec3 qGrad = vQuartzH01 < 0.52
          ? mix(uQuartzRoot, uQuartzMid, smoothstep(0.0, 0.52, vQuartzH01))
          : mix(uQuartzMid, uQuartzTip, smoothstep(0.52, 1.0, vQuartzH01));
        diffuseColor.rgb *= qGrad;
      }
      `),s.fragmentShader=s.fragmentShader.replace("#include <dithering_fragment>",`
      {
        float qVLenSq = dot(vViewPosition, vViewPosition);
        vec3 qView = qVLenSq > 1e-8 ? vViewPosition * inversesqrt(qVLenSq) : vec3(0.0, 0.0, 1.0);
        float qNLenSq = dot(normal, normal);
        vec3 qNorm = qNLenSq > 1e-8 ? normal * inversesqrt(qNLenSq) : vec3(0.0, 1.0, 0.0);
        float qNdotV = clamp(abs(dot(qNorm, qView)), 0.0, 1.0);
        float qFresnel = pow(max(1.0 - qNdotV, 0.0001), 2.6);
        float tipGlow = smoothstep(0.35, 1.0, vQuartzH01);
        gl_FragColor.rgb += mix(uQuartzMid, uQuartzTip, tipGlow) * (tipGlow * 0.48 + qFresnel * 0.72);
        gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(8.5));
      }
      #include <dithering_fragment>
      `)},c.needsUpdate=!0,c}function hi(t={}){const e=yn();return new le({color:new $(t.colorHex??"#2b7c74"),map:e.map,normalMap:e.normalMap,normalScale:new F(.62,.62),roughnessMap:e.roughnessMap,metalness:.62,roughness:.36,envMap:t.envMap??null,envMapIntensity:1.15})}function ui(t,e={}){return new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uTime:t.uWindTime,uCoreCol:{value:new $(e.coreColorHex??"#fef08a")},uOuterCol:{value:new $(e.outerColorHex??"#f97316")},uPhase:{value:e.phaseOffset??0}},vertexShader:`
      uniform float uTime;
      uniform float uPhase;
      varying float vFlameH;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      vec3 safeNorm3(vec3 v) {
        float lSq = dot(v, v);
        return lSq > 1e-8 ? v * inversesqrt(lSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vFlameH = clamp(uv.y, 0.0, 1.0);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float phase = uPhase + wp.x * 1.9 + wp.z * 2.7;
        float sway = sin(uTime * 7.4 + phase + vFlameH * 4.5) * 0.045 * vFlameH * vFlameH;
        float swayZ = cos(uTime * 6.1 + phase * 1.7 + vFlameH * 3.8) * 0.038 * vFlameH * vFlameH;
        float stretch = 0.14 * sin(uTime * 9.8 + phase * 2.3);
        wp.x += sway;
        wp.z += swayZ;
        wp.y += stretch * vFlameH * 0.28;

        vec4 mvPos = viewMatrix * wp;
        vNormalV = safeNorm3(normalMatrix * normal);
        vViewDir = safeNorm3(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uCoreCol;
      uniform vec3 uOuterCol;
      uniform float uPhase;
      varying float vFlameH;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      void main() {
        float ndotv = clamp(abs(dot(vNormalV, vViewDir)), 0.0, 1.0);
        float radial = pow(max(ndotv, 0.0001), 1.35);
        float baseFade = smoothstep(0.0, 0.16, vFlameH);
        float tipFade = pow(max(1.0 - vFlameH, 0.0001), 1.45);
        float flicker = 0.84 + 0.16 * sin(uTime * 13.0 + uPhase - vFlameH * 6.0);
        float intensity = radial * baseFade * tipFade * flicker;
        vec3 col = mix(uOuterCol, uCoreCol, clamp(radial * (1.0 - vFlameH * 0.55), 0.0, 1.0)) * (1.85 * flicker);
        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(8.5)), clamp(intensity * 0.92, 0.0, 1.0));
      }
    `})}class pl{windUniforms=wn();quality;envMap;windAngleRad=.6;cache=new Map;constructor(e="HIGH",o=null){this.quality=e,this.envMap=o}getQualityPreset(){return this.quality}setEnvMap(e){this.envMap=e;for(const o of this.cache.values())o instanceof le&&(o.envMap=e,o.needsUpdate=!0)}setQualityPreset(e){this.quality!==e&&(this.quality=e)}updateWind(e,o,a,i=.6){this.windUniforms.uWindTime.value=o,this.windUniforms.uWindGust.value=is(this.windUniforms.uWindGust.value,Math.max(0,Math.min(1.4,a)),3.2,e),this.windAngleRad=vn(this.windAngleRad,i,1.8,e),this.windUniforms.uWindDir.value.set(Math.cos(this.windAngleRad),Math.sin(this.windAngleRad))}getWeatheredRock(e="BASALT",o,a=!0){const i=o??(e==="LIMESTONE"?"#cbd5e1":"#243449"),r=`rock:${e}:${i}:${a?1:0}`,n=this.cache.get(r);if(n instanceof le)return n;const c=Da({variant:e,colorHex:i,enableWaterlineWetness:a,envMap:this.envMap});return this.cache.set(r,c),c}getWetTimber(e="#6b442a"){const o=`timber:${e}`,a=this.cache.get(o);if(a instanceof Ua)return a;const i=Fa({colorHex:e,envMap:this.envMap});return this.cache.set(o,i),i}getMaritimeBrass(e="BRASS",o,a,i=0){const r=`brass:${e}:${o??"default"}:${a??"none"}:${i.toFixed(2)}`,n=this.cache.get(r);if(n instanceof le)return n;const c=_t({variant:e,colorHex:o,emissiveHex:a,emissiveIntensity:i,envMap:this.envMap});return this.cache.set(r,c),c}getOpticalCrystal(e="#e0f2fe"){const o=`crystal:${this.quality}:${e}`,a=this.cache.get(o);if(a instanceof Ua||a instanceof le)return a;const i=bn({tintHex:e,quality:this.quality,envMap:this.envMap});return this.cache.set(o,i),i}getEtherCore(e="#38bdf8",o=1.58){const a=`ethercore:${e}:${o.toFixed(2)}`,i=this.cache.get(a);if(i instanceof le)return i;const r=Xt({colorHex:e,hdrIntensity:o});return this.cache.set(a,r),r}getWindFoliageMaterial(e="#15803d",o){const a=`foliage:${e}:${o?.amplitude??.16}`,i=this.cache.get(a);if(i instanceof le)return i;const r=ka({baseColorHex:e,crownHighlightHex:"#fef08a",crownMinY:o?.anchorY??.05,crownMaxY:o?.fullSwayY??1.25,envMap:this.envMap,windUniforms:this.windUniforms,windOptions:o});return this.cache.set(a,r),r}getWindBannerMaterial(e="#fbbf24",o="#b45309"){const a=`banner:${e}:${o}`,i=this.cache.get(a);if(i instanceof le)return i;const r=new le({color:new $(e),emissive:new $(o),emissiveIntensity:.24,roughness:.52,metalness:.05,side:Me,envMap:this.envMap,envMapIntensity:.5});return io(r,this.windUniforms,{anchorY:0,fullSwayY:.65,amplitude:.22,frequency:3.4,flutter:.055}),this.cache.set(a,r),r}getWarmupMaterials(){return[this.getWeatheredRock("BASALT","#243449",!0),this.getWeatheredRock("LIMESTONE","#cbd5e1",!0),this.getWetTimber("#6b442a"),this.getMaritimeBrass("BRASS"),this.getOpticalCrystal("#38bdf8"),this.getEtherCore("#38bdf8",2.2),this.getWindFoliageMaterial("#15803d"),this.getWindBannerMaterial("#fbbf24")]}dispose(){for(const e of this.cache.values())e.dispose();this.cache.clear()}}const pi={beacon_classic:"./models/beacon_classic.glb?v=pbr5",island_amber_village:"./models/island_amber_village.glb?v=obs1",island_crystal_reef:"./models/island_crystal_reef.glb?v=obs1",island_wind_cliff:"./models/island_wind_cliff.glb?v=obs1",island_runic_plateau:"./models/island_runic_plateau.glb?v=obs1",island_emerald_grove:"./models/island_emerald_grove.glb?v=obs1",prism_splitter:"./models/prism_splitter.glb?v=pbr4",prism_thermal:"./models/prism_thermal.glb?v=pbr4",prism_cryo:"./models/prism_cryo.glb?v=pbr4",prism_singularity:"./models/prism_singularity.glb?v=pbr4",prism_arc_tesla:"./models/prism_arc_tesla.glb?v=pbr4",prism_aegis_resonator:"./models/prism_aegis_resonator.glb?v=pbr4",prism_photon_bulwark:"./models/prism_photon_bulwark.glb?v=pbr4",spire_great_crown:"./models/spire_great_crown.glb?v=pbr4",bridge_docked_arch:"./models/bridge_docked_arch.glb?v=pbr5",sea_aether_geyser:"./models/sea_aether_geyser.glb?v=pbr4",sea_eclipse_totem:"./models/sea_eclipse_totem.glb?v=pbr4",enemy_shard_ray:"./models/enemy_shard_ray.glb?v=pbr4",enemy_void_minnow:"./models/enemy_void_minnow.glb?v=pbr4",enemy_obsidian_crab:"./models/enemy_obsidian_crab.glb?v=pbr4",enemy_phantom_nautilus:"./models/enemy_phantom_nautilus.glb?v=pbr4",enemy_abyssal_siphon:"./models/enemy_abyssal_siphon.glb?v=pbr4",enemy_tide_siren:"./models/enemy_tide_siren.glb?v=pbr4",enemy_prism_jellyfish:"./models/enemy_prism_jellyfish.glb?v=pbr4",enemy_glacial_narwhal:"./models/enemy_glacial_narwhal.glb?v=pbr4",enemy_voltaic_eel:"./models/enemy_voltaic_eel.glb?v=pbr4",enemy_barnacle_dreadnought:"./models/enemy_barnacle_dreadnought.glb?v=pbr4",boss_eclipse_leviathan:"./models/boss_eclipse_leviathan.glb?v=pbr4",boss_arch_siren:"./models/boss_arch_siren.glb?v=pbr4",boss_solar_archon:"./models/boss_solar_archon.glb?v=pbr4",ship_survivor_brig:"./models/ship_survivor_brig.glb?v=pbr4",ship_tiny_sailboat:"./models/ship_tiny_sailboat.glb?v=pbr4",prop_signal_capsule:"./models/prop_signal_capsule.glb?v=pbr4",ruin_sunken_arch:"./models/ruin_sunken_arch.glb?v=pbr4",ruin_ancient_pillar:"./models/ruin_ancient_pillar.glb?v=pbr4",beacon_golden_astrolabe:"./models/beacon_golden_astrolabe.glb?v=pbr5",beacon_cyber_neon:"./models/beacon_cyber_neon.glb?v=pbr5",beacon_emerald_monolith:"./models/beacon_emerald_monolith.glb?v=pbr5",beacon_volcanic_obsidian:"./models/beacon_volcanic_obsidian.glb?v=pbr5",beacon_eternity_prism:"./models/beacon_eternity_prism.glb?v=pbr5",beacon_storm_petrel:"./models/beacon_storm_petrel.glb?v=pbr5",beacon_eternal_sun_crown:"./models/beacon_eternal_sun_crown.glb?v=pbr5",landmark_frostfang_iceberg:"./models/landmark_frostfang_iceberg.glb?v=pbr5",landmark_caldera_vent:"./models/landmark_caldera_vent.glb?v=pbr5",ruin_broken_aqueduct:"./models/ruin_broken_aqueduct.glb?v=pbr5",ruin_distant_watchtower:"./models/ruin_distant_watchtower.glb?v=pbr5",ruin_sea_stack_islet:"./models/ruin_sea_stack_islet.glb?v=pbr5",ruin_shattered_lighthouse:"./models/ruin_shattered_lighthouse.glb?v=pbr5",harbor_sanctum_pier:"./models/harbor_sanctum_pier.glb?v=pbr5",prop_tesla_buoy:"./models/prop_tesla_buoy.glb?v=pbr5",boss_maelstrom_anchor:"./models/boss_maelstrom_anchor.glb?v=pbr5",proj_spectral_fireship:"./models/proj_spectral_fireship.glb?v=pbr5",proj_abyssal_torpedo:"./models/proj_abyssal_torpedo.glb?v=pbr5",proj_boss_meteor:"./models/proj_boss_meteor.glb?v=pbr5",wonder_counter_mirror:"./models/wonder_counter_mirror.glb?v=pbr5",wonder_architect_caravan:"./models/wonder_architect_caravan.glb?v=pbr5",wonder_resonance_bridge:"./models/wonder_resonance_bridge.glb?v=pbr8",wonder_keeper_heritage:"./models/wonder_keeper_heritage.glb?v=pbr8",wonder_gyro_drive:"./models/wonder_gyro_drive.glb?v=pbr8",wonder_supernova_prism:"./models/wonder_supernova_prism.glb?v=pbr8",portal_storm_reef_rim:"./models/portal_storm_reef_rim.glb?v=pbr8",portal_sunken_runic_gate:"./models/portal_sunken_runic_gate.glb?v=pbr8",portal_volcanic_coral_rift:"./models/portal_volcanic_coral_rift.glb?v=pbr8",portal_glacial_ice_crown:"./models/portal_glacial_ice_crown.glb?v=pbr8",portal_boss_leviathan_maw:"./models/portal_boss_leviathan_maw.glb?v=pbr8",pedestal_codex_abyssal_basin:"./models/pedestal_codex_abyssal_basin.glb?v=pbr8",pedestal_codex_astrolabe_dais:"./models/pedestal_codex_astrolabe_dais.glb?v=pbr8",node_satellite_beacon:"./models/node_satellite_beacon.glb?v=exp2",node_mirror_monolith:"./models/node_mirror_monolith.glb?v=exp2",node_astral_fountain:"./models/node_astral_fountain.glb?v=exp2",citadel_sky_shipyard:"./models/citadel_sky_shipyard.glb?v=exp2",ship_light_gunboat:"./models/ship_light_gunboat.glb?v=exp2",citadel_celestial_observatory:"./models/citadel_celestial_observatory.glb?v=exp2",citadel_emerald_sanctuary:"./models/citadel_emerald_sanctuary.glb?v=exp2",citadel_golden_treasury:"./models/citadel_golden_treasury.glb?v=exp2",archprism_black_sun:"./models/archprism_black_sun.glb?v=exp2",archprism_aurora_star:"./models/archprism_aurora_star.glb?v=exp2",archprism_tempest_core:"./models/archprism_tempest_core.glb?v=exp2",archprism_plasma_furnace:"./models/archprism_plasma_furnace.glb?v=exp2",archprism_solar_crown:"./models/archprism_solar_crown.glb?v=exp2",archprism_aegis_bastion:"./models/archprism_aegis_bastion.glb?v=exp2"},mi={SATELLITE_BEACON:"node_satellite_beacon",MIRROR_MONOLITH:"node_mirror_monolith",ASTRAL_FOUNTAIN:"node_astral_fountain"},fi={SATELLITE_BEACON:"beacon_golden_astrolabe",MIRROR_MONOLITH:"wonder_counter_mirror",ASTRAL_FOUNTAIN:"sea_aether_geyser"},Mn={SKY_SHIPYARD:"citadel_sky_shipyard",CELESTIAL_OBSERVATORY:"citadel_celestial_observatory",EMERALD_SANCTUARY:"citadel_emerald_sanctuary",GOLDEN_TREASURY:"citadel_golden_treasury"},vi={BLACK_SUN:"archprism_black_sun",AURORA_STAR:"archprism_aurora_star",TEMPEST_CORE:"archprism_tempest_core",PLASMA_FURNACE:"archprism_plasma_furnace",SOLAR_CROWN:"archprism_solar_crown",AEGIS_BASTION:"archprism_aegis_bastion"},gi={BLACK_SUN:"prism_singularity",AURORA_STAR:"prism_cryo",TEMPEST_CORE:"prism_arc_tesla",PLASMA_FURNACE:"prism_thermal",SOLAR_CROWN:"prism_splitter",AEGIS_BASTION:"prism_aegis_resonator"},wi={CLASSIC_QUARTZ:"beacon_classic",GOLDEN_ASTROLABE:"beacon_golden_astrolabe",CYBER_NEON:"beacon_cyber_neon",EMERALD_MONOLITH:"beacon_emerald_monolith",VOLCANIC_OBSIDIAN:"beacon_volcanic_obsidian",ETERNITY_PRISM:"beacon_eternity_prism",STORM_PETREL:"beacon_storm_petrel",ETERNAL_SUN_CROWN:"beacon_eternal_sun_crown"},ml={COUNTER_MIRROR:"wonder_counter_mirror",ARCHITECT_CARAVAN:"wonder_architect_caravan",RESONANCE_BRIDGE:"wonder_resonance_bridge",KEEPER_HERITAGE:"wonder_keeper_heritage",GYRO_DRIVE:"wonder_gyro_drive",SUPERNOVA_PRISM:"wonder_supernova_prism"},cs={AMBER_VILLAGE:"island_amber_village",CRYSTAL_REEF:"island_crystal_reef",WIND_CLIFF:"island_wind_cliff",RUNIC_PLATEAU:"island_runic_plateau",EMERALD_GROVE:"island_emerald_grove"},yi={SPLITTER:"prism_splitter",THERMAL:"prism_thermal",CRYO:"prism_cryo",ARC_TESLA:"prism_arc_tesla",AEGIS_RESONATOR:"prism_aegis_resonator",PHOTON_BULWARK:"prism_photon_bulwark",SINGULARITY:"prism_singularity"},bi={SHARD_RAY:"enemy_shard_ray",VOID_MINNOW_SWARM:"enemy_void_minnow",OBSIDIAN_CRAB:"enemy_obsidian_crab",PHANTOM_NAUTILUS:"enemy_phantom_nautilus",ABYSSAL_SIPHON:"enemy_abyssal_siphon",TIDE_SIREN:"enemy_tide_siren",PRISM_JELLYFISH:"enemy_prism_jellyfish",GLACIAL_NARWHAL:"enemy_glacial_narwhal",VOLTAIC_EEL:"enemy_voltaic_eel",BARNACLE_DREADNOUGHT:"enemy_barnacle_dreadnought",ECLIPSE_LEVIATHAN:"boss_eclipse_leviathan",ARCH_SIREN_BOSS:"boss_arch_siren",SOLAR_ARCHON_BOSS:"boss_solar_archon"},Mi=["beacon_classic","island_amber_village","island_crystal_reef","island_runic_plateau","island_emerald_grove","prism_splitter","bridge_docked_arch","ship_tiny_sailboat"],fl=[...Mi,"island_wind_cliff","spire_great_crown","harbor_sanctum_pier","prism_thermal","prism_cryo","prism_singularity","prism_arc_tesla","prism_aegis_resonator","prism_photon_bulwark","portal_storm_reef_rim","portal_sunken_runic_gate","portal_volcanic_coral_rift","portal_glacial_ice_crown","portal_boss_leviathan_maw","enemy_shard_ray","enemy_void_minnow","enemy_obsidian_crab","ruin_sunken_arch","ruin_broken_aqueduct","ruin_distant_watchtower","ruin_sea_stack_islet","ruin_shattered_lighthouse","ruin_ancient_pillar","landmark_frostfang_iceberg","landmark_caldera_vent"];function Si(t){Ga(t,{waterlineMinY:-.08,waterlineMaxY:.34,wetAlbedoScale:.56,wetRoughnessScale:.36})}function xi(t,e){const o="agy_arch_obs_harmony_v2",a=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${a()}|${o}`;const i=e.onBeforeCompile.bind(e);e.onBeforeCompile=(r,n)=>{i(r,n),r.vertexShader=r.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vAgyIslLocalPos;
      `),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vAgyIslLocalPos = position;
      `),r.fragmentShader=r.vertexShader.includes("vAgyIslLocalPos")?r.fragmentShader.replace("#include <common>",`
          #include <common>
          varying vec3 vAgyIslLocalPos;
          `):r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      {
        float ly = vAgyIslLocalPos.y;
        float deepCliffMask = 1.0 - smoothstep(0.02, 0.30, ly);
        vec3 sharedDeepBasalt = vec3(0.068, 0.095, 0.135);
        diffuseColor.rgb = mix(diffuseColor.rgb, sharedDeepBasalt, deepCliffMask * 0.48);
      }
      `)},e.needsUpdate=!0}const Lt=Math.PI/180,Rs={beacon_classic:{targetFootprintDiameter:4.08,baseMinY:.4,anchorOffsetRaw:[.003,-.005],targetHeight:6.12,yawOffsetRad:18*Lt,envMapIntensity:1.28,applyShorelineWetness:!1,emissiveIntensity:1.05},island_amber_village:{targetFootprintDiameter:4.707,baseMinY:-1.15,preNormalizedWorldSpace:!0,yawOffsetRad:0,envMapIntensity:.94,applyShorelineWetness:!0,emissiveIntensity:.72},island_crystal_reef:{targetFootprintDiameter:4.707,baseMinY:-1.15,preNormalizedWorldSpace:!0,yawOffsetRad:0,envMapIntensity:.96,applyShorelineWetness:!0,emissiveIntensity:.48},island_wind_cliff:{targetFootprintDiameter:4.707,baseMinY:-1.15,preNormalizedWorldSpace:!0,yawOffsetRad:0,envMapIntensity:.94,applyShorelineWetness:!0,emissiveIntensity:.68},island_runic_plateau:{targetFootprintDiameter:4.707,baseMinY:-.86,preNormalizedWorldSpace:!0,yawOffsetRad:0,envMapIntensity:.96,applyShorelineWetness:!0,emissiveIntensity:.7},island_emerald_grove:{targetFootprintDiameter:4.707,baseMinY:-1.15,preNormalizedWorldSpace:!0,yawOffsetRad:0,envMapIntensity:.94,applyShorelineWetness:!0,emissiveIntensity:.68},prism_splitter:{targetFootprintDiameter:1.48,targetHeight:1.98,baseMinY:0,anchorOffsetRaw:[-.0018,3e-4],yawOffsetRad:0,envMapIntensity:1.42,emissiveIntensity:.78},prism_thermal:{targetFootprintDiameter:1.46,targetHeight:1.82,baseMinY:0,anchorOffsetRaw:[2e-4,-.0055],yawOffsetRad:0,envMapIntensity:1.42,emissiveIntensity:.82},prism_cryo:{targetFootprintDiameter:1.34,targetHeight:1.92,baseMinY:0,anchorOffsetRaw:[-.0012,-.0038],yawOffsetRad:0,envMapIntensity:1.45,emissiveIntensity:.72},prism_singularity:{targetFootprintDiameter:1.54,targetHeight:1.96,baseMinY:0,anchorOffsetRaw:[7e-4,.0104],yawOffsetRad:0,envMapIntensity:1.45,emissiveIntensity:.82},prism_arc_tesla:{targetFootprintDiameter:1.46,targetHeight:1.98,baseMinY:0,anchorOffsetRaw:[-.0024,.0024],yawOffsetRad:0,envMapIntensity:1.42,emissiveIntensity:.78},prism_aegis_resonator:{targetFootprintDiameter:1.36,targetHeight:1.92,baseMinY:0,anchorOffsetRaw:[-.005,-.0012],yawOffsetRad:0,envMapIntensity:1.42,emissiveIntensity:.78},prism_photon_bulwark:{targetFootprintDiameter:2.08,targetHeight:1.94,baseMinY:0,anchorOffsetRaw:[2e-4,.0131],yawOffsetRad:0,envMapIntensity:1.42,emissiveIntensity:.78},spire_great_crown:{targetFootprintDiameter:1.48,targetHeight:1.96,baseMinY:0,anchorOffsetRaw:[.0037,-2e-4],yawOffsetRad:0,envMapIntensity:1.38,emissiveIntensity:.75},bridge_docked_arch:{targetFootprintDiameter:1.16,targetHeight:.4,baseMinY:.585,yawOffsetRad:-11.1*Lt,envMapIntensity:1.18,emissiveIntensity:.78},sea_aether_geyser:{targetFootprintDiameter:2.05,baseMinY:-.08,yawOffsetRad:0,envMapIntensity:1.32,applyShorelineWetness:!0,emissiveIntensity:.65},sea_eclipse_totem:{targetFootprintDiameter:1.72,targetHeight:2.52,baseMinY:-.12,yawOffsetRad:0,envMapIntensity:1.28,applyShorelineWetness:!0,emissiveIntensity:.75},enemy_shard_ray:{targetFootprintDiameter:1.86,baseMinY:-.14,yawOffsetRad:0,envMapIntensity:1.28,emissiveIntensity:.68},enemy_void_minnow:{targetFootprintDiameter:.78,baseMinY:-.12,yawOffsetRad:-90*Lt,envMapIntensity:1.28,emissiveIntensity:.72},enemy_obsidian_crab:{targetFootprintDiameter:1.62,baseMinY:-.16,yawOffsetRad:0,envMapIntensity:1.25,emissiveIntensity:.78},enemy_phantom_nautilus:{targetFootprintDiameter:1.38,baseMinY:-.14,yawOffsetRad:-90*Lt,envMapIntensity:1.28,emissiveIntensity:.68},enemy_abyssal_siphon:{targetFootprintDiameter:1.42,baseMinY:-.16,yawOffsetRad:0,envMapIntensity:1.28,emissiveIntensity:.72},enemy_tide_siren:{targetFootprintDiameter:1.34,targetHeight:1.48,baseMinY:-.14,yawOffsetRad:0,envMapIntensity:1.28,emissiveIntensity:.68},enemy_prism_jellyfish:{targetFootprintDiameter:1.34,targetHeight:1.5,baseMinY:-.18,yawOffsetRad:0,envMapIntensity:1.36,emissiveIntensity:.65},enemy_glacial_narwhal:{targetFootprintDiameter:1.86,baseMinY:-.16,yawOffsetRad:-90*Lt,envMapIntensity:1.32,emissiveIntensity:.72},enemy_voltaic_eel:{targetFootprintDiameter:1.82,baseMinY:-.12,yawOffsetRad:0,envMapIntensity:1.28,emissiveIntensity:.75},enemy_barnacle_dreadnought:{targetFootprintDiameter:1.94,baseMinY:-.18,yawOffsetRad:0,envMapIntensity:1.26,emissiveIntensity:.75},boss_eclipse_leviathan:{targetFootprintDiameter:2.72,targetHeight:2.95,baseMinY:-.18,yawOffsetRad:0,envMapIntensity:1.34,emissiveIntensity:.78},boss_arch_siren:{targetFootprintDiameter:2.78,targetHeight:2.96,baseMinY:-.16,yawOffsetRad:0,envMapIntensity:1.36,emissiveIntensity:.74},boss_solar_archon:{targetFootprintDiameter:2.82,targetHeight:2.98,baseMinY:-.14,yawOffsetRad:0,envMapIntensity:1.38,emissiveIntensity:.78},ship_survivor_brig:{targetFootprintDiameter:2.68,baseMinY:-.14,yawOffsetRad:-90*Lt,envMapIntensity:1.22,emissiveIntensity:.78},ship_tiny_sailboat:{targetFootprintDiameter:1.04,baseMinY:-.1,yawOffsetRad:-90*Lt,envMapIntensity:1.2,emissiveIntensity:.72},prop_signal_capsule:{targetFootprintDiameter:.92,targetHeight:1.26,baseMinY:-.12,yawOffsetRad:0,envMapIntensity:1.34,emissiveIntensity:.78},ruin_sunken_arch:{targetFootprintDiameter:4.25,targetHeight:3.85,baseMinY:-.78,yawOffsetRad:0,envMapIntensity:1.12,applyShorelineWetness:!0,emissiveIntensity:.78},ruin_ancient_pillar:{targetFootprintDiameter:2.25,targetHeight:4.35,baseMinY:-.78,yawOffsetRad:0,envMapIntensity:1.16,applyShorelineWetness:!0,emissiveIntensity:.78},beacon_golden_astrolabe:{targetFootprintDiameter:3.98,baseMinY:.4,anchorOffsetRaw:[.0027,1e-4],targetHeight:6.1,yawOffsetRad:15*Lt,envMapIntensity:1.24,applyShorelineWetness:!1,emissiveIntensity:.85},beacon_cyber_neon:{targetFootprintDiameter:3.98,baseMinY:.4,anchorOffsetRaw:[.006,.0017],targetHeight:6.1,yawOffsetRad:15*Lt,envMapIntensity:1.24,applyShorelineWetness:!1,emissiveIntensity:.92},beacon_emerald_monolith:{targetFootprintDiameter:3.98,baseMinY:.4,anchorOffsetRaw:[-.0041,-.0017],targetHeight:6.1,yawOffsetRad:15*Lt,envMapIntensity:1.22,applyShorelineWetness:!1,emissiveIntensity:.85},beacon_volcanic_obsidian:{targetFootprintDiameter:3.98,baseMinY:.4,anchorOffsetRaw:[-1e-4,-.0065],targetHeight:6.1,yawOffsetRad:15*Lt,envMapIntensity:1.2,applyShorelineWetness:!1,emissiveIntensity:.95},beacon_eternity_prism:{targetFootprintDiameter:3.98,baseMinY:.4,anchorOffsetRaw:[.0101,.0117],targetHeight:6.1,yawOffsetRad:15*Lt,envMapIntensity:1.26,applyShorelineWetness:!1,emissiveIntensity:.9},beacon_storm_petrel:{targetFootprintDiameter:4.04,baseMinY:.4,anchorOffsetRaw:[.0067,.0042],targetHeight:6.1,yawOffsetRad:15*Lt,envMapIntensity:1.24,applyShorelineWetness:!1,emissiveIntensity:.88},beacon_eternal_sun_crown:{targetFootprintDiameter:3.98,baseMinY:.4,anchorOffsetRaw:[.0047,.0022],targetHeight:6.12,yawOffsetRad:15*Lt,envMapIntensity:1.28,applyShorelineWetness:!1,emissiveIntensity:.92},landmark_frostfang_iceberg:{targetFootprintDiameter:3.45,targetHeight:3.25,baseMinY:-1.52,yawOffsetRad:0,envMapIntensity:1.32,applyShorelineWetness:!0,emissiveIntensity:.72},landmark_caldera_vent:{targetFootprintDiameter:4.65,targetHeight:2.45,baseMinY:-.74,yawOffsetRad:0,envMapIntensity:1.18,applyShorelineWetness:!0,emissiveIntensity:.95},ruin_broken_aqueduct:{targetFootprintDiameter:5.25,targetHeight:3.45,baseMinY:-.76,yawOffsetRad:0,envMapIntensity:1.12,applyShorelineWetness:!0,emissiveIntensity:.78},ruin_distant_watchtower:{targetFootprintDiameter:4.25,targetHeight:5.45,baseMinY:-.76,yawOffsetRad:0,envMapIntensity:1.12,applyShorelineWetness:!0,emissiveIntensity:.85},ruin_sea_stack_islet:{targetFootprintDiameter:4.15,targetHeight:3.55,baseMinY:-.74,yawOffsetRad:0,envMapIntensity:1.12,applyShorelineWetness:!0,emissiveIntensity:.72},ruin_shattered_lighthouse:{targetFootprintDiameter:5.4,targetHeight:5.2,baseMinY:-.78,yawOffsetRad:0,envMapIntensity:1.14,applyShorelineWetness:!0,emissiveIntensity:.82},harbor_sanctum_pier:{targetFootprintDiameter:3.65,targetHeight:2.75,baseMinY:-.46,yawOffsetRad:-135*Lt,envMapIntensity:1.18,applyShorelineWetness:!0,emissiveIntensity:.82},prop_tesla_buoy:{targetFootprintDiameter:1.18,targetHeight:1.62,baseMinY:-.52,yawOffsetRad:0,envMapIntensity:1.32,applyShorelineWetness:!0,emissiveIntensity:.92},boss_maelstrom_anchor:{targetFootprintDiameter:2.25,targetHeight:2.72,baseMinY:-.58,yawOffsetRad:0,envMapIntensity:1.28,applyShorelineWetness:!0,emissiveIntensity:.95},proj_spectral_fireship:{targetFootprintDiameter:1.75,targetHeight:.95,baseMinY:-.16,yawOffsetRad:-90*Lt,envMapIntensity:1.22,emissiveIntensity:.95},proj_abyssal_torpedo:{targetFootprintDiameter:1.48,targetHeight:.58,baseMinY:-.24,yawOffsetRad:0,envMapIntensity:1.3,emissiveIntensity:.98},proj_boss_meteor:{targetFootprintDiameter:1.32,targetHeight:1.16,baseMinY:-.56,yawOffsetRad:0,envMapIntensity:1.24,emissiveIntensity:1.05},wonder_counter_mirror:{targetFootprintDiameter:2.15,targetHeight:2.38,baseMinY:-.028,yawOffsetRad:0,envMapIntensity:1.32,emissiveIntensity:.88},wonder_architect_caravan:{targetFootprintDiameter:2.25,targetHeight:2.48,baseMinY:-.028,yawOffsetRad:-35*Lt,envMapIntensity:1.32,emissiveIntensity:.88},wonder_resonance_bridge:{targetFootprintDiameter:2.2,targetHeight:2.42,baseMinY:-.028,yawOffsetRad:0,envMapIntensity:1.32,emissiveIntensity:.92},wonder_keeper_heritage:{targetFootprintDiameter:2.15,targetHeight:2.48,baseMinY:-.028,yawOffsetRad:0,envMapIntensity:1.32,emissiveIntensity:.92},wonder_gyro_drive:{targetFootprintDiameter:2.2,targetHeight:2.35,baseMinY:-.028,yawOffsetRad:0,envMapIntensity:1.34,emissiveIntensity:.92},wonder_supernova_prism:{targetFootprintDiameter:2.15,targetHeight:2.55,baseMinY:-.028,yawOffsetRad:0,envMapIntensity:1.34,emissiveIntensity:.96},portal_storm_reef_rim:{targetFootprintDiameter:5.8,baseMinY:-.68,yawOffsetRad:0,envMapIntensity:1.24,applyShorelineWetness:!0,emissiveIntensity:.88},portal_sunken_runic_gate:{targetFootprintDiameter:5.8,yScaleMultiplier:1.48,baseMinY:-.74,yawOffsetRad:0,envMapIntensity:1.24,applyShorelineWetness:!0,emissiveIntensity:.88},portal_volcanic_coral_rift:{targetFootprintDiameter:5.8,baseMinY:-.72,yawOffsetRad:0,envMapIntensity:1.22,applyShorelineWetness:!0,emissiveIntensity:.96},portal_glacial_ice_crown:{targetFootprintDiameter:5.8,baseMinY:-.68,yawOffsetRad:0,envMapIntensity:1.34,applyShorelineWetness:!0,emissiveIntensity:.82},portal_boss_leviathan_maw:{targetFootprintDiameter:5.85,baseMinY:-.66,yawOffsetRad:0,envMapIntensity:1.26,applyShorelineWetness:!0,emissiveIntensity:.95},pedestal_codex_abyssal_basin:{targetFootprintDiameter:4.1,baseMinY:-1.02,yawOffsetRad:0,envMapIntensity:1.26,emissiveIntensity:.85},pedestal_codex_astrolabe_dais:{targetFootprintDiameter:4.1,baseMinY:-.6,yawOffsetRad:0,envMapIntensity:1.26,emissiveIntensity:.85},node_satellite_beacon:{targetFootprintDiameter:2.38,targetHeight:3.35,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.32,applyShorelineWetness:!0,emissiveIntensity:.95},node_mirror_monolith:{targetFootprintDiameter:2.32,targetHeight:3.35,baseMinY:0,yawOffsetRad:90*Lt,envMapIntensity:1.34,applyShorelineWetness:!0,emissiveIntensity:.92},node_astral_fountain:{targetFootprintDiameter:2.52,targetHeight:2.25,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.36,applyShorelineWetness:!0,emissiveIntensity:.95},citadel_sky_shipyard:{targetFootprintDiameter:1.96,targetHeight:1.05,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.18,emissiveIntensity:.82},ship_light_gunboat:{targetFootprintDiameter:1.72,targetHeight:1.15,baseMinY:-.09,yawOffsetRad:90*Lt,envMapIntensity:1.34,emissiveIntensity:.88},citadel_celestial_observatory:{targetFootprintDiameter:1.96,targetHeight:1.05,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.22,emissiveIntensity:.88},citadel_emerald_sanctuary:{targetFootprintDiameter:1.96,targetHeight:1.02,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.18,emissiveIntensity:.86},citadel_golden_treasury:{targetFootprintDiameter:1.96,targetHeight:1.02,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.24,emissiveIntensity:.88},archprism_black_sun:{targetFootprintDiameter:1.52,targetHeight:2.02,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.48,emissiveIntensity:.95},archprism_aurora_star:{targetFootprintDiameter:1.52,targetHeight:2,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.48,emissiveIntensity:.92},archprism_tempest_core:{targetFootprintDiameter:1.46,targetHeight:2.02,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.46,emissiveIntensity:.92},archprism_plasma_furnace:{targetFootprintDiameter:1.56,targetHeight:1.96,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.46,emissiveIntensity:.95},archprism_solar_crown:{targetFootprintDiameter:1.52,targetHeight:2.02,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.5,emissiveIntensity:.96},archprism_aegis_bastion:{targetFootprintDiameter:1.5,targetHeight:2,baseMinY:0,yawOffsetRad:0,envMapIntensity:1.46,emissiveIntensity:.92}};class Ci{loader=new Kn;templateCache=new Map;pendingLoads=new Map;failedKeys=new Set;loadListeners=new Set;queueIdleListeners=new Set;activeEnvMap=null;maxAnisotropy=4;staggeredQueueRunning=!1;staggeredQueue=[];constructor(){this.loader.setMeshoptDecoder(Qn)}setTextureAnisotropy(e){this.maxAnisotropy=Math.max(1,Math.min(8,Math.round(e)))}onTemplateLoaded(e){return this.loadListeners.add(e),()=>{this.loadListeners.delete(e)}}onStreamingIdle(e){return this.queueIdleListeners.add(e),()=>{this.queueIdleListeners.delete(e)}}isStreamingIdle(){return!this.staggeredQueueRunning&&this.staggeredQueue.length===0&&this.pendingLoads.size===0}getLoadedTemplateRoots(){return Array.from(this.templateCache.values())}setEnvMap(e){this.activeEnvMap=e;for(const[o,a]of this.templateCache.entries())this.applyEnvMapToSubtree(a,e,Rs[o].envMapIntensity??1.18)}preloadKeys(e){this.preloadKeysStaggered(e,[],3)}preloadKeysStaggered(e,o=[],a=3){const i=h=>{this.templateCache.has(h)||this.failedKeys.has(h)||this.pendingLoads.has(h)||this.staggeredQueue.includes(h)||this.staggeredQueue.push(h)};for(let h=0;h<e.length;h++)i(e[h]);for(let h=0;h<o.length;h++)i(o[h]);if(this.staggeredQueueRunning||this.staggeredQueue.length===0)return;this.staggeredQueueRunning=!0;const r=Math.max(1,Math.min(4,a)),n=()=>new Promise(h=>{typeof window<"u"&&typeof window.requestAnimationFrame=="function"?window.requestAnimationFrame(()=>h()):setTimeout(h,16)}),c=async()=>{for(;this.staggeredQueue.length>0;){const h=this.staggeredQueue.shift();if(!h)break;!this.templateCache.has(h)&&!this.failedKeys.has(h)&&(await this.loadTemplate(h),await n())}},l=[];for(let h=0;h<r;h++)l.push(c());Promise.all(l).finally(()=>{if(this.staggeredQueueRunning=!1,this.staggeredQueue.length>0)this.preloadKeysStaggered([],[],r);else if(this.pendingLoads.size===0)for(const h of this.queueIdleListeners)try{h()}catch{}})}async preloadKeysAsync(e,o=5500){if(e.length===0)return;const a=Promise.allSettled(e.map(n=>this.loadTemplate(n))).then(()=>{});if(o<=0){await a;return}let i=null;const r=new Promise(n=>{i=setTimeout(n,o)});await Promise.race([a,r]),i!==null&&clearTimeout(i)}isLoaded(e){return this.templateCache.has(e)}hasFailed(e){return this.failedKeys.has(e)}getTemplateBounds(e){return this.templateCache.get(e)?.userData?.glbBounds??null}getCachedClone(e){const o=this.templateCache.get(e);return o?this.cloneSharedTemplate(o):null}getCachedCloneWithFallback(e,o){const a=this.getCachedClone(e);return a?{group:a,usingPrimary:!0}:(!this.failedKeys.has(e)&&!this.pendingLoads.has(e)&&this.loadTemplate(e),{group:this.getCachedClone(o),usingPrimary:!1})}async loadInstance(e){const o=await this.loadTemplate(e);return o?this.cloneSharedTemplate(o):null}async loadTemplate(e){const o=this.templateCache.get(e);if(o)return o;if(this.failedKeys.has(e))return null;const a=this.pendingLoads.get(e);if(a)return a;const i=pi[e],r=Nn(i),n=new Promise(c=>{const l=s=>{const p=this.normalizeLoadedScene(e,s);this.templateCache.set(e,p),this.pendingLoads.delete(e),c(p),queueMicrotask(()=>{for(const m of this.loadListeners)m(e)})},h=()=>{this.failedKeys.add(e),this.pendingLoads.delete(e),c(null)};if(r){r.then(s=>{s?this.loader.parse(s,"./models/",p=>l(p.scene),()=>h()):this.loader.load(i,p=>l(p.scene),void 0,()=>h())});return}this.loader.load(i,s=>l(s.scene),void 0,()=>h())});return this.pendingLoads.set(e,n),n}normalizeLoadedScene(e,o){const a=Rs[e],i=new E;i.name=`glb_${e}`,o.updateMatrixWorld(!0);const r=new Jn().setFromObject(o),n=new R,c=new R;r.getSize(n),r.getCenter(c);let l=1,h=0;if(a.preNormalizedWorldSpace)o.scale.setScalar(1),o.position.set(0,0,0);else{const m=Math.max(.001,n.x,n.z);if(l=a.targetFootprintDiameter/m,a.targetHeight&&n.y>.001){const x=a.targetHeight/n.y,y=a.targetFootprintDiameter/m;l=Math.min(x,y)}const v=l*(a.yScaleMultiplier??1);o.scale.set(l,v,l);let w=a.baseMinY;a.padHeightAboveMinY!==void 0&&a.desiredPadWorldY!==void 0&&a.padHeightAboveMinY>.01&&(w=Math.min(-.18,a.desiredPadWorldY-a.padHeightAboveMinY*v));const d=c.x+(a.anchorOffsetRaw?.[0]??0),f=c.z+(a.anchorOffsetRaw?.[1]??0);o.position.set(-d*l,w-r.min.y*v,-f*l),h=a.yawOffsetRad??0,h!==0&&(i.rotation.y=h)}const s={rawBoxMin:[r.min.x,r.min.y,r.min.z],rawBoxSize:[Math.max(1e-4,n.x),Math.max(1e-4,n.y),Math.max(1e-4,n.z)],yawOffsetRad:h,uniformScale:l};i.userData.glbBounds=s;const p=e.startsWith("enemy_")||e.startsWith("portal_")||e.startsWith("ruin_")||e.startsWith("landmark_")||e.startsWith("ship_");return o.traverse(m=>{if(!(m instanceof u))return;m.castShadow=!p,m.receiveShadow=!p,m.geometry&&(m.geometry.userData.sharedCachedGeometry=!0);const v=Array.isArray(m.material)?m.material:[m.material];for(let w=0;w<v.length;w++){const d=v[w];if(d&&(d.userData.sharedCachedMaterial=!0,d.userData.skipStaticMerge=!0),d instanceof le){if(d.envMap=this.activeEnvMap,d.envMapIntensity=a.envMapIntensity??1.2,d.normalMap){const f=e.startsWith("island_")?.78:1.02;d.normalScale.set(f,f),d.normalMap.anisotropy=this.maxAnisotropy,d.normalMap.userData.sharedCachedTexture=!0}d.map&&(d.map.anisotropy=this.maxAnisotropy,d.map.userData.sharedCachedTexture=!0),d.roughnessMap&&(d.roughnessMap.userData.sharedCachedTexture=!0),d.metalnessMap&&(d.metalnessMap.userData.sharedCachedTexture=!0),d.emissiveMap&&(d.emissive.set("#ffffff"),d.emissiveIntensity=a.emissiveIntensity??.72,d.emissiveMap.anisotropy=Math.min(4,this.maxAnisotropy),d.emissiveMap.userData.sharedCachedTexture=!0),d.roughness<.32&&!d.roughnessMap&&(d.roughness=.54),d.metalness>.85&&!d.metalnessMap&&(d.metalness=.35),e.startsWith("island_")?xi(e,d):e.startsWith("prism_")?d.color.lerp(new $("#f5efe6"),.08):e.startsWith("beacon_")&&d.color.lerp(new $("#fff7ed"),.1),a.applyShorelineWetness&&Si(d),d.needsUpdate=!0}}}),i.add(o),i}applyEnvMapToSubtree(e,o,a){e.traverse(i=>{if(!(i instanceof u))return;const r=Array.isArray(i.material)?i.material:[i.material];for(let n=0;n<r.length;n++){const c=r[n];c instanceof le&&(c.envMap=o,c.envMapIntensity=a,c.needsUpdate=!0)}})}cloneSharedTemplate(e){const o=e.clone(!0);return o.userData.isSharedGlbAsset=!0,o.userData.glbBounds=e.userData.glbBounds,o}}const Ke=new Ci,Ps=new Map;function _i(t){return t-Math.floor(t)}function pa(t,e,o){const a=Math.sin(t*127.1+e*311.7+o*74.7)*43758.5453123;return _i(a)}function Ai(t,e,o,a){const i=t*o,r=e*o,n=Math.floor(i),c=Math.floor(r),l=i-n,h=r-c,s=l*l*(3-2*l),p=h*h*(3-2*h),m=(n%o+o)%o,v=(m+1)%o,w=(c%o+o)%o,d=(w+1)%o,f=pa(m,w,a),x=pa(v,w,a),y=pa(m,d,a),b=pa(v,d,a);return f+(x-f)*s+(y-f)*p+(f-x-y+b)*s*p}function Po(t,e,o,a){let i=0,r=.5,n=o;for(let c=0;c<4;c++)i+=r*Ai(t,e,n,a+c*19),n*=2,r*=.5;return i}function Sn(t,e,o,a){const i=t*o,r=e*o,n=Math.floor(i),c=Math.floor(r);let l=99,h=99,s=0;for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++){const v=n+m,w=c+p,d=(v%o+o)%o,f=(w%o+o)%o,x=v+.15+.7*pa(d,f,a),y=w+.15+.7*pa(d,f,a+41),b=Math.hypot(i-x,r-y);b<l?(h=l,l=b,s=pa(d,f,a+97)):b<h&&(h=b)}return{f1:l,edge:Math.max(0,h-l),cellId:s}}function ds(t,e,o,a,i,r){const n=Ps.get(t);if(n)return n;const c=new Float32Array(e*e),l=new Uint8Array(e*e*4),h=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4);for(let v=0;v<e;v++){const w=v/e;for(let d=0;d<e;d++){const f=d/e,x=v*e+d,y=r(f,w);c[x]=y.h;const b=x*4;l[b]=Math.max(0,Math.min(255,Math.round(y.albedo[0]*255))),l[b+1]=Math.max(0,Math.min(255,Math.round(y.albedo[1]*255))),l[b+2]=Math.max(0,Math.min(255,Math.round(y.albedo[2]*255))),l[b+3]=255;const S=Math.max(15,Math.min(255,Math.round(y.rough*255)));h[b]=S,h[b+1]=S,h[b+2]=S,h[b+3]=255}}for(let v=0;v<e;v++){const w=(v-1+e)%e,d=(v+1)%e;for(let f=0;f<e;f++){const x=(f-1+e)%e,y=(f+1)%e,b=c[w*e+x],S=c[w*e+f],P=c[w*e+y],k=c[v*e+x],A=c[v*e+y],C=c[d*e+x],O=c[d*e+f],G=c[d*e+y],U=(P+2*A+G-(b+2*k+C))*o,W=(C+2*O+G-(b+2*S+P))*o,L=1,q=1/Math.hypot(U,W,L),j=-U*q,_=-W*q,I=L*q,Y=(v*e+f)*4;s[Y]=Math.round((j*.5+.5)*255),s[Y+1]=Math.round((_*.5+.5)*255),s[Y+2]=Math.round((I*.5+.5)*255),s[Y+3]=255}}const p=(v,w)=>(v.wrapS=na,v.wrapT=na,v.repeat.set(a,i),v.magFilter=oo,v.minFilter=ao,v.generateMipmaps=!0,v.anisotropy=4,v.colorSpace=w?ko:to,v.needsUpdate=!0,v),m={map:p(new Dt(l,e,e,Kt),!0),normalMap:p(new Dt(s,e,e,Kt),!1),roughnessMap:p(new Dt(h,e,e,Kt),!1)};return Ps.set(t,m),m}function xn(){return ds("basalt_rock_v2",128,2.4,2,2,(t,e)=>{const o=Sn(t,e,7,11),a=Math.min(1,o.edge*4.2),i=.5+.5*Math.sin(e*Math.PI*14+Po(t,e,6,3)*2.8),r=Po(t,e,16,29),n=a*.55+i*.22+r*.23,c=.68+.24*a+.1*(o.cellId-.5)+.08*i;return{h:n,albedo:[c*.96,c*.98,Math.min(1,c*1.03)],rough:.94-a*.2+(1-r)*.08}})}function Cn(){return ds("shingle_roof_v3",128,2.85,2,2,(t,e)=>{const i=e*9,r=Math.floor(i),n=i-r,c=(t*7+r%2*.5)%7,l=Math.floor(c),h=c-l,s=.15*Math.sin(h*Math.PI),p=Math.min(1,Math.max(0,(n+s)/.22)),m=Math.min(1,Math.min(h,1-h)/.075),v=pa(l,r%9,131),w=Po(t,e,16,139),d=p*m*(.66+.24*n)+w*.12,f=(.58+.34*p*m)*(.88+.22*v);return{h:d,albedo:[Math.min(1,f*1.05),f*.96,f*.9],rough:.74-p*.18+w*.12}})}function _n(){return ds("rune_carved_v3",128,2.5,1,1,(t,e)=>{const o=t-.5,a=e-.5,i=Math.hypot(o,a)*2,r=Math.atan2(a,o),n=Math.abs(i-.44)<.032||Math.abs(i-.74)<.032||Math.abs(Math.sin(r*6))<.055?.28:1,c=Sn(t,e,10,163),l=Po(t,e,14,173),h=n*.58+Math.min(1,c.edge*3.5)*.24+l*.18,s=.68+.26*h;return{h,albedo:[s*.98,s*.97,Math.min(1,s*1.02)],rough:.56-n*.16+l*.2}})}const Is=new Map;function Q(t,e){const o=Is.get(t);if(o)return o;const a=e();return a.userData.sharedCachedGeometry=!0,Is.set(t,a),a}function Qa(t,e){const a=t.length,i=v=>{const d=(v%(Math.PI/3)+Math.PI/3)%(Math.PI/3)-Math.PI/6;return Math.cos(Math.PI/6)/Math.cos(d)},r=[],n=[],c=[];for(let v=0;v<a;v++){const w=t[v],d=v/Math.max(1,a-1);for(let f=0;f<=24;f++){const x=f%24,y=x/24*Math.PI*2,b=i(y)*w.radius,S=(pa(x,v,e)-.5)*2*w.cragAmount+Math.sin(y*6+e)*w.cragAmount*.35,P=Math.max(.001,b+S),k=Math.sin(y)*P,A=Math.cos(y)*P;r.push(k,w.y,A),n.push(f/24*3,d*1.8)}}const l=25;for(let v=0;v<a-1;v++)for(let w=0;w<24;w++){const d=v*l+w,f=d+1,x=(v+1)*l+w,y=x+1;c.push(d,f,y),c.push(d,y,x)}const h=t[a-1],s=r.length/3;for(let v=0;v<=24;v++){const w=v%24,d=((a-1)*l+w)*3,f=r[d],x=r[d+1],y=r[d+2];r.push(f,x,y),n.push(.5+f*.28,.5+y*.28)}const p=r.length/3;r.push(0,h.y,0),n.push(.5,.5);for(let v=0;v<24;v++)c.push(s+v,s+v+1,p);const m=new kt;return m.setAttribute("position",new Pt(r,3)),m.setAttribute("uv",new Pt(n,2)),m.setIndex(c),m.computeVertexNormals(),m}function An(t,e){const o=`quartz_spire_${t.toFixed(3)}_${e.toFixed(3)}`;return Q(o,()=>{const a=[new F(.001,0),new F(t*.92,e*.08),new F(t,e*.64),new F(t*.52,e*.86),new F(.001,e)],i=new wt(a,6);return i.computeVertexNormals(),i})}function ze(t,e,o=8){const a=`jewel_${t.toFixed(3)}_${e.toFixed(3)}_${o}`;return Q(a,()=>{const i=[new F(.001,-e),new F(t*.68,-e*.42),new F(t,0),new F(t*.68,e*.42),new F(.001,e)],r=new wt(i,o);return r.computeVertexNormals(),r})}function Ri(t){const e=`pine_cluster_v1_${t}`;return Q(e,()=>{const o=new Ea(.28,2),a=o.attributes.position,i=new R;for(let r=0;r<a.count;r++){i.fromBufferAttribute(a,r);const n=Math.atan2(i.z,i.x),c=Math.sin(n*5+t*1.7)*.14,l=Math.cos(n*3-t*.9)*.1,h=i.y>0?.64:.42,s=i.y<.05?1.14:1-i.y*.45,p=(1+c+l)*s;i.x*=p,i.z*=p,i.y=i.y*h+Math.cos(n*4+t)*.018,a.setXYZ(r,i.x,i.y,i.z)}return o.computeVertexNormals(),o})}function Pi(t){const e=`curved_pine_trunk_${t}`;return Q(e,()=>{const o=t%2===0?.13:-.11,a=t%3===0?.09:-.07,i=new ba([new R(0,0,0),new R(o*.45,.24,a*.35),new R(o*1.05,.54,a*.95),new R(o*.65,.84,a*.55)]),r=new Rt(i,10,.052,7,!1),n=r.attributes.position,c=new R,l=new R;for(let h=0;h<n.count;h++){c.fromBufferAttribute(n,h);const s=Math.max(0,Math.min(1,c.y/.84));i.getPointAt(s,l);const p=1.65*Math.pow(1-s,1.35)+.46;c.x=l.x+(c.x-l.x)*p,c.z=l.z+(c.z-l.z)*p,n.setXYZ(h,c.x,c.y,c.z)}return r.computeVertexNormals(),r})}function Ii(){return Q("fern_frond_v1",()=>{const t=new ia;t.moveTo(0,0),t.quadraticCurveTo(.12,.055,.28,.018),t.lineTo(.33,0),t.lineTo(.28,-.018),t.quadraticCurveTo(.12,-.055,0,0);const e=new ra(t,{depth:.008,bevelEnabled:!1,curveSegments:6});e.rotateX(Math.PI/2);const o=e.attributes.position;for(let a=0;a<o.count;a++){const i=o.getX(a),r=Math.max(0,Math.min(1,i/.33)),n=Math.sin(r*Math.PI*.82)*.095-r*r*.035;o.setY(a,o.getY(a)+n)}return e.computeVertexNormals(),e})}function Ka(t){const e=`sculpted_boulder_v1_${t}`;return Q(e,()=>{const o=new Ea(.24,1),a=o.attributes.position,i=new R;for(let r=0;r<a.count;r++){i.fromBufferAttribute(a,r);const n=.84+.18*Math.sin(i.x*9.2+t*2.1)+.14*Math.cos(i.z*8.4-t*1.3);i.x*=n*1.18,i.z*=n*.96,i.y=i.y<0?i.y*.45:i.y*.72*n,a.setXYZ(r,i.x,i.y,i.z)}return o.computeVertexNormals(),o})}function Io(t,e,o){const a=`gable_roof_${t.toFixed(2)}_${e.toFixed(2)}_${o.toFixed(2)}`;return Q(a,()=>{const i=t*.5,r=o*.5,n=new ia;n.moveTo(-i,0),n.lineTo(0,e),n.lineTo(i,0),n.lineTo(i*.88,-.035),n.lineTo(0,e-.045),n.lineTo(-i*.88,-.035),n.closePath();const c=new ra(n,{depth:o,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.016,bevelThickness:.016});return c.translate(0,0,-r),c.computeVertexNormals(),c})}function zo(t,e,o){const a=`lancet_${t.toFixed(3)}_${e.toFixed(3)}_${o.toFixed(3)}`;return Q(a,()=>{const i=t*.5,r=e*.58,n=new ia;n.moveTo(-i,0),n.lineTo(i,0),n.lineTo(i,r),n.quadraticCurveTo(i*.88,e*.88,0,e),n.quadraticCurveTo(-i*.88,e*.88,-i,r),n.closePath();const c=new ra(n,{depth:o,bevelEnabled:!0,bevelSegments:1,bevelSize:.014,bevelThickness:.014});return c.translate(0,-e*.5,-o*.5),c.computeVertexNormals(),c})}function Rn(t,e,o){const a=`stone_arch_${t.toFixed(2)}_${e.toFixed(2)}_${o.toFixed(2)}`;return Q(a,()=>{const i=t*.5,r=t*.29,n=e*.74,c=new ia;c.moveTo(-i,0),c.lineTo(i,0),c.lineTo(i*.94,e*.66),c.quadraticCurveTo(i*.75,e*.94,0,e),c.quadraticCurveTo(-i*.75,e*.94,-i*.94,e*.66),c.closePath();const l=new hn;l.moveTo(-r,.01),l.lineTo(r,.01),l.lineTo(r,n*.62),l.quadraticCurveTo(r*.82,n*.92,0,n),l.quadraticCurveTo(-r*.82,n*.92,-r,n*.62),l.closePath(),c.holes.push(l);const h=new ra(c,{depth:o,bevelEnabled:!0,bevelSegments:2,bevelSize:.018,bevelThickness:.018});return h.translate(0,0,-o*.5),h.computeVertexNormals(),h})}function Ts(t,e){const o=`flame_drop_${t.toFixed(3)}_${e.toFixed(3)}`;return Q(o,()=>{const a=[new F(.001,0),new F(t*.85,e*.18),new F(t,e*.36),new F(t*.62,e*.68),new F(t*.22,e*.88),new F(.001,e)],i=new wt(a,12);return i.computeVertexNormals(),i})}function Ti(t){const e=`brazier_bowl_${t.toFixed(3)}`;return Q(e,()=>{const o=[new F(.001,0),new F(t*.58,.02),new F(t*.92,.09),new F(t*1.06,.15),new F(t*.95,.16),new F(t*.78,.08),new F(.001,.07)],a=new wt(o,12);return a.computeVertexNormals(),a})}function Gi(t){const e=`coral_chalice_${t.toFixed(3)}`;return Q(e,()=>{const o=[new F(.001,0),new F(t*.42,.02),new F(t*.86,.09),new F(t,.14),new F(t*.88,.15),new F(t*.55,.08),new F(.001,.06)],a=new wt(o,12),i=a.attributes.position;for(let r=0;r<i.count;r++){const n=i.getX(r),c=i.getZ(r),l=Math.atan2(c,n),h=1+.09*Math.sin(l*7);i.setX(r,n*h),i.setZ(r,c*h)}return a.computeVertexNormals(),a})}function Gs(t){const e=`pearl_shell_${t.toFixed(3)}`;return Q(e,()=>{const o=[new F(.001,0),new F(t*.52,.015),new F(t,.065),new F(t*.92,.075),new F(.001,.03)],a=new wt(o,10,-Math.PI*.65,Math.PI*1.3);return a.computeVertexNormals(),a})}function Fi(t,e){const o=`bridge_arch_vault_${t.toFixed(2)}_${e.toFixed(2)}`;return Q(o,()=>{const a=t*.5,i=new ia;i.moveTo(-a,.56),i.quadraticCurveTo(0,.92,a,.56),i.lineTo(a,.34),i.lineTo(a*.78,.34),i.quadraticCurveTo(0,.78,-a*.78,.34),i.lineTo(-a,.34),i.closePath();const r=new ra(i,{depth:e,bevelEnabled:!0,bevelSegments:2,bevelSize:.016,bevelThickness:.016});return r.translate(0,0,-e*.5),r.computeVertexNormals(),r})}function ki(t,e){const o=`bridge_parapet_${t.toFixed(2)}_${e.toFixed(3)}`;return Q(o,()=>{const a=t*.5,i=new ia;i.moveTo(-a,.56),i.quadraticCurveTo(0,.92,a,.56),i.lineTo(a,.71),i.quadraticCurveTo(0,1.07,-a,.71),i.closePath();const r=new ra(i,{depth:e,bevelEnabled:!0,bevelSegments:1,bevelSize:.008,bevelThickness:.008});return r.translate(0,0,-e*.5),r.computeVertexNormals(),r})}const Ut=wn();let Va="HIGH",po=.58;function vl(t){Va=t}function gl(t,e,o=.22,a=.58){Ut.uWindTime.value=e,Ut.uWindGust.value=is(Ut.uWindGust.value,Math.max(0,Math.min(1.4,o)),3,t),po=vn(po,a,1.8,t),Ut.uWindDir.value.set(Math.cos(po),Math.sin(po))}function eo(t,e,o=Va){return bn({tintHex:t,envMap:e,quality:o})}const ya=new R,zt=new R,Fs=new Ee,To=new dn,hs=new $(1,1,1);function Pe(t,e,o,a){const i=a??("color"in t&&t.color instanceof $?t.color.clone():new $(1,1,1));return t.userData.staticMergeCarrier={key:e,carrierMaterial:o,tintColor:i},t}function ha(t,e){const a=new $(t).clone().lerp(hs,.28);return new $(a.r*e,a.g*e,a.b*e)}function Ct(t,e){t.updateMatrixWorld(!0),Fs.copy(t.matrixWorld).invert();const o=new Map,a=new Set,i=l=>{l instanceof u&&l.geometry&&a.add(l.geometry);for(let h=0;h<l.children.length;h++)i(l.children[h])},r=l=>{if(l!==t&&e?.has(l)){i(l);return}if(l!==t&&l instanceof u){const h=l.material,s=l.geometry;if(l.visible&&!Array.isArray(h)&&!!h&&(!(h instanceof Ze)||!!h.userData?.allowStaticMerge)&&!h.userData?.skipStaticMerge&&!!s?.attributes?.position){const m=h,v=m.userData?.staticMergeCarrier,w=v?v.carrierMaterial:m,d=`${w.uuid}|${l.renderOrder}`;let f=o.get(d);f||(f={material:w,useVertexColors:v?!0:!!w.vertexColors,renderOrder:l.renderOrder,castShadow:!1,receiveShadow:!1,entries:[]},o.set(d,f)),l.castShadow&&(f.castShadow=!0),l.receiveShadow&&(f.receiveShadow=!0),f.entries.push({mesh:l,relMatrix:Fs.clone().multiply(l.matrixWorld),tintColor:v?v.tintColor:hs})}else s&&a.add(s)}else l===t&&l instanceof u&&l.geometry&&a.add(l.geometry);for(let h=0;h<l.children.length;h++)r(l.children[h])};r(t);for(const l of o.values())if(l.entries.length<2)for(let h=0;h<l.entries.length;h++)a.add(l.entries[h].mesh.geometry);const n=new Set;for(const l of o.values()){if(l.entries.length<2)continue;let h=0,s=0;for(let S=0;S<l.entries.length;S++){const P=l.entries[S].mesh.geometry,k=P.attributes.position;h+=k.count,s+=P.index?P.index.count:k.count}if(h===0||s===0)continue;const p=new Float32Array(h*3),m=new Float32Array(h*3),v=new Float32Array(h*2),w=l.useVertexColors?new Float32Array(h*3):null,d=h>65535?new Uint32Array(s):new Uint16Array(s);let f=0,x=0;for(let S=0;S<l.entries.length;S++){const{mesh:P,relMatrix:k,tintColor:A}=l.entries[S],C=P.geometry,O=C.attributes.position,G=C.attributes.normal,U=C.attributes.uv,W=C.attributes.color,L=O.count,q=k.determinant()<0;To.getNormalMatrix(k);for(let _=0;_<L;_++){ya.set(O.getX(_),O.getY(_),O.getZ(_)).applyMatrix4(k);const I=(f+_)*3;if(p[I]=ya.x,p[I+1]=ya.y,p[I+2]=ya.z,G){zt.set(G.getX(_),G.getY(_),G.getZ(_)).applyMatrix3(To);const V=zt.length();V>1e-6?zt.multiplyScalar(1/V):zt.set(0,1,0),m[I]=zt.x,m[I+1]=zt.y,m[I+2]=zt.z}else m[I]=0,m[I+1]=1,m[I+2]=0;const Y=(f+_)*2;U?(v[Y]=U.getX(_),v[Y+1]=U.getY(_)):(v[Y]=0,v[Y+1]=0),w&&(w[I]=A.r*(W?W.getX(_):1),w[I+1]=A.g*(W?W.getY(_):1),w[I+2]=A.b*(W?W.getZ(_):1))}const j=C.index;if(j){const _=j.count;for(let I=0;I<_;I+=3){const Y=f+j.getX(I),V=f+j.getX(I+1),T=f+j.getX(I+2);d[x++]=Y,d[x++]=q?T:V,d[x++]=q?V:T}}else for(let _=0;_<L;_+=3){const I=f+_,Y=f+_+1,V=f+_+2;d[x++]=I,d[x++]=q?V:Y,d[x++]=q?Y:V}f+=L}for(let S=0;S<l.entries.length;S++){const P=l.entries[S].mesh,k=P.geometry;P.parent?.remove(P),k&&!k.userData?.sharedCachedGeometry&&!a.has(k)&&!n.has(k)&&(n.add(k),k.dispose())}const y=new kt;y.setAttribute("position",new dt(p,3)),y.setAttribute("normal",new dt(m,3)),y.setAttribute("uv",new dt(v,2)),w&&y.setAttribute("color",new dt(w,3)),y.setIndex(new dt(d,1)),y.computeBoundingSphere();const b=new u(y,l.material);b.castShadow=l.castShadow,b.receiveShadow=l.receiveShadow,b.renderOrder=l.renderOrder,t.add(b)}const c=l=>{if(!(l!==t&&e?.has(l)))for(let h=l.children.length-1;h>=0;h--){const s=l.children[h];c(s),s!==t&&!e?.has(s)&&s.type==="Group"&&s.children.length===0&&l.remove(s)}};c(t)}const Ei={},ks=new WeakMap;function Ot(t,e){return t.userData.sharedCachedMaterial=!0,e&&Object.assign(t.userData,e),t}function qa(t){const e=t??Ei,o=ks.get(e);if(o)return o;const a=no(),i=xa(),r=Cn(),n=Ot(new le({color:"#ffffff",vertexColors:!0,map:a.map,normalMap:a.normalMap,normalScale:new F(.95,.95),roughnessMap:a.roughnessMap,roughness:.84,metalness:.02,envMap:t,envMapIntensity:.48}));Ga(n,{waterlineMinY:0,waterlineMaxY:.38});const c=Ot(new le({color:"#ffffff",vertexColors:!0,map:i.map,normalMap:i.normalMap,normalScale:new F(.75,.75),roughnessMap:i.roughnessMap,roughness:.74,metalness:.03,envMap:t,envMapIntensity:.5})),l=Ot(_t({variant:"GILDED_GOLD",colorHex:"#ffffff",emissiveHex:"#b45309",emissiveIntensity:.05,envMap:t}));l.vertexColors=!0;const h=Ot(new $e({color:"#ffffff",vertexColors:!0})),s=Ot(new le({color:"#ffffff",vertexColors:!0,map:r.map,normalMap:r.normalMap,normalScale:new F(1.02,1.02),roughnessMap:r.roughnessMap,roughness:.56,envMap:t,envMapIntensity:.5})),p=Ot(Fa({colorHex:"#ffffff",roughness:.42,clearcoat:.38,envMap:t}));p.vertexColors=!0,p.side=Me;const m=Ot(new le({color:"#ffffff",vertexColors:!0,roughness:.48,metalness:.08,side:Me,envMap:t})),v=Ot(new Ua({color:"#06b6d4",emissive:"#0891b2",emissiveIntensity:.42,roughness:.06,metalness:.08,clearcoat:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,envMap:t})),w=Ot(new $e({color:new $(1.12,.76,.3),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),d=Ot(new $e({color:new $(1.38,1.05,.32),side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),x=Ot(ka({baseColorHex:"#ffffff",crownHighlightHex:"#bef264",underShadowScale:.56,crownMinY:.36,crownMaxY:1.22,envMap:t,windUniforms:Ut,windOptions:{anchorY:.12,fullSwayY:1.15,amplitude:.13,frequency:2.3,flutter:.022}}),{requiresPlateauLocalY:!0});x.vertexColors=!0;const y=Ot(ka({baseColorHex:"#16a34a",crownHighlightHex:"#bbf7d0",crownMinY:0,crownMaxY:.12,envMap:t,windUniforms:Ut,windOptions:{anchorY:0,fullSwayY:.15,amplitude:.07,frequency:3.1,flutter:.018}}),{requiresPlateauLocalY:!0}),b=Ot(ka({baseColorHex:"#1f6f4a",crownHighlightHex:"#a7f3d0",crownMinY:.3,crownMaxY:1.04,envMap:t,windUniforms:Ut,windOptions:{anchorY:.1,fullSwayY:1,amplitude:.16,frequency:2.8,flutter:.025}}),{requiresPlateauLocalY:!0}),S={value:0},P=Ot(new Ze({uniforms:{uTime:S,uGold:{value:new $("#fbbf24")},uCyan:{value:new $("#38bdf8")}},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          float u = clamp(uv.x, 0.0, 1.0);
          float arch = 4.0 * u * (1.0 - u) * 0.18;
          vec3 p = position + vec3(0.0, arch, 0.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uGold;
        uniform vec3 uCyan;
        varying vec2 vUv;
        void main() {
          float cross = 1.0 - abs(vUv.y * 2.0 - 1.0);
          cross = pow(max(clamp(cross, 0.0, 1.0), 0.0001), 2.2);
          float endFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
          float flow = 0.5 + 0.5 * sin(vUv.x * 18.0 - uTime * 4.8);
          vec3 col = mix(uCyan, uGold, flow) * (1.35 + 0.35 * flow);
          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(8.5)), clamp(cross * endFade * 0.85, 0.0, 1.0));
        }
      `}),{allowCrossBatchMerge:!0}),k=Ot(new le({color:"#fff7ed",emissive:"#d97706",emissiveIntensity:.18,roughness:.44,side:Me}));io(k,Ut,{anchorY:.24,fullSwayY:.88,amplitude:.065,frequency:3.1,flutter:.02});const A=Ot(ui(Ut,{coreColorHex:"#fef08a",outerColorHex:"#f97316",phaseOffset:0}),{allowStaticMerge:!0,allowCrossBatchMerge:!0}),C={wetCliffCarrierMat:n,decorMasonryCarrierMat:c,decorBrassCarrierMat:l,decorHdrGlowCarrierMat:h,shingleRoofCarrierMat:s,woodCarrierMat:p,coralShellCarrierMat:m,lagoonWaterMat:v,sharedVillageWinMat:w,floorRuneMat:d,pineCanopyCarrierMat:x,fernMat:y,cliffPineMat:b,druzeMatsByQuality:new Map,spireGlassByKey:new Map,skiffSailMat:k,brazierFlameMat:A,bridgeEnergyStreamMat:P,bridgeStreamTimeUniform:S};return ks.set(e,C),C}function Wi(t,e,o){const a=t.druzeMatsByQuality.get(e);if(a)return a;const i=Ot(As({rootColorHex:"#1e1b4b",midColorHex:"#0284c7",tipColorHex:"#2dd4bf",minY:0,maxY:1.05,quality:e,envMap:o}),{requiresPlateauLocalY:!0}),r=Ot(As({rootColorHex:"#312e81",midColorHex:"#0ea5e9",tipColorHex:"#67e8f9",minY:0,maxY:.85,quality:e,envMap:o}),{requiresPlateauLocalY:!0}),n={druzeMatA:i,druzeMatB:r};return t.druzeMatsByQuality.set(e,n),n}function wl(t,e,o){const a=new E;a.name="ArchipelagoStaticCombatBatch";const i=new E;i.position.set(0,0,0);const r=new E;r.position.set(0,.66,0),a.add(i,r),a.updateMatrixWorld(!0);const n=i.matrixWorld.clone().invert(),c=r.matrixWorld.clone().invert(),l=new Set,h=[],s=Va==="PERFORMANCE";for(const y of t){y.group.updateMatrixWorld(!0),h.push(y.group);for(let b=0;b<y.windmillBlades.length;b++)l.add(y.windmillBlades[b]);for(let b=0;b<y.swayingTrees.length;b++)l.add(y.swayingTrees[b]);if(!s){if(y.mooredBoats)for(let b=0;b<y.mooredBoats.length;b++)l.add(y.mooredBoats[b]);y.spireCrown&&l.add(y.spireCrown)}}for(const y of e)y.updateMatrixWorld(!0),h.push(y);if(o)for(const y of o)y.group.updateMatrixWorld(!0),h.push(y.group),l.add(y.rotatableBody),l.add(y.selectionRing),y.waistRunesPivot&&l.add(y.waistRunesPivot);const p=new Map,m=new Map,v=y=>{if(!(!y.visible||l.has(y))){if(y instanceof u){const b=y.material,S=y.geometry;if(!Array.isArray(b)&&!!b&&(!(b instanceof Ze)||!!b.userData?.allowCrossBatchMerge)&&!b.userData?.skipStaticMerge&&!!S?.attributes?.position){const k=b,A=k.userData?.staticMergeCarrier,C=A?A.carrierMaterial:k,O=!!C.userData?.requiresPlateauLocalY,G=O?m:p,U=O?c:n,W=`${C.uuid}|${y.renderOrder}`;let L=G.get(W);L||(L={material:C,useVertexColors:A?!0:!!C.vertexColors,renderOrder:y.renderOrder,castShadow:!1,receiveShadow:!1,entries:[]},G.set(W,L)),y.castShadow&&(L.castShadow=!0),y.receiveShadow&&(L.receiveShadow=!0),L.entries.push({mesh:y,relMatrix:U.clone().multiply(y.matrixWorld),tintColor:A?A.tintColor:hs})}}for(let b=0;b<y.children.length;b++)v(y.children[b])}};for(let y=0;y<h.length;y++)v(h[y]);const w=[],d=[],f=(y,b)=>{for(const S of y.values()){if(S.entries.length<2)continue;let P=0,k=0;for(let _=0;_<S.entries.length;_++){const I=S.entries[_].mesh.geometry,Y=I.attributes.position;P+=Y.count,k+=I.index?I.index.count:Y.count}if(P===0||k===0)continue;const A=new Float32Array(P*3),C=new Float32Array(P*3),O=new Float32Array(P*2),G=S.useVertexColors?new Float32Array(P*3):null,U=P>65535?new Uint32Array(k):new Uint16Array(k);let W=0,L=0;for(let _=0;_<S.entries.length;_++){const{mesh:I,relMatrix:Y,tintColor:V}=S.entries[_],T=I.geometry,X=T.attributes.position,K=T.attributes.normal,Z=T.attributes.uv,H=T.attributes.color,N=X.count,B=Y.determinant()<0;To.getNormalMatrix(Y);for(let D=0;D<N;D++){ya.set(X.getX(D),X.getY(D),X.getZ(D)).applyMatrix4(Y);const ae=(W+D)*3;if(A[ae]=ya.x,A[ae+1]=ya.y,A[ae+2]=ya.z,K){zt.set(K.getX(D),K.getY(D),K.getZ(D)).applyMatrix3(To);const Se=zt.length();Se>1e-6?zt.multiplyScalar(1/Se):zt.set(0,1,0),C[ae]=zt.x,C[ae+1]=zt.y,C[ae+2]=zt.z}else C[ae]=0,C[ae+1]=1,C[ae+2]=0;const re=(W+D)*2;Z?(O[re]=Z.getX(D),O[re+1]=Z.getY(D)):(O[re]=0,O[re+1]=0),G&&(G[ae]=V.r*(H?H.getX(D):1),G[ae+1]=V.g*(H?H.getY(D):1),G[ae+2]=V.b*(H?H.getZ(D):1))}const z=T.index;if(z){const D=z.count;for(let ae=0;ae<D;ae+=3){const re=W+z.getX(ae),Se=W+z.getX(ae+1),De=W+z.getX(ae+2);U[L++]=re,U[L++]=B?De:Se,U[L++]=B?Se:De}}else for(let D=0;D<N;D+=3){const ae=W+D,re=W+D+1,Se=W+D+2;U[L++]=ae,U[L++]=B?Se:re,U[L++]=B?re:Se}W+=N,I.visible=!1,d.push(I)}const q=new kt;q.setAttribute("position",new dt(A,3)),q.setAttribute("normal",new dt(C,3)),q.setAttribute("uv",new dt(O,2)),G&&q.setAttribute("color",new dt(G,3)),q.setIndex(new dt(U,1)),q.computeBoundingSphere(),w.push(q);const j=new u(q,S.material);j.castShadow=S.castShadow,j.receiveShadow=S.receiveShadow,j.renderOrder=S.renderOrder,b.add(j)}};f(p,i),f(m,r);let x=!1;return{group:a,mergedMeshCount:w.length,hiddenSourceCount:d.length,restoreAndDispose(){if(!x){x=!0;for(let y=0;y<d.length;y++)d[y].visible=!0;d.length=0;for(let y=0;y<w.length;y++)w[y].dispose();w.length=0,i.clear(),r.clear(),a.clear()}}}}function Pn(t,e,o,a,i=1){const r=new E;r.scale.setScalar(i);const n=Q("brazier_leg",()=>new we(.016,.022,.26,6));for(let v=0;v<3;v++){const w=v*Math.PI*2/3,d=new u(n,t);d.position.set(Math.cos(w)*.075,.12,Math.sin(w)*.075),d.rotation.z=Math.cos(w)*.22,d.rotation.x=-Math.sin(w)*.22,r.add(d)}const c=new u(Ti(.145),t);c.position.y=.2,c.castShadow=!0,r.add(c);const l=new u(Q("brazier_rim",()=>new fe(.148,.014,6,16)),e);l.rotation.x=Math.PI/2,l.position.y=.345,r.add(l);const h=new u(Q("brazier_coals",()=>{const v=new Qt(.115,10,6);return v.scale(1,.42,1),v}),o);h.position.y=.32,r.add(h);const s=qa(null).brazierFlameMat,p=Q("brazier_dual_flame_v2",()=>{const v=Ts(.105,.34).toNonIndexed();v.translate(0,.31,0);const w=Ts(.068,.23).toNonIndexed();w.rotateY(1.4),w.translate(.03,.32,-.02);const d=v.attributes.position.count,f=w.attributes.position.count,x=new Float32Array((d+f)*3),y=new Float32Array((d+f)*3),b=new Float32Array((d+f)*2);x.set(v.attributes.position.array,0),x.set(w.attributes.position.array,d*3),y.set(v.attributes.normal.array,0),y.set(w.attributes.normal.array,d*3),b.set(v.attributes.uv.array,0),b.set(w.attributes.uv.array,d*2),v.dispose(),w.dispose();const S=new kt;return S.setAttribute("position",new dt(x,3)),S.setAttribute("normal",new dt(y,3)),S.setAttribute("uv",new dt(b,2)),S.computeBoundingSphere(),S}),m=new u(p,s);return m.renderOrder=6,r.add(m),r}function yl(t){const e=new E,o=xa(),a=Da({variant:"BASALT",colorHex:"#ffffff",normalScale:1.05,enableWaterlineWetness:!0,waterlineMinY:0,waterlineMaxY:.38,envMap:t});a.vertexColors=!0;const i=Pe(Da({variant:"BASALT",colorHex:"#1f2e43",normalScale:1.08,enableWaterlineWetness:!0,waterlineMinY:0,waterlineMaxY:.38,envMap:t}),"beacon_cliff_carrier",a),r=Pe(Da({variant:"BASALT",colorHex:"#28364a",normalScale:.92,enableWaterlineWetness:!0,waterlineMinY:0,waterlineMaxY:.38,envMap:t}),"beacon_cliff_carrier",a),n=new $("#dde5ef"),c=new le({color:n.clone(),map:o.map,normalMap:o.normalMap,normalScale:new F(1.08,1.08),roughnessMap:o.roughnessMap,roughness:.68,metalness:.04,envMap:t,envMapIntensity:.62}),l=Pe(new le({color:new $("#94a3b8"),map:o.map,normalMap:o.normalMap,normalScale:new F(1.02,1.02),roughnessMap:o.roughnessMap,roughness:.76,metalness:.03,envMap:t,envMapIntensity:.54}),"beacon_cliff_carrier",a);Ga(l,{waterlineMinY:0,waterlineMaxY:.38});const h=_t({variant:"GILDED_GOLD",colorHex:"#ffffff",emissiveHex:"#b45309",emissiveIntensity:.05,envMap:t});h.vertexColors=!0;const s=Pe(_t({variant:"BRONZE",colorHex:"#8c5828",emissiveHex:"#000000",emissiveIntensity:0,envMap:t}),"beacon_metal_carrier",h),p=Pe(_t({variant:"BRASS",colorHex:"#d99b38",emissiveHex:"#b45309",emissiveIntensity:.06,envMap:t}),"beacon_metal_carrier",h),m=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#d97706",emissiveIntensity:.12,envMap:t}),"beacon_metal_carrier",h),v=hi({colorHex:"#2b7c74",envMap:t}),w=new $e({color:"#ffffff",vertexColors:!0}),d=Pe(Xt({colorHex:"#f59e0b",hdrIntensity:1.32}),"beacon_hdr_glow_carrier",w,ha("#f59e0b",1.32)),f=Pe(Xt({colorHex:"#ea580c",hdrIntensity:1.45}),"beacon_hdr_glow_carrier",w,ha("#ea580c",1.45)),x=eo("#e0f2fe",t),y=eo("#bae6fd",t),b=new $e({color:new $(1.75,1.45,.82)}),S=Pe(new $e({color:new $(1.16,.84,.38)}),"beacon_hdr_glow_carrier",w,new $(1.16,.84,.38)),P=Qa([{y:-.95,radius:xt.HEX_SIZE*1.25,cragAmount:.15},{y:-.38,radius:xt.HEX_SIZE*1.16,cragAmount:.15},{y:.16,radius:xt.HEX_SIZE*1.08,cragAmount:.11},{y:.58,radius:xt.HEX_SIZE*.99,cragAmount:.07},{y:.92,radius:xt.HEX_SIZE*.91,cragAmount:.03},{y:1.02,radius:xt.HEX_SIZE*.84,cragAmount:0}],7),k=new u(P,i);k.castShadow=!0,k.receiveShadow=!0,e.add(k);const A=[{ang:.22,dist:2.12,topY:.86,r:.4},{ang:.52,dist:2.3,topY:.52,r:.34},{ang:1.24,dist:2.08,topY:1.04,r:.42},{ang:1.62,dist:2.26,topY:.64,r:.34},{ang:2.25,dist:2.1,topY:.94,r:.39},{ang:2.98,dist:2.04,topY:1.12,r:.44},{ang:3.38,dist:2.26,topY:.68,r:.36},{ang:4.12,dist:2.12,topY:.98,r:.41},{ang:4.86,dist:2.08,topY:.84,r:.38}];for(let te=0;te<A.length;te++){const oe=A[te],ue=-.92,_e=oe.topY-ue,Ue=[new F(oe.r*1.14,0),new F(oe.r*1.02,_e*.82),new F(oe.r*.9,_e*.96),new F(.001,_e)],qe=new u(new wt(Ue,6),te%2===0?i:r);qe.position.set(Math.cos(oe.ang)*oe.dist,ue,Math.sin(oe.ang)*oe.dist),qe.rotation.y=oe.ang*1.3,qe.castShadow=!0,qe.receiveShadow=!0,e.add(qe)}const C=Math.PI/6,O=[new F(1.74,.94),new F(1.7,1.14),new F(1.62,1.22),new F(1.58,1.45),new F(.01,1.45)],G=new u(new wt(O,8),l);G.rotation.y=Math.PI/8-C,G.castShadow=!0,G.receiveShadow=!0,e.add(G);const U=new u(new fe(1.58,.045,8,8),c);U.rotation.x=Math.PI/2,U.rotation.z=C-Math.PI/8,U.position.y=1.45,e.add(U);const W=new we(.032,.04,.22,8),L=new Qt(.042,8,6),q=new Ae(.09,.15,.42);for(let te=0;te<16;te++){const oe=te*Math.PI*2/16,ue=Math.atan2(Math.sin(oe-C),Math.cos(oe-C));if(Math.abs(ue)<.42)continue;const _e=1.52,Ue=Math.cos(oe)*_e,qe=Math.sin(oe)*_e,gt=new u(W,s);gt.position.set(Ue,1.56,qe),gt.castShadow=!0,e.add(gt);const At=new u(L,m);if(At.position.set(Ue,1.68,qe),e.add(At),te%2===1){const qt=(te+1)*Math.PI*2/16,Wa=Math.atan2(Math.sin(qt-C),Math.cos(qt-C));if(Math.abs(Wa)>=.42){const ma=oe+Math.PI/16,fa=new u(q,c);fa.position.set(Math.cos(ma)*1.51,1.51,Math.sin(ma)*1.51),fa.rotation.y=-ma,fa.castShadow=!0,fa.receiveShadow=!0,e.add(fa)}}}const j=new u(new fe(1.52,.022,8,32,Math.PI*1.76),p);j.rotation.x=Math.PI/2,j.rotation.z=C+Math.PI*.12,j.position.y=1.64,e.add(j);const _=new E;_.rotation.y=-C;const I=new E;I.position.set(1.58,1.18,0);const Y=new u(new Ae(.38,.72,.62),l);Y.position.set(-.14,.36,0),I.add(Y);const V=new u(Rn(.76,.78,.28),c);V.rotation.y=Math.PI/2,V.castShadow=!0,V.receiveShadow=!0,I.add(V);const T=new u(Io(.84,.24,.36),r);T.rotation.y=Math.PI/2,T.position.set(.02,.72,0),T.castShadow=!0,I.add(T);const X=new u(zo(.48,.62,.05),s);X.rotation.y=Math.PI/2,X.position.set(.135,.31,0),I.add(X);const K=Q("keeper_door_flat_glow",()=>{const _e=new ia;_e.moveTo(-.185,0),_e.lineTo(.185,0),_e.lineTo(.185,.3074),_e.quadraticCurveTo(.185*.88,.53*.88,0,.53),_e.quadraticCurveTo(-.185*.88,.53*.88,-.185,.3074),_e.closePath();const Ue=new ra(_e,{depth:.024,bevelEnabled:!1,curveSegments:8});return Ue.translate(0,-.53*.5,-.012),Ue.computeVertexNormals(),Ue}),Z=new u(K,d);Z.rotation.y=Math.PI/2,Z.position.set(.198,.295,0),I.add(Z);const H=new u(new Ae(.026,.5,.032),s);H.position.set(.226,.285,0);const N=new u(new Ae(.026,.03,.36),m);N.position.set(.226,.365,0);const B=new u(ze(.072,.088,8),m);B.position.set(.2,.76,0),I.add(H,N,B),_.add(I);for(const te of[-1,1]){const oe=new u(new we(.12,.15,.24,8),c);oe.position.set(1.62,1.24,te*.52),oe.castShadow=!0,_.add(oe);const ue=Pn(s,m,f,te>0?0:2.1,.92);ue.position.set(1.62,1.36,te*.52),_.add(ue)}for(let te=0;te<4;te++){const oe=new u(new Ae(.18,.11,.62-te*.03),l);oe.position.set(1.74+te*.095,1.12-te*.095,0),oe.castShadow=!0,oe.receiveShadow=!0,_.add(oe)}const z=new u(new Ae(.32,.36,.74),l);z.position.set(1.98,.68,0),z.castShadow=!0,z.receiveShadow=!0,_.add(z);for(const te of[-1,1]){const oe=new u(new Ae(.46,.18,.085),c);oe.position.set(1.88,.96,te*.33),oe.rotation.z=-.68,oe.castShadow=!0,_.add(oe);const ue=new u(new Ae(.48,.032,.042),p);ue.position.set(1.88,1.08,te*.33),ue.rotation.z=-.68,_.add(ue)}const D=new u(new we(.024,.034,.64,8),s);D.position.set(2.02,1.16,.32);const ae=new u(ze(.072,.11,6),d);ae.position.set(2.02,1.52,.32);const re=new u(new Ft(.088,.07,6),m);re.position.set(2.02,1.62,.32),_.add(D,ae,re);const Se=new u(new we(.02,.028,.88,6),p);Se.position.set(2.02,1.28,-.32),_.add(Se);const De=new le({color:"#fbbf24",emissive:"#b45309",emissiveIntensity:.22,roughness:.48,side:Me});io(De,Ut,{anchorY:0,fullSwayY:.38,amplitude:.11,frequency:3.5,flutter:.035});const Ge=new mt(.36,.2,5,2);Ge.translate(.18,.1,0);const ft=new u(Ge,De);ft.position.set(2.02,1.48,-.32),_.add(ft),e.add(_);const Bt=[new F(1.46,1.45),new F(1.42,1.62),new F(1.33,1.7),new F(1.31,1.78)],lt=new u(new wt(Bt,16),r);lt.castShadow=!0,lt.receiveShadow=!0,e.add(lt);const ht=[new F(1.29,1.76),new F(1.18,2.38),new F(1.07,3.04),new F(.98,3.58),new F(.95,3.76),new F(1.12,3.86),new F(1.26,3.93),new F(1.28,3.98),new F(.01,3.98)],vt=new u(new wt(ht,16),c);vt.castShadow=!0,vt.receiveShadow=!0,e.add(vt);const it=[{y:1.8,r:1.3,tube:.044,mat:p},{y:2.68,r:1.13,tube:.038,mat:m},{y:3.56,r:.99,tube:.038,mat:p},{y:3.96,r:1.28,tube:.042,mat:m}];for(const te of it){const oe=new u(new fe(te.r,te.tube,10,32),te.mat);oe.rotation.x=Math.PI/2,oe.position.y=te.y,e.add(oe)}const ye=C+Math.PI/4;for(let te=0;te<4;te++){const oe=ye+te*Math.PI/2,ue=new E;ue.rotation.y=-oe;const _e=[new F(.24,1.45),new F(.21,2.25),new F(.16,2.62),new F(.01,2.7)],Ue=new u(new wt(_e,6),c);Ue.position.set(1.42,0,0),Ue.castShadow=!0,Ue.receiveShadow=!0,ue.add(Ue);const qe=new u(new Ae(.36,1.05,.22),c);qe.position.set(1.26,1.98,0),qe.castShadow=!0,qe.receiveShadow=!0,ue.add(qe);const gt=new u(new Ae(.32,.07,.26),r);gt.position.set(1.36,2.56,0),gt.rotation.z=-.35,ue.add(gt);const At=new Zt(new R(1.38,2.54,0),new R(1.28,3.08,0),new R(.99,3.32,0)),qt=new u(new Rt(At,10,.075,6,!1),c);qt.castShadow=!0,ue.add(qt);const Wa=new u(new Ae(.045,.86,.24),s);Wa.position.set(1.52,1.96,0);const ma=new u(ze(.085,.22,6),m);ma.position.set(1.42,2.86,0),ue.add(Wa,ma),e.add(ue)}const pe=zo(.34,.86,.14),Fe=zo(.22,.72,.06);for(let te=0;te<4;te++){const oe=C+te*Math.PI/2,ue=new E;ue.rotation.y=-oe,ue.position.y=3.06;const _e=new u(pe,l);_e.position.set(1.04,0,0),_e.rotation.y=Math.PI/2,_e.rotation.z=-.07,ue.add(_e);const Ue=new u(Fe,S);Ue.position.set(1.105,-.01,0),Ue.rotation.y=Math.PI/2,Ue.rotation.z=-.07,ue.add(Ue);const qe=new u(new Ae(.026,.68,.024),s);qe.position.set(1.152,-.015,0),qe.rotation.z=-.07;const gt=new u(new Ae(.026,.024,.22),m);gt.position.set(1.145,.08,0),gt.rotation.z=-.07,ue.add(qe,gt),e.add(ue)}const Le=new Ae(.22,.18,.09);for(let te=0;te<12;te++){const oe=te*Math.PI*2/12,ue=new u(Le,c);ue.position.set(Math.cos(oe)*1.12,3.84,Math.sin(oe)*1.12),ue.rotation.y=-oe,ue.rotation.z=.38,e.add(ue)}const J=3.98,xe=new u(new fe(1.22,.03,8,32),m);xe.rotation.x=Math.PI/2,xe.position.y=J+.22,e.add(xe);const Be=new u(new fe(1.02,.044,10,32),p);Be.rotation.x=Math.PI/2,Be.position.y=5.06,e.add(Be);const Ne=new we(.044,.056,1.08,10),tt=new we(.024,.032,.22,8);for(let te=0;te<12;te++){const oe=te*Math.PI*2/12,ue=Math.cos(oe),_e=Math.sin(oe),Ue=new u(tt,s);if(Ue.position.set(ue*1.22,J+.11,_e*1.22),e.add(Ue),te%2===0){const qe=new u(Ne,s);qe.position.set(ue*.98,J+.54,_e*.98),qe.castShadow=!0,e.add(qe);const gt=new u(new we(.085,.052,.08,8),m);gt.position.set(ue*.98,5.01,_e*.98);const At=new u(new we(.068,.082,.07,8),m);At.position.set(ue*.98,J+.035,_e*.98),e.add(gt,At);const qt=new u(ze(.06,.11,6),m);qt.position.set(ue*1.22,J+.3,_e*1.22),e.add(qt)}}for(let te=0;te<6;te++){const oe=te*Math.PI/3,ue=(te+1)*Math.PI/3,_e=(oe+ue)*.5,Ue=new Zt(new R(Math.cos(oe)*.98,4.92,Math.sin(oe)*.98),new R(Math.cos(_e)*1.02,5.06,Math.sin(_e)*1.02),new R(Math.cos(ue)*.98,4.92,Math.sin(ue)*.98)),qe=new u(new Rt(Ue,8,.022,6,!1),m);e.add(qe)}const at=[new F(1.06,5.05),new F(.98,5.16),new F(.76,5.3),new F(.42,5.4),new F(.14,5.45),new F(.001,5.47)],Ie=new u(new wt(at,18),v);Ie.castShadow=!0,e.add(Ie);for(let te=0;te<6;te++){const oe=te*Math.PI/3,ue=new ba([new R(Math.cos(oe)*1.05,5.06,Math.sin(oe)*1.05),new R(Math.cos(oe)*.78,5.29,Math.sin(oe)*.78),new R(Math.cos(oe)*.36,5.41,Math.sin(oe)*.36),new R(0,5.47,0)]),_e=new u(new Rt(ue,10,.024,6,!1),m);e.add(_e)}const he=new u(new we(.07,.14,.08,10),m);he.position.y=5.48;const ee=new u(new we(.018,.042,.24,8),m);ee.position.y=5.58;const me=new u(new fe(.11,.014,6,18),m);me.position.y=5.58;const We=new u(ze(.065,.1,6),b);We.position.y=5.68,e.add(he,ee,me,We);const Te=new E;Te.position.y=4.55;const He=new u(ze(.3,.44,8),b);Te.add(He);const rt=new u(ze(.38,.54,8),y);Te.add(rt);const ct=new u(ze(.24,.24,6),Pe(new $e({color:new $(.55,1.55,1.95)}),"beacon_hdr_glow_carrier",w,new $(.55,1.55,1.95)));ct.rotation.set(Math.PI/4,Math.PI/4,0),Te.add(ct),e.add(Te);const ot=new E;ot.position.y=4.55;const Qe=new u(new fe(.84,.022,8,36),p);Qe.rotation.x=Math.PI/2,ot.add(Qe);const st=new u(ze(.11,.22,6),m);st.rotation.z=Math.PI/2,st.position.set(-.92,0,0),ot.add(st);for(let te=0;te<4;te++){const oe=te*Math.PI/2+Math.PI/4,ue=new Zt(new R(.52,Math.cos(oe)*.28,Math.sin(oe)*.28),new R(.82,Math.cos(oe)*.4,Math.sin(oe)*.4),new R(1.08,Math.cos(oe)*.42,Math.sin(oe)*.42)),_e=new u(new Rt(ue,8,.022,6,!1),m);ot.add(_e)}const yt=new u(new fe(.42,.048,12,32),m);yt.rotation.y=Math.PI/2,yt.position.x=1.08,ot.add(yt);for(let te=0;te<8;te++){const oe=te*Math.PI/4,ue=new u(ze(.036,.055,6),te%2===0?b:s);ue.position.set(1.1,Math.cos(oe)*.43,Math.sin(oe)*.43),ue.rotation.x=oe,ot.add(ue)}const ut=[.34,.23,.13];for(let te=0;te<ut.length;te++){const oe=new u(new fe(ut[te],.032-te*.004,10,28),x);oe.rotation.y=Math.PI/2,oe.position.x=1.11+te*.022,ot.add(oe)}const bt=[new F(.001,-.06),new F(.28,-.04),new F(.38,0),new F(.26,.045),new F(.12,.072),new F(.001,.085)],Vt=new wt(bt,24);Vt.rotateZ(-Math.PI/2);const ce=new u(Vt,x);ce.position.x=1.1,ot.add(ce);const ne=new $e({color:new $(1.92,1.62,.92)}),se=new u(new un(.28,24),ne);se.rotation.y=Math.PI/2,se.position.x=1.09,ot.add(se);const ve=new E;ve.position.set(.68,0,0);const Ce=new fe(.76,.022,10,44);Ce.rotateY(Math.PI/2),Ce.rotateZ(.22),ve.add(new u(Ce,p));for(let te=0;te<16;te++){const oe=te*Math.PI*2/16,ue=te%4===0,_e=new u(ue?ze(.048,.075,6):new Ae(.022,.075,.022),ue?m:s);_e.position.set(0,Math.cos(oe)*.76,Math.sin(oe)*.76),_e.rotation.x=oe,ve.add(_e)}ot.add(ve);const Re=new E;Re.position.set(.96,0,0);const ge=new fe(.56,.018,10,36);ge.rotateY(Math.PI/2),ge.rotateZ(-.18),Re.add(new u(ge,m));for(let te=0;te<8;te++){const oe=te*Math.PI/4,ue=new u(te%2===0?ze(.038,.055,6):new Ae(.018,.06,.018),te%2===0?m:p);ue.position.set(0,Math.cos(oe)*.56,Math.sin(oe)*.56),ue.rotation.x=oe,Re.add(ue)}ot.add(Re);const je=1.35,Ye=new Ft(.48,je,24,1,!0),Je={uColor:{value:new $("#fbbf24")}},ke=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:Je,vertexShader:`
      varying float vAxialT;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        vAxialT = clamp(0.5 - position.y / ${je.toFixed(2)}, 0.0, 1.0);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalV = safeNormalize3(normalMatrix * normal);
        vViewDir = safeNormalize3(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vAxialT;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      void main() {
        float ndotv = clamp(abs(dot(vNormalV, vViewDir)), 0.0, 1.0);
        float edgeSoft = pow(max(ndotv, 0.0001), 1.85);
        float nearFade = smoothstep(0.0, 0.08, vAxialT);
        float farFade = pow(max(1.0 - vAxialT, 0.0001), 2.1);
        float alpha = clamp(edgeSoft * nearFade * farFade * 0.22, 0.0, 1.0);
        vec3 col = mix(uColor, vec3(1.0, 0.98, 0.92), 0.38) * 1.35;
        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(8.5)), alpha);
      }
    `}),M=new u(Ye,ke),ie=.14;M.rotation.z=Math.PI/2-ie,M.position.set(1.16+Math.cos(ie)*(je*.5),-Math.sin(ie)*(je*.5),0),M.renderOrder=4,M.frustumCulled=!1,ot.add(M),e.add(ot);const de=new u(new Qt(2.68,28,20),new $e({color:"#38bdf8",wireframe:!1,transparent:!0,opacity:0,blending:et,depthWrite:!1}));de.position.y=2.95,de.visible=!1,e.add(de);const be=new E;be.visible=!1;{const te=_t({variant:"VERDIGRIS",colorHex:"#cbd5e1",emissiveHex:"#38bdf8",emissiveIntensity:.18,envMap:t}),oe=Xt({colorHex:"#22d3ee",hdrIntensity:1.55});for(let ue=0;ue<6;ue++){const _e=ue*Math.PI/3,Ue=new E;Ue.rotation.y=-_e,Ue.position.y=4.18;const qe=new u(new Ft(.16,1.05,4),te);qe.scale.set(.32,1,1),qe.rotation.z=-1.08,qe.position.set(1.56,.24,0),Ue.add(qe);const gt=new u(ze(.065,.12,6),oe);gt.rotation.z=-Math.PI/3,gt.position.set(2.04,.48,0),Ue.add(gt),be.add(Ue)}for(let ue=0;ue<3;ue++){const _e=ue*Math.PI*2/3+Math.PI/6,Ue=new u(new we(.02,.042,1.15,6),te);Ue.position.set(Math.cos(_e)*.72,5.45,Math.sin(_e)*.72),Ue.rotation.z=-Math.cos(_e)*.16,Ue.rotation.x=Math.sin(_e)*.16;const qe=new u(new Ea(.09,1),oe);qe.position.set(Math.cos(_e)*.84,6.05,Math.sin(_e)*.84),be.add(Ue,qe)}}e.add(be);const Ve=new E;Ve.visible=!1;{const te=Xt({colorHex:"#fef08a",hdrIntensity:1.65}),oe=new E;oe.position.y=5.74;const ue=new u(new fe(.52,.036,8,32),m);oe.add(ue);for(let _e=0;_e<12;_e++){const Ue=_e*Math.PI*2/12,qe=_e%2===0,gt=qe?.52:.32,At=new u(new Ft(qe?.062:.04,gt,4),qe?m:te);At.position.set(Math.cos(Ue)*(.52+gt*.5),Math.sin(Ue)*(.52+gt*.5),0),At.rotation.z=Ue-Math.PI/2,oe.add(At)}Ve.add(oe)}e.add(Ve);const Mt=te=>{const ue=qn[te]??Ms[te]??Ms.CLASSIC_QUARTZ,_e=new $(ue.towerColorHex);c.color.copy(n).lerp(_e,.15),c.color.r*.299+c.color.g*.587+c.color.b*.114<.68&&c.color.lerp(n,.75),te==="GOLDEN_ASTROLABE"||te==="ETERNAL_SUN_CROWN"?v.color.set("#b47b2a"):v.color.set("#2b7c74"),p.color.set("#d99b38"),p.emissive.set("#92400e"),p.emissiveIntensity=.05,x.color.set(ue.glassTintHex),De.color.set("#fbbf24").lerp(new $(ue.trimColorHex),.25),be.visible=te==="STORM_PETREL",Ve.visible=te==="ETERNAL_SUN_CROWN";const qe=new $(ue.beamDefaultHaloHex),At=new $("#fbbf24").clone().lerp(qe,.45);b.color.setRGB(At.r*1.42+.32,At.g*1.42+.32,At.b*1.42+.32),S.color.setRGB(1.18,.86,.38),ne.color.setRGB(At.r*1.55+.36,At.g*1.55+.36,At.b*1.55+.36),Je.uColor.value.copy(At)};Mt("CLASSIC_QUARTZ"),Ct(Te),Ct(ve),Ct(Re),Ct(ot,new Set([ve,Re,M])),Ct(be),Ct(Ve),Ct(e,new Set([ot,Te,de,be,Ve]));const It=new E;It.name="BeaconHexHarborTerrace";{const te=no(),oe=xa(),ue=Da({variant:"BASALT",colorHex:"#3c4856",normalScale:1.05,enableWaterlineWetness:!0,waterlineMinY:-.1,waterlineMaxY:.28,wetAlbedoScale:.58,wetRoughnessScale:.26,envMap:t});ue.map=te.map;const _e=new le({color:"#9e978c",map:oe.map,normalMap:oe.normalMap,normalScale:new F(.85,.85),roughnessMap:oe.roughnessMap,roughness:.68,metalness:.06,envMap:t,envMapIntensity:.98}),Ue=new le({color:"#c9c1b2",map:oe.map,normalMap:oe.normalMap,normalScale:new F(.92,.92),roughnessMap:oe.roughnessMap,roughness:.64,metalness:.05,envMap:t,envMapIntensity:1.06}),qe=2.355,gt=qe*(Math.sqrt(3)*.5),At=new u(new we(qe*.992,qe*.84,1.18,6),ue);At.position.y=.01,At.castShadow=!0,At.receiveShadow=!0,It.add(At);const qt=new u(new we(qe,qe*.996,.11,6),_e);qt.position.y=.605,qt.castShadow=!0,qt.receiveShadow=!0,It.add(qt);const Wa=qe*.985,ma=new Ae(.15,.024,Wa),fa=.82,Dn=new Ae(fa,.02,.44);for(let Bo=0;Bo<6;Bo++){const lo=Bo*Math.PI/3,ws=Math.cos(lo),ys=Math.sin(lo),co=new u(ma,Ue);co.position.set(ws*(gt-.078),.65,ys*(gt-.078)),co.rotation.y=-lo,co.receiveShadow=!0,It.add(co);const ho=new u(Dn,Ue),bs=gt-.14-fa*.5;ho.position.set(ws*bs,.651,ys*bs),ho.rotation.y=-lo,ho.receiveShadow=!0,It.add(ho)}}const Ca=new Set([ot,Te,de,be,Ve,It]),jt=e.children.filter(te=>!Ca.has(te)),ps=[...ot.children];e.add(It);const _a=new E;_a.name="GlbBeaconTowerMount",e.add(_a);let ms=null,fs=0;const vs=(te,oe)=>{ms=te,_a.clear(),_a.add(oe);for(let _e=0;_e<jt.length;_e++)jt[_e].visible=!1,e.remove(jt[_e]);const ue=te==="beacon_classic";for(let _e=0;_e<ps.length;_e++)ps[_e].visible=ue;Te.visible=ue,be.visible=!1,Ve.visible=!1},gs=te=>{const oe=wi[te]??"beacon_classic";if(ms===oe&&_a.children.length>0){be.visible=!1,Ve.visible=!1;return}const ue=++fs,_e=Ke.getCachedClone(oe);if(_e){vs(oe,_e);return}if(_a.children.length===0){for(let Ue=0;Ue<jt.length;Ue++)jt[Ue].visible=!1;be.visible=!1,Ve.visible=!1}Ke.loadInstance(oe).then(Ue=>{if(ue===fs){if(Ue)vs(oe,Ue);else if(_a.children.length===0)for(let qe=0;qe<jt.length;qe++)jt[qe].visible=!0}})},On=Mt,Hn=te=>{On(te),gs(te)};return gs("CLASSIC_QUARTZ"),{root:e,turretHead:ot,astrolabeRingOuter:ve,astrolabeRingInner:Re,coreCrystal:Te,shieldSphere:de,applySkin:Hn}}const In={2:{scaleXZ:.69,scaleY:.56},3:{scaleXZ:.476,scaleY:.52},4:{scaleXZ:.385,scaleY:.48}};function bl(t,e,o,a,i=null,r){const n=new E;n.name=`IslandZigguratUpperTiers_T${t}`;const c=xa(),l=xn(),h=new le({color:"#1b2636",map:l.map,normalMap:l.normalMap,normalScale:new F(.55,.55),roughnessMap:l.roughnessMap,roughness:.8,metalness:.06,envMap:i,envMapIntensity:.52});h.userData.skipStaticMerge=!0;const s=new le({color:"#786548",map:c.map,roughness:.74,metalness:.24,envMap:i,envMapIntensity:.38});s.userData.skipStaticMerge=!0;const p=xt.HEX_SIZE,m=.66,v=xt.ISLAND_TIER_Y_STEP,w=t===4?3:t===3?2:1;for(let d=0;d<w;d++){const f=d+2,x=In[f],y=a?.[d],b=y?.biome??e,S=y?.rotationSteps??(o+d+1)%6,P=m+d*v,k=m+(d+1)*v,A=p*(x.scaleXZ+.056),C=new u(Q(`zig_plinth_curb_v2_t${f}`,()=>new we(A*.985,A*1.032,.032,6)),h);C.position.y=P+.022,C.castShadow=!0,C.receiveShadow=!0,n.add(C);const O=new u(Q(`zig_trim_curb_v2_t${f}`,()=>new we(A*.962,A*.984,.012,6)),s);O.position.y=P+.045,O.receiveShadow=!0,n.add(O);const G=cs[b],U=f===4&&r?Mn[r]:null,W=new E;if(W.name=`ZigguratTier${f}_${U??b}`,U){const{group:q,usingPrimary:j}=Ke.getCachedCloneWithFallback(U,G);if(j&&q){W.scale.set(1,1,1),W.position.y=k-.39,W.rotation.y=(S%6+6)%6*(Math.PI/3),W.add(q),n.add(W);continue}if(W.scale.set(x.scaleXZ,x.scaleY,x.scaleXZ),W.position.y=k-m*x.scaleY,W.rotation.y=(S%6+6)%6*(Math.PI/3),q&&W.add(q),n.add(W),r){const _=ln[r],I=new E;I.name=`CitadelFallbackCrown_${r}`,I.position.y=k+.018;const Y=_t({variant:"GILDED_GOLD",colorHex:"#fde047",emissiveHex:_.accentHex,emissiveIntensity:.22,envMap:i}),V=new $e({color:_.accentHex}),T=p*x.scaleXZ*.86;for(let X=0;X<6;X++){const K=X*Math.PI/3+Math.PI/6,Z=Math.cos(K)*T,H=Math.sin(K)*T,N=new u(Q("citadel_fb_pillar",()=>new we(.055,.072,.24,6)),Y);N.position.set(Z,.12,H),N.castShadow=!0,I.add(N);const B=new u(ze(.062,.11,6),V);B.position.set(Z,.29,H),I.add(B)}n.add(I)}continue}W.scale.set(x.scaleXZ,x.scaleY,x.scaleXZ),W.position.y=k-m*x.scaleY,W.rotation.y=(S%6+6)%6*(Math.PI/3),n.add(W);const L=Ke.getCachedClone(G);L?W.add(L):Ke.loadInstance(G).then(q=>{q&&W.parent&&(W.clear(),W.add(q))})}return n}function Ml(t,e,o,a,i){const r=new E;r.name=`ZigguratGhost_T${t}`;const n=In[t],c=.66,l=xt.ISLAND_TIER_Y_STEP,h=c+(t-1)*l,s=t===4&&i?ln[i].accentHex:a?"#fde047":"#38bdf8",p=new $(s),m=new E;m.scale.set(n.scaleXZ,n.scaleY,n.scaleXZ),m.position.y=h-c*n.scaleY+.035,m.rotation.y=(o%6+6)%6*(Math.PI/3),r.add(m);const v=y=>{y.traverse(b=>{if(!(b instanceof u))return;b.castShadow=!1,b.receiveShadow=!1;const P=(Array.isArray(b.material)?b.material:[b.material]).map(k=>{if(k instanceof le){const C=new le({map:k.map,normalMap:k.normalMap,normalScale:k.normalScale.clone(),color:new $("#ffffff").lerp(p,.22),emissive:p,emissiveIntensity:.42,roughness:.35,metalness:.15,transparent:!0,opacity:.72,depthWrite:!0});return C.userData.sharedCachedMaterial=!1,C}const A=new $e({color:p,transparent:!0,opacity:.65});return A.userData.sharedCachedMaterial=!1,A});b.material=Array.isArray(b.material)?P:P[0]})},w=t===4&&i?Mn[i]:null,d=w?Ke.getCachedClone(w):null;if(d)return m.scale.set(1,1,1),m.position.y=h-.39+.035,v(d),m.add(d),r;const f=cs[e],x=Ke.getCachedClone(f);if(x)v(x),m.add(x);else{const y=Q(`zig_ghost_fb_t${t}`,()=>new we(xt.HEX_SIZE,xt.HEX_SIZE,.66,6)),b=new $e({color:p,transparent:!0,opacity:.48});b.userData.sharedCachedMaterial=!1;const S=new u(y,b);S.position.y=.33,m.add(S)}return r}function Bi(t,e,o,a){const i=new E,r=new $(t).lerp(new $("#fbbf24"),.55),n=new $e({color:new $(r.r*.95+.18,r.g*.95+.18,r.b*.95+.18),side:Me,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=Q("central_pad_outer_stone",()=>{const f=[new F(.75,0),new F(.73,.022),new F(.56,.026),new F(.001,.026)];return new wt(f,12)}),l=new u(c,e);l.receiveShadow=!0,i.add(l);const h=Q("central_pad_inner_slate",()=>new we(.54,.56,.016,12)),s=new u(h,o);s.position.y=.03,s.receiveShadow=!0,i.add(s);const p=Q("central_pad_brass_bezel",()=>new fe(.72,.02,8,28)),m=new u(p,a);m.rotation.x=Math.PI/2,m.position.y=.03,i.add(m);const v=Q("central_pad_stud",()=>new we(.024,.028,.02,6));for(let f=0;f<8;f++){const x=f*Math.PI/4,y=new u(v,a);y.position.set(Math.cos(x)*.66,.036,Math.sin(x)*.66),i.add(y)}const w=Q("central_pad_rune_ring",()=>new Ya(.56,.61,24)),d=new u(w,n);return d.rotation.x=-Math.PI/2,d.position.y=.044,d.renderOrder=3,i.add(d),i}function Es(t,e,o,a,i){const r=new E,n=new u(Pi(t),e);n.castShadow=!0,n.receiveShadow=!0,r.add(n);const c=t%2===0?.11:-.09,l=t%3===0?.08:-.06,h=Q("pine_limb",()=>new we(.012,.024,.24,5));for(const p of[-1,1]){const m=new u(h,e);m.position.set(c*.8+p*.09,.54+p*.05,l*.7),m.rotation.z=-p*.92,m.rotation.y=t*.8,r.add(m)}const s=[{ox:c*.6-.14,oy:.56,oz:l*.6+.08,sx:1.18,sy:.92,sz:1.12,vIdx:0,mat:o},{ox:c*.7+.16,oy:.62,oz:l*.6-.1,sx:1.12,sy:.88,sz:1.06,vIdx:1,mat:o},{ox:c*.9+.03,oy:.78,oz:l*.8+.13,sx:1.04,sy:.94,sz:.98,vIdx:2,mat:a},{ox:c*.85-.11,oy:.86,oz:l*.8-.09,sx:.92,sy:.88,sz:.9,vIdx:0,mat:a},{ox:c*.75+.08,oy:1.02,oz:l*.65+.02,sx:.82,sy:.9,sz:.8,vIdx:1,mat:i},{ox:c*.65-.02,oy:1.15,oz:l*.55-.02,sx:.58,sy:.82,sz:.58,vIdx:2,mat:i}];for(let p=0;p<s.length;p++){const m=s[p],v=new u(Ri((t+m.vIdx)%3),m.mat);v.position.set(m.ox,m.oy,m.oz),v.scale.set(m.sx,m.sy,m.sz),v.rotation.y=t*1.1+p*.95,v.castShadow=!0,v.receiveShadow=!0,r.add(v)}return r}function Li(t,e=1){const o=new E;o.scale.setScalar(e);const a=Ii();for(let i=0;i<6;i++){const r=i*Math.PI/3+i%2*.14,n=new u(a,t);n.rotation.y=r,n.rotation.z=.18+i%2*.08,o.add(n)}return o}function Oi(t,e,o,a,i){const r=new E;r.rotation.y=e*Math.PI/3;const n=new u(Q("dock_threshold_stone",()=>new Ae(.38,.065,.68)),o);n.position.set(1.56,-.015,0),n.receiveShadow=!0,r.add(n);const c=new u(Q("dock_brass_strip",()=>new Ae(.1,.072,.62)),a);c.position.set(1.7,-.01,0),r.add(c);const l=Q("dock_bollard",()=>new we(.045,.055,.2,8));for(const h of[-.28,.28]){const s=new u(l,a);s.position.set(1.68,.08,h);const p=new u(ze(.042,.065,6),i);p.position.set(1.68,.21,h),r.add(s,p)}return r}function Sl(t,e,o,a){const i=Yn[t],r=new E,n=no(),c=xa(),l=xn(),h=Cn(),s=_n(),p=t==="CRYSTAL_REEF"?11:t==="AMBER_VILLAGE"?23:t==="WIND_CLIFF"?37:t==="RUNIC_PLATEAU"?53:71,m=t==="RUNIC_PLATEAU"?"#273449":i.cliffColor,v=t==="RUNIC_PLATEAU"?"#94a3b8":t==="AMBER_VILLAGE"?"#4f703b":t==="EMERALD_GROVE"?"#1b6b3a":i.topColor,w=t==="CRYSTAL_REEF"?"#4b7c8c":t==="RUNIC_PLATEAU"?"#64748b":"#8b7e6a",d=qa(a),f=d.wetCliffCarrierMat,x=d.decorMasonryCarrierMat,y=d.decorBrassCarrierMat,b=d.decorHdrGlowCarrierMat,S=Pe(new le({color:m,map:n.map,normalMap:n.normalMap,normalScale:new F(1.08,1.08),roughnessMap:n.roughnessMap,roughness:.86,metalness:.02,envMap:a,envMapIntensity:.5}),"isl_wet_cliff",f);Ga(S,{waterlineMinY:0,waterlineMaxY:.38});const P=Pe(new le({color:w,map:c.map,normalMap:c.normalMap,normalScale:new F(.92,.92),roughnessMap:c.roughnessMap,roughness:.84,metalness:.02,envMap:a,envMapIntensity:.45}),"isl_wet_cliff",f);Ga(P,{waterlineMinY:0,waterlineMaxY:.38});const k=Pe(new le({color:v,map:t==="RUNIC_PLATEAU"?c.map:l.map,normalMap:t==="RUNIC_PLATEAU"?c.normalMap:l.normalMap,normalScale:new F(.48,.48),roughnessMap:t==="RUNIC_PLATEAU"?c.roughnessMap:l.roughnessMap,roughness:.8,metalness:.02,envMap:a,envMapIntensity:.44}),"isl_wet_cliff",f),A=Pe(new le({color:"#cbd5e1",map:c.map,normalMap:c.normalMap,normalScale:new F(.88,.88),roughnessMap:c.roughnessMap,roughness:.72,metalness:.03,envMap:a,envMapIntensity:.52}),"isl_decor_masonry",x),C=Pe(new le({color:"#334155",map:s.map,normalMap:s.normalMap,normalScale:new F(.82,.82),roughnessMap:s.roughnessMap,roughness:.68,metalness:.12,envMap:a}),"isl_decor_masonry",x),O=new $(m).lerp(new $("#94a3b8"),.42),G=Pe(new le({color:O,map:n.map,normalMap:n.normalMap,normalScale:new F(.95,.95),roughnessMap:n.roughnessMap,roughness:.84,envMap:a,envMapIntensity:.46}),"isl_wet_cliff",f);Ga(G,{waterlineMinY:0,waterlineMaxY:.36});const U=Pe(new le({color:v,map:c.map,normalMap:c.normalMap,roughness:.82,envMap:a}),"isl_decor_masonry",x),W=Pe(new le({color:O,map:c.map,normalMap:c.normalMap,roughness:.82,envMap:a}),"isl_decor_masonry",x),L=Pe(_t({variant:"BRASS",colorHex:"#d99b38",emissiveHex:"#b45309",emissiveIntensity:.06,envMap:a}),"isl_decor_brass",y),q=Qa([{y:-.92,radius:xt.HEX_SIZE*1.08,cragAmount:.12},{y:-.36,radius:xt.HEX_SIZE*1.02,cragAmount:.11},{y:.1,radius:xt.HEX_SIZE*.99,cragAmount:.08},{y:.3,radius:xt.HEX_SIZE*.96,cragAmount:.05},{y:.36,radius:xt.HEX_SIZE*.93,cragAmount:.02}],p+e*5),j=new u(q,S);j.castShadow=!0,j.receiveShadow=!0,r.add(j);const _=Qa([{y:.33,radius:xt.HEX_SIZE*.94,cragAmount:.035},{y:.46,radius:xt.HEX_SIZE*.91,cragAmount:.025},{y:.54,radius:xt.HEX_SIZE*.88,cragAmount:.01}],p+41),I=new u(_,P);I.castShadow=!0,I.receiveShadow=!0,r.add(I);const Y=Qa([{y:.53,radius:xt.HEX_SIZE*.89,cragAmount:.018},{y:.62,radius:xt.HEX_SIZE*.87,cragAmount:.01},{y:.66,radius:xt.HEX_SIZE*.84,cragAmount:0}],p+99),V=new u(Y,k);V.castShadow=!0,V.receiveShadow=!0,r.add(V);for(let ye=0;ye<6;ye++){const pe=ye*Math.PI/3,Fe=Math.sin(pe)*(xt.HEX_SIZE*.82),Le=Math.cos(pe)*(xt.HEX_SIZE*.82),J=new u(Ka(ye%3),G);J.scale.set(1.05,.68,.88),J.position.set(Fe,.62,Le),J.rotation.y=pe+.5,J.castShadow=!0,J.receiveShadow=!0,r.add(J);const xe=pe+.28,Be=xt.HEX_SIZE*.92,Ne=new u(Ka((ye+1)%3),S);Ne.scale.set(1.25,.85,1.05),Ne.position.set(Math.sin(xe)*Be,.2+ye%2*.08,Math.cos(xe)*Be),Ne.rotation.y=xe*1.4,Ne.castShadow=!0,r.add(Ne)}const T=new E;T.position.y=.66,T.rotation.y=e*Math.PI/3,r.add(T);const X=Bi(t==="RUNIC_PLATEAU"?"#fbbf24":i.accentColor,A,C,L);T.add(X);const K=[],Z=[],H=[],N=[];let B,z;if(t==="EMERALD_GROVE"){const ye={anchorY:.12,fullSwayY:1.15,amplitude:.13,frequency:2.3,flutter:.022},pe=d.pineCanopyCarrierMat,Fe=Pe(ka({baseColorHex:"#0f5132",crownHighlightHex:"#6ee7b7",underShadowScale:.52,crownMinY:.36,crownMaxY:1.22,envMap:a,windUniforms:Ut,windOptions:ye}),"isl_pine_canopy",pe),Le=Pe(ka({baseColorHex:"#15803d",crownHighlightHex:"#bef264",underShadowScale:.58,crownMinY:.36,crownMaxY:1.22,envMap:a,windUniforms:Ut,windOptions:ye}),"isl_pine_canopy",pe),J=Pe(ka({baseColorHex:"#22c55e",crownHighlightHex:"#fef08a",underShadowScale:.66,crownMinY:.36,crownMaxY:1.22,envMap:a,windUniforms:Ut,windOptions:ye}),"isl_pine_canopy",pe),xe=d.fernMat,Be=Pe(Fa({colorHex:"#4e2a14",roughness:.56,clearcoat:.25,envMap:a}),"isl_wood_timber",d.woodCarrierMat),Ne=Pe(new le({color:"#3f6246",map:n.map,normalMap:n.normalMap,roughness:.82,envMap:a}),"isl_decor_masonry",x),tt=Pe(Xt({colorHex:"#fde047",hdrIntensity:1.38}),"isl_decor_hdr_glow",b,ha("#fde047",1.38)),at=[{x:-1.12,z:.58,r:.44},{x:1.08,z:.54,r:.42},{x:-.52,z:-1.16,r:.44},{x:.74,z:-1.04,r:.4}];for(const ee of at){const me=new u(Ka(1),U);me.scale.set(ee.r*3.2,.32,ee.r*3),me.position.set(ee.x,.01,ee.z),me.receiveShadow=!0,T.add(me)}const Ie=[{x:-1.18,z:.58,s:1.08,rot:.4,v:0},{x:-.84,z:1.06,s:.88,rot:1.7,v:1},{x:-1.26,z:-.36,s:.96,rot:2.6,v:2},{x:-.54,z:-1.22,s:1.04,rot:3.8,v:0},{x:1.06,z:.68,s:1.06,rot:5.1,v:1},{x:.78,z:-1.06,s:.94,rot:.9,v:2},{x:.16,z:1.32,s:.84,rot:4.3,v:0}];for(const ee of Ie){const me=Es(ee.v,Be,Fe,Le,J);me.position.set(ee.x,.01,ee.z),me.rotation.y=ee.rot,me.scale.setScalar(ee.s),T.add(me)}const he=[[-1.08,.16,.95],[1.06,-.24,.88],[-.22,-1.08,.85],[.62,1.06,.92],[-.96,-.9,1.02],[1.22,.18,.86]];for(let ee=0;ee<he.length;ee++){const[me,We,Te]=he[ee],He=new u(Ka(ee%3),Ne);He.position.set(me,.04,We),He.scale.set(.85*Te,.68*Te,.78*Te),He.rotation.y=ee*1.3,He.castShadow=!0,T.add(He);const rt=Math.atan2(We,me),ct=Li(xe,.82*Te);ct.position.set(me+Math.cos(rt)*.12,.02,We+Math.sin(rt)*.12),ct.rotation.y=ee*.9,T.add(ct)}for(const[ee,me]of[[-.74,.74],[.74,-.74]]){const We=new u(new we(.055,.075,.18,6),A);We.position.set(ee,.09,me);const Te=new u(ze(.055,.08,6),tt);Te.position.set(ee,.22,me);const He=new u(new Ft(.11,.075,6),C);He.position.set(ee,.3,me),T.add(We,Te,He)}}else if(t==="AMBER_VILLAGE"){const ye=d.shingleRoofCarrierMat,pe=Pe(new le({color:"#f5ebd6",map:c.map,normalMap:c.normalMap,normalScale:new F(.24,.24),roughness:.76,envMap:a,envMapIntensity:.45}),"isl_decor_masonry",x),Fe=Pe(new le({color:"#c2410c",map:h.map,normalMap:h.normalMap,normalScale:new F(1.05,1.05),roughnessMap:h.roughnessMap,roughness:.58,envMap:a,envMapIntensity:.52}),"isl_shingle_roof",ye),Le=Pe(new le({color:"#3b4c63",map:h.map,normalMap:h.normalMap,normalScale:new F(1,1),roughnessMap:h.roughnessMap,roughness:.54,envMap:a}),"isl_shingle_roof",ye),J=Pe(Fa({colorHex:"#4a2c18",roughness:.36,clearcoat:.48,envMap:a}),"isl_wood_timber",d.woodCarrierMat),xe=Pe(_t({variant:"BRONZE",colorHex:"#334155",envMap:a}),"isl_decor_brass",y),Be=Pe(Xt({colorHex:"#fbbf24",hdrIntensity:1.42}),"isl_decor_hdr_glow",b,ha("#fbbf24",1.42)),Ne=Q("village_cobble",()=>new we(.11,.12,.024,7));for(let Qe=0;Qe<12;Qe++){const st=-2.4+Qe*.38,yt=.88+Qe%2*.08,ut=new u(Ne,A);ut.position.set(Math.cos(st)*yt,.012,Math.sin(st)*yt),ut.rotation.y=Qe*.7,T.add(ut)}const tt=[{x:-1.08,z:.68,rot:.62,s:.94,slate:!1,hasBay:!0},{x:-.28,z:1.28,rot:2.98,s:.86,slate:!0,hasBay:!1},{x:.66,z:-1.1,rot:-.6,s:.92,slate:!1,hasBay:!0},{x:-1.02,z:-.82,rot:1.42,s:.84,slate:!1,hasBay:!1}],at=Io(.7,.42,.64),Ie=Io(.28,.16,.22),he=d.sharedVillageWinMat;H.push(he);for(const Qe of tt){const st=new E;st.position.set(Qe.x,0,Qe.z),st.rotation.y=Qe.rot,st.scale.setScalar(Qe.s);const yt=new u(new Ae(.52,.28,.46),A);yt.position.y=.14,yt.castShadow=!0,yt.receiveShadow=!0,st.add(yt);const ut=new u(new Ae(.58,.3,.52),pe);ut.position.y=.43,ut.castShadow=!0,ut.receiveShadow=!0,st.add(ut);const bt=Q("house_gable_wall",()=>{const ke=new ia;ke.moveTo(-.29,0),ke.lineTo(.29,0),ke.lineTo(0,.36),ke.closePath();const M=new ra(ke,{depth:.52,bevelEnabled:!1});return M.translate(0,0,-.26),M.computeVertexNormals(),M}),Vt=new u(bt,pe);Vt.position.y=.58,Vt.castShadow=!0,st.add(Vt);const ce=new u(new Ae(.6,.036,.54),J);ce.position.y=.28;const ne=new u(new Ae(.6,.032,.54),J);ne.position.y=.57,st.add(ce,ne);for(const ke of[-1,1])for(const M of[-1,1]){const ie=new u(new Ae(.038,.31,.038),J);ie.position.set(ke*.28,.43,M*.25),st.add(ie)}for(const ke of[-.264,.264])for(const M of[-1,1]){const ie=new u(new Ae(.22,.024,.02),J);ie.position.set(M*.14,.43,ke),ie.rotation.z=M*.72;const de=new u(new Ae(.24,.024,.02),J);de.position.set(M*.1,.72,ke),de.rotation.z=-M*.78,st.add(ie,de)}if(Qe.hasBay){const ke=new u(new Ae(.22,.22,.14),pe);ke.position.set(.08,.44,.3);const M=new u(new Ft(.11,.1,4),J);M.rotation.x=Math.PI,M.rotation.y=Math.PI/4,M.position.set(.08,.29,.29);const ie=new u(Ie,Qe.slate?Le:Fe);ie.position.set(.08,.55,.3),st.add(ke,M,ie)}const se=new u(at,Qe.slate?Le:Fe);se.position.y=.56,se.castShadow=!0,se.receiveShadow=!0,st.add(se);const ve=new u(new Ae(.05,.05,.68),J);ve.position.y=.98,st.add(ve);const Ce=new u(new Ae(.12,.44,.12),A);Ce.position.set(-.16,.84,-.12),Ce.castShadow=!0;const Re=new u(new we(.036,.044,.1,8),Fe);Re.position.set(-.16,1.1,-.12),st.add(Ce,Re);const ge=new u(new Ae(.13,.21,.03),J);ge.position.set(-.11,.11,.235);const je=new u(new Ae(.18,.04,.1),C);je.position.set(-.11,.02,.27),st.add(ge,je);const Ye=he,Je=(ke,M,ie,de,be=1)=>{const Ve=new E;Ve.position.set(ke,M,ie),Ve.rotation.y=de,Ve.scale.setScalar(be);const Mt=new u(new Ae(.15,.15,.02),J),It=new u(new mt(.12,.12),Ye);It.position.z=.018;const Ca=new u(new Ae(.016,.13,.014),J);Ca.position.z=.025;const jt=new u(new Ae(.13,.016,.014),J);jt.position.z=.025,Ve.add(Mt,It,Ca,jt),st.add(Ve)};Je(.11,.15,.235,0,.92),Je(-.12,.43,.264,0,.95),Qe.hasBay?Je(.08,.44,.375,0,.88):Je(.12,.43,.264,0,.95),Je(.294,.43,0,Math.PI/2,.92),Je(0,.7,.266,0,.82),T.add(st)}for(const[Qe,st,yt]of[[-.74,.76,2.3],[.34,-.98,-1.2]]){const ut=new E;ut.position.set(Qe,0,st),ut.rotation.y=yt;const bt=new u(new we(.02,.03,.56,6),xe);bt.position.y=.28;const Vt=new Zt(new R(0,.54,0),new R(.1,.62,0),new R(.16,.5,0)),ce=new u(new Rt(Vt,6,.012,5,!1),xe),ne=new u(ze(.055,.085,6),Be);ne.position.set(.16,.43,0);const se=new u(new Ft(.068,.05,6),xe);se.position.set(.16,.51,0),ut.add(bt,ce,ne,se),T.add(ut)}const ee=new E;ee.rotation.y=-Math.PI/3;for(let Qe=0;Qe<3;Qe++){const st=new u(new Ae(.2,.11,.44),J);st.position.set(1.36+Qe*.15,-.06-Qe*.1,0),ee.add(st)}const me=new u(new Ae(1.04,.07,.52),J);me.position.set(2.14,-.34,0),me.castShadow=!0,me.receiveShadow=!0,ee.add(me);const We=new we(.048,.056,.96,8);for(const Qe of[1.76,2.54])for(const st of[-.21,.21]){const yt=new u(We,J);yt.position.set(Qe,-.74,st),ee.add(yt)}const Te=new we(.062,.068,.15,8),He=new u(Te,J);He.position.set(1.94,-.23,-.14);const rt=new u(Te,J);rt.position.set(2.08,-.23,-.16);const ct=new u(new Ae(.13,.12,.13),J);ct.position.set(2.26,-.24,-.13),ct.rotation.y=.4,ee.add(He,rt,ct);const ot=Tn(a);ot.scale.setScalar(.84),ot.position.set(2.96,-.42,.06),ot.rotation.y=.08,N.push(ot),ee.add(ot),Ct(ee,new Set(N)),B=ee,z=(e%6+6+5)%6,T.add(ee)}else if(t==="CRYSTAL_REEF"){const{druzeMatA:ye,druzeMatB:pe}=Wi(d,Va,a),Fe=d.lagoonWaterMat,Le=d.coralShellCarrierMat,J=Pe(new le({color:"#fb7185",emissive:"#be123c",emissiveIntensity:.16,roughness:.52,envMap:a}),"isl_coral_shell",Le),xe=Pe(new le({color:"#2dd4bf",emissive:"#0f766e",emissiveIntensity:.16,roughness:.54,envMap:a}),"isl_coral_shell",Le),Be=Pe(new le({color:"#f1f5f9",roughness:.34,metalness:.18,side:Me,envMap:a}),"isl_coral_shell",Le),Ne=Pe(Xt({colorHex:"#bae6fd",hdrIntensity:1.52}),"isl_decor_hdr_glow",b,ha("#bae6fd",1.52));for(const[ee,me,We]of[[-.98,-.58,.36],[.96,.62,.34]]){const Te=new u(new fe(We,.06,8,16),W);Te.rotation.x=Math.PI/2,Te.scale.set(1,1,.55),Te.position.set(ee,.018,me);const He=new u(new we(We*.94,We*.94,.024,16),Fe);He.position.set(ee,.026,me),T.add(Te,He)}const tt=[{x:-1.14,z:.58,rot:.3,s:1.06},{x:1.12,z:-.56,rot:2.1,s:1.02},{x:-.34,z:-1.24,rot:3.6,s:.94},{x:.24,z:1.28,rot:5,s:.9},{x:-1.22,z:-.18,rot:1.2,s:.86}];for(let ee=0;ee<tt.length;ee++){const me=tt[ee],We=new E;We.position.set(me.x,-.02,me.z),We.rotation.y=me.rot,We.scale.setScalar(me.s);const Te=[{ox:0,oz:0,r:.19,h:1.08,tx:.1,tz:-.14,alt:!1},{ox:.14,oz:.08,r:.14,h:.78,tx:.28,tz:-.34,alt:!0},{ox:-.13,oz:.09,r:.13,h:.72,tx:.32,tz:.28,alt:!0},{ox:.04,oz:-.14,r:.11,h:.56,tx:-.36,tz:-.18,alt:!1}];for(const He of Te){const rt=new u(An(He.r,He.h),He.alt?pe:ye);rt.position.set(He.ox,0,He.oz),rt.rotation.set(He.tx,He.ox*2,He.tz),rt.castShadow=!0,We.add(rt)}T.add(We)}const at=[{x:1.34,y:-.14,z:.28,r:.3,rose:!0},{x:1.18,y:-.02,z:.52,r:.22,rose:!1},{x:-1.32,y:-.12,z:-.52,r:.32,rose:!1},{x:-.56,y:-.06,z:1.34,r:.28,rose:!0},{x:.48,y:-.12,z:-1.36,r:.28,rose:!0}];for(const ee of at){const me=new u(Gi(ee.r),ee.rose?J:xe);me.position.set(ee.x,ee.y,ee.z),me.rotation.y=ee.x*1.5,T.add(me)}const Ie=[[-.68,.92,.6],[.72,-.92,-2.2],[1.04,.12,-1.4],[-.86,-.88,2.3]],he=Q("reef_pearl",()=>new Qt(.072,12,10));for(const[ee,me,We]of Ie){const Te=new E;Te.position.set(ee,.01,me),Te.rotation.y=We;const He=new u(Gs(.18),Be),rt=new u(Gs(.17),Be);rt.position.set(0,.04,-.06),rt.rotation.x=-.82;const ct=new u(he,Ne);ct.position.set(0,.075,.01),Te.add(He,rt,ct),T.add(Te)}}else if(t==="RUNIC_PLATEAU"){const ye=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#d97706",emissiveIntensity:.14,envMap:a}),"isl_decor_brass",y),pe=Pe(_t({variant:"BRONZE",colorHex:"#9a5b2d",envMap:a}),"isl_decor_brass",y),Fe=Pe(Xt({colorHex:"#fbbf24",hdrIntensity:1.48}),"isl_decor_hdr_glow",b,ha("#fbbf24",1.48)),Le=Pe(Xt({colorHex:"#ea580c",hdrIntensity:1.45}),"isl_decor_hdr_glow",b,ha("#ea580c",1.45)),J=Q("runic_sanctuary_slab",()=>{const he=new ia;for(let We=0;We<6;We++){const Te=We*Math.PI/3+Math.PI/6,He=Math.cos(Te)*1.44,rt=Math.sin(Te)*1.44;We===0?he.moveTo(He,rt):he.lineTo(He,rt)}he.closePath();const ee=new hn;for(let We=0;We<6;We++){const Te=We*Math.PI/3+Math.PI/6,He=Math.cos(Te)*.84,rt=Math.sin(Te)*.84;We===0?ee.moveTo(He,rt):ee.lineTo(He,rt)}ee.closePath(),he.holes.push(ee);const me=new ra(he,{depth:.028,bevelEnabled:!1});return me.rotateX(-Math.PI/2),me.computeVertexNormals(),me}),xe=new u(J,A);xe.receiveShadow=!0,T.add(xe);const Be=d.floorRuneMat,Ne=new u(new Ya(.96,.995,24),Be);Ne.rotation.x=-Math.PI/2,Ne.position.y=.036,Ne.renderOrder=3,T.add(Ne);for(let he=0;he<6;he++){const ee=he*Math.PI/3+Math.PI/6,me=new u(new mt(.28,.024),Be);me.rotation.x=-Math.PI/2,me.rotation.z=-ee,me.position.set(Math.cos(ee)*1.18,.036,Math.sin(ee)*1.18),me.renderOrder=3,T.add(me)}const tt=Q("pale_stone_obelisk",()=>{const he=[new F(.18,0),new F(.16,.14),new F(.13,.16),new F(.095,.84),new F(.001,1.02)],ee=new wt(he,4);return ee.computeVertexNormals(),ee}),at=Q("gold_pyramidion",()=>{const he=[new F(.1,.83),new F(.001,1.04)],ee=new wt(he,4);return ee.computeVertexNormals(),ee}),Ie=[.35,1.85,3.48,5.02];for(let he=0;he<Ie.length;he++){const ee=Ie[he],me=Math.cos(ee)*1.34,We=Math.sin(ee)*1.34,Te=new E;Te.position.set(me,.01,We),Te.rotation.y=-ee+Math.PI/4,Te.scale.setScalar(he%2===0?1.02:.88);const He=new u(tt,A);He.castShadow=!0,He.receiveShadow=!0;const rt=new u(at,ye);Te.add(He,rt);for(const ot of[Math.PI/4,Math.PI*5/4]){const Qe=new u(new Ae(.016,.52,.016),Fe);Qe.position.set(Math.cos(ot)*.082,.48,Math.sin(ot)*.082),Te.add(Qe)}const ct=new u(new fe(.135,.014,6,4),pe);ct.rotation.x=Math.PI/2,ct.position.y=.16,Te.add(ct),T.add(Te)}for(const he of[1.1,4.24]){const ee=new u(Rn(.68,.82,.18),A);ee.position.set(Math.cos(he)*1.3,.01,Math.sin(he)*1.3),ee.rotation.y=-he+Math.PI/2,ee.castShadow=!0,T.add(ee);const me=new u(ze(.055,.08,6),ye);me.position.set(Math.cos(he)*1.3,.84,Math.sin(he)*1.3),T.add(me)}for(let he=0;he<3;he++){const ee=he*Math.PI*2/3+.72,me=Pn(pe,ye,Le,he*1.9,.9);me.position.set(Math.cos(ee)*1.04,.01,Math.sin(ee)*1.04),T.add(me)}}else if(t==="WIND_CLIFF"){const ye=Pe(new le({color:"#334155",map:h.map,normalMap:h.normalMap,normalScale:new F(.85,.85),roughnessMap:h.roughnessMap,roughness:.56,envMap:a}),"isl_shingle_roof",d.shingleRoofCarrierMat),pe=Pe(Fa({colorHex:"#6b442a",envMap:a}),"isl_wood_timber",d.woodCarrierMat),Fe=new le({color:"#f8fafc",emissive:"#e2e8f0",emissiveIntensity:.08,roughness:.5,side:Me});io(Fe,Ut,{anchorY:.05,fullSwayY:.65,amplitude:.07,frequency:4.2,flutter:.03}),Fe.userData.skipStaticMerge=!0;const Le=[{x:-1.06,z:.62,rTop:.44,rBot:.52,h:.22},{x:1.02,z:-.64,rTop:.4,rBot:.48,h:.18},{x:-.22,z:-1.26,rTop:.32,rBot:.42,h:.16}];for(const Ie of Le){const he=new u(new we(Ie.rTop,Ie.rBot,Ie.h,8),W);he.position.set(Ie.x,Ie.h*.5,Ie.z),he.castShadow=!0,he.receiveShadow=!0,T.add(he)}for(let Ie=0;Ie<5;Ie++){const he=.18+Ie*.28,ee=new u(new Ae(.3,.16,.11),A);ee.position.set(Math.cos(he)*1.46,.08,Math.sin(he)*1.46),ee.rotation.y=-he+Math.PI/2,ee.castShadow=!0,T.add(ee)}const J=Q("windmill_tower",()=>{const Ie=[new F(.34,0),new F(.31,.22),new F(.25,.66),new F(.22,.94),new F(.24,1)];return new wt(Ie,8)}),xe=Q("windmill_cap",()=>{const Ie=[new F(.27,0),new F(.2,.16),new F(.07,.3),new F(.001,.38)];return new wt(Ie,10)}),Be=[{x:-1.06,y:.22,z:.62,s:.98,rotY:.52},{x:1.02,y:.18,z:-.64,s:.82,rotY:-.48}];for(const Ie of Be){const he=new E;he.position.set(Ie.x,Ie.y,Ie.z),he.rotation.y=Ie.rotY,he.scale.setScalar(Ie.s);const ee=new u(J,A);ee.castShadow=!0,ee.receiveShadow=!0;const me=new u(new Ae(.13,.24,.05),pe);me.position.set(0,.12,-.31);const We=new u(xe,ye);We.position.y=.98,We.castShadow=!0,he.add(ee,me,We);const Te=new E;Te.position.set(0,1.02,.26);const He=new u(new Ft(.068,.16,8),pe);He.rotation.x=Math.PI/2,He.position.z=.05,Te.add(He);for(let rt=0;rt<4;rt++){const ct=new E;ct.rotation.z=rt*Math.PI/2;const ot=new u(new Ae(.032,.74,.032),pe);ot.position.y=.37;const Qe=new u(new mt(.15,.54),Fe);Qe.position.set(.08,.44,.012),Qe.rotation.y=.14,ct.add(ot,Qe),Te.add(ct)}Ct(Te),K.push(Te),he.add(Te),T.add(he)}const Ne=d.cliffPineMat;for(const[Ie,he,ee,me]of[[-.36,1.24,.76,1],[.42,1.22,.68,2]]){const We=Es(me,pe,Ne,Ne,Ne);We.position.set(Ie,.01,he),We.scale.setScalar(ee),T.add(We)}const tt=new u(new we(.022,.032,.48,6),pe);tt.position.set(-.22,.4,-1.26),T.add(tt);const at=new E;at.position.set(-.22,.64,-1.26);for(let Ie=0;Ie<3;Ie++){const he=new E;he.rotation.z=Ie*Math.PI*2/3;const ee=new u(new Ae(.015,.16,.015),pe);ee.position.y=.08;const me=new u(ze(.035,.04,6),Fe);me.position.y=.16,he.add(ee,me),at.add(he)}Ct(at),K.push(at),T.add(at)}const D=Vn(t,0),ae=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#b45309",emissiveIntensity:.1,envMap:a}),"isl_decor_brass",y),re=Pe(Xt({colorHex:"#fbbf24",hdrIntensity:1.42}),"isl_decor_hdr_glow",b,ha("#fbbf24",1.42));for(let ye=0;ye<2;ye++){const pe=Oi(t,D[ye],A,ae,re);T.add(pe)}let Se=null;o&&(Se=Hi(i.accentColor,a),T.add(Se));const De=new Set([...K,...Z,...N]);B&&De.add(B),Se&&De.add(Se),Ct(T,De),Ct(r,new Set([T]));const Ge=cs[t],ft=r.children.filter(ye=>ye!==T),Bt=new Set;Se&&Bt.add(Se);const lt=T.children.filter(ye=>!Bt.has(ye)),ht=new E;ht.name=`GlbIslandMount_${t}`,ht.rotation.y=e%6*(Math.PI/3),r.add(ht);const vt=ye=>{ht.clear(),ht.add(ye);for(let pe=0;pe<ft.length;pe++)ft[pe].visible=!1,r.remove(ft[pe]);for(let pe=0;pe<lt.length;pe++)lt[pe].visible=!1,T.remove(lt[pe]);K.length=0,Z.length=0,N.length=0},it=Ke.getCachedClone(Ge);if(it)vt(it);else{for(let ye=0;ye<ft.length;ye++)ft[ye].visible=!1;for(let ye=0;ye<lt.length;ye++)lt[ye].visible=!1;Ke.loadInstance(Ge).then(ye=>{if(ye)vt(ye);else{for(let pe=0;pe<ft.length;pe++)ft[pe].visible=!0;for(let pe=0;pe<lt.length;pe++)lt[pe].visible=!0}})}return{group:r,biome:t,isGreatSpire:o,windmillBlades:K,swayingTrees:Z,villageWindows:H,mooredBoats:N,harborPierGroup:B,harborPierWorldDirIndex:z,spireCrown:Se,springOffsetY:0,springVelY:0,activeDockBaseEdges:D}}function xl(t,e,o=0){t.position.set(e.midX,o,e.midZ),t.rotation.set(0,-e.bridgeYawRad,0)}function Cl(t,e,o=null){const a=new E,i=xa(),r=qa(o),n=Pe(new le({color:"#cbd5e1",map:i.map,normalMap:i.normalMap,normalScale:new F(.92,.92),roughnessMap:i.roughnessMap,roughness:.72,metalness:.04,envMap:o,envMapIntensity:.55}),"isl_decor_masonry",r.decorMasonryCarrierMat),c=Pe(_t({variant:"BRONZE",colorHex:"#9a5b2d",envMap:o}),"isl_decor_brass",r.decorBrassCarrierMat),l=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#d97706",emissiveIntensity:.14,envMap:o}),"isl_decor_brass",r.decorBrassCarrierMat),h=Pe(Xt({colorHex:"#fbbf24",hdrIntensity:1.48}),"isl_decor_hdr_glow",r.decorHdrGlowCarrierMat,ha("#fbbf24",1.48)),s=1.56,p=new u(Fi(s,.62),n);p.castShadow=!0,p.receiveShadow=!0,a.add(p);for(const S of[-.29,.29]){const P=new u(ki(s,.055),n);P.position.z=S,P.castShadow=!0,a.add(P);const k=new Zt(new R(-s*.5,.72,S),new R(0,1.08,S),new R(s*.5,.72,S)),A=new u(new Rt(k,12,.018,6,!1),c);a.add(A);const C=new u(ze(.05,.07,6),l);C.position.set(0,.78,S*1.12),a.add(C)}for(const S of[-.29,.29]){const P=new u(new we(.022,.03,.24,6),c);P.position.set(0,1.02,S);const k=new u(ze(.048,.072,6),h);k.position.set(0,1.18,S);const A=new u(new Ft(.062,.05,6),l);A.position.set(0,1.26,S),a.add(P,k,A);for(const C of[-s*.47,s*.47]){const O=new u(new Ae(.09,.09,.09),l);O.position.set(C,.73,S),a.add(O)}}const m=r.bridgeEnergyStreamMat,v=r.bridgeStreamTimeUniform,w=new mt(s*1.04,.11,16,1);w.rotateX(-Math.PI/2);const d=new u(w,m);d.position.y=.71,d.renderOrder=4,a.add(d),Ct(a,new Set([d]));const f=a.children.filter(S=>S!==d),x=new E;x.name="GlbDockedBridgeMount",a.add(x);const y=S=>{x.clear(),x.add(S),d.visible=!1;for(let P=0;P<f.length;P++)f[P].visible=!1,a.remove(f[P])},b=Ke.getCachedClone("bridge_docked_arch");if(b)y(b);else{d.visible=!1;for(let S=0;S<f.length;S++)f[S].visible=!1;Ke.loadInstance("bridge_docked_arch").then(S=>{if(S)y(S);else{d.visible=!0;for(let P=0;P<f.length;P++)f[P].visible=!0}})}return Object.assign(a,{group:a,energyStreamMat:m,updatePulse(S){v.value=S}})}function _l(t=null){const e=new E,o=_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#b45309",emissiveIntensity:.2,envMap:t}),a=new le({color:"#1e293b",emissive:"#0f172a",emissiveIntensity:.16,roughness:.36,metalness:.28,flatShading:!0,envMap:t}),i=eo("#bae6fd",t),r=new le({color:"#e0f2fe",emissive:"#0284c7",emissiveIntensity:.82,roughness:.12,metalness:.16,flatShading:!0,envMap:t}),n=new le({color:"#fef3c7",emissive:"#f59e0b",emissiveIntensity:.92,roughness:.14,metalness:.16,flatShading:!0,envMap:t}),c=new E;e.add(c);const l=new u(new we(.32,.26,.22,8),a);l.position.y=.02,c.add(l);const h=new u(new Ft(.24,.36,8),a);h.rotation.x=Math.PI,h.position.y=-.26,c.add(h);for(let q=0;q<4;q++){const j=q*Math.PI/2+Math.PI/4,_=new u(new Ae(.06,.18,.16),o);_.position.set(Math.cos(j)*.3,.02,Math.sin(j)*.3),_.rotation.y=-j,c.add(_)}const s=new u(new fe(.3,.036,8,24),o);s.rotation.x=Math.PI/2,s.position.y=.13,c.add(s);const p=new u(new fe(.26,.032,8,24),o);p.rotation.x=Math.PI/2,p.position.y=.69,c.add(p);const m=new u(new we(.23,.26,.56,12),i);m.position.y=.41,c.add(m);for(let q=0;q<6;q++){const j=q*Math.PI*2/6,_=new Zt(new R(Math.cos(j)*.29,.13,Math.sin(j)*.29),new R(Math.cos(j)*.34,.41,Math.sin(j)*.34),new R(Math.cos(j)*.25,.69,Math.sin(j)*.25)),I=new u(new Rt(_,8,.017,6,!1),o);c.add(I)}const v=ze(.13,.24,6).toNonIndexed();v.computeVertexNormals();const w=new u(v,r);w.position.y=.41,c.add(w);const d=new u(new fe(.18,.014,6,18),o);d.position.y=.41,c.add(d);const f=new u(new Ft(.28,.24,8),o);f.position.y=.82,c.add(f);const x=ze(.085,.12,6).toNonIndexed();x.computeVertexNormals();const y=new u(x,n);y.position.y=1.01,c.add(y);const b=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uColor:{value:new $("#38bdf8")}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 V = normalize(vViewPos);
        vec3 N = normalize(vNormalView);
        float centerFacing = pow(max(abs(dot(N, V)), 0.001), 2.2);
        float fadeY = smoothstep(0.0, 0.12, vUv.y) * pow(max(1.0 - clamp(vUv.y, 0.0, 1.0), 0.0001), 2.1);
        vec3 col = clamp(uColor * 1.12, vec3(0.0), vec3(1.45));
        float alpha = centerFacing * fadeY * 0.36;
        if (alpha <= 0.004) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),S=new u(new we(.06,.24,2.25,14,1,!0),b);S.position.y=2.02,S.renderOrder=5,c.add(S),Ct(c,new Set([w,d,S]));const P=c.children.filter(q=>q!==S),k=new E;k.name="GlbSignalCapsuleMount",c.add(k);const A=q=>{k.clear(),k.add(q);for(let j=0;j<P.length;j++)P[j].visible=!1},C=Ke.getCachedClone("prop_signal_capsule");C?A(C):Ke.loadInstance("prop_signal_capsule").then(q=>{q&&A(q)});const O={value:0},G=new Ze({transparent:!0,depthWrite:!1,blending:Jt,side:Me,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:O},vertexShader:`
      varying vec2 vLocalXZ;
      void main() {
        vLocalXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;
      void main() {
        float r = length(vLocalXZ);
        if (r > 0.98 || r < 0.18) discard;
        float safeX = abs(vLocalXZ.x) < 1e-4 ? (vLocalXZ.x >= 0.0 ? 1e-4 : -1e-4) : vLocalXZ.x;
        float ang = atan(vLocalXZ.y, safeX);

        float warp = 0.025 * sin(ang * 5.0 + uTime * 2.2);
        float foam = exp(-pow((r + warp - 0.34) * 16.0, 2.0)) * (0.68 + 0.32 * sin(ang * 9.0 - uTime * 2.8));
        float ripple = exp(-pow((fract(r * 2.6 - uTime * 0.45) - 0.5) * 8.5, 2.0))
          * smoothstep(0.34, 0.48, r) * (1.0 - smoothstep(0.74, 0.95, r));

        float compassR = 0.72;
        float hairline = exp(-pow((r - compassR) * 78.0, 2.0));
        float ticks = pow(max(0.0, cos(ang * 8.0)), 28.0)
          * smoothstep(compassR - 0.045, compassR - 0.008, r)
          * (1.0 - smoothstep(compassR + 0.008, compassR + 0.045, r));

        float wAlpha = foam * 0.46 + ripple * 0.20;
        float cAlpha = hairline * 0.44 + ticks * 0.50;
        float alpha = clamp(wAlpha + cAlpha, 0.0, 0.82);
        if (alpha <= 0.005) discard;

        vec3 foamCol = mix(vec3(0.22, 0.76, 0.94), vec3(0.88, 0.97, 1.0), clamp(foam, 0.0, 1.0));
        vec3 brassCol = vec3(0.95, 0.78, 0.32);
        vec3 rgb = (foamCol * wAlpha + brassCol * cAlpha) / max(alpha, 1e-4);
        gl_FragColor = vec4(rgb, alpha);
      }
    `}),U=new mt(2.1,2.1);U.rotateX(-Math.PI/2);const W=new u(U,G);W.position.y=.168,W.renderOrder=2,e.add(W);const L=new u(new Qt(.98,8,6),new $e({visible:!1}));return L.position.y=.48,L.name="SIGNAL_CAPSULE_HITBOX",e.add(L),Object.assign(e,{group:e,beaconFlare:S,innerScrollCrystal:w,rippleRing:W,hitCollider:L,updateBob(q){O.value=q,c.position.y=Math.sin(q*2.2)*.075,c.rotation.z=Math.sin(q*1.6)*.075,c.rotation.x=Math.cos(q*1.35)*.06,w.rotation.y=q*2.1,d.rotation.set(.5+q*1.4,-q*2.4,.25)}})}function Hi(t,e){const o=new E,a=qa(e),i=`${t}_${Va}`;let r=a.spireGlassByKey.get(i);r||(r=Ot(eo(t,e)),a.spireGlassByKey.set(i,r));const n=new $(t),c=Pe(new $e({color:new $(n.r*1.45+.28,n.g*1.45+.28,n.b*1.45+.28)}),"isl_decor_hdr_glow",a.decorHdrGlowCarrierMat,new $(n.r*1.45+.28,n.g*1.45+.28,n.b*1.45+.28)),l=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#f59e0b",emissiveIntensity:.22,envMap:e}),"isl_decor_brass",a.decorBrassCarrierMat);for(let b=0;b<3;b++){const S=b*Math.PI*2/3,P=new Zt(new R(Math.cos(S)*.84,.01,Math.sin(S)*.84),new R(Math.cos(S)*.82,1.24,Math.sin(S)*.82),new R(Math.cos(S)*.18,1.76,Math.sin(S)*.18)),k=new u(new Rt(P,12,.044,6,!1),l);o.add(k);const A=new u(An(.1,.62),r);A.position.set(Math.cos(S)*.62,1.32,Math.sin(S)*.62),A.rotation.z=-Math.cos(S)*.14,A.rotation.x=Math.sin(S)*.14,o.add(A)}const h=[new F(.001,1.56),new F(.26,1.78),new F(.2,2.42),new F(.1,2.82),new F(.001,3.16)],s=new u(new wt(h,6),r);s.castShadow=!0,o.add(s);const p=new u(ze(.12,.36,6),c);p.position.y=2.22,o.add(p);const m=new E;m.position.y=2.14;const v=new u(new fe(.66,.026,8,32),l);v.rotation.set(Math.PI/2+.42,.2,0),m.add(v);const w=new u(new fe(.54,.022,8,28),c);w.rotation.set(Math.PI/2-.42,-.25,0),m.add(w),o.add(m),o.userData.haloPivot=m,Ct(o,new Set([m]));const d=o.children.filter(b=>b!==m),f=new E;f.name="GlbGreatSpireMount",o.add(f);const x=b=>{f.clear(),f.add(b),m.visible=!1;for(let S=0;S<d.length;S++)d[S].visible=!1,o.remove(d[S])},y=Ke.getCachedClone("spire_great_crown");return y?x(y):Ke.loadInstance("spire_great_crown").then(b=>{b&&x(b)}),o}function Tn(t=null){const e=new E,o=qa(t),a=Pe(Fa({colorHex:"#6b3416",envMap:t}),"isl_wood_timber",o.woodCarrierMat);a.side=Me;const i=Pe(Fa({colorHex:"#3f1a06",roughness:.36,clearcoat:.55,envMap:t}),"isl_wood_timber",o.woodCarrierMat),r=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fbbf24",emissiveHex:"#b45309",emissiveIntensity:.18,envMap:t}),"isl_decor_brass",o.decorBrassCarrierMat),n=o.skiffSailMat,c=Pe(new $e({color:new $(1.75,1.25,.48)}),"isl_decor_hdr_glow",o.decorHdrGlowCarrierMat,new $(1.75,1.25,.48)),l=Q("skiff_hull_v4",()=>{const q=[new F(.001,-.42),new F(.17,-.32),new F(.24,-.04),new F(.21,.22),new F(.09,.38),new F(.001,.48)],j=new wt(q,14,-Math.PI*.5,Math.PI);return j.rotateX(Math.PI/2),j.scale(1.12,1.08,1),j.computeVertexNormals(),j}),h=new u(l,a);h.position.y=.2,h.castShadow=!0,e.add(h);const s=Pe(new le({color:"#d6a56a",roughness:.52,metalness:.08}),"isl_wood_timber",o.woodCarrierMat),p=Q("skiff_sheer_rail_v4",()=>{const q=new fe(.21,.018,6,18);return q.rotateX(Math.PI/2),q.scale(1.06,1,2.02),q}),m=new u(p,s);m.position.set(0,.205,.02),e.add(m);const v=new u(new we(.16,.15,.03,10),i);v.scale.set(1.02,1,2.22),v.position.set(0,.18,.01),e.add(v);const w=new u(new Ae(.17,.095,.19),a);w.position.set(0,.225,-.2);const d=new u(Io(.22,.075,.21),i);d.position.set(0,.272,-.2);const f=new u(ze(.024,.036,6),r);f.position.set(0,.355,-.28),e.add(w,d,f);const x=new u(new we(.016,.025,.72,8),i);x.position.set(0,.48,.02);const y=new u(new we(.011,.015,.48,6),i);y.rotation.z=Math.PI/2,y.position.set(0,.63,.03),e.add(x,y);const b=Q("skiff_mainsail_v4",()=>{const _=[],I=[],Y=[];for(let X=0;X<=5;X++){const K=X/5,Z=.42+.06*K;for(let H=0;H<=7;H++){const N=H/7,B=(N-.5)*Z,z=.63-K*.35+Math.sin(N*Math.PI)*.022*K,D=.035+Math.sin(N*Math.PI)*Math.sin(K*Math.PI)*.085;_.push(B,z,D),I.push(N,1-K)}}const V=8;for(let X=0;X<5;X++)for(let K=0;K<7;K++){const Z=X*V+K,H=(X+1)*V+K,N=(X+1)*V+(K+1),B=X*V+(K+1);Y.push(Z,H,N,Z,N,B)}const T=new kt;return T.setAttribute("position",new Pt(_,3)),T.setAttribute("uv",new Pt(I,2)),T.setIndex(Y),T.computeVertexNormals(),T}),S=Q("skiff_jib_v4",()=>{const q=new Float32Array([0,.67,.03,0,.25,.48,.035,.43,.25,.015,.28,.12]),j=new Float32Array([0,1,1,0,.5,.5,0,0]),_=new kt;return _.setAttribute("position",new dt(q,3)),_.setAttribute("uv",new dt(j,2)),_.setIndex([0,2,1,0,3,2]),_.computeVertexNormals(),_}),P=new u(b,n);P.castShadow=!0;const k=new u(S,n);e.add(P,k);const A=new u(new we(.01,.016,.26,6),i);A.rotation.x=Math.PI/2-.28,A.position.set(0,.22,.4);const C=new u(ze(.032,.048,6),r);C.position.set(0,.21,.45);const O=new u(ze(.036,.052,6),c);O.position.set(0,.2,.52),e.add(A,C,O),Ct(e);const G=[...e.children],U=new E;U.name="GlbTinySailboatMount",e.add(U);const W=q=>{U.clear(),U.add(q);for(let j=0;j<G.length;j++)G[j].visible=!1,e.remove(G[j])},L=Ke.getCachedClone("ship_tiny_sailboat");if(L)W(L);else{for(let q=0;q<G.length;q++)G[q].visible=!1;Ke.loadInstance("ship_tiny_sailboat").then(q=>{if(q)W(q);else for(let j=0;j<G.length;j++)G[j].visible=!0})}return e}function Al(t,e,o=null,a=!1){const i=new E;i.name=`SeaPowerNode_${t}`;const r=t==="SATELLITE_BEACON"?"#fde047":t==="MIRROR_MONOLITH"?"#38bdf8":"#34d399",n=e?r:"#64748b",c=no(),l=Da({variant:"BASALT",colorHex:"#334155",normalScale:1.05,enableWaterlineWetness:!a,waterlineMinY:-.14,waterlineMaxY:.28,wetAlbedoScale:.54,wetRoughnessScale:.28,envMap:o});l.map=c.map;const h=new $e({color:n,side:Me,transparent:!0,opacity:e?.9:.48});if(a){const d=new u(Q("monument_island_plinth_v1",()=>{const x=new we(1.02,1.16,.18,6);return x.rotateY(Math.PI/6),x.translate(0,.09,0),x}),l);d.castShadow=!0,d.receiveShadow=!0,i.add(d);const f=new u(Q("monument_island_bezel_v1",()=>{const x=new fe(1.06,.032,6,6);return x.rotateX(Math.PI/2),x.rotateY(Math.PI/6),x}),h);f.position.y=.185,i.add(f)}else{const d=new u(Q("sea_node_reef_plinth_v3",()=>Qa([{y:-.82,radius:2.16,cragAmount:.14},{y:-.34,radius:1.94,cragAmount:.13},{y:-.06,radius:1.78,cragAmount:.11},{y:.11,radius:1.56,cragAmount:.06},{y:.22,radius:1.4,cragAmount:.025},{y:.24,radius:1.34,cragAmount:0}],71)),l);d.castShadow=!0,d.receiveShadow=!0,i.add(d);for(let x=0;x<6;x++){const y=x*Math.PI/3+.24,b=1.48+x%2*.08,S=new u(Ka(x%3),l);S.position.set(Math.sin(y)*b,.03+x%2*.04,Math.cos(y)*b),S.scale.set(.96,.56,.8),S.rotation.y=y+.6,S.castShadow=!0,S.receiveShadow=!0,i.add(S)}const f=new u(Q("sea_node_deck_bezel_v2",()=>{const x=new fe(1.36,.032,6,6);return x.rotateX(Math.PI/2),x.rotateY(Math.PI/6),x}),h);f.position.y=.235,i.add(f)}const s=mi[t],p=fi[t],{group:m,usingPrimary:v}=Ke.getCachedCloneWithFallback(s,p);if(m){const d=new E;if(v)d.position.y=a?.16:.18;else{const f=t==="SATELLITE_BEACON"?.56:t==="MIRROR_MONOLITH"?.82:.95;d.scale.setScalar(f),d.position.y=a?.19:.22}d.add(m),i.add(d)}const w=new u(ze(.22,.38,6),new $e({color:e?r:"#94a3b8"}));return w.position.y=t==="SATELLITE_BEACON"?2.85:2.15,w.name="SeaNodeHeartCrystal",v||i.add(w),i}function Rl(t=null){const e=new E;e.name="AlliedLightGunboat";const{group:o,usingPrimary:a}=Ke.getCachedCloneWithFallback("ship_light_gunboat","ship_tiny_sailboat");if(o){const i=new E;a||i.scale.setScalar(1.38),i.add(o),e.add(i)}else{const i=Tn(t);i.scale.setScalar(1.32),e.add(i)}if(!a){const i=new u(ze(.11,.22,6),new $e({color:"#fde047"}));i.rotation.z=-Math.PI/2,i.position.set(.56,.26,0),e.add(i)}return e}function Pl(t,e,o,a,i,r=!1,n=null,c=null,l=null){const h=Lo[t],s=Math.min(4,e),p=l?zn[l]:null,m=!p&&c?Un[c]:null,v=p?p.haloHex:m?m.accentHex:h.beamHaloHex,w=Va==="PERFORMANCE",d=new E;d.position.y=.66;const f=xa(),x=_n(),y=qa(i),b=Pe(new le({color:"#cbd5e1",map:f.map,normalMap:f.normalMap,normalScale:new F(.88,.88),roughnessMap:f.roughnessMap,roughness:.66,metalness:.06,envMap:i,envMapIntensity:.58}),"isl_decor_masonry",y.decorMasonryCarrierMat),S=Pe(new le({color:"#1e293b",map:x.map,normalMap:x.normalMap,normalScale:new F(.85,.85),roughnessMap:x.roughnessMap,metalness:.45,roughness:.36,envMap:i}),"isl_decor_masonry",y.decorMasonryCarrierMat),P=e===1?"#b87333":e===2?"#e59a28":e===3?"#e2e8f0":"#fde047",k=_t({variant:"GILDED_GOLD",colorHex:"#ffffff",emissiveHex:h.beamHaloHex,emissiveIntensity:.04+e*.02,envMap:i});k.vertexColors=!0;const A=Pe(_t({variant:e===1?"BRONZE":e===2?"BRASS":"GILDED_GOLD",colorHex:P,emissiveHex:h.beamHaloHex,emissiveIntensity:.04+e*.025,envMap:i}),"optic_metal_carrier",k),C=Pe(_t({variant:e===1?"BRONZE":e===2?"BRASS":"GILDED_GOLD",colorHex:P,emissiveHex:h.beamHaloHex,emissiveIntensity:.04+e*.025,envMap:i}),"isl_decor_brass",y.decorBrassCarrierMat),O=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fde047",emissiveHex:"#d97706",emissiveIntensity:.14,envMap:i}),"isl_decor_brass",y.decorBrassCarrierMat),G=Pe(_t({variant:"GILDED_GOLD",colorHex:"#fde047",emissiveHex:"#d97706",emissiveIntensity:.14,envMap:i}),"optic_metal_carrier",k),U=Pe(_t({variant:"BRONZE",colorHex:"#d97706",emissiveHex:"#ea580c",emissiveIntensity:.1,envMap:i}),"optic_metal_carrier",k),W=Pe(_t({variant:"GILDED_GOLD",colorHex:"#e2e8f0",emissiveHex:"#38bdf8",emissiveIntensity:.08,envMap:i}),"optic_metal_carrier",k),L=eo(h.glassTintHex,i),q=new $(h.beamHaloHex),j=new $e({color:new $(q.r*1.15+.25,q.g*1.15+.25,q.b*1.15+.25),vertexColors:!0,side:Me}),_=Pe(new $e({color:"#ffffff",side:Me}),"optic_glow_carrier",j,new $(.62,.62,.62)),I=Pe(new $e({color:"#ffffff",side:Me}),"optic_glow_carrier",j,new $(1,1,1)),Y=Q("optic_base_plinth",()=>{const ce=[new F(.68,0),new F(.65,.07),new F(.56,.09),new F(.54,.13),new F(.01,.13)];return new wt(ce,12)}),V=new u(Y,S);V.castShadow=!0,V.receiveShadow=!0,d.add(V);const T=new E;T.name="AstreaObservatorySocket";const X=Q("optic_obs_socket_plinth_v2",()=>{const ce=[new F(.95,0),new F(.91,.044),new F(.84,.06),new F(.01,.06)];return new wt(ce,18)}),K=new u(X,S);K.receiveShadow=!0,T.add(K);const Z=new u(Q("optic_obs_socket_rim_v2",()=>new fe(.9,.022,8,32)),C);Z.rotation.x=Math.PI/2,Z.position.y=.052,T.add(Z);const H=new u(Q("optic_obs_socket_inner_v2",()=>new fe(.79,.014,6,28)),O);H.rotation.x=Math.PI/2,H.position.y=.062,T.add(H);const N=Q("optic_tick_maj",()=>new Ae(.09,.02,.028)),B=Q("optic_tick_min",()=>new Ae(.055,.016,.018));for(let ce=0;ce<12;ce++){const ne=ce*Math.PI/6,se=ce%3===0,ve=new u(se?N:B,se?O:C);ve.position.set(Math.cos(ne)*.85,.062,Math.sin(ne)*.85),ve.rotation.y=-ne,T.add(ve)}if(Ct(T),n&&n in Lo){const ce=Lo[n],ne=new $e({color:ce.beamHaloHex,transparent:!0,opacity:.92,blending:et,depthWrite:!1,toneMapped:!1}),se=new u(Q("optic_fused_spectrum_ring",()=>new fe(.95,.024,8,36)),ne);se.rotation.x=Math.PI/2,se.position.y=.066,T.add(se);const ve=Q("optic_fused_spectrum_stud",()=>new Sa(.068,0));for(let Ce=0;Ce<4;Ce++){const Re=Ce*Math.PI/2+Math.PI/4,ge=new u(ve,ne);ge.position.set(Math.cos(Re)*.95,.092,Math.sin(Re)*.95),T.add(ge)}}if(p){const ce=new $e({color:p.haloHex,transparent:!0,opacity:.96,blending:et,depthWrite:!1,toneMapped:!1}),ne=new u(Q("optic_arch_outer_ring",()=>new fe(.98,.028,8,40)),ce);ne.rotation.x=Math.PI/2,ne.position.y=.072,T.add(ne);const se=new u(Q("optic_arch_inner_gold",()=>new fe(.92,.02,8,36)),O);se.rotation.x=Math.PI/2,se.position.y=.088,T.add(se);const ve=Q("optic_arch_spire_gem",()=>ze(.078,.17,6));for(let Ce=0;Ce<6;Ce++){const Re=Ce*Math.PI/3+Math.PI/6,ge=new u(ve,ce);ge.position.set(Math.cos(Re)*.96,.145,Math.sin(Re)*.96),T.add(ge)}}else if(m){const ce=new $e({color:m.accentHex,transparent:!0,opacity:.92,blending:et,depthWrite:!1,toneMapped:!1}),ne=m.slot==="A"?3:6,se=Q("optic_spec_socket_gem",()=>ze(.058,.12,6));for(let ve=0;ve<ne;ve++){const Ce=ve*Math.PI*2/ne,Re=new u(se,ce);Re.position.set(Math.cos(Ce)*.9,.095,Math.sin(Ce)*.9),T.add(Re)}}d.add(T);const z=new E;d.add(z);const D=Q("optic_stone_column_v2",()=>{const ce=[new F(.42,.12),new F(.36,.18),new F(.28,.34),new F(.26,.45),new F(.35,.5),new F(.38,.53),new F(.01,.53)];return new wt(ce,12)}),ae=new u(D,b);ae.castShadow=!0,ae.receiveShadow=!0,d.add(ae);const re=new u(Q("optic_col_collar_lo",()=>new fe(.37,.024,8,24)),C);re.rotation.x=Math.PI/2,re.position.y=.17;const Se=new u(Q("optic_col_collar_hi",()=>new fe(.36,.026,8,24)),O);if(Se.rotation.x=Math.PI/2,Se.position.y=.51,d.add(re,Se),e>=2)for(let ce=0;ce<4;ce++){const ne=ce*Math.PI/2+Math.PI/4,se=new Zt(new R(Math.cos(ne)*.5,.12,Math.sin(ne)*.5),new R(Math.cos(ne)*.42,.32,Math.sin(ne)*.42),new R(Math.cos(ne)*.34,.49,Math.sin(ne)*.34)),ve=new u(new Rt(se,8,.022,6,!1),e>=4?O:C);ve.castShadow=!0,d.add(ve)}const De=new E;if(De.position.y=w?.36-.095:.36,e>=3){const ce=Q("optic_rune_tablet_v2",()=>new Ae(.016,.125,.068));for(let ne=0;ne<3;ne++){const se=ne*Math.PI*2/3,ve=new u(Q("optic_rune_tab_frame_v2",()=>new Ae(.016,.155,.094)),G);ve.position.set(Math.cos(se)*.494,0,Math.sin(se)*.494),ve.rotation.y=-se;const Ce=new u(ce,_);Ce.position.set(Math.cos(se)*.51,0,Math.sin(se)*.51),Ce.rotation.y=-se,De.add(ve,Ce)}w||d.add(De)}const Ge=new E;Ge.position.y=.72,Ge.rotation.y=-o;const ft=1+(Math.min(4.6,e)-1)*.1;Ge.scale.setScalar(ft);const Bt=p?.splitAnglesDeg??m?.overrideSplitAnglesDeg??h.splitAnglesDegByLevel[s-1],lt=new E;lt.rotation.y=-o;const ht=new E;ht.position.y=(.095-.72)/ft,ht.scale.setScalar(1/ft),ht.visible=a,w&&e>=3&&ht.add(De);const vt=[],it=new $(v).lerp(new $("#ffffff"),.48),ye=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uHaloColor:{value:new $(v)},uCoreColor:{value:it}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uHaloColor;
      uniform vec3 uCoreColor;
      varying vec2 vUv;
      void main() {
        // vUv.x runs 0.0 (near selection ring x=0.96) to 1.0 (outer island edge x=2.42)
        float taperHalfW = mix(0.48, 0.16, vUv.x);
        float distFromAxis = abs(vUv.y - 0.5) / max(0.05, taperHalfW);
        if (distFromAxis > 1.0) discard;
        float crossCore = pow(max(0.0, 1.0 - distFromAxis), 2.4);
        float crossHalo = pow(max(0.0, 1.0 - distFromAxis), 1.15);
        float lenFade = smoothstep(0.0, 0.08, vUv.x) * pow(max(0.0, 1.0 - vUv.x), 1.25);
        vec3 col = mix(uHaloColor * 1.35, uCoreColor * 1.85 + vec3(0.35, 0.30, 0.12), crossCore);
        float alpha = clamp((crossHalo * 0.62 + crossCore * 0.52) * lenFade, 0.0, 0.96);
        if (alpha <= 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `});ye.userData.skipStaticMerge=!0;const pe=new $e({color:new $(Math.min(1.8,it.r*1.55+.35),Math.min(1.8,it.g*1.55+.32),Math.min(1.8,it.b*1.55+.18)),side:Me});pe.userData.skipStaticMerge=!0;const Fe=(ce,ne)=>{const se=new E;se.scale.setScalar(ce);const ve=Q("optic_aim_guide_ribbon",()=>{const M=new mt(1.48,.34);return M.rotateX(-Math.PI/2),M}),Ce=new u(ve,ye);Ce.position.set(1.7,.014,0),Ce.renderOrder=6,vt.push(Ce),se.add(Ce);const Re=Q("optic_bold_gold_wing",()=>new Ae(.44,.036,.088)),ge=Q("optic_bold_glow_wing",()=>new Ae(.36,.048,.046));for(const M of[-1,1]){const ie=new u(Re,ne);ie.position.set(1.24,.022,M*.145),ie.rotation.y=M*.56,ie.castShadow=!0;const de=new u(ge,pe);de.position.set(1.26,.032,M*.132),de.rotation.y=M*.56,de.renderOrder=7,vt.push(de),se.add(ie,de)}const je=new u(Q("optic_bold_tip_base",()=>new we(.095,.115,.034,6)),ne);je.position.set(1.44,.022,0);const Ye=new u(ze(.076,.105,6),pe);Ye.position.set(1.45,.052,0),Ye.renderOrder=7,vt.push(Ye),se.add(je,Ye);const Je=Q("optic_fwd_wing",()=>new Ae(.26,.028,.052)),ke=Q("optic_fwd_glow",()=>new Ae(.21,.036,.028));for(const M of[-1,1]){const ie=new u(Je,ne);ie.position.set(1.88,.02,M*.088),ie.rotation.y=M*.58;const de=new u(ke,pe);de.position.set(1.89,.028,M*.08),de.rotation.y=M*.58,de.renderOrder=7,vt.push(de),se.add(ie,de)}return se};if(ht.add(Fe(1,G)),t==="SPLITTER"){const ce=Bt;for(const ne of ce){if(Math.abs(ne)<1)continue;const se=ne*Math.PI/180,ve=Fe(.82,A);ve.rotation.y=-se,ht.add(ve)}}Ge.add(ht);const Le=new u(Q("optic_yoke_base",()=>new we(.24,.3,.07,12)),A);Le.position.y=-.19,Ge.add(Le);for(const ce of[-1,1]){const ne=new Zt(new R(0,-.18,ce*.22),new R(0,-.08,ce*.52),new R(0,.02,ce*.48)),se=new u(new Rt(ne,10,.032,7,!1),A);se.castShadow=!0;const ve=new u(Q("optic_trunnion",()=>new we(.065,.065,.07,10)),G);ve.rotation.x=Math.PI/2,ve.position.set(0,.02,ce*.48),Ge.add(se,ve)}const J=new E,xe=new E,Be=new E,Ne=new E;if(Ge.add(Ne),t==="SPLITTER"){const ce=Q("splitter_biprism_v2",()=>{const ge=new we(.39,.39,.5,3);return ge.computeVertexNormals(),ge}),ne=new u(ce,L);ne.rotation.y=-Math.PI/6,ne.castShadow=!0,Ne.add(ne);const se=new u(ze(.13,.21,6),I);Ne.add(se);const ve=Q("splitter_open_tri_bezel",()=>{const ge=new fe(.4,.022,6,3);return ge.rotateX(Math.PI/2),ge});for(const ge of[-.278,.278]){const je=new u(ve,G);je.position.y=ge,Ne.add(je);for(let Ye=0;Ye<3;Ye++){const Je=Ye*Math.PI*2/3,ke=new u(Q("splitter_fork_prong_v2",()=>new Ae(.042,.14,.042)),G);ke.position.set(Math.cos(Je)*.425,ge*.78,Math.sin(Je)*.425),ke.rotation.y=-Je,Ne.add(ke)}}const Ce=Bt;for(const ge of Ce){const je=ge*Math.PI/180,Ye=new E;Ye.rotation.y=-je;const Je=new u(Q("splitter_exit_strut",()=>new we(.018,.022,.22,6)),A);Je.rotation.z=-Math.PI/2,Je.position.set(.36,0,0);const ke=new u(Q("splitter_exit_bezel",()=>new fe(.13,.022,8,20)),G);ke.rotation.y=Math.PI/2,ke.position.set(.48,0,0);const M=new u(Q("splitter_exit_lens",()=>{const ie=new Qt(.12,12,10);return ie.scale(.42,1,1),ie}),L);M.position.set(.49,0,0),Ye.add(Je,ke,M),Ge.add(Ye)}const Re=new u(Q("splitter_halo",()=>new fe(.48,.018,8,28)),A);Re.rotation.x=Math.PI/2,J.position.y=.02,J.add(Re),Ge.add(J)}else if(t==="THERMAL"){const ce=Q("thermal_parabolic_dish",()=>{const je=[new F(.001,-.22),new F(.24,-.17),new F(.42,-.04),new F(.48,.1),new F(.44,.11),new F(.2,-.11),new F(.001,-.16)],Ye=new wt(je,24);return Ye.rotateZ(-Math.PI/2),Ye.computeVertexNormals(),Ye}),ne=new u(ce,G);ne.position.x=-.1,ne.castShadow=!0,Ge.add(ne);const se=new u(Q("thermal_dish_rim",()=>new fe(.47,.032,10,28)),U);se.rotation.y=Math.PI/2,se.position.x=0,Ge.add(se);const ve=Q("thermal_sun_spike",()=>new Ft(.042,.16,4));for(let je=0;je<8;je++){const Ye=je*Math.PI/4,Je=new u(ve,je%2===0?G:U);Je.position.set(0,Math.cos(Ye)*.55,Math.sin(Ye)*.55),Je.rotation.x=Ye,J.add(Je)}Ge.add(J);for(let je=0;je<3;je++){const Ye=je*Math.PI*2/3,Je=new Zt(new R(0,Math.cos(Ye)*.44,Math.sin(Ye)*.44),new R(.14,Math.cos(Ye)*.24,Math.sin(Ye)*.24),new R(.24,Math.cos(Ye)*.09,Math.sin(Ye)*.09)),ke=new u(new Rt(Je,8,.014,5,!1),G);Ge.add(ke)}Ne.position.x=.24;const Ce=new u(ze(.16,.24,8),L),Re=new u(ze(.1,.16,6),I),ge=new u(Q("thermal_shimmer_ring",()=>new fe(.22,.014,6,24)),I);ge.rotation.y=Math.PI/2,Ne.add(Ce,Re,ge)}else if(t==="CRYO"){const ce=new u(Q("cryo_silver_hex",()=>new fe(.44,.032,8,6)),W);ce.rotation.x=Math.PI/2,Ge.add(ce);const ne=new u(ze(.22,.42,6),L);ne.castShadow=!0;const se=new u(ze(.12,.24,6),I);Ne.add(ne,se);const ve=Q("cryo_frost_ray",()=>{const Ce=ze(.085,.28,4).clone();return Ce.rotateZ(-Math.PI/2),Ce});for(let Ce=0;Ce<6;Ce++){const Re=Ce*Math.PI/3,ge=new u(ve,L);ge.position.set(Math.cos(Re)*.34,.02,Math.sin(Re)*.34),ge.rotation.y=-Re;const je=new u(Q("cryo_clasp",()=>new Ae(.08,.05,.06)),W);je.position.set(Math.cos(Re)*.42,.02,Math.sin(Re)*.42),je.rotation.y=-Re,Ge.add(ge,je)}for(let Ce=0;Ce<6;Ce++){const Re=Ce*Math.PI/3+Math.PI/6,ge=new u(ze(.055,.13,5),Ce%2===0?I:L);ge.position.set(Math.cos(Re)*.56,(Ce%2===0?1:-1)*.06,Math.sin(Re)*.56),ge.rotation.z=.28,J.add(ge)}Ge.add(J)}else if(t==="ARC_TESLA"){const ce=Q("tesla_copper_helix",()=>{const ge=[];for(let Je=0;Je<=42;Je++){const ke=Je/42,M=ke*Math.PI*2*3.5,ie=.34-ke*.1,de=-.18+ke*.34;ge.push(new R(Math.cos(M)*ie,de,Math.sin(M)*ie))}return new Rt(new ba(ge),40,.024,7,!1)}),ne=new u(ce,U);ne.castShadow=!0,Ge.add(ne);const se=new u(ze(.2,.38,6),L),ve=new u(ze(.12,.24,6),I);Ne.add(se,ve);const Ce=Q("tesla_electrode",()=>{const ge=new Zt(new R(.38,-.16,0),new R(.48,.12,0),new R(.28,.36,0));return new Rt(ge,10,.026,6,!1)}),Re=Q("tesla_arc_bolt",()=>{const ge=[new R(.27,.35,0),new R(.21,.24,.05),new R(.14,.14,-.04),new R(.06,.04,.02)];return new Rt(new ba(ge),8,.014,5,!1)});for(let ge=0;ge<3;ge++){const je=ge*Math.PI*2/3,Ye=new E;Ye.rotation.y=-je;const Je=new u(Ce,U),ke=new u(Q("tesla_orb",()=>new Qt(.055,10,8)),G);ke.position.set(.28,.36,0),Ye.add(Je,ke),Ge.add(Ye);const M=new E;M.rotation.y=-je;const ie=new u(Re,I);M.add(ie),J.add(M)}Ge.add(J)}else if(t==="AEGIS_RESONATOR"){const ce=new u(Q("aegis_outer_ring",()=>new fe(.46,.03,10,32)),G);ce.castShadow=!0,Ge.add(ce);const ne=Q("aegis_gear_stud",()=>new Ae(.065,.065,.048));for(let ke=0;ke<8;ke++){const M=ke*Math.PI/4,ie=new u(ne,ke%2===0?A:U);ie.position.set(Math.cos(M)*.49,Math.sin(M)*.49,0),ie.rotation.z=M,Ge.add(ie)}const se=new u(ze(.2,.36,6),L);se.castShadow=!0;const ve=new u(ze(.11,.22,6),I);Ne.add(se,ve);const Ce=new u(Q("aegis_gyro_1",()=>new fe(.36,.02,8,28)),G);Ce.rotation.x=Math.PI/3,J.add(Ce);const Re=new u(Q("aegis_gyro_2",()=>new fe(.28,.016,8,24)),W);Re.rotation.y=Math.PI/4,xe.add(Re);const ge=new u(Q("aegis_pd_crown",()=>new we(.05,.11,.12,6)),G);ge.position.y=.5;const je=new u(Q("aegis_pd_orb",()=>new Qt(.068,12,10)),I);je.position.y=.59,Ge.add(ge,je);const Ye=new $e({color:"#38bdf8",wireframe:!0,transparent:!0,opacity:.28,depthWrite:!1}),Je=new u(Q("aegis_hex_dome_wire",()=>new Ea(.58,1)),Ye);Be.add(Je),Ge.add(J,xe,Be)}else if(t==="PHOTON_BULWARK"){const ce=Q("bulwark_fork_prong",()=>{const Re=[new R(0,-.18,.18),new R(0,-.02,.36),new R(0,.26,.35),new R(0,.52,.24)];return new Rt(new ba(Re),16,.044,6,!1)});for(const Re of[-1,1]){const ge=new E;ge.scale.z=Re;const je=new u(ce,G);je.castShadow=!0,ge.add(je),Ge.add(ge);const Ye=new u(Q("bulwark_prong_tip",()=>new Ft(.056,.12,4)),A);Ye.position.set(0,.57,Re*.23),Ye.rotation.y=Math.PI/4,Ge.add(Ye);const Je=new u(Q("bulwark_side_bezel",()=>new fe(.13,.022,8,18)),G);Je.position.set(0,.14,Re*.4);const ke=new u(Q("bulwark_side_lens",()=>new we(.11,.11,.035,12)),I);ke.rotation.x=Math.PI/2,ke.position.set(0,.14,Re*.41),Ge.add(Je,ke)}const ne=new u(ze(.21,.44,6),L);ne.position.y=.14,ne.castShadow=!0;const se=new u(ze(.12,.26,6),I);se.position.y=.14,Ne.add(ne,se);const ve=new u(Q("bulwark_orbit_1",()=>new fe(.27,.015,6,24)),G);ve.rotation.set(.65,.3,0),J.position.y=.14,J.add(ve);const Ce=new u(Q("bulwark_orbit_2",()=>new fe(.25,.013,6,24)),W);Ce.rotation.set(-.65,-.3,0),xe.position.y=.14,xe.add(Ce),Ge.add(J,xe)}else{const ce=new le({color:"#090314",emissive:"#581c87",emissiveIntensity:.42,roughness:.1,metalness:.88,envMap:i}),ne=new u(ze(.21,.28,8),ce),se=new u(Q("singularity_gold_rim",()=>new fe(.25,.022,8,28)),G);se.rotation.set(.55,.4,0);const ve=new u(Q("singularity_violet_rim",()=>new fe(.29,.014,6,28)),I);ve.rotation.set(-.45,-.35,0),Ne.add(ne,se,ve);const Ce=new u(Q("armillary_r1",()=>new fe(.48,.024,8,36)),G);Ce.rotation.x=Math.PI/2,J.add(Ce);const Re=new u(Q("armillary_r2",()=>new fe(.42,.02,8,32)),A);Re.rotation.y=Math.PI/3,xe.add(Re);const ge=new u(Q("armillary_r3",()=>new fe(.36,.018,8,28)),G);ge.rotation.set(Math.PI/4,0,Math.PI/4),Be.add(ge),Ge.add(J,xe,Be)}if(e>=2){const ce=new u(Q("tier2_caliper",()=>new fe(.52,.018,8,24,Math.PI)),A);ce.rotation.y=Math.PI/2,ce.rotation.x=Math.PI,Ge.add(ce)}const tt=new E;if(tt.position.y=.34,e>=4){const ce=new u(Q("tier4_crown_ring",()=>new fe(.46,.018,8,32)),G);ce.rotation.x=Math.PI/2,tt.add(ce);for(let ne=0;ne<4;ne++){const se=ne*Math.PI/2,ve=new E;ve.position.set(Math.cos(se)*.46,.06,Math.sin(se)*.46);const Ce=new u(ze(.068,.13,6),L),Re=new u(ze(.04,.08,6),I),ge=new u(Q("tier4_sat_cup",()=>new fe(.072,.014,6,12)),G);ge.rotation.x=Math.PI/2,ve.add(Ce,Re,ge),tt.add(ve)}Ge.add(tt)}const at=new E;at.visible=!!(r||p);{const ce=Xt({colorHex:p?p.haloHex:"#fbbf24",hdrIntensity:p?1.92:1.68}),ne=new u(Q("mythic_halo_1",()=>new fe(.64,.026,8,32)),G);ne.position.y=.56,ne.rotation.set(Math.PI/2+.28,.2,0),at.add(ne);for(let ve=0;ve<5;ve++){const Ce=ve*Math.PI*2/5,Re=new u(ze(.075,.14,6),ve%2===0?ce:L);Re.position.set(Math.cos(Ce)*.64,.6,Math.sin(Ce)*.64),at.add(Re)}const se=new u(ze(.1,.2,6),ce);se.position.y=.84,at.add(se)}Ge.add(at),d.add(Ge);const Ie=new u(Q("optic_sel_ring_v2",()=>new Ya(.84,.98,40)),new $e({color:"#fde047",side:Me,transparent:!0,opacity:a?.92:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));Ie.rotation.x=-Math.PI/2,Ie.position.y=.042,Ie.renderOrder=5,Ie.visible=a,d.add(Ie),e>=3&&!w&&Ct(De),w||(Ct(Ne),Ct(J),e>=4&&Ct(tt)),Ct(at);const he=new Set(vt);w&&e>=3&&he.add(De),Ct(ht,he);const ee=new Set([at,ht]);(t==="AEGIS_RESONATOR"||!w)&&ee.add(Be),w||(ee.add(J),ee.add(xe),ee.add(tt),ee.add(Ne)),Ct(Ge,ee),Ct(d,new Set([T,z,De,Ge,Ie]));const me=l?vi[l]:yi[t],We=l?gi[l]:void 0,Te=new Set([T,z,De,Ge,Ie]),He=d.children.filter(ce=>!Te.has(ce)),rt=new Set([ht,tt,at]),ct=Ge.children.filter(ce=>!rt.has(ce)),ot=new E;ot.name=`GlbPrismMount_${l??t}`,ot.position.y=(-.72+.052)/ft;const Qe=new E;ot.add(Qe),Ge.add(ot);const st=(ce,ne=!1)=>{Qe.clear(),Qe.add(ce),z.visible=!1,De.visible=!1,tt.visible=ne,p&&!ne&&(at.visible=!1);for(let se=0;se<He.length;se++)He[se].visible=!1,d.remove(He[se]);for(let se=0;se<ct.length;se++)ct[se].visible=!1,Ge.remove(ct[se])},yt=Ke.getCachedClone(me);if(yt)st(yt,!1);else{const ce=We&&Ke.hasFailed(me)?Ke.getCachedClone(We):null;if(ce)st(ce,!0);else{z.visible=!1,De.visible=!1,tt.visible=!1;for(let ne=0;ne<He.length;ne++)He[ne].visible=!1;for(let ne=0;ne<ct.length;ne++)ct[ne].visible=!1;Ke.loadInstance(me).then(async ne=>{if(ne){st(ne,!1);return}if(We){const se=await Ke.loadInstance(We);if(se){st(se,!0);return}}De.visible=!0,tt.visible=!0;for(let se=0;se<He.length;se++)He[se].visible=!0;for(let se=0;se<ct.length;se++)ct[se].visible=!0})}}let ut=0,bt=0;return{group:d,observatorySocketGroup:T,rotatableBody:Ge,waistRunesPivot:De,azimuthRing:lt,azimuthVisualGroup:ht,selectionRing:Ie,type:t,level:e,fusedType:n,specialization:c,archPrismId:l,mythicCrown:at,setMythicFacet(ce){at.visible=!!(ce||p)},updateEnergyState:(ce,ne,se,ve=!1,Ce=0,Re=!1,ge=!1)=>{lt.rotation.y=Ge.rotation.y,ut=is(ut,se&&!ge?1:0,14,ce);const Ye=(ve?1.45:1)*(ge?.35:Re?2:1),Je=(.42+ut*2.85)*Ye;bt+=ce*Je,w?t==="AEGIS_RESONATOR"&&(Be.rotation.y=-bt*.35):(J.rotation.y=bt,t==="THERMAL"?(J.rotation.y=0,J.rotation.x=bt*.75):t==="SINGULARITY"?(J.rotation.z=bt*.9,xe.rotation.x=-bt*1.25,Be.rotation.y=bt*1.55):t==="ARC_TESLA"?J.rotation.y=Math.sin(ne*24)*(.04+ut*.14):t==="AEGIS_RESONATOR"?(J.rotation.y=bt*1.15,J.rotation.z=Math.sin(ne*2.1)*.24,xe.rotation.x=-bt*1.35,Be.rotation.y=-bt*.35):t==="PHOTON_BULWARK"&&(J.rotation.y=bt*1.25,xe.rotation.y=-bt*1.25),e>=3&&(De.rotation.y=-bt*.65),e>=4&&(tt.rotation.y=-bt*.95),Ne.position.y=Math.sin(ne*(2.2+ut*2.4))*.028,Qe.children.length>0&&(Qe.position.y=0));const ke=ge?1:Ce>.76?Math.min(1,(Ce-.76)/.24):0,M=.65+.35*Math.sin(ne*18),ie=.68+.1*Math.sin(ne*2.6),de=(1.78+.24*Math.sin(ne*12))*(ve?1.45:1),be=ie+(de-ie)*ut;let Ve=q.r*be+.32*ut,Mt=q.g*be+.32*ut,It=q.b*be+.32*ut;Re&&!ge&&(Ve=Ve*.5+1.65,Mt=Mt*.5+1.36,It=It*.5+.45),ke>.01&&(Ve=Ve*(1-ke)+2.65*M*ke,Mt=Mt*(1-ke)+.32*M*ke,It=It*(1-ke)+.24*M*ke),j.color.setRGB(Ve,Mt,It),k.emissiveIntensity=.04+e*.02+ut*.26+(Re?.18:0)}}}const Di={SHARD_RAY:0,VOID_MINNOW_SWARM:1,OBSIDIAN_CRAB:2,PHANTOM_NAUTILUS:3,ABYSSAL_SIPHON:4,TIDE_SIREN:5,PRISM_JELLYFISH:6,GLACIAL_NARWHAL:7,VOLTAIC_EEL:8,BARNACLE_DREADNOUGHT:9,ECLIPSE_LEVIATHAN:10,ARCH_SIREN_BOSS:11,SOLAR_ARCHON_BOSS:12},Ni=13;function Gn(t,e,o){const a=Math.cos(e.yawOffsetRad),i=Math.sin(e.yawOffsetRad);return{uSpeciesId:{value:t},uAnimTime:{value:0},uAnimAmp:{value:1},uLunge01:{value:0},uRawBoxMin:{value:new R(e.rawBoxMin[0],e.rawBoxMin[1],e.rawBoxMin[2])},uRawBoxSize:{value:new R(e.rawBoxSize[0],e.rawBoxSize[1],e.rawBoxSize[2])},uYawCosSin:{value:new F(a,i)},uHitFlash:{value:0},uStatusHeat:{value:0},uStatusFrost:{value:0},uStatusShock:{value:0},uStatusTime:{value:0},uRimColor:{value:new $(o)},uRimStrength:{value:.34},uOpacityFade:{value:1}}}function Fn(t,e){const o=t.clone();return o.userData={...t.userData,sharedCachedMaterial:!1,skipStaticMerge:!0},o.customProgramCacheKey=()=>"agy_enemy_glb_biomech_v1",o.onBeforeCompile=a=>{a.uniforms.uSpeciesId=e.uSpeciesId,a.uniforms.uAnimTime=e.uAnimTime,a.uniforms.uAnimAmp=e.uAnimAmp,a.uniforms.uLunge01=e.uLunge01,a.uniforms.uRawBoxMin=e.uRawBoxMin,a.uniforms.uRawBoxSize=e.uRawBoxSize,a.uniforms.uYawCosSin=e.uYawCosSin,a.uniforms.uHitFlash=e.uHitFlash,a.uniforms.uStatusHeat=e.uStatusHeat,a.uniforms.uStatusFrost=e.uStatusFrost,a.uniforms.uStatusShock=e.uStatusShock,a.uniforms.uStatusTime=e.uStatusTime,a.uniforms.uRimColor=e.uRimColor,a.uniforms.uRimStrength=e.uRimStrength,a.uniforms.uOpacityFade=e.uOpacityFade,a.vertexShader=a.vertexShader.replace("#include <common>",`
      #include <common>
      uniform float uSpeciesId;
      uniform float uAnimTime;
      uniform float uAnimAmp;
      uniform float uLunge01;
      uniform vec3 uRawBoxMin;
      uniform vec3 uRawBoxSize;
      uniform vec2 uYawCosSin;
      varying vec3 vAgyAnatCoord;

      vec3 computeSpeciesBiomechOffset(
        float sid,
        float t,
        float amp,
        float lunge,
        vec3 anat,
        float span
      ) {
        // anat.x in [-0.5, +0.5] (+0.5 = forward nose, -0.5 = rear tail)
        // anat.y in [ 0.0,  1.0] ( 0.0 = ventral belly/legs, 1.0 = dorsal crest/crown)
        // anat.z in [-0.5, +0.5] (-0.5 = left wing/limb, +0.5 = right wing/limb)
        float ax = anat.x;
        float ay = anat.y;
        float az = anat.z;
        float absZ = abs(az);
        float sgnZ = az >= 0.0 ? 1.0 : -1.0;
        vec3 d = vec3(0.0);

        if (sid < 0.5) {
          // 0: SHARD_RAY — Pelagic manta wing-flapping wave + sinuous scorpion-tail whip
          float wingMask = smoothstep(0.10, 0.46, absZ);
          float flapWave = sin(t * 4.8 - absZ * 3.6 - ax * 1.5);
          d.y += flapWave * pow(wingMask, 1.25) * 0.165;
          d.z -= sgnZ * (1.0 - cos(t * 4.8 - absZ * 3.6)) * wingMask * 0.026;
          float tailMask = smoothstep(-0.04, -0.48, ax) * (1.0 - wingMask * 0.7);
          d.z += sin(t * 5.8 + ax * 8.2) * tailMask * 0.095;
          d.y += cos(t * 4.8 + ax * 6.0) * tailMask * 0.045;
        } else if (sid < 1.5) {
          // 1: VOID_MINNOW_SWARM — High-frequency carangiform predatory fish tail S-wave
          float tailFlex = smoothstep(0.36, -0.48, ax);
          d.z += sin(t * 12.2 + ax * 8.8) * (0.018 + 0.155 * pow(tailFlex, 1.55));
          float finFlutter = smoothstep(0.14, 0.42, absZ) * (1.0 - tailFlex * 0.5);
          d.y += sin(t * 15.0 - absZ * 4.0) * finFlutter * 0.042;
        } else if (sid < 2.5) {
          // 2: OBSIDIAN_CRAB — Alternating tripod leg-scuttling gait + crusher-pincer snap & guard bob
          float legMask = (1.0 - smoothstep(0.10, 0.38, ay)) * smoothstep(0.10, 0.32, absZ) * (1.0 - smoothstep(0.18, 0.36, ax));
          float tripodPhase = t * 8.6 + ax * 12.5 + (az >= 0.0 ? 0.0 : 3.14159);
          d.y += max(0.0, sin(tripodPhase)) * legMask * 0.082;
          d.x += cos(tripodPhase) * legMask * 0.068;
          d.z += sgnZ * sin(tripodPhase) * legMask * 0.025;

          float clawMask = smoothstep(0.06, 0.34, ax) * smoothstep(0.10, 0.32, absZ) * smoothstep(0.10, 0.42, ay);
          float pinch = 0.5 + 0.5 * sin(t * 4.4 + sgnZ * 0.65);
          d.z -= sgnZ * pinch * clawMask * (0.055 + lunge * 0.045);
          d.y += sin(t * 4.4 + sgnZ * 0.9) * clawMask * 0.048;
          d.x += (sin(t * 4.4) * 0.025 + lunge * 0.075) * clawMask;
        } else if (sid < 3.5) {
          // 3: PHANTOM_NAUTILUS — Multi-frequency writhing front tentacles + jet-propulsion shell breathe
          float tentMask = (1.0 - smoothstep(0.20, 0.48, ay)) * smoothstep(-0.22, 0.24, ax);
          d.z += sin(t * 5.8 - ax * 7.5 + az * 6.0) * tentMask * 0.078;
          d.y += cos(t * 5.2 - ax * 6.5 - absZ * 4.0) * tentMask * 0.058;
          d.x += sin(t * 3.8 + ay * 4.0) * tentMask * 0.048;
          float shellBreath = smoothstep(0.35, 0.85, ay) * sin(t * 3.8);
          d.z += az * shellBreath * 0.032;
        } else if (sid < 4.5) {
          // 4: ABYSSAL_SIPHON — Breathing ink-sac mantle inflation + curling lower tentacle propulsion
          float sacMask = smoothstep(0.42, 0.78, ay);
          float breath = sin(t * 3.9);
          d.x += ax * sacMask * breath * 0.075;
          d.z += az * sacMask * breath * 0.085;
          d.y += sacMask * breath * 0.038;

          float tentMask = 1.0 - smoothstep(0.18, 0.48, ay);
          float wave = sin(t * 4.6 + ay * 6.2 + az * 5.0);
          d.x -= (0.4 + 0.6 * sin(t * 3.9 - ay * 4.5)) * tentMask * 0.065;
          d.z += wave * tentMask * 0.075;
          d.y += cos(t * 4.6 + ax * 5.0) * tentMask * 0.042;
        } else if (sid < 5.5) {
          // 5: TIDE_SIREN — Serpentine naga-tail swimming slither + graceful harp-playing torso sway
          float tailMask = 1.0 - smoothstep(0.16, 0.52, ay);
          d.z += sin(t * 4.6 + ay * 7.2 + ax * 4.5) * tailMask * 0.092;
          d.x += cos(t * 4.6 + ay * 6.5) * tailMask * 0.034;

          float upperMask = smoothstep(0.46, 0.90, ay);
          d.z += sin(t * 2.3 + 1.4) * upperMask * 0.042;
          d.x += sin(t * 2.3) * upperMask * 0.026 + lunge * upperMask * 0.055;
        } else if (sid < 6.5) {
          // 6: PRISM_JELLYFISH — Medusoid bell dome contraction/expansion pump + phase-delayed trailing tentacles
          float pulse = sin(t * 3.7);
          float contraction = pulse > 0.0 ? pow(pulse, 0.75) : pulse * 0.65;
          float bellRim = smoothstep(0.42, 0.68, ay) * (1.0 - smoothstep(0.84, 1.0, ay));
          d.x -= ax * bellRim * contraction * 0.14;
          d.z -= az * bellRim * contraction * 0.14;
          d.y += smoothstep(0.48, 0.96, ay) * contraction * 0.052;

          float tentMask = 1.0 - smoothstep(0.14, 0.50, ay);
          float delayWave = sin(t * 3.7 - (0.52 - ay) * 6.8 + az * 4.5);
          d.z += delayWave * tentMask * 0.092;
          d.x += (cos(t * 3.7 - (0.52 - ay) * 6.2) * 0.055 - max(0.0, contraction) * 0.045) * tentMask;
        } else if (sid < 7.5) {
          // 7: GLACIAL_NARWHAL — True cetacean dorsoventral (vertical!) tail-fluke stroke + flipper pitch + tusk charge
          float flukeMask = smoothstep(0.06, -0.48, ax);
          d.y += sin(t * 5.4 + ax * 6.4) * pow(flukeMask, 1.42) * 0.155;
          d.z += cos(t * 2.7 + ax * 4.0) * flukeMask * 0.025;

          float flipMask = smoothstep(0.16, 0.38, absZ) * (1.0 - flukeMask);
          d.y += cos(t * 5.4 - absZ * 2.5) * flipMask * 0.055;
          float tuskSurge = smoothstep(0.18, 0.48, ax) * lunge;
          d.x += tuskSurge * 0.065;
        } else if (sid < 8.5) {
          // 8: VOLTAIC_EEL — Wide full-body anguilliform travelling S-wave + dorsal electric tremor
          float eelFlex = smoothstep(0.45, -0.48, ax);
          float sWave = sin(t * 7.2 + ax * 8.4);
          d.z += sWave * (0.028 + 0.145 * eelFlex);
          d.y += cos(t * 7.2 + ax * 8.4) * (0.015 + 0.035 * eelFlex);
          float crestMask = smoothstep(0.62, 0.96, ay);
          d.z += sin(t * 26.0 + ax * 18.0) * crestMask * 0.014;
        } else if (sid < 9.5) {
          // 9: BARNACLE_DREADNOUGHT — Heavy 4-flipper sea-turtle rowing stroke + snapping beak extension
          float flipMask = smoothstep(0.20, 0.44, absZ) * (1.0 - smoothstep(0.18, 0.46, ay));
          float rowPhase = t * 3.2 + (ax >= 0.0 ? 0.0 : 2.2);
          d.x += cos(rowPhase) * flipMask * 0.078;
          d.y += sin(rowPhase) * flipMask * 0.086;
          d.z += sgnZ * sin(rowPhase) * flipMask * 0.024;

          float headMask = smoothstep(0.30, 0.48, ax) * (1.0 - smoothstep(0.12, 0.24, absZ));
          d.x += (0.5 + 0.5 * sin(t * 2.4) + lunge * 0.8) * headMask * 0.048;
          d.y += sin(t * 2.4) * headMask * 0.028;
        } else if (sid < 10.5) {
          // 10: ECLIPSE_LEVIATHAN (Act I Boss) — Coiled sea-dragon vortex slither + fin flare + head strike
          float coilMask = 1.0 - smoothstep(0.18, 0.50, ay);
          d.z += sin(t * 3.4 + ay * 7.5) * coilMask * 0.078;
          d.x += cos(t * 3.4 + ay * 7.5) * coilMask * 0.042;

          float finMask = smoothstep(0.16, 0.44, absZ) * smoothstep(0.30, 0.72, ay);
          d.z += sgnZ * (0.5 + 0.5 * sin(t * 4.2 - ay * 3.0)) * finMask * 0.068;
          d.x -= sin(t * 4.2) * finMask * 0.045;

          float headMask = smoothstep(0.64, 0.96, ay);
          d.z += sin(t * 2.6 + 0.8) * headMask * 0.048;
          d.x += (sin(t * 2.6) * 0.038 + lunge * 0.115) * headMask;
          d.y -= lunge * headMask * 0.042;
        } else if (sid < 11.5) {
          // 11: ARCH_SIREN_BOSS (Act II Boss) — Majestic 4-wing crystalline fin flapping + coiled tail wave + trident surge
          float wingMask = smoothstep(0.14, 0.45, absZ) * smoothstep(0.34, 0.62, ay);
          float wingBeat = sin(t * 4.0 - absZ * 3.6 + ay * 2.2);
          d.x -= wingBeat * wingMask * 0.115;
          d.y += cos(t * 4.0 - absZ * 3.6) * wingMask * 0.068;
          d.z += sgnZ * wingBeat * wingMask * 0.032;

          float tailMask = 1.0 - smoothstep(0.14, 0.44, ay);
          d.z += sin(t * 3.6 + ay * 6.8) * tailMask * 0.082;
          d.x += cos(t * 3.6 + ay * 6.8) * tailMask * 0.036;

          float crownCast = smoothstep(0.62, 0.98, ay) * lunge;
          d.y += crownCast * 0.065;
          d.x += crownCast * 0.055;
        } else if (sid < 12.5) {
          // 12: SOLAR_ARCHON_BOSS (Act III Boss) — Articulating golden astrolabe wings + martial greatsword cleave arc
          float wingMask = smoothstep(0.15, 0.45, absZ) * smoothstep(0.46, 0.72, ay);
          float seraphBeat = sin(t * 3.5 - absZ * 3.2);
          d.y += seraphBeat * wingMask * 0.095;
          d.x -= cos(t * 3.5 - absZ * 3.2) * wingMask * 0.065;

          float swordMask = smoothstep(0.14, 0.46, ax) * (1.0 - smoothstep(0.44, 0.64, ay));
          d.y += (sin(t * 2.9) * 0.058 - lunge * 0.085) * swordMask;
          d.z += cos(t * 2.9) * swordMask * 0.048;
          d.x += lunge * swordMask * 0.095;

          float greaveHover = 1.0 - smoothstep(0.08, 0.34, ay);
          d.y += sin(t * 2.9 + az * 3.0) * greaveHover * 0.026;
        } else {
          // 13: ABYSSAL_PYLON (sea_eclipse_totem.glb) — Subtle void-monolith harmonic levitation hum
          d.y += sin(t * 3.2) * 0.032;
          float crownTwist = smoothstep(0.55, 1.0, ay) * sin(t * 2.4) * 0.024;
          d.z += crownTwist;
        }

        return d * (amp * span);
      }
      `),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      {
        vec3 rawCenter = uRawBoxMin + 0.5 * uRawBoxSize;
        vec3 rel = position - rawCenter;
        float cY = uYawCosSin.x;
        float sY = uYawCosSin.y;

        float rotX = rel.x * cY + rel.z * sY;
        float rotZ = -rel.x * sY + rel.z * cY;
        float extX = max(1e-4, abs(uRawBoxSize.x * cY) + abs(uRawBoxSize.z * sY));
        float extZ = max(1e-4, abs(uRawBoxSize.x * sY) + abs(uRawBoxSize.z * cY));
        float extY = max(1e-4, uRawBoxSize.y);
        float maxSpan = max(max(extX, extZ), extY);

        vec3 anat = vec3(
          clamp(rotX / extX, -0.5, 0.5),
          clamp((position.y - uRawBoxMin.y) / extY, 0.0, 1.0),
          clamp(rotZ / extZ, -0.5, 0.5)
        );
        vAgyAnatCoord = anat;

        vec3 dispAnat = computeSpeciesBiomechOffset(
          uSpeciesId,
          uAnimTime,
          uAnimAmp,
          uLunge01,
          anat,
          maxSpan
        );

        // Rotate displacement back from anatomical space into raw mesh space (-yawOffsetRad)
        transformed.x += dispAnat.x * cY - dispAnat.z * sY;
        transformed.y += dispAnat.y;
        transformed.z += dispAnat.x * sY + dispAnat.z * cY;
      }
      `),a.fragmentShader=a.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform float uHitFlash;
      uniform float uStatusHeat;
      uniform float uStatusFrost;
      uniform float uStatusShock;
      uniform float uStatusTime;
      uniform vec3 uRimColor;
      uniform float uRimStrength;
      uniform float uOpacityFade;
      varying vec3 vAgyAnatCoord;

      float agyBayer4x4(vec2 fragCoord) {
        ivec2 p = ivec2(mod(fragCoord, 4.0));
        int idx = p.y * 4 + p.x;
        if (idx == 0) return 0.0 / 16.0;
        if (idx == 1) return 8.0 / 16.0;
        if (idx == 2) return 2.0 / 16.0;
        if (idx == 3) return 10.0 / 16.0;
        if (idx == 4) return 12.0 / 16.0;
        if (idx == 5) return 4.0 / 16.0;
        if (idx == 6) return 14.0 / 16.0;
        if (idx == 7) return 6.0 / 16.0;
        if (idx == 8) return 3.0 / 16.0;
        if (idx == 9) return 11.0 / 16.0;
        if (idx == 10) return 1.0 / 16.0;
        if (idx == 11) return 9.0 / 16.0;
        if (idx == 12) return 15.0 / 16.0;
        if (idx == 13) return 7.0 / 16.0;
        if (idx == 14) return 13.0 / 16.0;
        return 5.0 / 16.0;
      }
      `),a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`
      {
        if (uOpacityFade < 0.992) {
          if (uOpacityFade <= agyBayer4x4(gl_FragCoord.xy) + 0.015) discard;
        }
        // 1. Subtle physical view-angle Fresnel silhouette rim (zero unshadowed ambient washout!)
        vec3 viewDir = normalize(vViewPosition);
        float fresnel = pow(1.0 - clamp(abs(dot(normal, viewDir)), 0.0, 1.0), 3.2);
        gl_FragColor.rgb += uRimColor * (fresnel * uRimStrength * 0.65);

        // 2. Elemental Status Overlays (Ori / Genshin / Hades Crystalline Frost, Molten Caldera Fissures & Branching Voltaic Veins!)
        if (uStatusHeat > 0.01) {
          float heatAmt = clamp(uStatusHeat, 0.0, 1.0);
          float emberPulse = 0.78 + 0.22 * sin(uStatusTime * 9.5 + vAgyAnatCoord.x * 11.0);
          // Ridged molten magma fissures glowing across charred obsidian carapace plates
          float veinA = sin(vAgyAnatCoord.x * 26.0 + sin(vAgyAnatCoord.z * 22.0) * 1.6);
          float veinB = cos(vAgyAnatCoord.z * 24.0 - sin(vAgyAnatCoord.y * 19.0) * 1.4);
          float magmaFissure = pow(max(0.0, 1.0 - abs(veinA + veinB * 0.65)), 4.2);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.58, 0.42, 0.38), heatAmt * 0.42);
          vec3 magmaRim = vec3(1.12, 0.26, 0.06) * emberPulse;
          vec3 magmaGold = mix(vec3(1.18, 0.22, 0.08), vec3(1.52, 0.92, 0.22), magmaFissure);
          gl_FragColor.rgb += (magmaRim * (0.10 + fresnel * 0.56) + magmaGold * (magmaFissure * 0.78 * emberPulse)) * heatAmt;
        }
        if (uStatusFrost > 0.01) {
          float frostAmt = clamp(uStatusFrost, 0.0, 1.0);
          float luma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
          vec3 cooledBase = mix(gl_FragColor.rgb, vec3(luma) * vec3(0.50, 0.86, 1.12), frostAmt * 0.62);
          float dorsalRime = smoothstep(0.06, 0.82, normal.y) * 0.60;
          float extremityRime = smoothstep(0.14, 0.44, max(abs(vAgyAnatCoord.x), abs(vAgyAnatCoord.z))) * 0.70;
          float facetPattern = pow(0.5 + 0.5 * sin(vAgyAnatCoord.x * 32.0) * cos(vAgyAnatCoord.z * 32.0), 3.0);
          float rimeFrosting = clamp(dorsalRime + extremityRime + facetPattern * 0.35, 0.0, 1.0);
          float iceFresnel = pow(1.0 - clamp(abs(dot(normal, viewDir)), 0.0, 1.0), 2.15);
          vec3 iceHalfDir = normalize(viewDir + vec3(0.32, 0.78, 0.52));
          float iceSpec = pow(max(dot(normal, iceHalfDir), 0.0), 22.0);
          vec3 rimeTint = vec3(0.36, 0.88, 1.16) * (0.18 + rimeFrosting * 0.36 + iceFresnel * 0.68)
                        + vec3(0.90, 0.99, 1.24) * (iceSpec * 0.55 + facetPattern * iceFresnel * 0.38);
          gl_FragColor.rgb = cooledBase + rimeTint * frostAmt;
        }
        if (uStatusShock > 0.01) {
          float shockAmt = clamp(uStatusShock, 0.0, 1.0);
          float wA = sin(vAgyAnatCoord.x * 21.0 + sin(vAgyAnatCoord.z * 25.0 - uStatusTime * 19.0) * 1.8 + uStatusTime * 24.0);
          float wB = cos(vAgyAnatCoord.z * 23.0 - sin(vAgyAnatCoord.y * 20.0 + uStatusTime * 16.0) * 1.6 - uStatusTime * 21.0);
          float arcVein = max(smoothstep(0.88, 0.992, abs(wA)), smoothstep(0.90, 0.995, abs(wB)));
          vec3 shockCol = mix(vec3(0.16, 0.98, 0.76), vec3(0.72, 0.98, 1.18), arcVein);
          gl_FragColor.rgb += shockCol * (fresnel * 0.34 + arcVein * 0.82) * shockAmt;
        }

        // 3. Crisp Specular Rim Hit-Flash (preserves 100% of dark 3D textures/shadows even under continuous laser beams!)
        if (uHitFlash > 0.005) {
          vec3 flashTint = vec3(0.52, 0.42, 0.22);
          gl_FragColor.rgb += flashTint * (0.14 + fresnel * 0.72) * clamp(uHitFlash, 0.0, 1.0);
        }
      }
      #include <dithering_fragment>
      `)},o.needsUpdate=!0,o}const Ws=[{x:.44,y:.26,z:0,scale:1.08,phase:0},{x:-.22,y:.3,z:.42,scale:.92,phase:2.094},{x:-.24,y:.22,z:-.42,scale:.92,phase:4.188}];function Jo(t,e,o,a,i,r,n,c,l,h){const s=new E;s.position.set(i,r,n),s.scale.setScalar(c);const p=[],m=[],v=new Map,w=o>=10&&o<=12;return t.traverse(d=>{if(!(d instanceof u))return;d.castShadow=w,d.receiveShadow=!1;const f=x=>{if(!(x instanceof le))return x;const y=v.get(x);if(y)return y;const b=Gn(o,e,a),S=Fn(x,b);return v.set(x,S),p.push(b),m.push(S),h.push(S),S};Array.isArray(d.material)?d.material=d.material.map(f):d.material&&(d.material=f(d.material))}),s.add(t),{pivot:s,baseX:i,baseY:r,baseZ:n,phaseOffset:l,uniformsList:p,materials:m}}function zi(t,e,o,a){const i=new E;i.name=`EnemyGlbContainer_${t}`,e.add(i);const r=new E;r.name=`EnemyPylonGlbContainer_${t}`,r.visible=!1,e.add(r);const n={species:t,container:i,pylonContainer:r,isLoaded:!1,isPylonLoaded:!1,animTimeAccum:0,lastElapsedSec:-1,members:[],pylonMembers:[],ownedMaterials:[]},c=bi[t],l=Di[t],h=()=>{if(n.isLoaded)return!0;const s=Ke.getTemplateBounds(c);if(!s)return!1;if(t==="VOID_MINNOW_SWARM")for(let p=0;p<Ws.length;p++){const m=Ws[p],v=Ke.getCachedClone(c);if(!v)return!1;const w=Jo(v,s,l,a,m.x,m.y,m.z,m.scale,m.phase,n.ownedMaterials);i.add(w.pivot),n.members.push(w)}else{const p=Ke.getCachedClone(c);if(!p)return!1;const m=t==="PRISM_JELLYFISH"?.14:t==="SHARD_RAY"?.16:Na[t].isBoss?.04:.06,v=Jo(p,s,l,a,0,m,0,1,0,n.ownedMaterials);i.add(v.pivot),n.members.push(v)}n.isLoaded=!0;for(let p=0;p<o.length;p++)o[p].visible=!1;return!0};return h()||Ke.loadInstance(c).then(s=>{s&&h()}),n}function Ui(t,e){if(t.isPylonLoaded)return;const o="boss_maelstrom_anchor",a=Ke.getTemplateBounds(o),i=Ke.getCachedClone(o);if(a&&i){const r=Jo(i,a,Ni,"#c084fc",0,-.04,0,1,0,t.ownedMaterials);t.pylonContainer.add(r.pivot),t.pylonMembers.push(r),t.isPylonLoaded=!0;for(let n=0;n<e.length;n++)e[n].visible=!1;return}Ke.loadInstance(o)}function Bs(t,e,o){e.isAbyssalPylon&&Ui(t,o);const a=e.isAbyssalPylon&&t.isPylonLoaded;if(t.container.visible=t.isLoaded&&!e.isAbyssalPylon,t.pylonContainer.visible=a,!t.isLoaded&&!a)return;let i=0;if(t.lastElapsedSec>=0?i=Math.max(0,Math.min(.1,e.elapsedSec-t.lastElapsedSec)):t.animTimeAccum=e.phaseOffset,t.lastElapsedSec=e.elapsedSec,!e.isFrozen){const l=e.isPhase2?1.32:1,h=e.isShocked?1.18:1;t.animTimeAccum+=i*e.speedMultiplier*l*h}const r=t.animTimeAccum+e.phaseOffset,n=e.isPhase2?1.24:1,c=a?t.pylonMembers:t.members;for(let l=0;l<c.length;l++){const h=c[l],s=r+h.phaseOffset;for(let m=0;m<h.uniformsList.length;m++){const v=h.uniformsList[m];v.uAnimTime.value=s,v.uAnimAmp.value=n,v.uLunge01.value=e.lunge01,v.uHitFlash.value=e.hitFlash01,v.uStatusHeat.value=e.heatAmt01,v.uStatusFrost.value=e.frostAmt01,v.uStatusShock.value=e.shockAmt01,v.uStatusTime.value=e.elapsedSec,v.uRimColor.value.set(e.rimColorHex),v.uRimStrength.value=e.rimStrength,v.uOpacityFade.value=e.opacity}if(h.materials,a){h.pivot.position.set(h.baseX,h.baseY+Math.sin(s*2.4)*.05,h.baseZ),h.pivot.rotation.set(0,s*.45,0);continue}const p=h.pivot;switch(t.species){case"SHARD_RAY":{p.position.set(h.baseX+e.lunge01*.16,h.baseY+Math.sin(s*4.8+1.2)*.065,h.baseZ+Math.sin(s*2.4)*.045),p.rotation.set(Math.sin(s*2.4)*.085,Math.cos(s*2.4)*.055,Math.cos(s*4.8)*.065-e.lunge01*.12);break}case"VOID_MINNOW_SWARM":{const m=Math.sin(s*5.4)*.095,v=Math.cos(s*4.3)*.048,w=Math.sin(s*3.6)*.055+e.lunge01*.12;p.position.set(h.baseX+w,h.baseY+v,h.baseZ+m),p.rotation.set(-Math.cos(s*5.4)*.11,-Math.cos(s*5.4)*.14,Math.sin(s*4.3)*.05);break}case"OBSIDIAN_CRAB":{p.position.set(h.baseX+e.lunge01*.14,h.baseY+Math.abs(Math.sin(s*8.6))*.032,h.baseZ+Math.sin(s*4.3)*.055),p.rotation.set(Math.sin(s*4.3)*.058,Math.cos(s*4.3)*.065,Math.sin(s*8.6)*.025-e.lunge01*.11);break}case"PHANTOM_NAUTILUS":{const m=Math.sin(s*3.8);p.position.set(h.baseX+Math.max(0,m)*.085,h.baseY+Math.sin(s*2.6)*.055,h.baseZ),p.rotation.set(Math.sin(s*1.9)*.045,Math.cos(s*1.9)*.04,-m*.115);break}case"ABYSSAL_SIPHON":{const m=Math.sin(s*3.9);p.position.set(h.baseX-m*.045,h.baseY+Math.cos(s*3.9)*.055,h.baseZ+Math.sin(s*1.95)*.04),p.rotation.set(Math.sin(s*1.95)*.05,Math.cos(s*1.95)*.055,m*.085);break}case"TIDE_SIREN":{p.position.set(h.baseX,h.baseY+Math.sin(s*2.8)*.05,h.baseZ+Math.sin(s*2.3)*.065),p.rotation.set(Math.cos(s*2.3)*.06,-Math.cos(s*2.3)*.095,Math.sin(s*2.8)*.04);break}case"PRISM_JELLYFISH":{const m=Math.sin(s*3.7);p.position.set(h.baseX,h.baseY+m*.085,h.baseZ+Math.sin(s*1.85)*.035),p.rotation.set(Math.sin(s*1.85)*.06,Math.sin(s*1.1)*.22,-m*.055);break}case"GLACIAL_NARWHAL":{p.position.set(h.baseX+e.lunge01*.22,h.baseY+Math.cos(s*5.4)*.055,h.baseZ),p.rotation.set(Math.sin(s*2.7)*.055,Math.cos(s*2.7)*.04,Math.sin(s*5.4)*.085-e.lunge01*.14);break}case"VOLTAIC_EEL":{p.position.set(h.baseX+e.lunge01*.15,h.baseY+Math.sin(s*3.6)*.04,h.baseZ+Math.sin(s*7.2)*.06),p.rotation.set(Math.cos(s*7.2)*.075,-Math.cos(s*7.2)*.135,Math.sin(s*3.6)*.04);break}case"BARNACLE_DREADNOUGHT":{p.position.set(h.baseX+Math.max(0,Math.sin(s*3.2))*.055,h.baseY+Math.sin(s*3.2)*.045,h.baseZ),p.rotation.set(Math.sin(s*1.6)*.055,Math.cos(s*1.6)*.035,Math.cos(s*3.2)*.055);break}case"ECLIPSE_LEVIATHAN":{p.position.set(h.baseX+e.lunge01*.18,h.baseY+Math.sin(s*2.6)*.075,h.baseZ+Math.sin(s*1.7)*.05),p.rotation.set(Math.cos(s*1.7)*.045,Math.sin(s*1.7)*.075,Math.sin(s*2.6)*.045-e.lunge01*.09);break}case"ARCH_SIREN_BOSS":{p.position.set(h.baseX+e.lunge01*.14,h.baseY+Math.sin(s*3)*.085+(e.isPhase2?.08:0),h.baseZ+Math.sin(s*2)*.055),p.rotation.set(Math.cos(s*2)*.05,-Math.cos(s*2)*.08,Math.sin(s*3)*.04);break}case"SOLAR_ARCHON_BOSS":{p.position.set(h.baseX+e.lunge01*.2,h.baseY+Math.sin(s*2.9)*.09+(e.isPhase2?.1:.04),h.baseZ),p.rotation.set(Math.sin(s*1.45)*.04,Math.sin(s*2.9)*.075,Math.cos(s*2.9)*.045-e.lunge01*.11);break}}}}function Yi(){const t=new Uint8Array([255,255,255,255]),e=new Dt(t,1,1,Kt);e.colorSpace=ko,e.needsUpdate=!0;const o=new le({color:"#ffffff",map:e,roughness:.54,metalness:.2}),a=Gn(0,{rawBoxMin:[-.5,0,-.5],rawBoxSize:[1,1,1],yawOffsetRad:0},"#e0f2fe"),i=Fn(o,a);return o.dispose(),i}function Vi(t){for(let e=0;e<t.ownedMaterials.length;e++)t.ownedMaterials[e].dispose();t.ownedMaterials.length=0}function Il(t){const e=new ei(t);e.compileEquirectangularShader();const o=new ti,a=new Qt(40,32,24),i=new Ze({side:ai,uniforms:{},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vWorldPos;
      void main() {
        vec3 d = normalize(vWorldPos);
        float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 abyss = vec3(0.02, 0.08, 0.18);
        vec3 horizon = vec3(0.08, 0.38, 0.62);
        vec3 zenith = vec3(0.04, 0.12, 0.32);
        vec3 col = mix(abyss, horizon, smoothstep(0.35, 0.52, up));
        col = mix(col, zenith, smoothstep(0.52, 0.95, up));

        // Bright studio specular softboxes for crystal refraction sparkle
        float keySpot = pow(max(dot(d, normalize(vec3(0.6, 0.72, 0.35))), 0.0), 28.0);
        float rimSpot = pow(max(dot(d, normalize(vec3(-0.7, 0.45, -0.55))), 0.0), 20.0);
        float topCrown = pow(max(d.y, 0.0), 14.0);

        col += vec3(3.4, 2.9, 2.1) * keySpot;
        col += vec3(0.9, 2.4, 3.2) * rimSpot;
        col += vec3(1.6, 1.2, 2.6) * topCrown;

        gl_FragColor = vec4(col, 1.0);
      }
    `}),r=new u(a,i);o.add(r);const n=e.fromScene(o,.025);return a.dispose(),i.dispose(),e.dispose(),n.texture}const Uo=8,Ba=40,Aa=24,Yo=8,Vo=12,Ls=24,qo=6,ja=16,es=6,_o=16,Os=es*_o,qi=.33,Xi=.35,Zi=.155,ji=0,Hs=.21,Xo=.24,$i=.64,ta={x:0,z:0};function Yt(t){const e=[],o=[];for(let i=0;i<t.length;i++){const r=t[i],n=r.geo.index?r.geo.toNonIndexed():r.geo.clone();r.matrix&&n.applyMatrix4(r.matrix),r.flat?n.computeVertexNormals():n.attributes.normal||n.computeVertexNormals();const c=n.attributes.position,l=n.attributes.normal;for(let h=0;h<c.count;h++)e.push(c.getX(h),c.getY(h),c.getZ(h)),o.push(l.getX(h),l.getY(h),l.getZ(h));n.dispose(),r.geo.dispose()}const a=new kt;return a.setAttribute("position",new Pt(e,3)),a.setAttribute("normal",new Pt(o,3)),a}function Ds(t,e,o,a){const i=new we(t,e,o,6,1),r=new Ft(t,a,6,1);return Yt([{geo:i,matrix:new Ee().makeTranslation(0,o*.5,0),flat:!0},{geo:r,matrix:new Ee().makeTranslation(0,o+a*.5,0),flat:!0}])}function kn(){const t=[],e=new we(.68,.96,.46,8,1);t.push({geo:e,matrix:new Ee().makeTranslation(0,-.06,0),flat:!0});const o=[[0,.62,.3,.56,-.18,.1],[.92,.66,.26,.46,.14,-.16],[1.82,.6,.32,.62,.2,.08],[2.68,.68,.25,.42,-.12,.18],[3.58,.63,.29,.54,-.16,-.14],[4.48,.67,.24,.44,.15,-.12],[5.38,.61,.28,.5,.1,.16]];for(let a=0;a<o.length;a++){const[i,r,n,c,l,h]=o[a],s=new we(n*.42,n,c,6,1),p=new Ee().makeTranslation(Math.cos(i)*r,c*.34-.06,Math.sin(i)*r).multiply(new Ee().makeRotationY(-i)).multiply(new Ee().makeRotationX(l)).multiply(new Ee().makeRotationZ(h));t.push({geo:s,matrix:p,flat:!0})}return Yt(t)}function Ki(){const t=[];t.push({geo:Ds(.18,.27,1.12,.48),matrix:new Ee().makeTranslation(0,.02,0),flat:!0});const e=[[.15,.26,.13,.19,.72,.34],[1.18,.29,.11,.17,.54,.42],[2.16,.25,.14,.2,.82,.31],[3.24,.28,.1,.16,.48,.44],[4.22,.26,.13,.18,.68,.36],[5.28,.3,.11,.16,.56,.4]];for(let o=0;o<e.length;o++){const[a,i,r,n,c,l]=e[o],h=Ds(r,n,c,r*2.45),s=new Ee().makeTranslation(Math.cos(a)*i,0,Math.sin(a)*i).multiply(new Ee().makeRotationY(-a)).multiply(new Ee().makeRotationZ(-l));t.push({geo:h,matrix:s,flat:!0})}return Yt(t)}function Qi(){const t=[],e=new fe(.66,.044,8,28);e.rotateX(Math.PI/2),t.push({geo:e,matrix:new Ee().makeTranslation(0,.22,0),flat:!1});for(let o=0;o<4;o++){const a=o*Math.PI/2+Math.PI/4,i=new Ae(.15,.22,.18),r=new Sa(.075,0),n=new Ee().makeTranslation(Math.cos(a)*.67,.18,Math.sin(a)*.67).multiply(new Ee().makeRotationY(-a)),c=new Ee().makeTranslation(Math.cos(a)*.67,.34,Math.sin(a)*.67).multiply(new Ee().makeScale(.85,1.35,.85));t.push({geo:i,matrix:n,flat:!0}),t.push({geo:r,matrix:c,flat:!0})}return Yt(t)}function En(){const t=[],e=new fe(.49,.025,8,24);e.rotateX(Math.PI/2),t.push({geo:e,flat:!1});for(let o=0;o<4;o++){const a=o*Math.PI/2,i=new Sa(.058,0),r=new Ee().makeTranslation(Math.cos(a)*.49,0,Math.sin(a)*.49);t.push({geo:i,matrix:r,flat:!0})}return Yt(t)}function Wn(){const t=new we(.18,.42,1.72,6,1),e=new Ft(.18,.52,6,1);return Yt([{geo:t,matrix:new Ee().makeTranslation(0,-.18,0),flat:!0},{geo:e,matrix:new Ee().makeTranslation(0,.94,0),flat:!0}])}function Ji(){const t=new Ea(.27,3),e=t.attributes.position;for(let o=0;o<e.count;o++){const a=e.getX(o),i=e.getY(o),r=e.getZ(o),n=r<0?1.34:1.05,c=r<0?Math.max(.56,1+r/.27*.28):1;e.setXYZ(o,a*.94*c,i*.94*c,r*n)}return t.computeVertexNormals(),t}function er(){const t=new mt(.68,1.72,1,14);t.rotateX(-Math.PI/2),t.translate(0,0,-.76);const e=new mt(.68,1.72,1,14);e.rotateX(-Math.PI/2),e.rotateZ(Math.PI/2),e.translate(0,0,-.76);const o=new kt,a=t.attributes.position,i=e.attributes.position,r=t.attributes.uv,n=e.attributes.uv,c=t.index,l=e.index,h=a.count+i.count,s=new Float32Array(h*3),p=new Float32Array(h*3),m=new Float32Array(h*2);for(let d=0;d<a.count;d++)s[d*3]=a.getX(d),s[d*3+1]=a.getY(d),s[d*3+2]=a.getZ(d),p[d*3+1]=1,m[d*2]=r.getX(d),m[d*2+1]=1-r.getY(d);const v=a.count;for(let d=0;d<i.count;d++){const f=v+d;s[f*3]=i.getX(d),s[f*3+1]=i.getY(d),s[f*3+2]=i.getZ(d),p[f*3]=1,m[f*2]=n.getX(d),m[f*2+1]=1-n.getY(d)}const w=new Uint16Array(c.count+l.count);for(let d=0;d<c.count;d++)w[d]=c.getX(d);for(let d=0;d<l.count;d++)w[c.count+d]=l.getX(d)+v;return o.setAttribute("position",new dt(s,3)),o.setAttribute("normal",new dt(p,3)),o.setAttribute("uv",new dt(m,2)),o.setIndex(new dt(w,1)),t.dispose(),e.dispose(),o}function tr(){const t=new Ft(.28,.86,5,1);t.rotateX(Math.PI/2);const e=new we(.28,.18,.56,5,1);e.rotateX(Math.PI/2);const o=new Ft(.22,.72,4,1);return Yt([{geo:t,matrix:new Ee().makeTranslation(0,.04,.42).multiply(new Ee().makeScale(.85,.58,1)),flat:!0},{geo:e,matrix:new Ee().makeTranslation(0,.06,-.26).multiply(new Ee().makeScale(.85,.62,1)),flat:!0},{geo:o,matrix:new Ee().makeTranslation(0,.44,.02).multiply(new Ee().makeRotationX(-.18)).multiply(new Ee().makeScale(.24,1,.95)),flat:!0}])}function ar(){const t=new fn([new F(0,-.74),new F(.52,-.52),new F(.76,-.08),new F(.68,.36),new F(.34,.68),new F(0,.82)]),e=new wt(t.getPoints(18),20),o=e.attributes.position;for(let a=0;a<o.count;a++){const i=o.getX(a),r=o.getY(a),n=o.getZ(a),c=Math.atan2(n,i),l=1+.07*Math.sin(c*7+r*3.2);o.setXYZ(a,i*l,r,n*l)}return e.computeVertexNormals(),e}function or(){const t=[],e=new we(.18,.28,.42,8,1),o=new we(.065,.11,.62,8,1);t.push({geo:e,matrix:new Ee().makeTranslation(0,-.34,0),flat:!0},{geo:o,matrix:new Ee().makeTranslation(0,.14,0),flat:!1});for(let a=0;a<3;a++){const i=new fe(.13-a*.014,.022,6,16);i.rotateX(Math.PI/2),t.push({geo:i,matrix:new Ee().makeTranslation(0,.04+a*.14,0),flat:!1})}return Yt(t)}function sr(){const t=new Sa(.16,0);t.scale(.82,1.48,.82),t.translate(0,.58,0);const e=t.toNonIndexed();return t.dispose(),e.computeVertexNormals(),e}function nr(){const t=new Ft(.24,.56,8,1);t.rotateX(Math.PI/2);const e=new we(.24,.19,.78,8,1);e.rotateX(Math.PI/2);const o=new Ae(.56,.045,.24),a=new Ae(.045,.52,.24);return Yt([{geo:t,matrix:new Ee().makeTranslation(0,0,.58),flat:!0},{geo:e,matrix:new Ee().makeTranslation(0,0,-.06),flat:!0},{geo:o,matrix:new Ee().makeTranslation(0,0,-.34),flat:!0},{geo:a,matrix:new Ee().makeTranslation(0,0,-.34),flat:!0}])}function ir(){const t=new fe(.68,.16,8,22);t.rotateX(Math.PI/2);const e=new fe(.46,.13,8,18);return e.rotateX(Math.PI/2),Yt([{geo:t,matrix:new Ee().makeTranslation(0,0,0),flat:!1},{geo:e,matrix:new Ee().makeTranslation(0,.26,0).multiply(new Ee().makeRotationZ(.18)),flat:!1}])}function rr(){const t=new Sa(.72,0),e=new Sa(.68,0);return Yt([{geo:t,matrix:new Ee().makeScale(1,1.35,1),flat:!0},{geo:e,matrix:new Ee().makeRotationY(Math.PI/4).multiply(new Ee().makeRotationX(Math.PI/4)),flat:!0}])}function lr(){const t={value:0};return{material:new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying float vLocalY;
      void main() {
        vLocalY = position.y;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying float vLocalY;

      void main() {
        vec3 V = normalize(vViewPos);
        vec3 N = normalize(vNormalView);
        float fresnel = pow(max(1.0 - abs(dot(N, V)), 0.001), 2.1);
        float scan = 0.65 + 0.35 * sin(vLocalY * 14.0 - uTime * 7.5);
        float heightFade = smoothstep(-1.05, -0.45, vLocalY);
        vec3 col = mix(vec3(0.18, 0.72, 1.05), vec3(0.65, 1.35, 1.65), fresnel) * scan;
        float alpha = clamp((0.16 + fresnel * 0.68) * heightFade, 0.0, 0.82);
        gl_FragColor = vec4(col, alpha);
      }
    `}),uTime:t}}function cr(){const t={uTime:{value:0},uProgress:{value:0},uStaggerRatio:{value:0},uPrimaryColor:{value:new $("#fb7185")},uSecondaryColor:{value:new $("#fde047")},uIsCone:{value:0},uConeHalfAngle:{value:.46}};return{material:new Ze({uniforms:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:et,side:Me,vertexShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y = max(wp.y, evalOceanWaveY(wp.xz, uTime) + 0.34);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uStaggerRatio;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      uniform float uIsCone;
      uniform float uConeHalfAngle;

      varying vec2 vLocalXZ;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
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
        float r = length(vLocalXZ);
        if (r > 1.0 || r < 0.03) discard;

        // Organic ocean turbulence & subsurface caustic network (replaces flat HUD radar stripes!)
        float w1 = noise2(vLocalXZ * 5.2 + vec2(uTime * 0.65, -uTime * 0.48));
        float w2 = noise2(vLocalXZ * 9.6 - vec2(uTime * 0.85, uTime * 0.55) + w1 * 0.85);
        float caustics = pow(clamp(1.0 - abs(w1 - w2) * 2.35, 0.0, 1.0), 2.5);
        float rWarped = r + (w1 - 0.5) * 0.042 + (w2 - 0.5) * 0.022;

        float angleMask = 1.0;
        float sideFoam = 0.0;
        if (uIsCone > 0.5 && uIsCone < 1.5) {
          float safeX = abs(vLocalXZ.x) < 1e-4 ? (vLocalXZ.x >= 0.0 ? 1e-4 : -1e-4) : vLocalXZ.x;
          float ang = abs(atan(vLocalXZ.y, safeX));
          float halfAng = max(uConeHalfAngle, 0.08);
          float warpedAng = ang + (w1 - 0.5) * 0.045;
          if (warpedAng > halfAng + 0.03) discard;
          angleMask = 1.0 - smoothstep(halfAng - 0.08, halfAng + 0.02, warpedAng);
          sideFoam = exp(-pow((halfAng - warpedAng) * 22.0, 2.0)) * (0.45 + 0.55 * w2);
        }

        float outerSurfRim = exp(-pow((rWarped - 0.94) * 24.0, 2.0)) * (0.48 + 0.52 * w2);
        float fillFront = clamp(uProgress, 0.04, 0.98);
        float filledArea = (1.0 - smoothstep(fillFront - 0.06, fillFront + 0.02, rWarped)) * (1.0 - smoothstep(0.92, 1.0, r));
        float waveCrest = exp(-pow((rWarped - fillFront) * 26.0, 2.0)) * (0.55 + 0.65 * w2);

        if (uIsCone > 1.5) {
          float collapseR = mix(0.96, 0.22, clamp(uProgress, 0.0, 1.0));
          filledArea = smoothstep(collapseR - 0.03, collapseR + 0.05, rWarped) * (1.0 - smoothstep(0.92, 1.0, r));
          waveCrest = exp(-pow((rWarped - collapseR) * 24.0, 2.0)) * (0.55 + 0.65 * w2);
        }

        float urgencyPulse = 0.82 + 0.18 * sin(uTime * (7.5 + clamp(uProgress, 0.0, 1.0) * 16.0));

        vec3 baseCol = mix(uPrimaryColor, uSecondaryColor, clamp(waveCrest * 0.85 + outerSurfRim * 0.55 + caustics * 0.35, 0.0, 1.0));
        baseCol = mix(baseCol, vec3(0.45, 1.28, 1.55), clamp(uStaggerRatio, 0.0, 1.0) * 0.55);
        vec3 foamHighlight = mix(baseCol, vec3(0.95, 0.99, 1.0), 0.52);
        vec3 finalCol = mix(baseCol, foamHighlight, clamp(waveCrest * 0.65, 0.0, 1.0));

        float alpha = (filledArea * (0.14 + 0.28 * caustics) + waveCrest * 0.76 + outerSurfRim * 0.68 + sideFoam * 0.58)
          * angleMask * urgencyPulse * (1.0 - smoothstep(0.95, 1.0, r));
        if (alpha <= 0.004) discard;

        gl_FragColor = vec4(clamp(finalCol * 1.15, 0.0, 1.75), clamp(alpha, 0.0, 0.86));
      }
    `}),uniforms:t}}function dr(){const t={value:0};return{material:new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:et,side:Me,vertexShader:`
      uniform float uTime;
      attribute float aLavaFade;
      varying vec2 vLocalXZ;
      varying float vLavaFade;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        vLavaFade = aLavaFade;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.36;
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;
      varying float vLavaFade;

      float hash21(vec2 p) {
        p = mod(p, 289.0);
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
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
        float fade = clamp(vLavaFade, 0.0, 1.0);
        if (fade <= 0.01) discard;
        float r = length(vLocalXZ);
        if (r >= 0.98) discard;

        // Translucent hydrothermal water shimmer (ZERO opaque grey crust or wormy blotches!)
        float outerFeather = pow(1.0 - smoothstep(0.26, 0.98, r), 1.55);

        // Soft underwater warm crimson-amber thermal core
        float coreWarmth = exp(-r * r * 4.4) * 0.24;

        // Two delicate expanding concentric thermal ripple rings riding the water
        float ripPhase1 = fract(r * 1.85 - uTime * 0.58);
        float ripRing1 = exp(-pow((ripPhase1 - 0.5) * 7.5, 2.0)) * sin(ripPhase1 * 3.14159);
        float ripPhase2 = fract(r * 2.75 - uTime * 0.82 + 0.43);
        float ripRing2 = exp(-pow((ripPhase2 - 0.5) * 8.5, 2.0)) * sin(ripPhase2 * 3.14159) * 0.55;

        // Subtle shimmering water caustic modulation & tiny drifting golden ember sparks
        float n1 = noise2(vLocalXZ * 5.2 + vec2(uTime * 0.42, -uTime * 0.36));
        float n2 = noise2(vLocalXZ * 11.5 - vec2(uTime * 0.65, uTime * 0.52));
        float causticShimmer = 0.65 + 0.55 * n1;
        float emberSparks = pow(clamp(n2, 0.0, 1.0), 6.5) * 0.85;

        float ringGlow = (ripRing1 + ripRing2) * causticShimmer * 0.30;
        float intensity = (coreWarmth + ringGlow + emberSparks * 0.28) * outerFeather * fade;
        if (intensity <= 0.004) discard;

        vec3 deepRuby = vec3(0.95, 0.22, 0.06);
        vec3 solarAmber = vec3(1.45, 0.76, 0.20);
        vec3 sparkGold = vec3(1.85, 1.35, 0.55);

        vec3 col = mix(deepRuby, solarAmber, clamp(ringGlow * 2.4 + coreWarmth * 1.4, 0.0, 1.0));
        col += sparkGold * emberSparks * outerFeather * 0.45;

        gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 0.68));
      }
    `}),uTime:t}}function hr(t){const e={value:0};return{material:new Ze({uniforms:{uTime:t,uChargeRatio:e},transparent:!0,depthWrite:!1,blending:Jt,side:Me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,vertexShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.34;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uChargeRatio;
      varying vec2 vLocalXZ;

      void main() {
        float r = length(vLocalXZ);
        if (r > 0.99 || r < 0.16) discard;

        float safeX = abs(vLocalXZ.x) < 1e-4 ? (vLocalXZ.x >= 0.0 ? 1e-4 : -1e-4) : vLocalXZ.x;
        float ang = atan(vLocalXZ.y, safeX); // -PI..PI

        // 1. Scalloped Reef Surf Foam hugging the volcanic basalt plinth (r ~ 0.34..0.54)
        float surfWarp = 0.032 * sin(ang * 5.0 + uTime * 2.1) + 0.020 * cos(ang * 8.0 - uTime * 2.7);
        float rw = r + surfWarp;
        float innerFoam = exp(-pow((rw - 0.43) * 14.5, 2.0));
        float foamLace = 0.66 + 0.34 * sin(ang * 11.0 - uTime * 3.4 + r * 16.0);

        // 2. Two delicate expanding hydrothermal water ripples (fading cleanly before quad edge)
        float wavePhase = fract(r * 2.35 - uTime * 0.48);
        float rippleWave = exp(-pow((wavePhase - 0.5) * 8.5, 2.0))
          * smoothstep(0.42, 0.56, r)
          * (1.0 - smoothstep(0.76, 0.96, r));

        // 3. Precision Engraved Astrolabe Focus Compass at r = 0.76 (razor-thin hairline + 12 azimuth ticks)
        float compassRadius = 0.76 - uChargeRatio * 0.05;
        float hairline = exp(-pow((r - compassRadius) * 72.0, 2.0));

        float tick12 = pow(max(0.0, cos(ang * 12.0)), 26.0);
        float tick4 = pow(max(0.0, cos(ang * 4.0)), 34.0);
        float tickBand = smoothstep(compassRadius - 0.055, compassRadius - 0.01, r)
          * (1.0 - smoothstep(compassRadius + 0.01, compassRadius + 0.055, r));
        float compassTicks = tickBand * (tick12 * 0.55 + tick4 * 0.95);

        // Clockwise laser-focus charge arc (0..1 around the astrolabe ring)
        float normAng = fract((ang + 1.5707963) / 6.2831853);
        float chargeMask = uChargeRatio > 0.005
          ? (1.0 - smoothstep(uChargeRatio - 0.015, uChargeRatio + 0.012, normAng))
          : 0.0;
        float chargeArc = exp(-pow((r - compassRadius) * 44.0, 2.0)) * chargeMask;
        float leadTip = uChargeRatio > 0.01 && uChargeRatio < 0.995
          ? exp(-pow((r - compassRadius) * 32.0, 2.0)) * exp(-pow((normAng - uChargeRatio) * 55.0, 2.0))
          : 0.0;

        vec3 foamCol = mix(vec3(0.20, 0.74, 0.92), vec3(0.84, 0.96, 1.0), clamp(innerFoam, 0.0, 1.0));
        vec3 brassCol = vec3(0.92, 0.73, 0.28);
        vec3 chargeCol = mix(vec3(1.02, 0.84, 0.34), vec3(0.48, 1.08, 1.18), uChargeRatio * 0.65);

        float waterAlpha = innerFoam * foamLace * 0.48 + rippleWave * 0.20;
        float compassAlpha = (hairline * 0.44 + compassTicks * 0.52) * (0.75 + 0.25 * uChargeRatio);
        float progressAlpha = chargeArc * 0.88 + leadTip * 0.95;

        float totalAlpha = clamp(waterAlpha + compassAlpha + progressAlpha, 0.0, 0.92);
        if (totalAlpha <= 0.006) discard;

        vec3 rgb = (
          foamCol * waterAlpha +
          brassCol * compassAlpha +
          chargeCol * progressAlpha
        ) / max(totalAlpha, 1e-4);

        gl_FragColor = vec4(clamp(rgb, vec3(0.0), vec3(1.16)), totalAlpha);
      }
    `}),uChargeRatio:e}}function ur(t,e){return new Ze({uniforms:{uTime:t,uChargeRatio:e},transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uChargeRatio;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      void main() {
        vec3 V = normalize(vViewPos);
        vec3 N = normalize(vNormalView);
        // Hide cylinder silhouette edges completely via view-facing dot product
        float centerFacing = pow(max(abs(dot(N, V)), 0.001), 2.1);
        float verticalEnv = smoothstep(0.0, 0.18, vUv.y) * pow(max(1.0 - vUv.y, 0.001), 1.75);

        float wisp1 = 0.5 + 0.5 * sin(vUv.x * 18.8495 - uTime * 2.6 + vUv.y * 9.0);
        float wisp2 = 0.5 + 0.5 * cos(vUv.x * 31.4159 + uTime * 3.4 - vUv.y * 13.0);
        float filament = 0.42 + 0.58 * wisp1 * wisp2;

        vec3 col = mix(vec3(0.14, 0.68, 0.96), vec3(0.55, 1.05, 1.15), uChargeRatio);
        float alpha = centerFacing * verticalEnv * filament * (0.20 + uChargeRatio * 0.34);
        if (alpha <= 0.004) discard;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.56));
      }
    `})}class pr{group=new E;unitDiscGeo;obeliskGeo;sweepBeamGeo;clashNexusGeo;obeliskMat;sweepBeamMat;clashNexusMat;obeliskTimeUniform;slots=[];constructor(){this.unitDiscGeo=new un(1,48),this.unitDiscGeo.rotateX(-Math.PI/2),this.obeliskGeo=Wn(),this.sweepBeamGeo=new we(.18,.34,1,10,1,!0),this.sweepBeamGeo.rotateZ(-Math.PI/2),this.sweepBeamGeo.translate(.5,0,0),this.clashNexusGeo=rr();const e=lr();this.obeliskMat=e.material,this.obeliskTimeUniform=e.uTime,this.sweepBeamMat=new $e({color:new $(1.45,.24,.62),transparent:!0,opacity:.72,blending:et,depthWrite:!1,side:Me}),this.clashNexusMat=new le({color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:1.25,roughness:.14,metalness:.2,flatShading:!0});for(let o=0;o<Uo;o++){const{material:a,uniforms:i}=cr(),r=new u(this.unitDiscGeo,a);r.visible=!1,r.renderOrder=4;const n=new u(this.obeliskGeo,this.obeliskMat);n.visible=!1,n.renderOrder=4;const c=new u(this.sweepBeamGeo,this.sweepBeamMat);c.visible=!1,c.renderOrder=5;const l=new u(this.clashNexusGeo,this.clashNexusMat);l.visible=!1,l.renderOrder=6,this.group.add(r,n,c,l),this.slots.push({mesh:r,obeliskPreview:n,sweepBeamMesh:c,clashNexusMesh:l,uniforms:i,material:a})}}sync(e,o){this.obeliskTimeUniform.value=o;const a=Math.min(e.length,Uo);for(let i=0;i<Uo;i++){const r=this.slots[i];if(i>=a){r.mesh.visible=!1,r.obeliskPreview.visible=!1,r.sweepBeamMesh.visible=!1,r.clashNexusMesh.visible=!1;continue}const n=e[i];if(r.mesh.visible=!0,r.sweepBeamMesh.visible=!1,r.clashNexusMesh.visible=!1,r.uniforms.uTime.value=o,r.uniforms.uProgress.value=n.progress01,r.uniforms.uStaggerRatio.value=n.staggerDamageThreshold>0?n.staggerDamageAccumulated/n.staggerDamageThreshold:0,r.uniforms.uPrimaryColor.value.set(n.warningPrimaryHex),r.uniforms.uSecondaryColor.value.set(n.warningSecondaryHex),n.telegraphId==="SECTOR_SLAM"||n.telegraphId==="SWEEPING_ABYSS_BEAM"){if(r.uniforms.uIsCone.value=1,r.uniforms.uConeHalfAngle.value=Math.max(.14,n.coneHalfAngleRad),r.mesh.position.set(n.originX,Xo,n.originZ),r.mesh.rotation.set(0,-n.angleRad,0),r.mesh.scale.set(n.range,1,n.range),r.obeliskPreview.visible=!1,n.telegraphId==="SWEEPING_ABYSS_BEAM"){r.sweepBeamMesh.visible=!0;const c=Math.max(4,Math.hypot(n.originX,n.originZ)),l=n.isClashingThisFrame?c*.52:n.range,h=.85+.25*Math.sin(o*18);if(r.sweepBeamMesh.position.set(n.originX,1.12,n.originZ),r.sweepBeamMesh.rotation.set(0,-n.angleRad,0),r.sweepBeamMesh.scale.set(l,h,h),n.isClashingThisFrame||n.clashProgress01>.05){r.clashNexusMesh.visible=!0;const s=n.originX*.48,p=n.originZ*.48,m=(.85+n.clashProgress01*.95)*(.92+.14*Math.sin(o*24));r.clashNexusMesh.position.set(s,1.15,p),r.clashNexusMesh.rotation.set(o*5.2,o*7.8,o*3.4),r.clashNexusMesh.scale.setScalar(m)}}}else if(n.telegraphId==="ECLIPSE_MAELSTROM_RING"){r.uniforms.uIsCone.value=2;const c=Math.max(8,n.circleRadius);r.mesh.position.set(0,Xo,0),r.mesh.rotation.set(0,0,0),r.mesh.scale.set(c,1,c),r.obeliskPreview.visible=!1}else{r.uniforms.uIsCone.value=0;const c=Math.max(1.1,n.circleRadius),l=n.telegraphId==="PRISM_BARRAGE"?$i:Xo;if(r.mesh.position.set(n.targetX,l,n.targetZ),r.mesh.rotation.set(0,0,0),r.mesh.scale.set(c,1,c),n.telegraphId==="ABYSSAL_OBELISK"){r.obeliskPreview.visible=!0;const h=-.78+n.progress01*1.68;r.obeliskPreview.position.set(n.targetX,h,n.targetZ),r.obeliskPreview.rotation.y=o*2.4+i}else r.obeliskPreview.visible=!1}}}clearAll(){for(let e=0;e<this.slots.length;e++)this.slots[e].mesh.visible=!1,this.slots[e].obeliskPreview.visible=!1,this.slots[e].sweepBeamMesh.visible=!1,this.slots[e].clashNexusMesh.visible=!1}getWarmupMaterials(){return[this.slots[0].material,this.obeliskMat,this.sweepBeamMat,this.clashNexusMat]}dispose(){this.unitDiscGeo.dispose(),this.obeliskGeo.dispose(),this.sweepBeamGeo.dispose(),this.clashNexusGeo.dispose(),this.obeliskMat.dispose(),this.sweepBeamMat.dispose(),this.clashNexusMat.dispose();for(let e=0;e<this.slots.length;e++)this.slots[e].material.dispose()}}class mr{group=new E;geyserTimeUniform={value:0};orbCoreGeo=Ji();orbCoreMat=new Ze({transparent:!0,depthWrite:!0,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      varying vec3 vInstColor;
      void main() {
        vLocalPos = position;
        vec3 c = vec3(0.32, 0.86, 1.15);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vInstColor = c;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(instM) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      varying vec3 vInstColor;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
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
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotv = clamp(abs(dot(normalize(vNormalW), V)), 0.0, 1.0);

        // Smooth volumetric plasma-crystal comet head: incandescent core + scrolling energy veins + Fresnel corona
        float nA = noise2(vLocalPos.xy * 7.5 + vec2(0.0, vLocalPos.z * 5.0 + uTime * 7.2));
        float nB = noise2(vLocalPos.yz * 11.0 - vec2(uTime * 5.4, -uTime * 8.6) + nA * 0.8);
        float plasmaVeins = clamp(nA * 0.55 + nB * 0.55, 0.0, 1.0);

        float hotCore = pow(ndotv, 2.1);
        float fresnelRim = pow(1.0 - ndotv, 1.9);
        float noseGlow = smoothstep(-0.24, 0.24, vLocalPos.z);

        vec3 baseTint = clamp(vInstColor, vec3(0.08), vec3(1.45));
        vec3 deepMantle = baseTint * (0.68 + 0.52 * plasmaVeins);
        vec3 whiteCore = mix(baseTint * 1.15, vec3(1.42, 1.44, 1.48), 0.78);
        vec3 col = mix(deepMantle, whiteCore, clamp(hotCore * 0.82 + noseGlow * 0.24, 0.0, 1.0));
        col += baseTint * fresnelRim * (0.92 + 0.45 * plasmaVeins);

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.58)), 0.96);
      }
    `});orbTailGeo=er();orbTailMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      varying vec2 vUv;
      varying vec3 vInstColor;
      void main() {
        vUv = uv;
        vec3 c = vec3(0.32, 0.86, 1.15);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vInstColor = c;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vInstColor;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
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
        // vUv.y = 1.0 at orb head, 0.0 at trailing plume tip
        float along = clamp(vUv.y, 0.0, 1.0);
        float d = (vUv.x - 0.5) * 2.0;

        // Taper width smoothly toward tail tip with subtle plasma wave undulation
        float coneWidth = mix(0.20, 0.92, pow(along, 0.65));
        float turb = (noise2(vec2(along * 6.5 - uTime * 11.5, d * 2.4)) - 0.5) * 0.18 * (1.0 - along);
        float normD = (d + turb) / max(0.12, coneWidth);
        if (abs(normD) >= 0.98) discard;

        float spine = exp(-normD * normD * 9.5);
        float sheath = exp(-normD * normD * 3.4) * (1.0 - smoothstep(0.68, 0.98, abs(normD)));
        float wisps = 0.64 + 0.36 * noise2(vec2(along * 10.5 - uTime * 14.0, normD * 3.2 + 4.1));

        float tailFade = smoothstep(0.0, 0.52, along) * (1.0 - smoothstep(0.88, 1.0, along) * 0.35);
        float alpha = clamp((spine * 0.62 + sheath * 0.54 * wisps) * tailFade, 0.0, 0.88);
        if (alpha <= 0.004) discard;

        vec3 baseTint = clamp(vInstColor, vec3(0.08), vec3(1.45));
        vec3 hotHead = mix(baseTint * 1.15, vec3(1.45, 1.44, 1.48), 0.72);
        vec3 col = mix(baseTint * 0.95, hotHead, clamp(spine * along * 0.95, 0.0, 1.0));
        gl_FragColor = vec4(col * alpha * 1.35, alpha);
      }
    `});fireshipGeo=tr();fireshipMat=new le({color:"#e0f2fe",emissive:"#0284c7",emissiveIntensity:.56,roughness:.22,metalness:.14,flatShading:!0});orbShadowGeo=new mt(1.85,1.85,8,8);orbShadowMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vInstColor;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }
      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vUv = uv;
        vec3 c = vec3(0.28, 0.82, 1.12);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vInstColor = c;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.25;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vInstColor;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float rSq = dot(p, p);
        if (rSq >= 0.92) discard;
        float glow = exp(-rSq * 4.8) * (1.0 - smoothstep(0.56, 0.92, rSq));
        float alpha = clamp(glow * 0.26, 0.0, 0.28);
        if (alpha <= 0.003) discard;
        vec3 col = clamp(vInstColor, vec3(0.1), vec3(1.25));
        gl_FragColor = vec4(col * alpha * 1.15, alpha);
      }
    `});instancedProjectiles;instancedProjTails;instancedFireships;instancedTorpedoes;instancedProjShadows;torpedoGeo=nr();torpedoMat=new le({color:"#fecdd3",emissive:"#e11d48",emissiveIntensity:.72,roughness:.24,metalness:.52,flatShading:!0});mistShroudGeo=ir();mistShroudMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(instM) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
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
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotv = abs(dot(normalize(vNormalW), V));
        float fresnel = pow(1.0 - ndotv, 1.85);
        float swirlA = noise2(vLocalPos.xz * 2.8 + vec2(uTime * 0.55, -uTime * 0.42));
        float swirlB = noise2(vLocalPos.xy * 4.2 - vec2(uTime * 0.72, uTime * 0.65) + swirlA);
        float wisps = clamp(swirlA * 0.55 + swirlB * 0.55, 0.0, 1.0);
        float vertFade = smoothstep(-0.55, 0.1, vLocalPos.y) * (1.0 - smoothstep(0.65, 1.25, vLocalPos.y));
        float alpha = clamp((fresnel * 0.52 + wisps * 0.34) * (0.35 + 0.65 * vertFade), 0.0, 0.68);
        if (alpha <= 0.005) discard;
        vec3 col = mix(vec3(0.45, 0.18, 0.85), vec3(0.86, 0.62, 1.15), wisps);
        gl_FragColor = vec4(col * alpha * 1.4, alpha);
      }
    `});instancedDampeningMists;sirenChordRingGeo=new mt(2.15,2.15,18,18);sirenChordRingMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }
      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }
      void main() {
        vUv = uv;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.28;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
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
        if (r > 0.96) discard;
        float n = noise2(p * 5.2 - uTime * 0.9);
        float rw = r + (n - 0.5) * 0.075;
        float waveA = exp(-pow((rw - 0.78) * 14.0, 2.0)) * (0.45 + 0.55 * n);
        float waveB = exp(-pow((rw - 0.54) * 16.0, 2.0)) * 0.55;
        float alpha = clamp((waveA * 0.82 + waveB * 0.52) * (1.0 - smoothstep(0.80, 0.96, r)), 0.0, 0.72);
        if (alpha <= 0.004) discard;
        vec3 col = mix(vec3(0.18, 0.92, 0.88), vec3(0.82, 1.0, 0.98), waveA);
        gl_FragColor = vec4(col * alpha * 1.35, alpha);
      }
    `});instancedSirenChordRings;leapTrackGeo=new mt(2.6,.72,16,6);leapTrackMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }
      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }
      void main() {
        vUv = uv;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.27;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float ySym = abs(vUv.y - 0.5) * 2.0;
        float endFade = smoothstep(0.0, 0.16, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));
        float chevron = 0.5 + 0.5 * sin(vUv.x * 22.0 - ySym * 5.0 - uTime * 14.0);
        float core = exp(-ySym * ySym * 4.5);
        float alpha = endFade * core * (0.32 + 0.48 * pow(chevron, 2.2));
        if (alpha <= 0.005) discard;
        vec3 col = mix(vec3(0.18, 0.82, 1.05), vec3(0.88, 0.98, 1.0), pow(chevron, 2.0));
        gl_FragColor = vec4(col * alpha * 1.35, alpha);
      }
    `});instancedLeapTracks;cocoonGeo=ar();cocoonMat=new le({color:"#1e1033",emissive:"#7e22ce",emissiveIntensity:.78,roughness:.3,metalness:.25,transparent:!0,opacity:.86});instancedCocoons;geyserBasaltGeo=kn();geyserQuartzGeo=Ki();geyserCollarGeo=Qi();geyserGimbalGeo=En();geyserWaterPlaneGeo=new mt(2,2,10,10);geyserPlumeGeo=new we(.12,.36,1.68,14,1,!0);geyserBasaltMat=new le({color:"#1e293b",emissive:"#082f49",emissiveIntensity:.18,roughness:.38,metalness:.14,flatShading:!0});geyserBrassMat=new le({color:"#fbbf24",emissive:"#b45309",emissiveIntensity:.22,roughness:.24,metalness:.78});geyserRigs=[];lavaGeo=new Ya(.001,1,36,12);lavaFadeAttr=new Et(new Float32Array(Vo),1);lavaMat;lavaTimeUniform;instancedLavaPools;tetherPositions=new Float32Array(Ls*qo*6);tetherGeo=new kt;tetherMat=new pn({color:new $(.38,1.35,1.25),transparent:!0,opacity:.86,blending:et,depthWrite:!1});tetherLines;teslaBaseGeo=or();teslaCrownGeo=sr();teslaBaseMat=new le({color:"#d97706",emissive:"#78350f",emissiveIntensity:.2,roughness:.26,metalness:.76});teslaCrownMat=new le({color:"#a7f3d0",emissive:"#10b981",emissiveIntensity:.85,roughness:.14,metalness:.16,flatShading:!0});instancedTeslaBases;instancedTeslaCrowns;aegisDomeGeo=new Qt(1.18,28,16,0,Math.PI*2,0,Math.PI*.5);aegisDomeMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(instM) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;

      float hexEdge(vec2 p) {
        p *= 7.5;
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(p, r) - h;
        vec2 b = mod(p - h, r) - h;
        vec2 g = dot(a, a) < dot(b, b) ? a : b;
        float d = max(abs(g.x), dot(abs(g), normalize(r)));
        return smoothstep(0.42, 0.495, d);
      }

      void main() {
        vec3 nrm = length(vNormalW) > 1e-4 ? normalize(vNormalW) : vec3(0.0, 1.0, 0.0);
        vec3 viewDelta = cameraPosition - vWorldPos;
        vec3 V = length(viewDelta) > 1e-4 ? normalize(viewDelta) : vec3(0.0, 1.0, 0.0);
        float ndotv = clamp(abs(dot(nrm, V)), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.35);

        float hNorm = clamp(vLocalPos.y / 1.18, 0.0, 1.0);
        float rimDelta = hNorm * 9.5;
        float baseRim = exp(-rimDelta * rimDelta);
        float waveDelta = (hNorm - fract(uTime * 0.36)) * 6.5;
        float meridianWave = exp(-waveDelta * waveDelta) * 0.55;
        float hexGrid = hexEdge(vLocalPos.xz + vLocalPos.y * 0.35);

        float energy = fresnel * 0.62 + baseRim * 0.52 + hexGrid * (fresnel * 0.45 + meridianWave * 0.65) + meridianWave * 0.18;
        float alpha = clamp(energy * 0.48, 0.0, 0.62);
        if (alpha <= 0.004) discard;

        vec3 azureCol = vec3(0.24, 0.86, 1.18);
        vec3 goldCrown = vec3(1.15, 0.96, 0.48);
        vec3 col = mix(azureCol, goldCrown, clamp(baseRim * 0.45 + meridianWave * 0.6, 0.0, 1.0));
        gl_FragColor = vec4(col * (0.65 + 0.65 * fresnel), alpha);
      }
    `});instancedAegisDomes;aegisRangeRingGeo=new Ya(.988,1,64);aegisRangeRingMat=new $e({color:new $(.38,1.12,1.35),transparent:!0,opacity:.07,blending:et,depthWrite:!1,side:Me});instancedAegisRangeRings;photonWallCurtainGeo=new mt(1,1.44,28,8);photonWallCurtainMat=new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uTime:this.geyserTimeUniform},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        float pinEnds = sin(clamp(uv.x, 0.0, 1.0) * 3.14159265);
        float billowZ =
          (sin(uv.x * 12.0 - uTime * 3.6 + uv.y * 3.0) * 0.11 +
           cos(uv.x * 20.0 + uTime * 4.8) * 0.045) *
          pinEnds * smoothstep(0.0, 0.65, uv.y);
        vec3 displaced = vec3(position.x, position.y, position.z + billowZ);
        vec4 wp = vec4(displaced, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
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
        float edgeX = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
        float crestWave = 0.86 + 0.10 * sin(vUv.x * 14.0 - uTime * 4.2);
        float edgeY = smoothstep(0.0, 0.10, vUv.y) * (1.0 - smoothstep(crestWave - 0.24, crestWave, vUv.y));

        float n1 = noise2(vec2(vUv.x * 9.0, vUv.y * 3.5 - uTime * 1.8));
        float n2 = noise2(vec2(vUv.x * 18.0 - uTime * 0.8, vUv.y * 6.5 - uTime * 2.9) + n1 * 0.7);
        float auroraRibbons = pow(clamp(n1 * 0.55 + n2 * 0.55, 0.0001, 1.0), 1.6);

        // Boiling sea-foam contact line at the water base + incandescent hard-light spine
        float foamDelta = (vUv.y - 0.08) * 14.0;
        float waterFoamBase = exp(-foamDelta * foamDelta) * (0.55 + 0.45 * n2);
        float beamDelta = (vUv.y - 0.46) * 5.2;
        float hardLightBeam = exp(-beamDelta * beamDelta);

        float alpha = edgeX * clamp(edgeY * (0.16 + auroraRibbons * 0.34) + hardLightBeam * 0.28 + waterFoamBase * 0.42, 0.0, 0.82);
        if (alpha <= 0.004) discard;

        vec3 cryoAzure = vec3(0.26, 0.92, 1.28);
        vec3 solarGold = vec3(1.25, 0.98, 0.46);
        vec3 foamWhite = vec3(0.92, 0.98, 1.0);
        vec3 col = mix(cryoAzure, solarGold, clamp(hardLightBeam * 0.68 + auroraRibbons * 0.25, 0.0, 1.0));
        col = mix(col, foamWhite, clamp(waterFoamBase * 0.75, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
      }
    `});instancedPhotonWallCurtains;photonWallLatticeMat=new $e({visible:!1,transparent:!0,opacity:0,depthWrite:!1});instancedPhotonWallLattices;glbPropsGroup=new E;teslaBuoyGlbSlots=[];teslaBuoyGlbLoaded=!1;fireshipGlbSlots=[];fireshipGlbLoaded=!1;torpedoGlbSlots=[];torpedoGlbLoaded=!1;meteorGlbSlots=[];meteorGlbLoaded=!1;constructor(){this.orbShadowGeo.rotateX(-Math.PI/2),this.geyserWaterPlaneGeo.rotateX(-Math.PI/2),this.lavaGeo.rotateX(-Math.PI/2),this.lavaFadeAttr.setUsage(Oe),this.lavaGeo.setAttribute("aLavaFade",this.lavaFadeAttr);const e=dr();this.lavaMat=e.material,this.lavaTimeUniform=e.uTime,this.instancedProjectiles=new nt(this.orbCoreGeo,this.orbCoreMat,Ba),this.instancedProjectiles.instanceMatrix.setUsage(Oe),this.instancedProjectiles.setColorAt(0,g.colA.setRGB(1,1,1)),this.instancedProjectiles.count=0,this.instancedProjectiles.frustumCulled=!1,this.instancedProjectiles.renderOrder=5,this.instancedProjTails=new nt(this.orbTailGeo,this.orbTailMat,Ba),this.instancedProjTails.instanceMatrix.setUsage(Oe),this.instancedProjTails.setColorAt(0,g.colA.setRGB(1,1,1)),this.instancedProjTails.count=0,this.instancedProjTails.frustumCulled=!1,this.instancedProjTails.renderOrder=4,this.instancedFireships=new nt(this.fireshipGeo,this.fireshipMat,Ba),this.instancedFireships.instanceMatrix.setUsage(Oe),this.instancedFireships.setColorAt(0,g.colA.setRGB(1,1,1)),this.instancedFireships.count=0,this.instancedFireships.frustumCulled=!1,this.instancedProjShadows=new nt(this.orbShadowGeo,this.orbShadowMat,Ba),this.instancedProjShadows.instanceMatrix.setUsage(Oe),this.instancedProjShadows.setColorAt(0,g.colA.setRGB(.32,.86,1.15)),this.instancedProjShadows.count=0,this.instancedProjShadows.frustumCulled=!1,this.instancedProjShadows.renderOrder=2,this.instancedCocoons=new nt(this.cocoonGeo,this.cocoonMat,Aa),this.instancedCocoons.instanceMatrix.setUsage(Oe),this.instancedCocoons.setColorAt(0,g.colA.setRGB(1,1,1)),this.instancedCocoons.count=0,this.instancedCocoons.frustumCulled=!1;for(let o=0;o<Yo;o++){const a=new E;a.visible=!1;const i=new le({color:"#bae6fd",emissive:"#0284c7",emissiveIntensity:.52,roughness:.13,metalness:.16,flatShading:!0}),r=new le({color:"#e0f2fe",emissive:"#38bdf8",emissiveIntensity:1.05,roughness:.12,metalness:.08,flatShading:!0}),n=hr(this.geyserTimeUniform),c=ur(this.geyserTimeUniform,n.uChargeRatio),l=new u(this.geyserBasaltGeo,this.geyserBasaltMat);l.position.y=.16,l.castShadow=!0,l.receiveShadow=!0;const h=new u(this.geyserCollarGeo,this.geyserBrassMat);h.position.y=.14;const s=new E;s.position.y=.2;const p=new u(this.geyserQuartzGeo,i);p.castShadow=!0;const m=new u(this.geyserQuartzGeo,r);m.scale.set(.52,.76,.52),m.position.y=.06,s.add(p,m);const v=new u(this.geyserGimbalGeo,this.geyserBrassMat);v.position.y=.72;const w=new u(this.geyserPlumeGeo,c);w.position.y=1.04,w.renderOrder=4;const d=new u(this.geyserWaterPlaneGeo,n.material);d.position.y=Hs,d.renderOrder=3,a.add(l,h,s,v,w,d);const f=new E;a.add(f);const x=b=>{f.clear(),f.add(b),l.visible=!1,h.visible=!1,s.visible=!1},y=Ke.getCachedClone("sea_aether_geyser");y?x(y):Ke.loadInstance("sea_aether_geyser").then(b=>{b&&x(b)}),this.group.add(a),this.geyserRigs.push({root:a,crystalGroup:s,gimbalMesh:v,waterQuad:d,crystalMat:i,coreMat:r,waterAuraMat:n.material,plumeMat:c,uChargeRatio:n.uChargeRatio})}this.instancedLavaPools=new nt(this.lavaGeo,this.lavaMat,Vo),this.instancedLavaPools.instanceMatrix.setUsage(Oe),this.instancedLavaPools.count=0,this.instancedLavaPools.frustumCulled=!1,this.instancedLavaPools.renderOrder=3,this.tetherGeo.setAttribute("position",new dt(this.tetherPositions,3)),this.tetherGeo.setDrawRange(0,0),this.tetherLines=new mn(this.tetherGeo,this.tetherMat),this.tetherLines.frustumCulled=!1,this.instancedTeslaBases=new nt(this.teslaBaseGeo,this.teslaBaseMat,ja),this.instancedTeslaBases.instanceMatrix.setUsage(Oe),this.instancedTeslaBases.count=0,this.instancedTeslaBases.frustumCulled=!1,this.instancedTeslaCrowns=new nt(this.teslaCrownGeo,this.teslaCrownMat,ja),this.instancedTeslaCrowns.instanceMatrix.setUsage(Oe),this.instancedTeslaCrowns.count=0,this.instancedTeslaCrowns.frustumCulled=!1,this.sirenChordRingGeo.rotateX(-Math.PI/2),this.leapTrackGeo.rotateX(-Math.PI/2),this.aegisRangeRingGeo.rotateX(-Math.PI/2),this.instancedAegisDomes=new nt(this.aegisDomeGeo,this.aegisDomeMat,Aa),this.instancedAegisDomes.instanceMatrix.setUsage(Oe),this.instancedAegisDomes.count=0,this.instancedAegisDomes.frustumCulled=!1,this.instancedAegisDomes.renderOrder=4,this.instancedAegisRangeRings=new nt(this.aegisRangeRingGeo,this.aegisRangeRingMat,Aa),this.instancedAegisRangeRings.instanceMatrix.setUsage(Oe),this.instancedAegisRangeRings.count=0,this.instancedAegisRangeRings.frustumCulled=!1,this.instancedAegisRangeRings.renderOrder=3,this.instancedPhotonWallCurtains=new nt(this.photonWallCurtainGeo,this.photonWallCurtainMat,12),this.instancedPhotonWallCurtains.instanceMatrix.setUsage(Oe),this.instancedPhotonWallCurtains.count=0,this.instancedPhotonWallCurtains.frustumCulled=!1,this.instancedPhotonWallCurtains.renderOrder=4,this.instancedPhotonWallLattices=new nt(this.photonWallCurtainGeo,this.photonWallLatticeMat,12),this.instancedPhotonWallLattices.instanceMatrix.setUsage(Oe),this.instancedPhotonWallLattices.count=0,this.instancedPhotonWallLattices.frustumCulled=!1,this.instancedPhotonWallLattices.renderOrder=5,this.instancedTorpedoes=new nt(this.torpedoGeo,this.torpedoMat,Ba),this.instancedTorpedoes.instanceMatrix.setUsage(Oe),this.instancedTorpedoes.setColorAt(0,g.colA.setRGB(1,1,1)),this.instancedTorpedoes.count=0,this.instancedTorpedoes.frustumCulled=!1,this.instancedDampeningMists=new nt(this.mistShroudGeo,this.mistShroudMat,Aa),this.instancedDampeningMists.instanceMatrix.setUsage(Oe),this.instancedDampeningMists.count=0,this.instancedDampeningMists.frustumCulled=!1,this.instancedSirenChordRings=new nt(this.sirenChordRingGeo,this.sirenChordRingMat,16),this.instancedSirenChordRings.instanceMatrix.setUsage(Oe),this.instancedSirenChordRings.count=0,this.instancedSirenChordRings.frustumCulled=!1,this.instancedSirenChordRings.renderOrder=3,this.instancedLeapTracks=new nt(this.leapTrackGeo,this.leapTrackMat,24),this.instancedLeapTracks.instanceMatrix.setUsage(Oe),this.instancedLeapTracks.count=0,this.instancedLeapTracks.frustumCulled=!1,this.instancedLeapTracks.renderOrder=3,this.group.add(this.instancedProjectiles,this.instancedProjTails,this.instancedFireships,this.instancedTorpedoes,this.instancedProjShadows,this.instancedCocoons,this.instancedDampeningMists,this.instancedSirenChordRings,this.instancedLeapTracks,this.instancedLavaPools,this.tetherLines,this.instancedTeslaBases,this.instancedTeslaCrowns,this.instancedAegisDomes,this.instancedAegisRangeRings,this.instancedPhotonWallCurtains,this.instancedPhotonWallLattices,this.glbPropsGroup),this.mountCombatPropGlbPools()}mountCombatPropGlbPools(){const e=(o,a,i,r)=>{Ke.loadInstance(o).then(n=>{if(n){i.length=0;for(let c=0;c<a;c++){const l=c===0?n:Ke.getCachedClone(o);l&&(l.visible=!1,this.glbPropsGroup.add(l),i.push(l))}r()}})};e("prop_tesla_buoy",ja,this.teslaBuoyGlbSlots,()=>{this.teslaBuoyGlbLoaded=!0,this.instancedTeslaBases.visible=!1,this.instancedTeslaCrowns.visible=!1}),e("proj_spectral_fireship",16,this.fireshipGlbSlots,()=>{this.fireshipGlbLoaded=!0,this.instancedFireships.visible=!1}),e("proj_abyssal_torpedo",16,this.torpedoGlbSlots,()=>{this.torpedoGlbLoaded=!0,this.instancedTorpedoes.visible=!1}),e("proj_boss_meteor",16,this.meteorGlbSlots,()=>{this.meteorGlbLoaded=!0})}sync(e){const{elapsedTime:o}=e;this.lavaTimeUniform.value=o,this.geyserTimeUniform.value=o;const a=e.projectiles,i=a?Math.min(a.length,Ba):0;let r=0,n=0,c=0,l=0;this.instancedProjShadows.count=i;for(let A=0;A<i;A++){const C=a[A],O=C.kind==="SPECTRAL_FIRESHIP",G=C.kind==="ABYSSAL_TORPEDO",U=C.kind==="BOSS_METEOR",W=O?.24:G?.26+Math.sin(o*14+C.id)*.03:U?1.08+Math.sin(o*7.5+C.id)*.1:.92+Math.sin(o*9+C.id)*.08,L=Math.atan2(C.vx,C.vz);g.v3a.set(C.x,W,C.z),g.eulerA.set(O||G?Math.sin(o*3.2+C.id)*.05:0,L,G?o*7.5:O?Math.cos(o*2.8+C.id)*.06:o*4.2+C.id),g.qa.setFromEuler(g.eulerA);const q=Math.max(.55,C.hitRadius*(O?1.48:G?1.38:1.12));if(g.v3b.setScalar(q),g.m4a.compose(g.v3a,g.qa,g.v3b),C.isParried?g.colA.setRGB(1.35,1.05,.34):C.beamBurnTimer>.02?g.colA.setRGB(1.35,1.25,1.12):(g.colB.set(C.colorHex),g.colA.setRGB(Math.min(1.35,g.colB.r*1.15+.18),Math.min(1.35,g.colB.g*1.15+.18),Math.min(1.35,g.colB.b*1.15+.18))),O){if(this.fireshipGlbLoaded&&n<this.fireshipGlbSlots.length){const j=this.fireshipGlbSlots[n];j.visible=!0;const _=o*2.25+C.id*1.73,I=o*1.65+C.id*2.41,Y=.055+Math.sin(_)*.038,V=.024+Math.cos(_)*.058,T=Math.sin(I)*.062;j.position.set(C.x,Y,C.z),j.rotation.order="YZX",j.rotation.set(T,L-Math.PI/2,V),j.scale.setScalar(.88)}else this.instancedFireships.setMatrixAt(n,g.m4a),this.instancedFireships.setColorAt(n,g.colA);n++}else if(G){if(this.torpedoGlbLoaded&&c<this.torpedoGlbSlots.length){const j=this.torpedoGlbSlots[c];j.visible=!0,j.position.set(C.x,W,C.z),j.rotation.set(0,L,o*5.5),j.scale.setScalar(Math.max(.75,C.hitRadius*1.24))}else this.instancedTorpedoes.setMatrixAt(c,g.m4a),this.instancedTorpedoes.setColorAt(c,g.colA);c++}else if(U&&this.meteorGlbLoaded&&l<this.meteorGlbSlots.length){const j=this.meteorGlbSlots[l++];j.visible=!0,j.position.set(C.x,W,C.z),j.rotation.set(o*3.6+C.id,L+o*2.2,o*2.8),j.scale.setScalar(Math.max(.72,C.hitRadius*1.15))}else{this.instancedProjectiles.setMatrixAt(r,g.m4a),this.instancedProjectiles.setColorAt(r,g.colA);const j=Math.min(1.45,Math.max(.78,Math.hypot(C.vx,C.vz)/6.2));g.eulerA.set(0,L,0),g.qa.setFromEuler(g.eulerA),g.v3b.set(q*.96,q*.96,q*j),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedProjTails.setMatrixAt(r,g.m4a),this.instancedProjTails.setColorAt(r,g.colA),r++}g.v3a.set(C.x,Zi,C.z),g.qa.identity(),g.v3b.setScalar(O?1e-4:q*1.05),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedProjShadows.setMatrixAt(A,g.m4a),this.instancedProjShadows.setColorAt(A,g.colA)}for(let A=n;A<this.fireshipGlbSlots.length;A++)this.fireshipGlbSlots[A].visible=!1;for(let A=c;A<this.torpedoGlbSlots.length;A++)this.torpedoGlbSlots[A].visible=!1;for(let A=l;A<this.meteorGlbSlots.length;A++)this.meteorGlbSlots[A].visible=!1;this.instancedProjectiles.count=r,this.instancedProjectiles.visible=r>0,this.instancedProjTails.count=r,this.instancedProjTails.visible=r>0,this.instancedFireships.count=n,this.instancedFireships.visible=!this.fireshipGlbLoaded&&n>0,this.instancedTorpedoes.count=c,this.instancedTorpedoes.visible=!this.torpedoGlbLoaded&&c>0,this.instancedProjShadows.visible=i>0,i>0&&(this.instancedProjShadows.instanceMatrix.needsUpdate=!0,this.instancedProjShadows.instanceColor&&(this.instancedProjShadows.instanceColor.needsUpdate=!0),r>0&&(this.instancedProjectiles.instanceMatrix.needsUpdate=!0,this.instancedProjectiles.instanceColor&&(this.instancedProjectiles.instanceColor.needsUpdate=!0),this.instancedProjTails.instanceMatrix.needsUpdate=!0,this.instancedProjTails.instanceColor&&(this.instancedProjTails.instanceColor.needsUpdate=!0)),n>0&&(this.instancedFireships.instanceMatrix.needsUpdate=!0,this.instancedFireships.instanceColor&&(this.instancedFireships.instanceColor.needsUpdate=!0)),c>0&&(this.instancedTorpedoes.instanceMatrix.needsUpdate=!0,this.instancedTorpedoes.instanceColor&&(this.instancedTorpedoes.instanceColor.needsUpdate=!0)));let h=0,s=0;if(e.modules)for(const A of e.modules.values()){if((A.cocoonTimer??0)>0&&h<Aa){Oo(A.q,A.r,ta);const C=Math.min(1,(A.cocoonCleanseProgress??0)/.45),O=(1-C*.3)*(.95+.08*Math.sin(o*7.5));g.v3a.set(ta.x,.92,ta.z),g.eulerA.set(0,o*1.3+h,0),g.qa.setFromEuler(g.eulerA),g.v3b.setScalar(O),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedCocoons.setMatrixAt(h,g.m4a),g.colA.setRGB(.6+C*1.1,.25+C*.9,1.05),this.instancedCocoons.setColorAt(h,g.colA),h++}if((A.dampeningMistTimer??0)>0&&s<Aa){Oo(A.q,A.r,ta);const C=1.02+.09*Math.sin(o*4.4+s);g.v3a.set(ta.x,.82,ta.z),g.eulerA.set(0,-o*2.1+s,0),g.qa.setFromEuler(g.eulerA),g.v3b.setScalar(C),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedDampeningMists.setMatrixAt(s,g.m4a),s++}}this.instancedCocoons.count=h,this.instancedCocoons.visible=h>0,h>0&&(this.instancedCocoons.instanceMatrix.needsUpdate=!0,this.instancedCocoons.instanceColor&&(this.instancedCocoons.instanceColor.needsUpdate=!0)),this.instancedDampeningMists.count=s,this.instancedDampeningMists.visible=s>0,s>0&&(this.instancedDampeningMists.instanceMatrix.needsUpdate=!0);let p=0,m=0;if(e.enemies)for(let A=0;A<e.enemies.length;A++){const C=e.enemies[A];if(!(C.hp<=0)){if(C.sirenChordCastTimer>0&&p<16){const G=1.15+(1-Math.min(1,C.sirenChordCastTimer/1.55))*1.95;g.v3a.set(C.x,.2,C.z),g.qa.identity(),g.v3b.setScalar(G),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedSirenChordRings.setMatrixAt(p++,g.m4a)}if(C.leapTelegraphTimer>0&&m<24){const O=Math.cos(C.facingRad),G=Math.sin(C.facingRad),U=.85+.25*(1-Math.min(1,C.leapTelegraphTimer/1.15));g.v3a.set(C.x+O*1.45,.195,C.z+G*1.45),g.eulerA.set(0,-C.facingRad,0),g.qa.setFromEuler(g.eulerA),g.v3b.set(U,1,1),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedLeapTracks.setMatrixAt(m++,g.m4a)}}}this.instancedSirenChordRings.count=p,this.instancedSirenChordRings.visible=p>0,p>0&&(this.instancedSirenChordRings.instanceMatrix.needsUpdate=!0),this.instancedLeapTracks.count=m,this.instancedLeapTracks.visible=m>0,m>0&&(this.instancedLeapTracks.instanceMatrix.needsUpdate=!0);let v=0;const w=e.geysers;if(w)for(let A=0;A<w.length&&v<Yo;A++){const C=w[A];if(!C.active||C.detonated)continue;const O=this.geyserRigs[v++];O.root.visible=!0;const G=Math.min(1,C.focusChargeSec/Math.max(.2,Xn.FOCUS_CHARGE_REQUIRED_SEC)),U=Math.sin(o*2.6+C.id)*.035;O.root.position.set(C.x,U,C.z),O.crystalGroup.position.y=.22+G*.16+Math.sin(o*3.8+C.id)*.045,O.crystalGroup.rotation.y=C.id*1.17+o*(.35+G*1.85),O.crystalGroup.scale.setScalar(.96+G*.22),O.crystalMat.emissiveIntensity=.46+G*.62,O.coreMat.emissiveIntensity=.98+G*.68,O.gimbalMesh.rotation.set(.32*Math.sin(o*1.4+C.id),o*(1.45+G*5.8),.26*Math.cos(o*1.2+C.id));const W=Math.max(1.25,C.radius*1.15);O.waterQuad.position.y=Hs-U,O.waterQuad.scale.set(W,1,W),O.uChargeRatio.value=G}for(let A=v;A<Yo;A++)this.geyserRigs[A].root.visible=!1;const d=e.lavaPools,f=d?Math.min(d.length,Vo):0;this.instancedLavaPools.count=f,this.instancedLavaPools.visible=f>0,g.qa.identity();for(let A=0;A<f;A++){const C=d[A],O=Math.max(0,Math.min(1,C.remainingSec/1.35));g.v3a.set(C.x,ji,C.z),g.v3b.setScalar(C.radius*(.9+.1*O)),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedLavaPools.setMatrixAt(A,g.m4a),this.lavaFadeAttr.setX(A,O)}f>0&&(this.instancedLavaPools.instanceMatrix.needsUpdate=!0,this.lavaFadeAttr.needsUpdate=!0);let x=0;const y=e.sirenTethers,b=y?Math.min(y.length,Ls):0;for(let A=0;A<b;A++){const C=y[A];let O=C.fromX,G=1.05,U=C.fromZ;for(let W=1;W<=qo;W++){const L=W/qo,q=1.05+Math.sin(L*Math.PI)*.72+Math.sin(o*7+L*8+A)*.08,j=C.fromX+(C.toX-C.fromX)*L,_=C.fromZ+(C.toZ-C.fromZ)*L;this.tetherPositions[x++]=O,this.tetherPositions[x++]=G,this.tetherPositions[x++]=U,this.tetherPositions[x++]=j,this.tetherPositions[x++]=q,this.tetherPositions[x++]=_,O=j,G=q,U=_}}this.tetherGeo.setDrawRange(0,x/3),this.tetherLines.visible=x>0,x>0&&(this.tetherGeo.attributes.position.needsUpdate=!0);let S=0;if(e.raySegments){const A=(C,O,G)=>{if(S>=ja)return;for(let W=0;W<S;W++)if(this.teslaBuoyGlbLoaded&&W<this.teslaBuoyGlbSlots.length){const L=this.teslaBuoyGlbSlots[W].position;if(Math.hypot(L.x-C,L.z-O)<.55)return}const U=Math.sin(o*2.4+G*1.3)*.04;if(this.teslaBuoyGlbLoaded&&S<this.teslaBuoyGlbSlots.length){const W=this.teslaBuoyGlbSlots[S];W.visible=!0,W.position.set(C,.06+U,O),W.rotation.set(Math.sin(o*1.9+G)*.045,o*.45+G,Math.cos(o*1.7+G)*.045)}else g.v3a.set(C,.52+U,O),g.eulerA.set(0,o*1.8+G,0),g.qa.setFromEuler(g.eulerA),g.v3b.setScalar(1),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedTeslaBases.setMatrixAt(S,g.m4a),this.instancedTeslaCrowns.setMatrixAt(S,g.m4a);S++};for(let C=0;C<e.raySegments.length&&S<ja;C++){const O=e.raySegments[C];O.isTeslaSeaFence&&(A(O.startX,O.startZ,C*2),A(O.endX,O.endZ,C*2+1))}}for(let A=S;A<this.teslaBuoyGlbSlots.length;A++)this.teslaBuoyGlbSlots[A].visible=!1;this.instancedTeslaBases.count=S,this.instancedTeslaCrowns.count=S,this.instancedTeslaBases.visible=!this.teslaBuoyGlbLoaded&&S>0,this.instancedTeslaCrowns.visible=!this.teslaBuoyGlbLoaded&&S>0,!this.teslaBuoyGlbLoaded&&S>0&&(this.instancedTeslaBases.instanceMatrix.needsUpdate=!0,this.instancedTeslaCrowns.instanceMatrix.needsUpdate=!0);let P=0;if(e.modules){for(const A of e.modules.values())if(A.type==="AEGIS_RESONATOR"&&(A.cocoonTimer??0)<=0&&P<Aa){Oo(A.q,A.r,ta);const C=1.12+(A.level-1)*.07+Math.sin(o*2.8+P)*.025;g.v3a.set(ta.x,.66,ta.z),g.eulerA.set(0,o*.42+P,0),g.qa.setFromEuler(g.eulerA),g.v3b.set(C,C*1.48,C),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedAegisDomes.setMatrixAt(P,g.m4a);const O=6.2+A.level*.85;g.v3a.set(ta.x,.19,ta.z),g.qa.identity(),g.v3b.setScalar(O),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedAegisRangeRings.setMatrixAt(P,g.m4a),P++}}this.instancedAegisDomes.count=P,this.instancedAegisRangeRings.count=P,this.instancedAegisDomes.visible=P>0,this.instancedAegisRangeRings.visible=P>0,P>0&&(this.instancedAegisDomes.instanceMatrix.needsUpdate=!0,this.instancedAegisRangeRings.instanceMatrix.needsUpdate=!0);let k=0;if(e.raySegments)for(let A=0;A<e.raySegments.length&&k<12;A++){const C=e.raySegments[A];if(!C.isPhotonBarrierWall||C.length<.2)continue;const O=(C.startX+C.endX)*.5,G=(C.startZ+C.endZ)*.5,U=-Math.atan2(C.dirZ,C.dirX),W=1+.06*Math.sin(o*3.8+k);g.v3a.set(O,.78,G),g.eulerA.set(0,U,0),g.qa.setFromEuler(g.eulerA),g.v3b.set(C.length,W,1),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedPhotonWallCurtains.setMatrixAt(k,g.m4a),this.instancedPhotonWallLattices.setMatrixAt(k,g.m4a),k++}this.instancedPhotonWallCurtains.count=k,this.instancedPhotonWallLattices.count=k,this.instancedPhotonWallCurtains.visible=k>0,this.instancedPhotonWallLattices.visible=k>0,k>0&&(this.instancedPhotonWallCurtains.instanceMatrix.needsUpdate=!0,this.instancedPhotonWallLattices.instanceMatrix.needsUpdate=!0)}clearAll(){this.instancedProjectiles.count=0,this.instancedProjTails.count=0,this.instancedFireships.count=0,this.instancedTorpedoes.count=0,this.instancedProjShadows.count=0,this.instancedCocoons.count=0,this.instancedDampeningMists.count=0,this.instancedSirenChordRings.count=0,this.instancedLeapTracks.count=0,this.instancedProjectiles.visible=!1,this.instancedProjTails.visible=!1,this.instancedFireships.visible=!1,this.instancedTorpedoes.visible=!1,this.instancedProjShadows.visible=!1,this.instancedCocoons.visible=!1,this.instancedDampeningMists.visible=!1,this.instancedSirenChordRings.visible=!1,this.instancedLeapTracks.visible=!1;for(let e=0;e<this.geyserRigs.length;e++)this.geyserRigs[e].root.visible=!1;for(let e=0;e<this.teslaBuoyGlbSlots.length;e++)this.teslaBuoyGlbSlots[e].visible=!1;for(let e=0;e<this.fireshipGlbSlots.length;e++)this.fireshipGlbSlots[e].visible=!1;for(let e=0;e<this.torpedoGlbSlots.length;e++)this.torpedoGlbSlots[e].visible=!1;for(let e=0;e<this.meteorGlbSlots.length;e++)this.meteorGlbSlots[e].visible=!1;this.instancedLavaPools.count=0,this.instancedTeslaBases.count=0,this.instancedTeslaCrowns.count=0,this.instancedAegisDomes.count=0,this.instancedAegisRangeRings.count=0,this.instancedPhotonWallCurtains.count=0,this.instancedPhotonWallLattices.count=0,this.instancedLavaPools.visible=!1,this.instancedTeslaBases.visible=!1,this.instancedTeslaCrowns.visible=!1,this.instancedAegisDomes.visible=!1,this.instancedAegisRangeRings.visible=!1,this.instancedPhotonWallCurtains.visible=!1,this.instancedPhotonWallLattices.visible=!1,this.tetherGeo.setDrawRange(0,0),this.tetherLines.visible=!1}getWarmupMaterials(){return[this.geyserBasaltMat,this.geyserBrassMat,this.geyserRigs[0].crystalMat,this.geyserRigs[0].coreMat,this.geyserRigs[0].waterAuraMat,this.geyserRigs[0].plumeMat,this.tetherMat]}getInstancedWarmupMaterials(){return[this.orbCoreMat,this.orbTailMat,this.orbShadowMat,this.fireshipMat,this.torpedoMat,this.cocoonMat]}getInstancedNoColorWarmupMaterials(){return[this.mistShroudMat,this.sirenChordRingMat,this.leapTrackMat,this.lavaMat,this.teslaBaseMat,this.teslaCrownMat,this.aegisDomeMat,this.aegisRangeRingMat,this.photonWallCurtainMat,this.photonWallLatticeMat]}dispose(){this.orbCoreGeo.dispose(),this.orbCoreMat.dispose(),this.orbTailGeo.dispose(),this.orbTailMat.dispose(),this.fireshipGeo.dispose(),this.fireshipMat.dispose(),this.torpedoGeo.dispose(),this.torpedoMat.dispose(),this.orbShadowGeo.dispose(),this.orbShadowMat.dispose(),this.cocoonGeo.dispose(),this.cocoonMat.dispose(),this.mistShroudGeo.dispose(),this.mistShroudMat.dispose(),this.sirenChordRingGeo.dispose(),this.sirenChordRingMat.dispose(),this.leapTrackGeo.dispose(),this.leapTrackMat.dispose(),this.geyserBasaltGeo.dispose(),this.geyserQuartzGeo.dispose(),this.geyserCollarGeo.dispose(),this.geyserGimbalGeo.dispose(),this.geyserWaterPlaneGeo.dispose(),this.geyserPlumeGeo.dispose(),this.geyserBasaltMat.dispose(),this.geyserBrassMat.dispose();for(let e=0;e<this.geyserRigs.length;e++)this.geyserRigs[e].crystalMat.dispose(),this.geyserRigs[e].coreMat.dispose(),this.geyserRigs[e].waterAuraMat.dispose(),this.geyserRigs[e].plumeMat.dispose();this.lavaGeo.dispose(),this.lavaMat.dispose(),this.tetherGeo.dispose(),this.tetherMat.dispose(),this.teslaBaseGeo.dispose(),this.teslaCrownGeo.dispose(),this.teslaBaseMat.dispose(),this.teslaCrownMat.dispose(),this.aegisDomeGeo.dispose(),this.aegisDomeMat.dispose(),this.aegisRangeRingGeo.dispose(),this.aegisRangeRingMat.dispose(),this.photonWallCurtainGeo.dispose(),this.photonWallCurtainMat.dispose(),this.photonWallLatticeMat.dispose()}}function ts(t,e,o=8){const a=[new F(.001,-e),new F(t*.85,-e*.18),new F(t,e*.16),new F(.001,e)],i=new wt(a,o);return i.computeVertexNormals(),i}function fr(){const o=[],a=[],i=[],r=(h,s)=>{const p=-1.04+h*2.22,m=Math.pow(Math.max(0,1-h),.62),v=.52+.48*Math.sin(Math.min(1,h*1.65)*Math.PI*.5),w=.48*Math.min(1,m*1.32)*v*(h>.96?(1-h)*25:1),d=.38+.2*Math.pow(Math.max(0,.45-h)/.45,1.7)+.17*Math.pow(Math.max(0,h-.52)/.48,1.6),f=-.12+.08*Math.pow(Math.max(0,h-.78)/.22,1.8),x=s<0?-1:1,y=Math.abs(s),b=h>.62?1+.14*((h-.62)/.38)*y:1,S=Math.sin(y*Math.PI*.52)*b,P=x*w*S,k=f+(d-f)*Math.pow(y,1.35);return[P,k,p]};for(let h=0;h<=20;h++){const s=h/20;for(let p=0;p<=20;p++){const m=p/10-1,[v,w,d]=r(s,m);o.push(v,w,d),a.push(s,(m+1)*.5)}}const n=21;for(let h=0;h<20;h++)for(let s=0;s<20;s++){const p=h*n+s,m=(h+1)*n+s,v=(h+1)*n+(s+1),w=h*n+(s+1);i.push(p,m,v,p,v,w)}const c=o.length/3;o.push(0,.28,-1.04),a.push(0,.5);for(let h=0;h<20;h++)i.push(c,h+1,h);const l=new kt;return l.setAttribute("position",new Pt(o,3)),l.setAttribute("uv",new Pt(a,2)),l.setIndex(i),l.computeVertexNormals(),l}function vr(){const e=[],o=[],a=[];for(let r=0;r<=18;r++){const n=r/18,c=-1.02+n*2.16,l=Math.pow(Math.max(0,1-n),.62),h=.52+.48*Math.sin(Math.min(1,n*1.65)*Math.PI*.5),s=.44*Math.min(1,l*1.32)*h*(n>.96?(1-n)*25:1),p=.33+.16*Math.pow(Math.max(0,.45-n)/.45,1.7)+.14*Math.pow(Math.max(0,n-.52)/.48,1.6);e.push(-s,p,c),o.push(0,n),e.push(0,p+.025,c),o.push(.5,n),e.push(s,p,c),o.push(1,n)}for(let r=0;r<18;r++){const n=r*3,c=(r+1)*3;a.push(n,n+1,c+1,n,c+1,c),a.push(n+1,n+2,c+2,n+1,c+2,c+1)}const i=new kt;return i.setAttribute("position",new Pt(e,3)),i.setAttribute("uv",new Pt(o,2)),i.setIndex(a),i.computeVertexNormals(),i}function mo(t,e,o,a){const n=[],c=[],l=[];for(let p=0;p<=7;p++){const m=p/7,v=t+(e-t)*m;for(let w=0;w<=10;w++){const d=w/10,f=(d-.5)*v,x=Math.sin(d*Math.PI)*.055*m,y=-m*o+x,b=Math.sin(d*Math.PI)*Math.sin(Math.pow(m,.78)*Math.PI)*a+Math.sin(d*Math.PI)*.035*m;n.push(f,y,b),c.push(d,1-m)}}const h=11;for(let p=0;p<7;p++)for(let m=0;m<10;m++){const v=p*h+m,w=(p+1)*h+m,d=(p+1)*h+(m+1),f=p*h+(m+1);l.push(v,w,d,v,d,f)}const s=new kt;return s.setAttribute("position",new Pt(n,3)),s.setAttribute("uv",new Pt(c,2)),s.setIndex(l),s.computeVertexNormals(),s}function gr(t,e,o,a,i){const n=[],c=[],l=[],h=[];let s=0;for(let m=0;m<=8;m++){h.push(s);const v=m/8,w=Math.max(1,m);for(let d=0;d<=(m===0?0:w);d++){const f=m===0?0:d/w,x=t.x*(1-v)+(e.x*(1-f)+o.x*f)*v,y=t.y*(1-v)+(e.y*(1-f)+o.y*f)*v,b=t.z*(1-v)+(e.z*(1-f)+o.z*f)*v,S=Math.sin(v*Math.PI)*Math.sin(f*Math.PI);n.push(x+S*a,y,b+S*i),c.push(f,1-v),s++}}for(let m=0;m<8;m++){const v=h[m],w=h[m+1];if(m===0)l.push(v,w,w+1);else{for(let d=0;d<m;d++)l.push(v+d,w+d,w+d+1),l.push(v+d,w+d+1,v+d+1);l.push(v+m,w+m,w+m+1)}}const p=new kt;return p.setAttribute("position",new Pt(n,3)),p.setAttribute("uv",new Pt(c,2)),p.setIndex(l),p.computeVertexNormals(),p}function wr(t){return new Ze({transparent:!0,depthWrite:!1,blending:Jt,side:Me,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:t,uTailwindMix:{value:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.24;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uTailwindMix;
      varying vec2 vLocalXZ;

      void main() {
        // Bow entry starts at z = +1.12 and trails aft toward z = -2.25
        float aft = 1.12 - vLocalXZ.y;
        if (aft <= 0.02 || aft > 3.35) discard;

        float ax = abs(vLocalXZ.x);
        // Never draw anything directly under the wooden hull footprint!
        float hullHalfBeam = 0.48 * smoothstep(0.0, 0.55, aft) * (1.0 - smoothstep(1.35, 2.25, aft));
        float hullClearMask = smoothstep(hullHalfBeam + 0.03, hullHalfBeam + 0.16, ax + max(0.0, aft - 2.05) * 0.45);

        // Primary & secondary Kelvin V-wave arms diverging behind the bow
        float arm1X = 0.14 + 0.44 * pow(aft, 0.76);
        float arm2X = 0.06 + 0.28 * pow(aft, 0.80);

        float ripple1 = sin(aft * 9.5 - uTime * 6.2) * 0.022;
        float ripple2 = cos(aft * 12.0 - uTime * 7.4) * 0.018;

        float band1 = exp(-pow((ax - (arm1X + ripple1)) * 13.5, 2.0));
        float band2 = exp(-pow((ax - (arm2X + ripple2)) * 16.0, 2.0)) * smoothstep(0.75, 1.45, aft);
        // Subtle centerline rudder foam thread strictly behind the stern (z < -1.08 => aft > 2.20)
        float sternTrail = exp(-pow(ax * 14.0, 2.0)) * smoothstep(2.18, 2.42, aft) * (0.55 + 0.45 * sin(aft * 14.0 - uTime * 8.0));

        float aftFade = smoothstep(0.04, 0.32, aft) * (1.0 - smoothstep(1.85, 3.30, aft));
        float lace = 0.68 + 0.32 * sin(aft * 11.0 + ax * 15.0 - uTime * 5.5);

        float wakeIntensity = (band1 * 0.92 + band2 * 0.55 + sternTrail * 0.48) * aftFade * lace * hullClearMask;
        float alpha = clamp(wakeIntensity * mix(0.24, 0.42, uTailwindMix), 0.0, 0.45);
        if (alpha <= 0.006) discard;

        vec3 baseFoam = mix(vec3(0.32, 0.82, 0.95), vec3(0.92, 0.98, 1.0), clamp(band1, 0.0, 1.0));
        vec3 tailwindGold = vec3(1.0, 0.88, 0.48);
        vec3 rgb = mix(baseFoam, tailwindGold, uTailwindMix * 0.42);
        gl_FragColor = vec4(rgb, alpha);
      }
    `})}function Zo(t,e){const o={value:new $("#fbbf24")},a={value:0};return{material:new Ze({transparent:!0,depthWrite:!1,blending:Jt,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,uniforms:{uTime:t,uAccentColor:o,uProgress:a,uHasFoam:{value:e?1:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.34;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uAccentColor;
      uniform float uProgress;
      uniform float uHasFoam;
      varying vec2 vLocalXZ;

      void main() {
        float r = length(vLocalXZ);
        if (r > 0.99 || r < 0.08) discard;

        float safeX = abs(vLocalXZ.x) < 1e-4 ? (vLocalXZ.x >= 0.0 ? 1e-4 : -1e-4) : vLocalXZ.x;
        float ang = atan(vLocalXZ.y, safeX);

        float waterAlpha = 0.0;
        vec3 foamCol = vec3(0.32, 0.82, 0.95);
        if (uHasFoam > 0.5) {
          float warp = 0.026 * sin(ang * 5.0 - uTime * 2.0) + 0.016 * cos(ang * 8.0 + uTime * 2.5);
          float foamBand = exp(-pow((r + warp - 0.36) * 15.0, 2.0));
          float lace = 0.68 + 0.32 * sin(ang * 10.0 + uTime * 3.1);
          float ripple = exp(-pow((fract(r * 2.5 - uTime * 0.42) - 0.5) * 8.5, 2.0))
            * smoothstep(0.36, 0.50, r)
            * (1.0 - smoothstep(0.75, 0.96, r));
          foamCol = mix(vec3(0.22, 0.74, 0.92), vec3(0.88, 0.97, 1.0), clamp(foamBand, 0.0, 1.0));
          waterAlpha = foamBand * lace * 0.44 + ripple * 0.18;
        }

        // Precision engraved astrolabe perimeter hairline + 8 compass ticks
        float rimR = 0.88;
        float hairline = exp(-pow((r - rimR) * 84.0, 2.0));
        float tick8 = pow(max(0.0, cos(ang * 8.0)), 28.0);
        float tickBand = smoothstep(rimR - 0.045, rimR - 0.008, r)
          * (1.0 - smoothstep(rimR + 0.008, rimR + 0.045, r));
        float inwardShimmer = smoothstep(rimR - 0.16, rimR, r) * (1.0 - smoothstep(rimR, rimR + 0.015, r))
          * (0.55 + 0.45 * sin(ang * 6.0 - uTime * 2.4));

        float normAng = fract((ang + 1.5707963) / 6.2831853);
        float progArc = uProgress > 0.005
          ? exp(-pow((r - rimR) * 46.0, 2.0)) * (1.0 - smoothstep(uProgress - 0.015, uProgress + 0.012, normAng))
          : 0.0;

        float rimAlpha = hairline * 0.52 + tickBand * tick8 * 0.58 + inwardShimmer * 0.14;
        float progAlpha = progArc * 0.86;
        float totalAlpha = clamp(waterAlpha + rimAlpha + progAlpha, 0.0, 0.88);
        if (totalAlpha <= 0.005) discard;

        vec3 rimCol = clamp(uAccentColor, vec3(0.0), vec3(1.08));
        vec3 progCol = clamp(mix(uAccentColor, vec3(1.08, 0.95, 0.55), 0.45), vec3(0.0), vec3(1.16));
        vec3 rgb = (foamCol * waterAlpha + rimCol * rimAlpha + progCol * progAlpha) / max(totalAlpha, 1e-4);

        gl_FragColor = vec4(rgb, totalAlpha);
      }
    `}),uAccentColor:o,uProgress:a}}function Ns(t,e,o=8){const a=ts(t,e,o),i=a.toNonIndexed();return a.dispose(),i.computeVertexNormals(),i}function yr(){const t=[],e=new fe(.56,.042,8,24);e.rotateX(Math.PI/2),t.push({geo:e,matrix:new Ee().makeTranslation(0,.34,0),flat:!1});for(let o=0;o<4;o++){const a=o*Math.PI/2,i=new Ae(.08,1.38,.14),r=new Sa(.085,0),n=new Ee().makeTranslation(Math.cos(a)*.36,.96,Math.sin(a)*.36).multiply(new Ee().makeRotationY(-a)).multiply(new Ee().makeRotationX(.11)),c=new Ee().makeTranslation(Math.cos(a)*.56,.5,Math.sin(a)*.56).multiply(new Ee().makeScale(.85,1.45,.85));t.push({geo:i,matrix:n,flat:!0}),t.push({geo:r,matrix:c,flat:!0})}return Yt(t)}function br(){const t=[],e=new we(.54,.44,.34,8,1),o=new Ft(.38,.46,8,1);o.rotateX(Math.PI),t.push({geo:e,matrix:new Ee().makeTranslation(0,-.14,0),flat:!0},{geo:o,matrix:new Ee().makeTranslation(0,-.52,0),flat:!0});for(let a=0;a<4;a++){const i=a*Math.PI/2+Math.PI/4,r=new Ae(.09,.28,.24),n=new Ee().makeTranslation(Math.cos(i)*.5,-.16,Math.sin(i)*.5).multiply(new Ee().makeRotationY(-i));t.push({geo:r,matrix:n,flat:!0})}return Yt(t)}function Mr(){const t=[],e=new fe(.49,.044,8,24);e.rotateX(Math.PI/2);const o=new fe(.43,.038,8,24);o.rotateX(Math.PI/2);const a=new Ft(.44,.3,8,1),i=new Sa(.1,0);t.push({geo:e,matrix:new Ee().makeTranslation(0,.02,0),flat:!1},{geo:o,matrix:new Ee().makeTranslation(0,.62,0),flat:!1},{geo:a,matrix:new Ee().makeTranslation(0,.78,0),flat:!0},{geo:i,matrix:new Ee().makeTranslation(0,1.01,0).multiply(new Ee().makeScale(.85,1.45,.85)),flat:!0});for(let r=0;r<6;r++){const n=r*Math.PI*2/6,c=new Zt(new R(Math.cos(n)*.48,.02,Math.sin(n)*.48),new R(Math.cos(n)*.54,.32,Math.sin(n)*.54),new R(Math.cos(n)*.42,.62,Math.sin(n)*.42)),l=new Rt(c,8,.024,6,!1);t.push({geo:l,flat:!1})}for(let r=0;r<3;r++){const n=r*Math.PI*2/3,c=new Zt(new R(Math.cos(n)*.49,.02,Math.sin(n)*.49),new R(Math.cos(n)*.64,-.22,Math.sin(n)*.64),new R(Math.cos(n)*.56,-.68,Math.sin(n)*.56)),l=new Rt(c,8,.026,6,!1);t.push({geo:l,flat:!1})}return Yt(t)}class Sr{group=new E;ownedGeos=[];ownedMats=[];wakeTimeUniform={value:0};brigSlots=[];totemSlots=[];reliquarySlots=[];constructor(){const e=fr(),o=vr(),a=new Ae(.46,.24,.48),i=new Ae(.52,.045,.54),r=new Ae(.26,.07,.28),n=new Ae(.04,.34,.18),c=new we(.026,.046,1.92,8),l=new we(.022,.04,1.62,8),h=new we(.11,.075,.1,10),s=new we(.018,.036,.82,8),p=new we(.018,.022,1.18,8);p.rotateZ(Math.PI/2);const m=new we(.015,.018,.92,8);m.rotateZ(Math.PI/2);const v=new we(.016,.02,1.02,8);v.rotateZ(Math.PI/2);const w=new we(.014,.016,.78,8);w.rotateZ(Math.PI/2);const d=new ba([new R(-.25,.58,-1.02),new R(-.43,.42,-.35),new R(-.46,.4,.22),new R(-.32,.47,.78),new R(0,.56,1.18)]),f=new ba([new R(.25,.58,-1.02),new R(.43,.42,-.35),new R(.46,.4,.22),new R(.32,.47,.78),new R(0,.56,1.18)]),x=new Rt(d,16,.022,6,!1),y=new Rt(f,16,.022,6,!1),b=new Rt(new Ho(new R(0,1.72,.44),new R(0,.64,1.54)),4,.009,5,!1),S=new Rt(new Ho(new R(0,2.02,-.16),new R(0,.62,.44)),4,.009,5,!1),P=new Rt(new Ho(new R(0,2.02,-.16),new R(0,.62,-.98)),4,.009,5,!1),k=mo(1.12,1.22,.58,.19),A=mo(.86,.98,.48,.16),C=mo(.96,1.06,.52,.18),O=mo(.72,.84,.4,.14),G=gr(new R(0,1.56,.46),new R(0,.63,1.52),new R(.06,.54,.62),.08,.11),U=ts(.085,.22,8),W=ts(.085,.14,8),L=new Ft(.11,.09,8),q=new Qt(.032,8,6),j=new mt(.34,.085,4,1);j.translate(-.17,0,0);const _=new mt(2.8,3.6,14,16);_.rotateX(-Math.PI/2),_.translate(0,0,-.58);const I=new le({color:"#5c2d16",roughness:.36,metalness:.08,side:Me}),Y=new le({color:"#8f572c",roughness:.44,metalness:.06,side:Me}),V=new le({color:"#3e1f0e",roughness:.42,metalness:.08}),T=new le({color:"#cbd5e1",roughness:.55,metalness:.15}),X=new le({color:"#fbbf24",emissive:"#b45309",emissiveIntensity:.24,roughness:.26,metalness:.72}),K=new le({color:"#34d399",emissive:"#059669",emissiveIntensity:.45,roughness:.38,side:Me});this.ownedGeos.push(e,o,a,i,r,n,c,l,h,s,p,m,v,w,x,y,b,S,P,k,A,C,O,G,U,W,L,q,j,_),this.ownedMats.push(I,Y,V,T,X,K);for(let vt=0;vt<4;vt++){const it=new E;it.visible=!1;const ye=new le({color:"#fff7ed",emissive:"#d97706",emissiveIntensity:.24,roughness:.44,metalness:.04,side:Me}),pe=new $e({color:new $(2.45,1.85,.62)}),Fe=wr(this.wakeTimeUniform);this.ownedMats.push(ye,pe,Fe);const Le=new E;Le.scale.setScalar(1.14);const J=new u(e,I);J.castShadow=!0;const xe=new u(o,Y),Be=new u(x,X),Ne=new u(y,X),tt=new u(a,I);tt.position.set(0,.54,-.72);const at=new u(i,X);at.position.set(0,.67,-.72);const Ie=new u(r,Y);Ie.position.set(0,.39,.16);const he=new u(n,I);he.position.set(0,.12,-1.1);for(const de of[-.235,.235])for(const be of[-.62,-.82]){const Ve=new u(q,pe);Ve.position.set(de,.55,be),Le.add(Ve)}for(const de of[-.11,.11]){const be=new u(q,pe);be.position.set(de,.55,-.965),Le.add(be)}const ee=new u(U,X);ee.position.set(0,.49,1.2),ee.rotation.x=Math.PI*.36;const me=new u(s,V);me.position.set(0,.56,1.24),me.rotation.x=Math.PI/2-.3;const We=new u(W,pe);We.position.set(0,.42,1.48);const Te=new u(L,X);Te.position.set(0,.52,1.48);const He=new u(W,pe);He.position.set(0,.8,-.98);const rt=new u(L,X);rt.position.set(0,.9,-.98);const ct=new u(c,V);ct.position.set(0,1.22,-.16);const ot=new u(h,X);ot.position.set(0,1.44,-.16);const Qe=new u(l,V);Qe.position.set(0,1.08,.44);const st=new u(p,V);st.position.set(0,1.26,-.13);const yt=new u(m,V);yt.position.set(0,1.84,-.13);const ut=new u(v,V);ut.position.set(0,1.14,.47);const bt=new u(w,V);bt.position.set(0,1.64,.47);const Vt=new u(b,T),ce=new u(S,T),ne=new u(P,T),se=new u(j,K);se.position.set(0,2.14,-.16),se.rotation.y=Math.PI*.5;const ve=new E,Ce=new u(k,ye);Ce.position.set(0,1.25,-.12);const Re=new u(A,ye);Re.position.set(0,1.83,-.12);const ge=new u(C,ye);ge.position.set(0,1.13,.48);const je=new u(O,ye);je.position.set(0,1.63,.48);const Ye=new u(G,ye);ve.add(Ce,Re,ge,je,Ye),Le.add(J,xe,Be,Ne,tt,at,Ie,he,ee,me,We,Te,He,rt,ct,ot,Qe,st,yt,ut,bt,Vt,ce,ne,se,ve);const Je=new u(_,Fe);Je.position.y=.04,Je.renderOrder=2,it.add(Le,Je);const ke=new E;it.add(ke);const M=de=>{ke.clear(),ke.add(de),Le.visible=!1},ie=Ke.getCachedClone("ship_survivor_brig");ie?M(ie):Ke.loadInstance("ship_survivor_brig").then(de=>{de&&M(de)}),this.group.add(it),this.brigSlots.push({root:it,sailsGroup:ve,sailMat:ye,lanternMat:pe,wakeMat:Fe,pennantMesh:se})}const Z=kn(),H=Wn(),N=yr(),B=En(),z=new fe(.38,.026,8,24),D=Ns(.28,.44,8),ae=new mt(2,2,20,20);ae.rotateX(-Math.PI/2);const re=new le({color:"#1e293b",emissive:"#0f172a",emissiveIntensity:.2,roughness:.36,metalness:.16,flatShading:!0}),Se=new le({color:"#1e1b4b",emissive:"#4c1d95",emissiveIntensity:.34,roughness:.26,metalness:.32,flatShading:!0});this.ownedGeos.push(Z,H,N,B,z,D,ae),this.ownedMats.push(re,Se);for(let vt=0;vt<2;vt++){const it=new E;it.visible=!1;const ye=new le({color:"#fecdd3",emissive:"#fb7185",emissiveIntensity:.72,roughness:.13,metalness:.18,flatShading:!0}),pe=Zo(this.wakeTimeUniform,!0),Fe=Zo(this.wakeTimeUniform,!1);this.ownedMats.push(ye,pe.material,Fe.material);const Le=new u(Z,re);Le.position.y=.06,Le.scale.set(1.12,1,1.12),Le.castShadow=!0;const J=new u(N,X);J.position.y=.04;const xe=new u(H,Se);xe.position.y=1.08,xe.scale.setScalar(1.14),xe.castShadow=!0;const Be=new u(B,X);Be.position.y=2.42,Be.scale.setScalar(1.22);const Ne=new u(z,X);Ne.position.y=2.42;const tt=new u(D,ye);tt.position.y=2.42,tt.castShadow=!0;const at=new u(ae,pe.material);at.position.y=.075,at.scale.set(1.55,1,1.55),at.renderOrder=2;const Ie=new u(ae,Fe.material);Ie.position.y=.085,Ie.renderOrder=3,it.add(Le,J,xe,Be,Ne,tt,at,Ie);const he=new E;it.add(he);const ee=We=>{he.clear(),he.add(We),Le.visible=!1,J.visible=!1,xe.visible=!1},me=Ke.getCachedClone("sea_eclipse_totem");me?ee(me):Ke.loadInstance("sea_eclipse_totem").then(We=>{We&&ee(We)}),this.group.add(it),this.totemSlots.push({root:it,spire:xe,ring1:Be,ring2:Ne,sealGem:tt,sealMat:ye,domeRing:Ie,uPerimeterAccent:Fe.uAccentColor,uBaseAccent:pe.uAccentColor})}const De=br(),Ge=Mr(),ft=new we(.39,.44,.58,12,1),Bt=Ns(.21,.32,8),lt=new fe(.29,.02,6,20),ht=new le({color:"#bae6fd",emissive:"#0369a1",emissiveIntensity:.22,roughness:.12,metalness:.18,transparent:!0,opacity:.52});this.ownedGeos.push(De,Ge,ft,Bt,lt),this.ownedMats.push(ht);for(let vt=0;vt<2;vt++){const it=new E;it.visible=!1;const ye=new le({color:"#e0f2fe",emissive:"#0284c7",emissiveIntensity:.72,roughness:.12,metalness:.16,flatShading:!0}),pe=Zo(this.wakeTimeUniform,!0);pe.uAccentColor.value.set("#fbbf24"),this.ownedMats.push(ye,pe.material);const Fe=new E;Fe.position.y=.32;const Le=new u(De,re);Le.castShadow=!0;const J=new u(Ge,X);J.castShadow=!0;const xe=new u(ft,ht);xe.position.y=.31;const Be=new u(Bt,ye);Be.position.y=.32;const Ne=new u(lt,X);Ne.position.y=.32,Fe.add(Le,J,xe,Be,Ne);const tt=new E;tt.scale.setScalar(1.22),Fe.add(tt);const at=ee=>{tt.clear(),tt.add(ee),Le.visible=!1,J.visible=!1,xe.visible=!1},Ie=Ke.getCachedClone("prop_signal_capsule");Ie?at(Ie):Ke.loadInstance("prop_signal_capsule").then(ee=>{ee&&at(ee)});const he=new u(ae,pe.material);he.position.y=.075,he.scale.set(1.45,1,1.45),he.renderOrder=3,it.add(Fe,he),this.group.add(it),this.reliquarySlots.push({root:it,arkBody:Fe,coreGem:Be,innerGimbal:Ne,coreMat:ye,waterQuad:he,uSalvageProgress:pe.uProgress})}}sync(e,o,a){this.wakeTimeUniform.value=o;let i=0,r=0,n=0;for(let c=0;c<e.length;c++){const l=e[c];if(l.active){if(l.kind==="SURVIVOR_BRIG_ESCORT"&&i<this.brigSlots.length){const h=this.brigSlots[i++];h.root.visible=!0;const s=Math.sin(o*2.6+l.id)*.048,p=Math.cos(o*2.2+l.id*.7)*.032,m=Math.sin(o*1.9+l.id)*.052;h.root.position.set(l.x,.12+s,l.z),h.root.rotation.set(p,-l.facingRad+Math.PI/2,m);const v=l.tailwindTimer>0;h.sailMat.emissive.set(v?"#fde047":"#d97706"),h.sailMat.emissiveIntensity=v?.88:.24;const w=(v?1.18:1)+Math.sin(o*3.6+l.id)*.055;h.sailsGroup.scale.set(1,1,w),h.pennantMesh.rotation.y=Math.PI*.5+Math.sin(o*7.5+l.id)*.22,h.wakeMat.uniforms.uTailwindMix.value=v?1:0}else if(l.kind==="SPECTRUM_ECLIPSE_TOTEM"&&r<this.totemSlots.length){const h=this.totemSlots[r++];h.root.visible=!0,h.root.position.set(l.x,.1,l.z),h.spire.rotation.y=o*.42,h.ring1.rotation.set(.42,o*1.65,.22),h.ring2.rotation.set(1.15,-o*2.35,-.3);const s=2.46+Math.sin(o*3.2)*.07;h.sealGem.position.y=s,h.ring1.position.y=s,h.ring2.position.y=s,h.sealGem.rotation.y=o*2.1;const p=l.sealElement==="THERMAL"?"#fb7185":l.sealElement==="CRYO"?"#38bdf8":l.sealElement==="ELECTRIC"?"#34d399":"#fbbf24";h.sealMat.emissive.set(p),h.sealMat.color.set(p).lerp(g.colA.set("#ffffff"),.46),h.sealMat.emissiveIntensity=l.beingBeamedThisFrame?1.08:.64+.14*Math.sin(o*5.2),h.domeRing.scale.set(l.auraRadius,1,l.auraRadius),h.uPerimeterAccent.value.set(p),h.uBaseAccent.value.set(p)}else if(l.kind==="SUNKEN_RELIQUARY_BUOY"&&n<this.reliquarySlots.length){const h=this.reliquarySlots[n++];h.root.visible=!0;const s=l.progress01*.42,p=Math.sin(o*2.4+l.id)*.055;h.root.position.set(l.x,.1+p,l.z),h.arkBody.position.y=.26+s,h.arkBody.rotation.z=Math.sin(o*1.7+l.id)*.065,h.arkBody.rotation.x=Math.cos(o*1.4+l.id)*.05,h.coreGem.rotation.y=o*(1.8+l.progress01*4.5),h.innerGimbal.rotation.set(.55+o*1.5,-o*(2.2+l.progress01*3.8),.3),g.colA.set("#0284c7").lerp(g.colB.set("#f59e0b"),l.progress01*.65),h.coreMat.emissive.copy(g.colA),h.coreMat.emissiveIntensity=.62+l.progress01*.48;const m=1.42+l.progress01*.22;h.waterQuad.position.y=.08-p,h.waterQuad.scale.set(m,1,m),h.uSalvageProgress.value=l.progress01}}}for(let c=i;c<this.brigSlots.length;c++)this.brigSlots[c].root.visible=!1;for(let c=r;c<this.totemSlots.length;c++)this.totemSlots[c].root.visible=!1;for(let c=n;c<this.reliquarySlots.length;c++)this.reliquarySlots[c].root.visible=!1}clearAll(){for(let e=0;e<this.brigSlots.length;e++)this.brigSlots[e].root.visible=!1;for(let e=0;e<this.totemSlots.length;e++)this.totemSlots[e].root.visible=!1;for(let e=0;e<this.reliquarySlots.length;e++)this.reliquarySlots[e].root.visible=!1}getWarmupMaterials(){return this.ownedMats}dispose(){this.clearAll();for(const e of this.ownedGeos)e.dispose();for(const e of this.ownedMats)e.dispose()}}class xr{group=new E;telegraphs=new pr;threatsAndGeysers=new mr;seaEvents=new Sr;constructor(){this.group.add(this.telegraphs.group,this.threatsAndGeysers.group,this.seaEvents.group)}syncAll(e){this.telegraphs.sync(e.telegraphs??[],e.elapsedTime),this.threatsAndGeysers.sync(e),this.seaEvents.sync(e.seaEvents??[],e.elapsedTime,e.camera)}clearAll(){this.telegraphs.clearAll(),this.threatsAndGeysers.clearAll(),this.seaEvents.clearAll()}getWarmupMaterials(){return[...this.telegraphs.getWarmupMaterials(),...this.threatsAndGeysers.getWarmupMaterials(),...this.seaEvents.getWarmupMaterials()]}getInstancedWarmupMaterials(){return this.threatsAndGeysers.getInstancedWarmupMaterials()}getInstancedNoColorWarmupMaterials(){return this.threatsAndGeysers.getInstancedNoColorWarmupMaterials()}dispose(){this.telegraphs.dispose(),this.threatsAndGeysers.dispose(),this.seaEvents.dispose()}}function Cr(){const t={value:0},e={value:.16};return{material:new Ze({uniforms:{uTime:t,uOpacity:e},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vColor;

      void main() {
        vUv = uv;
        vec3 c = vec3(0.14, 0.62, 0.88);
        #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
        #endif
        vColor = c;

        vec3 p = position;
        // Gentle subsurface S-curve meander pinned at start & end
        float pin = sin(clamp(uv.y, 0.0, 1.0) * 3.14159265);
        p.x += sin(uv.y * 6.28318 - uTime * 1.15) * 0.22 * pin;

        vec4 lp = vec4(p, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * lp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vColor;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        float d = (vUv.x - 0.5) * 2.0;
        if (abs(d) >= 0.96) discard;

        // Soft Gaussian cross-section + axial smoothstep feathering -> 0.0 on all 4 edges
        float crossProfile = exp(-d * d * 8.5) * (1.0 - smoothstep(0.65, 0.96, abs(d)));
        float axialFade = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.80, vUv.y);

        vec2 flowUv = vec2(d * 1.8, vUv.y * 7.5 - uTime * 0.95);
        float n1 = noise2D(flowUv);
        float n2 = noise2D(flowUv * 2.1 + vec2(3.1, -uTime * 0.55));
        float filament = 0.45 + 0.55 * (n1 * 0.6 + n2 * 0.4);

        vec3 indigoDeep = vec3(0.18, 0.24, 0.68);
        vec3 col = mix(indigoDeep, vColor, filament) * 1.15;
        float alpha = crossProfile * axialFade * filament * uOpacity;
        if (alpha <= 0.002) discard;

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(2.5)), clamp(alpha, 0.0, 0.28));
      }
    `}),uTime:t,uOpacity:e}}function _r(){const t={value:.2};return{material:new Ze({uniforms:{uOpacity:t},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      attribute float aProgress;
      varying vec2 vUv;
      varying float vEnvelope;
      varying vec3 vColor;

      void main() {
        vUv = uv;
        vEnvelope = aProgress;
        vec3 c = vec3(0.16, 0.78, 0.96);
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
      uniform float uOpacity;
      varying vec2 vUv;
      varying float vEnvelope;
      varying vec3 vColor;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float rSq = dot(p, p);
        if (rSq >= 0.94) discard;

        // Soft radial bioluminescent spore falloff -> strictly 0.0 at quad edges (ZERO squares!)
        float outerGlow = exp(-rSq * 8.2) * (1.0 - smoothstep(0.58, 0.94, rSq));
        float nucleus = exp(-rSq * 22.0);

        vec3 coreTint = mix(vColor, vec3(0.78, 0.94, 1.0), 0.45);
        vec3 rgb = coreTint * nucleus * 1.45 + vColor * outerGlow * 1.15;
        float alpha = clamp((nucleus * 0.95 + outerGlow * 0.85) * vEnvelope * uOpacity, 0.0, 0.34);
        if (alpha <= 0.002) discard;

        gl_FragColor = vec4(clamp(rgb, vec3(0.0), vec3(3.0)), alpha);
      }
    `}),uOpacity:t}}class Ar{group=new E;lanes=[];currentGeo;currentMat;currentTimeUniform;currentOpacityUniform;instancedCurrents;sporeGeo;sporeMat;sporeOpacityUniform;sporeEnvelopeAttr;instancedSpores;isPreviewMode=!0;combatStartSec=-1;constructor(){this.currentGeo=new mt(1.15,1,1,20),this.currentGeo.rotateX(-Math.PI/2);const e=Cr();this.currentMat=e.material,this.currentTimeUniform=e.uTime,this.currentOpacityUniform=e.uOpacity,this.instancedCurrents=new nt(this.currentGeo,this.currentMat,es),this.instancedCurrents.instanceMatrix.setUsage(Oe),this.instancedCurrents.setColorAt(0,g.colA.setRGB(.14,.68,.92)),this.instancedCurrents.count=0,this.instancedCurrents.frustumCulled=!1,this.instancedCurrents.renderOrder=1,this.sporeGeo=new mt(1,1),this.sporeGeo.rotateX(-Math.PI/2),this.sporeEnvelopeAttr=new Et(new Float32Array(Os),1),this.sporeEnvelopeAttr.setUsage(Oe),this.sporeGeo.setAttribute("aProgress",this.sporeEnvelopeAttr);const o=_r();this.sporeMat=o.material,this.sporeOpacityUniform=o.uOpacity,this.instancedSpores=new nt(this.sporeGeo,this.sporeMat,Os),this.instancedSpores.instanceMatrix.setUsage(Oe),this.instancedSpores.setColorAt(0,g.colA.setRGB(.16,.78,.96)),this.instancedSpores.count=0,this.instancedSpores.frustumCulled=!1,this.instancedSpores.renderOrder=1,this.group.add(this.instancedCurrents,this.instancedSpores)}setLanes(e,o){this.lanes.length=0,this.isPreviewMode=o,this.combatStartSec=-1;for(let a=0;a<e.length&&this.lanes.length<es;a++){const i=e[a],r=Math.hypot(i.x,i.z);if(r<=6.4)continue;const n=-i.x/r,c=-i.z/r,l=3.15,s=Math.max(l+2.2,r-4.5)-l,p=i.x+n*l,m=i.z+c*l,v=Math.atan2(n,c),w=this.lanes.length;this.lanes.push({startX:p,startZ:m,dirX:n,dirZ:c,perpX:-c,perpZ:n,length:s,yaw:v,isBossLane:!!i.hasBoss});const d=p+n*(s*.5),f=m+c*(s*.5);g.v3a.set(d,qi,f),g.eulerA.set(0,v,0),g.qa.setFromEuler(g.eulerA),g.v3b.set(1,1,s),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedCurrents.setMatrixAt(w,g.m4a),i.hasBoss?g.colA.setRGB(.36,.52,.98):g.colA.setRGB(.12,.68,.92),this.instancedCurrents.setColorAt(w,g.colA)}this.instancedCurrents.count=this.lanes.length,this.instancedSpores.count=this.lanes.length*_o,this.instancedCurrents.visible=this.lanes.length>0,this.instancedSpores.visible=this.lanes.length>0,this.lanes.length>0&&(this.instancedCurrents.instanceMatrix.needsUpdate=!0,this.instancedCurrents.instanceColor&&(this.instancedCurrents.instanceColor.needsUpdate=!0))}sync(e){if(this.lanes.length===0){this.instancedCurrents.count=0,this.instancedSpores.count=0,this.instancedCurrents.visible=!1,this.instancedSpores.visible=!1;return}!this.isPreviewMode&&this.combatStartSec<0&&(this.combatStartSec=e);let o=.2,a=.14;if(!this.isPreviewMode&&this.combatStartSec>=0){const r=Math.max(0,e-this.combatStartSec),n=Math.exp(-r*.38);o=.045+.155*n,a=.025+.115*n}this.currentTimeUniform.value=e,this.currentOpacityUniform.value=a,this.sporeOpacityUniform.value=o;let i=0;g.qa.identity();for(let r=0;r<this.lanes.length;r++){const n=this.lanes[r];for(let c=0;c<_o;c++){const l=r*31+c*17,h=(c+.5)/_o,s=.085+l%5*.012,p=(h+e*s)%1,m=p*n.length,v=Math.sin(p*Math.PI),d=((l*73%19/9-1)*.42+Math.sin(p*Math.PI*2.4-e*1.45+l)*.32)*v,f=n.startX+n.dirX*m+n.perpX*d,x=n.startZ+n.dirZ*m+n.perpZ*d,y=(.28+l%4*.055)*(.75+.25*Math.sin(e*2.6+l));g.v3a.set(f,Xi,x),g.v3b.setScalar(y),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedSpores.setMatrixAt(i,g.m4a);const b=Math.min(1,p/.16)*Math.min(1,(1-p)/.22);if(this.sporeEnvelopeAttr.setX(i,Math.max(0,b)),n.isBossLane){const S=c%3*.28;g.colA.setRGB(.22+S*.32,.66-S*.18,.98)}else{const S=c%4*.22;g.colA.setRGB(.12+S*.24,.78-S*.26,.96)}this.instancedSpores.setColorAt(i,g.colA),i++}}this.instancedSpores.count=i,this.instancedSpores.instanceMatrix.needsUpdate=!0,this.sporeEnvelopeAttr.needsUpdate=!0,this.instancedSpores.instanceColor&&(this.instancedSpores.instanceColor.needsUpdate=!0)}clearAll(){this.lanes.length=0,this.instancedCurrents.count=0,this.instancedSpores.count=0,this.instancedCurrents.visible=!1,this.instancedSpores.visible=!1}getWarmupMaterials(){return[]}getInstancedWarmupMaterials(){return[this.currentMat,this.sporeMat]}dispose(){this.clearAll(),this.currentGeo.dispose(),this.currentMat.dispose(),this.sporeGeo.dispose(),this.sporeMat.dispose()}}let fo=null;function vo(t,e,o,a){const i=(t%o+o)%o,r=(e%o+o)%o;let n=Math.imul(i*374761393+r*668265263+a*1442695041,1274126177);return n=(n^n>>>13)>>>0,(n&65535)/65535}function jo(t,e,o){let a=0,i=.5,r=0,n=6;for(let c=0;c<4;c++){const l=t*n,h=e*n,s=Math.floor(l),p=Math.floor(h),m=l-s,v=h-p,w=m*m*(3-2*m),d=v*v*(3-2*v),f=o+c*89,x=vo(s,p,n,f),y=vo(s+1,p,n,f),b=vo(s,p+1,n,f),S=vo(s+1,p+1,n,f);a+=i*(x+(y-x)*w+(b-x)*d+(x-y-b+S)*w*d),r+=i,i*=.5,n*=2}return Math.max(0,Math.min(255,Math.round(a/r*255)))}function Rr(){if(fo)return fo;const t=128,e=new Uint8Array(t*t*4);for(let a=0;a<t;a++){const i=a/t;for(let r=0;r<t;r++){const n=r/t,c=(a*t+r)*4;e[c]=jo(n,i,19),e[c+1]=jo(n,i,73),e[c+2]=jo(n,i,151),e[c+3]=255}}const o=new Dt(e,t,t,Kt);return o.wrapS=na,o.wrapT=na,o.minFilter=ao,o.magFilter=oo,o.generateMipmaps=!0,o.colorSpace=to,o.needsUpdate=!0,fo=o,typeof document<"u"&&new Eo().load("./textures/storm_cloud_noise.jpg",i=>{try{const r=i.image;if(!r)return;const n=document.createElement("canvas");n.width=t,n.height=t;const c=n.getContext("2d");if(!c)return;c.drawImage(r,0,0,t,t);const l=c.getImageData(0,0,t,t).data;for(let h=0;h<t*t;h++){const s=h*4,p=l[s]*.299+l[s+1]*.587+l[s+2]*.114;e[s]=Math.round(e[s]*.35+p*.65),e[s+1]=Math.round(e[s+1]*.4+l[s+1]*.6),e[s+2]=Math.round(e[s+2]*.4+l[s+2]*.6)}o.needsUpdate=!0}finally{i.dispose()}},void 0,()=>{}),fo}const Pr={SOLAR:{hotRimHex:"#fef08a",outerEmberHex:"#f59e0b",huskBodyHex:"#1e1b2e"},THERMAL:{hotRimHex:"#fde047",outerEmberHex:"#f43f5e",huskBodyHex:"#27121b"},CRYO:{hotRimHex:"#f0f9ff",outerEmberHex:"#22d3ee",huskBodyHex:"#0c2d48"},ELECTRIC:{hotRimHex:"#ecfeff",outerEmberHex:"#34d399",huskBodyHex:"#0f292e"},VOID_PURE:{hotRimHex:"#fae8ff",outerEmberHex:"#c084fc",huskBodyHex:"#1b0b2e"}};function Tl(t="THERMAL"){const e=Pr[t],o={uNoiseTex:{value:Rr()},uDissolve:{value:0},uTime:{value:0},uBodyColor:{value:new $(e.huskBodyHex)},uHotRimColor:{value:new $(e.hotRimHex)},uOuterEmberColor:{value:new $(e.outerEmberHex)},uNoiseScale:{value:1.45},uEdgeWidth:{value:.13}};return{material:new Ze({uniforms:o,transparent:!0,depthWrite:!0,side:Me,vertexShader:`
      uniform float uDissolve;
      uniform float uTime;

      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec2 vUv;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vUv = uv;
        vLocalPos = position;

        // Subtle upward ash/crystal expansion as the husk disintegrates
        vec3 displaced = position + normal * (uDissolve * 0.14);
        displaced.y += uDissolve * uDissolve * 0.28;

        vec4 wp = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = safeNormalize3(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uNoiseTex;
      uniform float uDissolve;
      uniform float uTime;
      uniform vec3 uBodyColor;
      uniform vec3 uHotRimColor;
      uniform vec3 uOuterEmberColor;
      uniform float uNoiseScale;
      uniform float uEdgeWidth;

      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec2 vUv;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      // Triplanar + procedural 3D noise blend so ANY geometry dissolves cleanly without UV seams
      float sampleDissolveField(vec3 p) {
        vec3 scaled = p * uNoiseScale + vec3(0.0, -uTime * 0.35, 0.0);
        float nXY = texture2D(uNoiseTex, scaled.xy * 0.5 + 0.5).r;
        float nYZ = texture2D(uNoiseTex, scaled.yz * 0.5 + 0.5).g;
        float nXZ = texture2D(uNoiseTex, scaled.xz * 0.5 + 0.5).b;
        float baseNoise = (nXY + nYZ + nXZ) * 0.3333;
        // Bottom-to-top sweep bias so husks disintegrate naturally from water upward
        float heightBias = clamp((vLocalPos.y + 0.8) * 0.22, 0.0, 0.28);
        return clamp(baseNoise * 0.84 + heightBias * 0.16, 0.0, 1.0);
      }

      void main() {
        float threshold = clamp(uDissolve * 1.16 - 0.04, 0.0, 1.15);
        float field = sampleDissolveField(vLocalPos);
        float diff = field - threshold;

        if (diff < 0.0) {
          discard;
        }

        vec3 N = safeNormalize3(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = safeNormalize3(cameraPosition - vWorldPos);
        float fresnel = pow(max(1.0 - abs(dot(N, V)), 0.0001), 2.4);

        // Two-stage blazing elemental burn/frost/plasma edge band
        float safeEdge = max(uEdgeWidth, 0.005);
        float innerHot = 1.0 - smoothstep(0.0, safeEdge * 0.42, diff);
        float outerEmber = 1.0 - smoothstep(safeEdge * 0.25, safeEdge, diff);

        vec3 baseShade = uBodyColor * (0.65 + 0.35 * max(N.y, 0.0)) + uOuterEmberColor * fresnel * 0.55;
        vec3 col = mix(baseShade, uOuterEmberColor * 1.9, outerEmber);
        col = mix(col, uHotRimColor * 2.6, innerHot);

        float alpha = clamp(1.0 - smoothstep(0.92, 1.0, uDissolve) * 0.5, 0.0, 1.0);
        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(8.5)), alpha);
      }
    `}),uniforms:o}}function Ir(t=44,e=12){const o=(t+1)*e,a=new Float32Array(o*3),i=new Float32Array(o*3),r=new Float32Array(o*2),n=[];let c=0,l=0;for(let s=0;s<=t;s++){const p=s/t,m=p*Math.PI*2,v=Math.cos(m),w=Math.sin(m),d=.78+.22*Math.sin(m*7)+.14*Math.cos(m*13+.7);for(let f=0;f<e;f++){const x=f/(e-1),y=.28+Math.pow(x,.78)*.68*(.88+.12*d),b=x*(.92+.28*d*x);a[c]=v*y,a[c+1]=b,a[c+2]=w*y,i[c]=v*.86,i[c+1]=.5,i[c+2]=w*.86,c+=3,r[l]=p,r[l+1]=x,l+=2}}for(let s=0;s<t;s++)for(let p=0;p<e-1;p++){const m=s*e+p,v=(s+1)*e+p,w=(s+1)*e+p+1,d=s*e+p+1;n.push(m,v,d,v,w,d)}const h=new kt;return h.setAttribute("position",new dt(a,3)),h.setAttribute("normal",new dt(i,3)),h.setAttribute("uv",new dt(r,2)),h.setIndex(n),h}function Tr(){const t=[{tiltRad:.04,azimRad:.2,radius:.2,shaftH:1.05,tipH:.52,offsetR:0},{tiltRad:.46,azimRad:0,radius:.14,shaftH:.76,tipH:.38,offsetR:.18},{tiltRad:.54,azimRad:1.08,radius:.125,shaftH:.66,tipH:.34,offsetR:.2},{tiltRad:.44,azimRad:2.14,radius:.145,shaftH:.8,tipH:.4,offsetR:.17},{tiltRad:.58,azimRad:3.18,radius:.12,shaftH:.62,tipH:.32,offsetR:.21},{tiltRad:.48,azimRad:4.22,radius:.135,shaftH:.74,tipH:.36,offsetR:.19},{tiltRad:.52,azimRad:5.28,radius:.125,shaftH:.68,tipH:.35,offsetR:.2}],e=[],o=[],a=6,i=new Wo,r=new oi,n=new R,c=new R,l=new R,h=new R,s=new R,p=(v,w,d,f,x,y,b,S,P)=>{e.push(v.x,v.y,v.z,w.x,w.y,w.z,d.x,d.y,d.z),o.push(f,x,y,b,S,P)};for(let v=0;v<t.length;v++){const w=t[v];r.set(Math.sin(w.azimRad)*w.tiltRad,w.azimRad*.35,-Math.cos(w.azimRad)*w.tiltRad),i.setFromEuler(r),s.set(Math.cos(w.azimRad)*w.offsetR,-.04,Math.sin(w.azimRad)*w.offsetR);const d=w.shaftH+w.tipH;for(let f=0;f<a;f++){const x=f/a*Math.PI*2,y=(f+1)/a*Math.PI*2,b=w.radius*1.08,S=w.radius*.9;n.set(Math.cos(x)*b,0,Math.sin(x)*b).applyQuaternion(i).add(s),c.set(Math.cos(y)*b,0,Math.sin(y)*b).applyQuaternion(i).add(s),l.set(Math.cos(y)*S,w.shaftH,Math.sin(y)*S).applyQuaternion(i).add(s),h.set(Math.cos(x)*S,w.shaftH,Math.sin(x)*S).applyQuaternion(i).add(s);const P=w.shaftH/d,k=f/a,A=(f+1)/a;p(n,c,l,k,0,A,0,A,P),p(n,l,h,k,0,A,P,k,P),n.set(0,d,0).applyQuaternion(i).add(s),p(h,l,n,k,P,A,P,(k+A)*.5,1)}}const m=new kt;return m.setAttribute("position",new Pt(e,3)),m.setAttribute("uv",new Pt(o,2)),m.computeVertexNormals(),m}function Gr(t=44,e=14){const o=(t+1)*e,a=new Float32Array(o*3),i=new Float32Array(o*3),r=new Float32Array(o*2),n=[];let c=0,l=0;for(let s=0;s<=t;s++){const p=s/t,m=p*Math.PI*2;for(let v=0;v<e;v++){const w=v/(e-1),d=m+w*1.45,f=Math.cos(d),x=Math.sin(d),y=.36+.56*Math.pow(Math.abs(w-.34)*1.48,1.35),b=w*1.55;a[c]=f*y,a[c+1]=b,a[c+2]=x*y,i[c]=f,i[c+1]=.18,i[c+2]=x,c+=3,r[l]=p,r[l+1]=w,l+=2}}for(let s=0;s<t;s++)for(let p=0;p<e-1;p++){const m=s*e+p,v=(s+1)*e+p,w=(s+1)*e+p+1,d=s*e+p+1;n.push(m,v,d,v,w,d)}const h=new kt;return h.setAttribute("position",new dt(a,3)),h.setAttribute("normal",new dt(i,3)),h.setAttribute("uv",new dt(r,2)),h.setIndex(n),h}function Fr(){const t={uTime:{value:0},uProgress:{value:0},uMode:{value:0},uPrimaryColor:{value:new $("#7dd3fc")},uSecondaryColor:{value:new $("#f0f9ff")}};return{material:new Ze({uniforms:t,transparent:!0,depthWrite:!1,side:Me,blending:Jt,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDirW = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uMode;
      uniform vec3 uPrimaryColor;
      uniform vec3 uSecondaryColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;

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

      float fbm3(vec2 p) {
        float v = 0.0;
        float a = 0.54;
        for (int i = 0; i < 3; i++) {
          v += a * vnoise2(p);
          p = p * 2.05 + vec2(13.1, 27.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.0);
        float p = clamp(uProgress, 0.0, 1.0);

        if (uMode < 0.5) {
          // MODE 0: 3D WATER SPLASH CROWN (Frothy sea-foam geyser & droplet crown, zero flat bullseye!)
          float ang = vUv.x * 6.2831853;
          vec2 ringC = vec2(cos(ang), sin(ang));
          float sprayNoise = fbm3(ringC * 6.0 + vec2(vUv.y * 5.5, -uTime * 3.6 - p * 2.2));
          float fineDrops = vnoise2(ringC * 16.0 + vec2(vUv.y * 12.0, -p * 4.5));
          float crownHeight = 0.38 + 0.62 * clamp(sprayNoise * 0.72 + fineDrops * 0.35, 0.0, 1.0);

          float topErode = 1.0 - smoothstep(crownHeight - 0.18 - p * 0.25, crownHeight + 0.02, vUv.y);
          float baseSkirt = smoothstep(0.0, 0.14, vUv.y);
          float dropletBreak = smoothstep(0.24 + p * 0.38, 0.72 + p * 0.22, sprayNoise * 0.65 + fineDrops * 0.45 + (1.0 - vUv.y) * 0.32);
          float life = smoothstep(0.0, 0.08, p) * pow(1.0 - p, 1.25);

          float alpha = clamp(baseSkirt * topErode * dropletBreak * life * 0.86, 0.0, 0.86);
          if (alpha < 0.015) discard;

          vec3 deepWater = vec3(0.05, 0.36, 0.58);
          vec3 seaFoam = vec3(0.92, 0.98, 1.00);
          vec3 col = mix(deepWater, seaFoam, smoothstep(0.18, 0.72, vUv.y + sprayNoise * 0.35));
          col = mix(col, clamp(uPrimaryColor * 1.25, vec3(0.2), vec3(1.48)), fresnel * 0.32);
          gl_FragColor = vec4(col, alpha);
        } else if (uMode < 1.5) {
          // MODE 1: 3D JAGGED CRYO ICE-SPIRE CLUSTER (Faceted glacial diamond-quartz Fresnel & shatter!)
          float grow = smoothstep(0.0, 0.16, p);
          if (vUv.y > grow * 1.06) discard;

          float crystalGrain = fbm3(vLocalPos.xy * 4.5 + vLocalPos.yz * 4.5);
          if (p > 0.52) {
            float shatterT = (p - 0.52) / 0.48;
            if (crystalGrain + (1.0 - vUv.y) * 0.25 < shatterT * 1.18) discard;
          }

          vec3 sunDir = normalize(vec3(0.45, 0.82, 0.35));
          vec3 H = normalize(sunDir + V);
          float facetSpec = pow(max(abs(dot(N, H)), 0.0), 22.0);
          float facetDiff = 0.45 + 0.55 * abs(dot(N, sunDir));

          vec3 deepSapphire = vec3(0.04, 0.34, 0.68);
          vec3 glacialCyan = uPrimaryColor;
          vec3 diamondFrost = vec3(0.94, 0.99, 1.05);

          vec3 col = mix(deepSapphire, glacialCyan * 1.22, facetDiff * 0.65 + crystalGrain * 0.35);
          col = mix(col, diamondFrost * 1.38, clamp(fresnel * 0.78 + facetSpec * 0.95 + smoothstep(0.72, 1.0, vUv.y) * 0.45, 0.0, 1.0));

          float fadeOut = 1.0 - smoothstep(0.68, 1.0, p);
          float alpha = clamp((0.76 + fresnel * 0.22) * fadeOut, 0.0, 0.94);
          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.58)), alpha);
        } else {
          // MODE 2: 3D HELICAL ELEMENTAL VORTEX PLUME (Thermal Shock / Plasma Detonation / Gravity Collapse!)
          float ang = vUv.x * 6.2831853;
          float helix = 0.5 + 0.5 * sin(ang * 4.0 - vUv.y * 11.0 - uTime * 10.0);
          float turb = fbm3(vec2(vUv.x * 8.0 + vUv.y * 2.5, vUv.y * 5.0 - uTime * 4.2));
          float stream = smoothstep(0.28, 0.86, helix * 0.58 + turb * 0.56);

          float softRim = pow(ndotv, 1.35);
          float vEnv = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.64, 1.0, vUv.y));
          float life = smoothstep(0.0, 0.09, p) * pow(1.0 - p, 1.25);

          float alpha = clamp(stream * softRim * vEnv * life * 0.92, 0.0, 0.88);
          if (alpha < 0.015) discard;

          vec3 col = mix(uSecondaryColor, uPrimaryColor * 1.38, stream);
          col = mix(col, vec3(1.0, 0.97, 0.92), pow(stream * softRim, 2.4) * 0.58);
          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.58)), alpha);
        }
      }
    `}),uniforms:t}}class Gl{group=new E;slots=[];splashCrownGeo;cryoSpireGeo;vortexPlumeGeo;writeCursor=0;activeCount=0;peakActive=0;unregisterTelemetry;constructor(e=28){const o=Math.max(8,Math.floor(e));this.splashCrownGeo=Ir(44,12),this.cryoSpireGeo=Tr(),this.vortexPlumeGeo=Gr(44,14);for(let a=0;a<o;a++){const{material:i,uniforms:r}=Fr(),n=new u(this.splashCrownGeo,i);n.visible=!1,n.frustumCulled=!1,n.renderOrder=7,this.group.add(n),this.slots.push({mesh:n,uniforms:r,kind:"WATER_SPLASH_CROWN",active:!1,ageSec:0,durationSec:.48,baseScale:1,spinSpeed:0})}this.unregisterTelemetry=cn({name:"vfx_sculpted_3d_bursts",getStats:()=>({name:"vfx_sculpted_3d_bursts",activeCount:this.activeCount,freeCount:this.slots.length-this.activeCount,capacity:this.slots.length,peakActive:this.peakActive,expansionCount:0})})}spawnDeathDissolve(e){}spawn3dBurst(e){let o=this.slots[this.writeCursor];for(let r=0;r<this.slots.length;r++){const n=this.slots[(this.writeCursor+r)%this.slots.length];if(!n.active){o=n,this.writeCursor=(this.writeCursor+r+1)%this.slots.length;break}}o.active?this.writeCursor=(this.writeCursor+1)%this.slots.length:(this.activeCount++,this.activeCount>this.peakActive&&(this.peakActive=this.activeCount));const a=e.kind;o.kind=a,o.active=!0,o.ageSec=0,o.baseScale=e.scale??1;const i=o.mesh.material;a==="WATER_SPLASH_CROWN"?(o.mesh.geometry=this.splashCrownGeo,i.blending=Jt,o.uniforms.uMode.value=0,o.uniforms.uPrimaryColor.value.set(e.accentHex??"#7dd3fc"),o.uniforms.uSecondaryColor.value.set("#f0f9ff"),o.durationSec=e.durationSec??.42,o.spinSpeed=(this.writeCursor%2===0?1:-1)*1.4):a==="CRYO_SPIRE_CLUSTER"?(o.mesh.geometry=this.cryoSpireGeo,i.blending=Jt,o.uniforms.uMode.value=1,o.uniforms.uPrimaryColor.value.set(e.accentHex??"#38bdf8"),o.uniforms.uSecondaryColor.value.set("#e0f2fe"),o.durationSec=e.durationSec??.64,o.spinSpeed=0):a==="THERMAL_STEAM_PLUME"?(o.mesh.geometry=this.vortexPlumeGeo,i.blending=et,o.uniforms.uMode.value=2,o.uniforms.uPrimaryColor.value.set("#fb923c"),o.uniforms.uSecondaryColor.value.set("#38bdf8"),o.durationSec=e.durationSec??.56,o.spinSpeed=4.2):a==="PLASMA_ARCANE_PILLAR"?(o.mesh.geometry=this.vortexPlumeGeo,i.blending=et,o.uniforms.uMode.value=2,o.uniforms.uPrimaryColor.value.set("#c084fc"),o.uniforms.uSecondaryColor.value.set("#10b981"),o.durationSec=e.durationSec??.58,o.spinSpeed=-4.6):(o.mesh.geometry=this.vortexPlumeGeo,i.blending=Jt,o.uniforms.uMode.value=2,o.uniforms.uPrimaryColor.value.set("#c084fc"),o.uniforms.uSecondaryColor.value.set("#1e0b36"),o.durationSec=e.durationSec??.6,o.spinSpeed=6.2),o.mesh.position.set(e.x,e.y??.16,e.z),o.mesh.rotation.set(0,this.writeCursor*2.39996%(Math.PI*2),0),o.mesh.scale.setScalar(o.baseScale*.65),o.mesh.visible=!0,o.uniforms.uProgress.value=.01}update(e,o){const a=so(e);if(this.activeCount===0||a<=0)return;let i=0;for(let r=0;r<this.slots.length;r++){const n=this.slots[r];if(!n.active)continue;if(n.ageSec+=a,n.ageSec>=n.durationSec){n.active=!1,n.mesh.visible=!1;continue}const c=n.ageSec/n.durationSec;if(n.uniforms.uProgress.value=c,n.uniforms.uTime.value=o,n.spinSpeed!==0&&(n.mesh.rotation.y+=n.spinSpeed*a),n.kind==="WATER_SPLASH_CROWN"){const l=1-Math.pow(1-c,2.6),h=n.baseScale*(.55+l*.85),s=n.baseScale*(.45+Math.sin(Math.min(1,c*1.25)*Math.PI)*1.15);n.mesh.scale.set(h,Math.max(.25,s),h)}else if(n.kind==="CRYO_SPIRE_CLUSTER"){const l=Math.min(1,c/.16),h=1-Math.pow(1-l,3),s=n.baseScale*(.45+.65*h);n.mesh.scale.set(s,s*(.55+.55*h),s)}else if(n.kind==="VOID_COLLAPSE_FUNNEL"){const l=1.28-c*.82;n.mesh.scale.set(n.baseScale*l,n.baseScale*(.75+Math.sin(c*Math.PI)*.65),n.baseScale*l)}else{const l=1-Math.pow(1-c,2.4),h=n.baseScale*(.52+l*.72),s=n.baseScale*(.65+l*.88);n.mesh.scale.set(h,s,h)}i++}this.activeCount=i}clearAll(){for(let e=0;e<this.slots.length;e++)this.slots[e].active=!1,this.slots[e].mesh.visible=!1;this.activeCount=0}getWarmupMaterial(){return this.slots[0].mesh.material}dispose(){this.unregisterTelemetry();for(const e of this.slots)e.mesh.material.dispose();this.slots.length=0,this.splashCrownGeo.dispose(),this.cryoSpireGeo.dispose(),this.vortexPlumeGeo.dispose()}}function kr(t="#38bdf8",e="#fde047",o=14){const a={uTime:{value:0},uShieldColor:{value:new $(t)},uRippleColor:{value:new $(e)},uOpacity:{value:0},uImpactDir:{value:new R(1,.2,0).normalize()},uImpactPhase:{value:2},uImpactStrength:{value:0},uHexDensity:{value:o}};return{material:new Ze({uniforms:a,transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      uniform vec3 uImpactDir;
      uniform float uImpactPhase;
      uniform float uImpactStrength;

      varying vec3 vLocalDir;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vec3 unitDir = safeNormalize3(position);
        vLocalDir = unitDir;

        // Subtle elastic inward/outward dome deflection right under the impact ripple front
        float angDist = acos(clamp(dot(unitDir, safeNormalize3(uImpactDir)), -1.0, 1.0));
        float waveFront = uImpactPhase * 2.4;
        float ringDiff = (angDist - waveFront) * 5.5;
        float ringMask = exp(-ringDiff * ringDiff) * uImpactStrength * (1.0 - clamp(uImpactPhase, 0.0, 1.0));
        vec3 displaced = position + normal * (ringMask * 0.09);

        vec4 wp = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = safeNormalize3(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uShieldColor;
      uniform vec3 uRippleColor;
      uniform float uOpacity;
      uniform vec3 uImpactDir;
      uniform float uImpactPhase;
      uniform float uImpactStrength;
      uniform float uHexDensity;

      varying vec3 vLocalDir;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      // Crisp 2D hexagonal honeycomb border distance in [0..1]
      float hexGridEdge(vec2 p) {
        const vec2 s = vec2(1.0, 1.7320508);
        vec4 hC = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
        vec4 h = vec4(p - hC.xy * s, p - (hC.zw + 0.5) * s);
        vec2 nearest = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? h.xy : h.zw;
        nearest = abs(nearest);
        float hexDist = max(dot(nearest, s * 0.5), nearest.x);
        return 1.0 - smoothstep(0.41, 0.495, hexDist);
      }

      void main() {
        if (uOpacity <= 0.002 && uImpactStrength <= 0.002) {
          discard;
        }

        vec3 d = safeNormalize3(vLocalDir);
        vec3 N = safeNormalize3(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = safeNormalize3(cameraPosition - vWorldPos);

        // Seam-free triplanar hex lattice projection across the spherical shield dome
        vec3 blendW = pow(max(abs(d), vec3(0.0001)), vec3(4.0));
        blendW /= max(blendW.x + blendW.y + blendW.z, 0.0001);

        float hXY = hexGridEdge(d.xy * uHexDensity);
        float hYZ = hexGridEdge(d.yz * uHexDensity);
        float hXZ = hexGridEdge(d.xz * uHexDensity);
        float hexWire = 1.0 - (hXY * blendW.z + hYZ * blendW.x + hXZ * blendW.y);

        float fresnel = pow(max(1.0 - abs(dot(N, V)), 0.0001), 2.5);
        float scanBand = 0.5 + 0.5 * sin(d.y * 14.0 - uTime * 3.4);
        float baseField = fresnel * 0.72 + hexWire * (0.28 + 0.36 * fresnel) + scanBand * hexWire * 0.14;

        // Concentric spherical impact ripple propagating from uImpactDir
        float angDist = acos(clamp(dot(d, safeNormalize3(uImpactDir)), -1.0, 1.0));
        float front = uImpactPhase * 2.55;
        float pDiff = (angDist - front) * 6.5;
        float eDiff = (angDist - max(0.0, front - 0.36)) * 8.0;
        float primaryRing = exp(-pDiff * pDiff);
        float echoRing = exp(-eDiff * eDiff) * 0.55;
        float originFlash = exp(-angDist * 5.2) * (1.0 - smoothstep(0.0, 0.25, uImpactPhase));
        float rippleFade = 1.0 - smoothstep(0.68, 1.0, uImpactPhase);
        float ripple = (primaryRing + echoRing + originFlash) * uImpactStrength * rippleFade;

        // Waterline base fade so lower hemisphere blends softly into sea spray
        float lowerFade = smoothstep(-0.35, 0.05, d.y);

        vec3 rgb = uShieldColor * (baseField * 1.45) + uRippleColor * (ripple * (1.35 + hexWire * 1.25));
        float alpha = clamp((baseField * uOpacity + ripple * 0.88) * lowerFade, 0.0, 0.96);

        gl_FragColor = vec4(clamp(rgb, vec3(0.0), vec3(8.5)), alpha);
      }
    `}),uniforms:a}}class Fl{mesh;uniforms;geometry;constructor(e=2.78,o="#38bdf8"){this.geometry=new Ea(e,3);const{material:a,uniforms:i}=kr(o);this.uniforms=i,this.mesh=new u(this.geometry,a),this.mesh.renderOrder=5}triggerShieldRipple(e,o=1){e.lengthSq()>1e-6?this.uniforms.uImpactDir.value.copy(e).normalize():this.uniforms.uImpactDir.value.set(1,.25,0).normalize(),this.uniforms.uImpactPhase.value=0,this.uniforms.uImpactStrength.value=Math.max(.2,Math.min(1.8,o))}setShieldState(e,o){this.uniforms.uOpacity.value=Math.max(0,Math.min(1,e)),o&&this.uniforms.uShieldColor.value.set(o),this.mesh.visible=this.uniforms.uOpacity.value>.002||this.uniforms.uImpactStrength.value>.002}update(e,o){const a=so(e);this.uniforms.uTime.value=o,this.uniforms.uImpactPhase.value<1.05&&(this.uniforms.uImpactPhase.value+=a*1.85,this.uniforms.uImpactPhase.value>=1.05&&(this.uniforms.uImpactStrength.value=0)),this.mesh.visible=this.uniforms.uOpacity.value>.002||this.uniforms.uImpactStrength.value>.002}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}const Er={SOLAR_SUPERNOVA:{innerHex:"#fef08a",outerHex:"#f59e0b"},BOSS_ROAR:{innerHex:"#fda4af",outerHex:"#e11d48"},CRYO_SHATTER:{innerHex:"#e0f2fe",outerHex:"#06b6d4"},DAWNBREAKER:{innerHex:"#ffffff",outerHex:"#e879f9"},PARRY_DEFLECT:{innerHex:"#fef9c3",outerHex:"#38bdf8"}};function Wr(){const t={uProgress:{value:0},uInnerColor:{value:new $("#fef08a")},uOuterColor:{value:new $("#f59e0b")},uTime:{value:0}};return{material:new Ze({uniforms:t,transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      #ifdef USE_INSTANCING
      attribute float aShockProgress;
      attribute vec3 aInnerColor;
      attribute vec3 aOuterColor;
      #endif
      uniform float uProgress;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;

      varying vec2 vLocalXZ;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying float vProgress;
      varying vec3 vInnerCol;
      varying vec3 vOuterCol;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        vLocalXZ = position.xz;
        #ifdef USE_INSTANCING
        vProgress = aShockProgress;
        vInnerCol = aInnerColor;
        vOuterCol = aOuterColor;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        mat3 instMat3 = mat3(instanceMatrix);
        vNormalV = safeNormalize3(normalMatrix * (instMat3 * normal));
        #else
        vProgress = uProgress;
        vInnerCol = uInnerColor;
        vOuterCol = uOuterColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = safeNormalize3(normalMatrix * normal);
        #endif
        vViewDir = safeNormalize3(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;

      varying vec2 vLocalXZ;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying float vProgress;
      varying vec3 vInnerCol;
      varying vec3 vOuterCol;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        float rSq = dot(vLocalXZ, vLocalXZ);
        float r = sqrt(max(rSq, 0.00001));
        float ang = rSq > 1e-8 ? atan(vLocalXZ.y, vLocalXZ.x) : 0.0;

        // Torus shell refractive Fresnel caustics + chromatic shockwave dispersion
        float ndotv = clamp(abs(dot(safeNormalize3(vNormalV), safeNormalize3(vViewDir))), 0.0, 1.0);
        float rimGlass = pow(max(1.0 - ndotv, 0.0001), 2.45);
        float heatWave = 0.82 + 0.18 * sin(ang * 12.0 + r * 18.0 - uTime * 22.0);

        // Chromatic RGB split across leading and trailing edges of the torus shockwave
        float rBand = smoothstep(0.76, 0.98, r) * (1.0 - smoothstep(0.98, 1.08, r));
        float bBand = smoothstep(0.68, 0.92, r) * (1.0 - smoothstep(0.92, 1.03, r));
        vec3 dispersion = vec3(rBand * 0.35, (rBand + bBand) * 0.16, bBand * 0.42);

        float lifeFade = (1.0 - smoothstep(0.28, 1.0, vProgress)) * smoothstep(0.0, 0.06, vProgress);
        vec3 col = (mix(vOuterCol, vInnerCol, rimGlass) * 1.32 + dispersion * 1.05) * heatWave;
        float alpha = clamp((rimGlass * 0.62 + 0.04) * lifeFade, 0.0, 0.56);

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(2.4)), alpha);
      }
    `}),uniforms:t}}const va=new $,zs=new R,Us=new Wo,Ys=new R,Vs=new Ee;class kl{group=new E;unitTorusGeo;material;uniforms;instancedMesh;progressAttr;innerColorAttr;outerColorAttr;slots=[];writeCursor=0;activeCount=0;peakActive=0;unregisterTelemetry;constructor(e=14){const o=Math.max(4,Math.floor(e));this.unitTorusGeo=new fe(.96,.032,12,64),this.unitTorusGeo.rotateX(Math.PI/2),this.unitTorusGeo.scale(1,.42,1),this.progressAttr=new Et(new Float32Array(o),1),this.progressAttr.setUsage(Oe),this.innerColorAttr=new Et(new Float32Array(o*3),3),this.innerColorAttr.setUsage(Oe),this.outerColorAttr=new Et(new Float32Array(o*3),3),this.outerColorAttr.setUsage(Oe),this.unitTorusGeo.setAttribute("aShockProgress",this.progressAttr),this.unitTorusGeo.setAttribute("aInnerColor",this.innerColorAttr),this.unitTorusGeo.setAttribute("aOuterColor",this.outerColorAttr);const{material:a,uniforms:i}=Wr();this.material=a,this.uniforms=i,this.instancedMesh=new nt(this.unitTorusGeo,this.material,o),this.instancedMesh.instanceMatrix.setUsage(Oe),this.instancedMesh.frustumCulled=!1,this.instancedMesh.renderOrder=6,this.instancedMesh.count=0,this.instancedMesh.visible=!1,this.group.add(this.instancedMesh);for(let r=0;r<o;r++)this.slots.push({active:!1,x:0,y:.34,z:0,ageSec:0,durationSec:.65,startRadius:.6,maxRadius:12,innerR:1,innerG:.94,innerB:.54,outerR:.96,outerG:.62,outerB:.04});this.unregisterTelemetry=cn({name:"vfx_shockwave_rings",getStats:()=>({name:"vfx_shockwave_rings",activeCount:this.activeCount,freeCount:this.slots.length-this.activeCount,capacity:this.slots.length,peakActive:this.peakActive,expansionCount:0})})}spawnShockwave(e){const o=this.slots[this.writeCursor];this.writeCursor=(this.writeCursor+1)%this.slots.length,o.active||(this.activeCount++,this.activeCount>this.peakActive&&(this.peakActive=this.activeCount));const a=e.style??"SOLAR_SUPERNOVA",i=Er[a];o.active=!0,o.x=e.x,o.y=e.y??.34,o.z=e.z,o.ageSec=0,o.durationSec=e.durationSec??.68,o.startRadius=e.startRadius??.65,o.maxRadius=e.maxRadius??13.5,va.set(i.innerHex),o.innerR=va.r,o.innerG=va.g,o.innerB=va.b,va.set(i.outerHex),o.outerR=va.r,o.outerG=va.g,o.outerB=va.b}update(e,o){const a=so(e);if(this.activeCount===0||a<=0)return;this.uniforms.uTime.value=o,Us.identity();let i=0;for(let r=0;r<this.slots.length;r++){const n=this.slots[r];if(!n.active)continue;if(n.ageSec+=a,n.ageSec>=n.durationSec){n.active=!1;continue}const c=n.ageSec/n.durationSec,l=1-Math.pow(1-c,3),h=n.startRadius+(n.maxRadius-n.startRadius)*l;zs.set(n.x,n.y,n.z),Ys.set(h,1+(1-c)*.45,h),Vs.compose(zs,Us,Ys),this.instancedMesh.setMatrixAt(i,Vs),this.progressAttr.setX(i,c),this.innerColorAttr.setXYZ(i,n.innerR,n.innerG,n.innerB),this.outerColorAttr.setXYZ(i,n.outerR,n.outerG,n.outerB),i++}this.activeCount=i,this.instancedMesh.count=i,this.instancedMesh.visible=i>0,i>0&&(this.instancedMesh.instanceMatrix.needsUpdate=!0,this.progressAttr.needsUpdate=!0,this.innerColorAttr.needsUpdate=!0,this.outerColorAttr.needsUpdate=!0)}clearAll(){for(let e=0;e<this.slots.length;e++)this.slots[e].active=!1;this.activeCount=0,this.instancedMesh.count=0,this.instancedMesh.visible=!1}getWarmupMaterial(){return this.material}dispose(){this.unregisterTelemetry(),this.instancedMesh.dispose(),this.material.dispose(),this.slots.length=0,this.unitTorusGeo.dispose()}}const us={SOLAR_CLASSIC:"#ea580c",STARLIGHT_NEBULA:"#7c3aed",DRAGON_PLASMA:"#fde047",AURORA_RIBBON:"#c084fc",ASTRAL_RUNES:"#38bdf8",ECLIPSE_VORTEX:"#9333ea"};function ro(t){const e=Zn.indexOf(t);return e>=0?e:0}function Go(t,e){const o=sa[t]??sa.SOLAR_CLASSIC,a=ro(o.id);g.colA.set(o.coreColorHex);const i=o.shaderStyle.darkCoreInvertRatio>.5,r=i?.08:g.colA.r*2.45+.45,n=i?.04:g.colA.g*2.45+.45,c=i?.14:g.colA.b*2.45+.45;let l=o.haloColorHex;return e&&t==="SOLAR_CLASSIC"?l=e:e&&(g.colB.set(o.haloColorHex),g.colC.set(e),g.colB.lerp(g.colC,.42),l=`#${g.colB.getHexString()}`),{id:o.id,profileIndex:a,config:o,coreHdrRgb:[r,n,c],haloHex:l,secondaryHex:us[o.id],waterWakeHex:o.waterWakeHex,wakeWidthMultiplier:o.shaderStyle.wakeWidthMultiplier,impactBurstHex:o.impactBurstHex,impactBurstShape:o.impactBurstShape}}function qs(t,e,o){const a=sa[e]??sa.SOLAR_CLASSIC;t.uProfileIndex.value=ro(a.id),t.uSpiralFrequency.value=a.shaderStyle.spiralFrequency,t.uPulseSpeed.value=a.shaderStyle.pulseSpeed,t.uRibbonWaveAmp.value=a.shaderStyle.ribbonWaveAmplitude,t.uRuneNodeScale.value=a.shaderStyle.runeNodeScale,t.uDarkCoreInvert.value=a.shaderStyle.darkCoreInvertRatio,t.uColor.value.set(a.haloColorHex),t.uSecondaryColor.value.set(us[a.id])}function El(t="SOLAR_CLASSIC"){const e=sa[t]??sa.SOLAR_CLASSIC,o={uTime:{value:0},uColor:{value:new $(e.haloColorHex)},uSecondaryColor:{value:new $(us[e.id])},uOpacityScale:{value:1},uProfileIndex:{value:ro(e.id)},uSpiralFrequency:{value:e.shaderStyle.spiralFrequency},uPulseSpeed:{value:e.shaderStyle.pulseSpeed},uRibbonWaveAmp:{value:e.shaderStyle.ribbonWaveAmplitude},uRuneNodeScale:{value:e.shaderStyle.runeNodeScale},uDarkCoreInvert:{value:e.shaderStyle.darkCoreInvertRatio}};return{material:new Ze({uniforms:o,transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      uniform float uTime;
      uniform float uRibbonWaveAmp;
      uniform float uPulseSpeed;

      varying vec2 vUv;
      varying float vRadialAngle;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        vUv = uv;
        vRadialAngle = dot(position.xz, position.xz) > 1e-8 ? atan(position.z, position.x) : 0.0;

        vec3 p = position;
        // Subtle silk/plasma undulation along beam midpoint while keeping endpoints pinned!
        float pinMask = sin(clamp(uv.y, 0.0, 1.0) * 3.14159265);
        float ribbonSway = sin(uv.y * 16.0 - uTime * uPulseSpeed * 2.4) * uRibbonWaveAmp * 0.28 * pinMask;
        p.x += ribbonSway;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vNormalV = safeNormalize3(normalMatrix * normal);
        vViewDir = safeNormalize3(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uSecondaryColor;
      uniform float uOpacityScale;
      uniform float uProfileIndex;
      uniform float uSpiralFrequency;
      uniform float uPulseSpeed;
      uniform float uRuneNodeScale;
      uniform float uDarkCoreInvert;

      varying vec2 vUv;
      varying float vRadialAngle;
      varying vec3 vNormalV;
      varying vec3 vViewDir;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      void main() {
        float ndotv = clamp(abs(dot(safeNormalize3(vNormalV), safeNormalize3(vViewDir))), 0.0, 1.0);
        // Smooth view-space cylindrical volume attenuation (zero polygon facets!)
        float outerEnvelope = pow(max(ndotv, 0.0001), 1.45);
        float innerCoreMask = pow(max(ndotv, 0.0001), 4.2);

        float scroll = vUv.y * 20.0 - uTime * (uPulseSpeed * 3.2);
        float pattern = 1.0;
        vec3 tint = uColor;

        if (uProfileIndex < 0.5) {
          // 0: SOLAR_CLASSIC — high-energy living golden plasma with traveling photon packets & dual counter-helix!
          float energyPacket = pow(max(0.5 + 0.5 * sin(vUv.y * 13.0 - uTime * (uPulseSpeed * 4.6)), 0.0001), 4.0);
          float microSurge = 0.82 + 0.18 * sin(scroll * 1.45);
          float helixA = 0.5 + 0.5 * sin(vRadialAngle * 2.0 + vUv.y * 18.0 - uTime * (uPulseSpeed * 5.2));
          float helixB = 0.5 + 0.5 * sin(-vRadialAngle * 2.0 + vUv.y * 14.0 - uTime * (uPulseSpeed * 3.9));
          float ribbonGlow = pow(max(helixA, helixB), 2.2) * 0.42;
          pattern = microSurge * (0.86 + ribbonGlow + energyPacket * 0.58);
          tint = mix(uColor, uSecondaryColor, clamp(innerCoreMask * 0.52 + energyPacket * 0.35, 0.0, 1.0));
        } else if (uProfileIndex < 1.5) {
          // 1: STARLIGHT_NEBULA — cosmic indigo-cyan mist + embedded twinkling stars
          float nebWave = 0.5 + 0.5 * sin(vRadialAngle * 3.0 + scroll * 0.85);
          vec2 starCell = floor(vec2(vRadialAngle * 2.5, vUv.y * 36.0 - uTime * 2.5));
          vec2 starFrac = fract(vec2(vRadialAngle * 2.5, vUv.y * 36.0 - uTime * 2.5)) - 0.5;
          float rnd = hash12(starCell);
          float starSpark = step(0.82, rnd) * exp(-dot(starFrac, starFrac) * 28.0) * (0.6 + 0.4 * sin(uTime * 9.0 + rnd * 31.0));
          pattern = 0.72 + 0.35 * nebWave + starSpark * 1.85;
          tint = mix(uColor, uSecondaryColor, nebWave) + vec3(starSpark * 1.2);
        } else if (uProfileIndex < 2.5) {
          // 2: DRAGON_PLASMA — double counter-rotating ruby-gold fire spiral
          float strandA = pow(max(0.5 + 0.5 * sin(vRadialAngle * 2.0 + vUv.y * uSpiralFrequency * 4.0 - uTime * 14.0), 0.0001), 2.2);
          float strandB = pow(max(0.5 + 0.5 * sin(-vRadialAngle * 2.0 + vUv.y * uSpiralFrequency * 3.2 - uTime * 11.0), 0.0001), 2.2);
          pattern = 0.55 + 0.85 * max(strandA, strandB);
          tint = mix(uColor, uSecondaryColor, strandA);
        } else if (uProfileIndex < 3.5) {
          // 3: AURORA_RIBBON — Boreal silk curtain striations shifting emerald <-> violet
          float curtain = 0.5 + 0.5 * sin(vUv.y * 14.0 - uTime * 3.8 + sin(vRadialAngle * 2.0) * 1.6);
          float rays = 0.68 + 0.32 * sin(vRadialAngle * 6.0 + vUv.y * 32.0 - uTime * 7.5);
          pattern = (0.75 + 0.45 * curtain) * rays;
          tint = mix(uColor, uSecondaryColor, curtain);
        } else if (uProfileIndex < 4.5) {
          // 4: ASTRAL_RUNES — rotating Astraea glyph rings along refraction intervals
          float runeRing = abs(fract(vUv.y * 9.0 - uTime * 1.6) - 0.5);
          float glyphBand = (1.0 - smoothstep(0.04, 0.13, runeRing)) * (0.55 + 0.45 * step(0.0, sin(vRadialAngle * 4.0 + uTime * 5.0)));
          pattern = 0.76 + glyphBand * uRuneNodeScale * 1.35;
          tint = mix(uColor, uSecondaryColor, glyphBand);
        } else {
          // 5: ECLIPSE_VORTEX — dark-singularity inverted center + blazing crimson-violet corona
          float vortex = 0.5 + 0.5 * sin(vRadialAngle * 3.0 - vUv.y * uSpiralFrequency * 3.5 + uTime * 16.0);
          float coronaRim = smoothstep(0.15, 0.65, ndotv) * (1.0 - innerCoreMask * uDarkCoreInvert);
          pattern = (0.68 + 0.62 * vortex) * (0.35 + 1.15 * coronaRim);
          tint = mix(uSecondaryColor, uColor, vortex);
        }

        float endFade = smoothstep(0.0, 0.04, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
        vec3 hotHighlight = mix(vec3(1.0, 0.98, 0.94), vec3(0.12, 0.04, 0.18), uDarkCoreInvert);
        vec3 hdrCol = mix(tint, hotHighlight, innerCoreMask * 0.52) * 1.72 * pattern;
        float alpha = (outerEnvelope * 0.72 + innerCoreMask * (0.38 * (1.0 - uDarkCoreInvert * 0.75))) * endFade * uOpacityScale;

        gl_FragColor = vec4(clamp(hdrCol, vec3(0.0), vec3(2.85)), clamp(alpha, 0.0, 1.0));
      }
    `}),uniforms:o}}function Wl(t="SOLAR_CLASSIC"){const e=sa[t]??sa.SOLAR_CLASSIC;return new Ze({uniforms:{uTime:{value:0},uWakeColor:{value:new $(e.waterWakeHex)},uOpacity:{value:.44}},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uWakeColor;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        float crossFade = 1.0 - abs(vUv.x * 2.0 - 1.0);
        crossFade = pow(max(clamp(crossFade, 0.0, 1.0), 0.0001), 1.8);
        float lengthFade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));

        // Dual-frequency boiling water-surface specular breakup + golden steam shimmer
        float rippleA = 0.58 + 0.42 * sin(vUv.y * 36.0 - uTime * 9.8 + sin(vUv.x * 11.0) * 1.5);
        float rippleB = 0.65 + 0.35 * sin(vUv.y * 62.0 - uTime * 15.2 - cos(vUv.x * 16.0) * 1.2);
        float hotPacket = pow(max(0.5 + 0.5 * sin(vUv.y * 12.0 - uTime * 7.5), 0.0001), 3.0) * 0.45;
        float combined = rippleA * rippleB + hotPacket;
        vec3 col = mix(uWakeColor * 1.65, vec3(1.4, 1.32, 1.12), hotPacket * 0.65) * combined;
        float alpha = clamp(crossFade * lengthFade * uOpacity * (0.78 + 0.45 * combined), 0.0, 1.0);
        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(8.5)), alpha);
      }
    `})}const Br=g.UP_AXIS,Gt=Math.max(192,$n.MAX_TOTAL_RAYS*4),Xs=.02,Ra=.12,Lr=.14,aa=new R,da=new R,La=new R,Pa=new R,go=new Wo,Xe=new $,Zs=new $;function Oa(t,e=!1){switch(t){case"SHARD_RAY":return e?"#fde047":"#cffafe";case"VOID_MINNOW_SWARM":return e?"#fda4af":"#e9d5ff";case"OBSIDIAN_CRAB":return e?"#fb923c":"#fde68a";case"PHANTOM_NAUTILUS":return e?"#fef3c7":"#fb923c";case"ABYSSAL_SIPHON":return e?"#bef264":"#fef08a";case"TIDE_SIREN":return e?"#5eead4":"#fef08a";case"PRISM_JELLYFISH":return e?"#fde047":"#f5d0fe";case"GLACIAL_NARWHAL":return e?"#fb923c":"#bae6fd";case"VOLTAIC_EEL":return e?"#99f6e4":"#5eead4";case"BARNACLE_DREADNOUGHT":return e?"#fda4af":"#cbd5e1";case"ECLIPSE_LEVIATHAN":return e?"#fde047":"#f5d0fe";case"ARCH_SIREN_BOSS":return e?"#38bdf8":"#fef08a";case"SOLAR_ARCHON_BOSS":return e?"#fde047":"#fef9c3"}}function Fo(t,e={}){const o=!!e.unifiedMultiRole;o&&(t.vertexColors=!0,t.color.setRGB(1,1,1));const a={uRimColor:{value:new $(e.rimColorHex??"#fef08a")},uSubRimColor:{value:new $(e.subRimColorHex??e.rimColorHex??"#fde047")},uCoreGlowColor:{value:new $(e.coreGlowHex??"#38bdf8")},uRimPower:{value:e.rimPower??2.75},uRimIntensity:{value:e.rimIntensity??.72},uHitFlash:{value:0},uDetailScale:{value:e.detailScale??1},uDetailStrength:{value:e.detailStrength??1},uReadabilityFloor:{value:e.readabilityFloor??1},uWetnessBoost:{value:e.wetnessBoost??1},uSubsurfaceStrength:{value:e.subsurfaceStrength??.42},uStatusHeat:{value:0},uStatusFrost:{value:0},uStatusShock:{value:0},uStatusTime:{value:0}},i=t.customProgramCacheKey.bind(t);t.customProgramCacheKey=()=>`${i()}|agy_enemy_readability_${o?"unified3role_v41":"v41"}`;const r=t.onBeforeCompile.bind(t);return t.onBeforeCompile=(n,c)=>{r(n,c),n.uniforms.uRimColor=a.uRimColor,n.uniforms.uSubRimColor=a.uSubRimColor,n.uniforms.uCoreGlowColor=a.uCoreGlowColor,n.uniforms.uRimPower=a.uRimPower,n.uniforms.uRimIntensity=a.uRimIntensity,n.uniforms.uHitFlash=a.uHitFlash,n.uniforms.uDetailScale=a.uDetailScale,n.uniforms.uDetailStrength=a.uDetailStrength,n.uniforms.uReadabilityFloor=a.uReadabilityFloor,n.uniforms.uWetnessBoost=a.uWetnessBoost,n.uniforms.uSubsurfaceStrength=a.uSubsurfaceStrength,n.uniforms.uStatusHeat=a.uStatusHeat,n.uniforms.uStatusFrost=a.uStatusFrost,n.uniforms.uStatusShock=a.uStatusShock,n.uniforms.uStatusTime=a.uStatusTime,n.vertexShader=n.vertexShader.replace("#include <common>",`
      #include <common>
      ${o?`attribute float aPartRole;
varying float vAgyPartRole;`:""}
      varying vec3 vAgyLocalPos;
      varying vec3 vAgyWorldNormal;
      varying float vAgyWorldY;
      `),n.vertexShader=n.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      {
        ${o?"vAgyPartRole = aPartRole;":""}
        vAgyLocalPos = transformed;
        vec4 agyLocalPos4 = vec4(transformed, 1.0);
        vec3 agyInstNormal = objectNormal;
        #ifdef USE_INSTANCING
          agyLocalPos4 = instanceMatrix * agyLocalPos4;
          agyInstNormal = mat3(instanceMatrix) * agyInstNormal;
        #endif
        vec4 agyWp = modelMatrix * agyLocalPos4;
        vAgyWorldY = agyWp.y;
        vec3 agyWN = mat3(modelMatrix) * agyInstNormal;
        float agyWNLenSq = dot(agyWN, agyWN);
        vAgyWorldNormal = agyWNLenSq > 1e-8 ? agyWN * inversesqrt(agyWNLenSq) : vec3(0.0, 1.0, 0.0);
      }
      `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uRimColor;
      uniform vec3 uSubRimColor;
      uniform vec3 uCoreGlowColor;
      uniform float uRimPower;
      uniform float uRimIntensity;
      uniform float uHitFlash;
      uniform float uDetailScale;
      uniform float uDetailStrength;
      uniform float uReadabilityFloor;
      uniform float uWetnessBoost;
      uniform float uSubsurfaceStrength;
      uniform float uStatusHeat;
      uniform float uStatusFrost;
      uniform float uStatusShock;
      uniform float uStatusTime;
      ${o?"varying float vAgyPartRole;":""}
      varying vec3 vAgyLocalPos;
      varying vec3 vAgyWorldNormal;
      varying float vAgyWorldY;
      `),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      {
        float agyPartRole = ${o?"vAgyPartRole":"0.0"};
        if (agyPartRole > 1.5) {
          // Role 2.0 = live bioluminescent coreMat (uCoreGlowColor); Role 3.0 = baked HDR vertex glow (boss runes/gap pylons)
          vec3 unlitHdr = clamp(agyPartRole > 2.5 ? diffuseColor.rgb : uCoreGlowColor, vec3(0.0), vec3(1.45));
          float flashCore = clamp(uHitFlash, 0.0, 1.0);
          if (flashCore > 0.001) {
            unlitHdr = mix(unlitHdr, vec3(1.42, 1.34, 1.12), flashCore * 0.25);
          }
          outgoingLight = unlitHdr;
        } else {
          bool isSubRole = agyPartRole > 0.5;
          vec3 activeRimColor = isSubRole ? uSubRimColor : uRimColor;
          float activeDetailScale = isSubRole ? (uDetailScale * 1.42) : uDetailScale;
          float activeSssStrength = isSubRole ? 0.82 : uSubsurfaceStrength;

          float agyVLenSq = dot(vViewPosition, vViewPosition);
          vec3 agyV = agyVLenSq > 1e-8 ? vViewPosition * inversesqrt(agyVLenSq) : vec3(0.0, 0.0, 1.0);
          float agyNLenSq = dot(normal, normal);
          vec3 agyN = agyNLenSq > 1e-8 ? normal * inversesqrt(agyNLenSq) : vec3(0.0, 1.0, 0.0);
          float agyWNLenSq = dot(vAgyWorldNormal, vAgyWorldNormal);
          vec3 agyWN = agyWNLenSq > 1e-8 ? vAgyWorldNormal * inversesqrt(agyWNLenSq) : vec3(0.0, 1.0, 0.0);

          // 1. Procedural Chitin/Scale Micro-Ridge & Seam/Cavity Contrast (Anti-Blur Part Separation)
          vec3 pDet = vAgyLocalPos * (12.0 * activeDetailScale);
          float plateWaveA = sin(pDet.x + cos(pDet.z * 0.82) * 1.25);
          float plateWaveB = sin(pDet.y * 1.18 - pDet.x * 0.55 + sin(pDet.z * 1.05) * 0.85);
          float seamGroove = (1.0 - smoothstep(0.0, 0.25, abs(plateWaveA + 0.35 * plateWaveB))) * uDetailStrength;
          float ridgeCrest = smoothstep(0.54, 0.92, plateWaveA * 0.64 + plateWaveB * 0.36) * uDetailStrength;
          float nmapDelta = clamp(dot(agyN, geometryNormal), 0.0, 1.0);
          float nmapCrease = (1.0 - smoothstep(0.82, 0.995, nmapDelta)) * 0.55 * uDetailStrength;
          float microDetailMul = clamp(
            1.0 - (seamGroove * 0.28 + nmapCrease * 0.22) + ridgeCrest * 0.22,
            0.58,
            1.26
          );

          // 2. Guaranteed Night Studio Key-Light + Hemisphere Floor (>= 0.62 * baseAlbedo!)
          float hemiMix = clamp(agyWN.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 studioHemi = mix(vec3(0.025, 0.062, 0.14), vec3(0.78, 0.91, 1.0), hemiMix);
          vec3 studioKeyDir = normalize(vec3(0.28, 0.86, 0.42));
          float studioNdl = clamp(dot(agyWN, studioKeyDir), 0.0, 1.0);
          float backFillNdl = clamp(dot(agyWN, normalize(vec3(-0.45, 0.52, -0.72))), 0.0, 1.0);
          vec3 studioLightFactor =
            studioHemi * 0.50 +
            vec3(1.0, 0.96, 0.88) * (0.36 + 0.56 * studioNdl) +
            vec3(0.55, 0.78, 0.96) * (0.16 * backFillNdl);
          studioLightFactor = max(studioLightFactor, vec3(0.62));
          vec3 studioLitFloor = diffuseColor.rgb * studioLightFactor * uReadabilityFloor;
          outgoingLight = max(outgoingLight, studioLitFloor);

          // 3. Top-Down Vertical Value Gradient: lower waterline belly x0.68 -> upper dorsal crown (N.y > 0) x1.32
          float dorsalNormal01 = smoothstep(-0.42, 0.72, agyWN.y);
          float worldHeight01 = smoothstep(0.08, 0.96, vAgyWorldY);
          float verticalGrad01 = clamp(dorsalNormal01 * 0.62 + worldHeight01 * 0.38, 0.0, 1.0);
          float verticalValueMul = mix(0.68, 1.32, verticalGrad01);

          outgoingLight *= verticalValueMul * microDetailMul;
          outgoingLight += diffuseColor.rgb * (ridgeCrest * studioNdl * 0.18 * uReadabilityFloor);

          // 3b. Pseudo-Subsurface Scattering (SSS) through bioluminescent membranes, fins & dorsal crests
          float agyNdotV = clamp(dot(agyN, agyV), 0.0, 1.0);
          float backScatter = pow(clamp(dot(-agyWN, studioKeyDir) * 0.5 + 0.5, 0.0, 1.0), 2.1);
          float sssMask = backScatter * (0.35 + 0.65 * (1.0 - agyNdotV)) * activeSssStrength;
          vec3 sssTint = mix(diffuseColor.rgb, activeRimColor, 0.45);
          outgoingLight += sssTint * (sssMask * 0.28);

          // 3c. Sea-Wet Waterline Specular Sheen (vAgyWorldY in 0.0 .. 0.48)
          float waterlineMask = (1.0 - smoothstep(0.05, 0.50, vAgyWorldY)) * clamp(uWetnessBoost, 0.0, 1.5);
          float wetFresnel = pow(clamp(1.0 - agyNdotV, 0.0, 1.0), 3.1);
          outgoingLight = mix(outgoingLight, outgoingLight * 0.84 + vec3(0.36, 0.76, 0.98) * (0.28 + 0.52 * wetFresnel), waterlineMask * 0.52);

          // 4. Dark Outer Silhouette Contour + Focused Inner Rim (prevents adjacent creatures from visually merging!)
          float silhouetteEdgeDark = mix(0.36, 1.0, smoothstep(0.03, 0.24, agyNdotV));
          outgoingLight *= silhouetteEdgeDark;
          float innerRimBand = smoothstep(0.04, 0.20, agyNdotV);
          float agyRim = pow(clamp(1.0 - agyNdotV, 0.0, 1.0), max(uRimPower, 0.5)) * uRimIntensity * innerRimBand;
          outgoingLight += activeRimColor * (agyRim * 0.40);

          // 4b. PoE 2 / Diablo IV Live Elemental Surface Status Shaders (Charred Magma Fissures / Glacial Frost Crust / Dual-Freq Arc Veins)
          float heatAmt = clamp(uStatusHeat, 0.0, 1.0);
          if (heatAmt > 0.01) {
            // Diablo IV contrast: char carapace plates toward dark obsidian while molten fissures pulse bright amber-gold!
            float charMask = smoothstep(0.18, 0.72, 1.0 - seamGroove);
            outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.46, 0.36, 0.34), charMask * heatAmt * 0.48);
            float pulse = 0.84 + 0.16 * sin(uStatusTime * 11.0 + pDet.x * 2.2 + pDet.z * 1.9);
            float magmaCrack = clamp(seamGroove * 1.45 + nmapCrease * 0.82, 0.0, 1.0);
            vec3 magmaCol = mix(vec3(1.05, 0.26, 0.03), vec3(1.42, 0.78, 0.16), smoothstep(0.45, 0.92, magmaCrack));
            outgoingLight += magmaCol * (magmaCrack * heatAmt * 0.62 * pulse);
          }
          float frostAmt = clamp(uStatusFrost, 0.0, 1.0);
          if (frostAmt > 0.01) {
            // PoE 2 crystalline glacial crust along chitin ridges + razor-sharp cold ice rim!
            float frostRim = pow(1.0 - agyNdotV, 2.05);
            float iceCrystal = smoothstep(0.42, 0.92, ridgeCrest * 0.95 + frostRim * 0.62);
            vec3 frostCol = mix(vec3(0.48, 0.86, 1.05), vec3(0.92, 0.99, 1.12), frostRim * 0.7);
            outgoingLight = mix(outgoingLight, frostCol, iceCrystal * frostAmt * 0.48);
          }
          float shockAmt = clamp(uStatusShock, 0.0, 1.0);
          if (shockAmt > 0.01) {
            float arcWaveA = sin(pDet.x * 2.1 + sin(pDet.z * 2.5 - uStatusTime * 18.0) * 1.7 + uStatusTime * 23.0);
            float arcWaveB = cos(pDet.z * 2.4 - sin(pDet.x * 2.0 + uStatusTime * 15.0) * 1.5 - uStatusTime * 19.0);
            float arcBolt = max(smoothstep(0.91, 0.994, abs(arcWaveA)), smoothstep(0.93, 0.996, abs(arcWaveB)));
            vec3 arcCol = mix(vec3(0.26, 0.98, 1.12), vec3(0.86, 0.48, 1.15), smoothstep(0.0, 1.0, abs(arcWaveB)));
            outgoingLight += arcCol * (arcBolt * shockAmt * 0.64);
          }

          // Soft highlight shoulder capped strictly <= 1.12 (< 1.16 Selective Bloom!) so armor & chitin seams
          // stay razor-sharp with rich 3-tone color instead of blooming into flat white neon!
          outgoingLight = outgoingLight / (vec3(1.0) + max(vec3(0.0), outgoingLight - vec3(0.84)) * 0.88);
          outgoingLight = clamp(outgoingLight, vec3(0.0), vec3(1.12));

          // 5. Sub-Bloom Directional Rim & Ridge Hit-Flash (crisp tactile feedback, ZERO HDR whiteout!)
          float flashT = clamp(uHitFlash, 0.0, 1.0);
          if (flashT > 0.001) {
            float flashEdge = clamp(pow(1.0 - agyNdotV, 1.55) * 0.84 + ridgeCrest * 0.52, 0.18, 1.0);
            vec3 flashRgb = vec3(1.08, 1.02, 0.88);
            outgoingLight = mix(outgoingLight, flashRgb, flashT * 0.42 * flashEdge);
          }
        }
      }
      #include <opaque_fragment>
      `)},t.needsUpdate=!0,{material:t,uniforms:a}}let wo=null,yo=null;function Bn(){if(wo&&yo)return{normalMap:wo,roughnessMap:yo};const t=128,e=new Float32Array(t*t),o=new Uint8Array(t*t*4),a=new Uint8Array(t*t*4),i=(c,l,h)=>{const s=Math.sin(c*127.1+l*311.7+h*74.7)*43758.5453;return s-Math.floor(s)},r=6;for(let c=0;c<t;c++){const l=c/t;for(let h=0;h<t;h++){const s=h/t,p=s*r,m=l*r,v=Math.floor(p),w=Math.floor(m);let d=9,f=9;for(let A=-1;A<=1;A++)for(let C=-1;C<=1;C++){const O=(v+C+r)%r,G=(w+A+r)%r,U=v+C+.18+.64*i(O,G,1),W=w+A+.18+.64*i(O,G,2),L=Math.hypot(p-U,m-W);L<d?(f=d,d=L):L<f&&(f=L)}const x=Math.min(1,(f-d)*3.4),y=Math.pow(x,.55),b=.5+.5*Math.sin((s*18+Math.sin(l*Math.PI*4)*.45)*Math.PI*2)*Math.cos(l*Math.PI*14),S=y*.74+b*.26;e[c*t+h]=S;const P=Math.round(Math.max(48,Math.min(215,(.76-y*.5+(1-b)*.08)*255))),k=(c*t+h)*4;a[k]=P,a[k+1]=P,a[k+2]=P,a[k+3]=255}}for(let c=0;c<t;c++){const l=(c-1+t)%t,h=(c+1)%t;for(let s=0;s<t;s++){const p=(s-1+t)%t,m=(s+1)%t,v=(e[c*t+m]-e[c*t+p])*2.85,w=(e[h*t+s]-e[l*t+s])*2.85,d=1/Math.hypot(v,w,1),f=(c*t+s)*4;o[f]=Math.round((-v*d*.5+.5)*255),o[f+1]=Math.round((-w*d*.5+.5)*255),o[f+2]=Math.round((d*.5+.5)*255),o[f+3]=255}}const n=c=>{const l=new Dt(c,t,t,Kt);return l.wrapS=na,l.wrapT=na,l.repeat.set(2,2),l.magFilter=oo,l.minFilter=ao,l.generateMipmaps=!0,l.colorSpace=to,l.needsUpdate=!0,l};return wo=n(o),yo=n(a),{normalMap:wo,roughnessMap:yo}}function as(){return Bn().normalMap}function js(){return Bn().roughnessMap}function Nt(t){return t.computeVertexNormals(),t.userData.sharedCachedGeometry=!0,t}function St(t,e){const o=new ba(t),a=e.tubularSegments??20,i=e.radialSegments??10,r=e.ovalAspectB??1,n=e.midBulge??1,c=e.ridgeAmp??0,l=e.ridgeCount??0,h=[],s=[],p=[],m=[];for(let U=0;U<=a;U++){const W=U/a;h.push(o.getPointAt(W)),s.push(o.getTangentAt(W).normalize())}const v=Math.abs(s[0].y)>.92?new R(0,0,1):new R(0,1,0),w=new R().crossVectors(s[0],v).normalize(),d=new R().crossVectors(w,s[0]).normalize();p.push(d),m.push(w);const f=new Wo;for(let U=1;U<=a;U++){f.setFromUnitVectors(s[U-1],s[U]);const W=p[U-1].clone().applyQuaternion(f);W.addScaledVector(s[U],-W.dot(s[U])).normalize();const L=new R().crossVectors(s[U],W).normalize();p.push(W),m.push(L)}const x=[],y=[],b=[],S=i+1;for(let U=0;U<=a;U++){const W=U/a,L=e.radiusStart+(e.radiusEnd-e.radiusStart)*W,q=1+(n-1)*Math.sin(W*Math.PI),j=l>0?1+c*Math.sin(W*Math.PI*l):1,_=(U===0?.35:1)*(U===a?Math.max(.18,e.radiusEnd>.02?.55:.12):1),I=Math.max(.004,L*q*j*_),Y=Math.max(.004,I*r),V=h[U],T=p[U],X=m[U];for(let K=0;K<=i;K++){const Z=K/i,H=Z*Math.PI*2,N=Math.cos(H),B=Math.sin(H);x.push(V.x+T.x*N*I+X.x*B*Y,V.y+T.y*N*I+X.y*B*Y,V.z+T.z*N*I+X.z*B*Y),y.push(W,Z)}}for(let U=0;U<a;U++)for(let W=0;W<i;W++){const L=U*S+W,q=(U+1)*S+W,j=(U+1)*S+(W+1),_=U*S+(W+1);b.push(L,q,_,q,j,_)}const P=x.length/3,k=h[0].clone().addScaledVector(s[0],-e.radiusStart*.45);x.push(k.x,k.y,k.z),y.push(0,.5);for(let U=0;U<i;U++)b.push(P,U+1,U);const A=x.length/3,C=h[a].clone().addScaledVector(s[a],e.radiusEnd*.55+.015);x.push(C.x,C.y,C.z),y.push(1,.5);const O=a*S;for(let U=0;U<i;U++)b.push(A,O+U,O+U+1);const G=new kt;return G.setAttribute("position",new Pt(x,3)),G.setAttribute("uv",new Pt(y,2)),G.setIndex(b),Nt(G)}function pt(t,e={}){const a=new fn(t.map(([m,v])=>new F(Math.max(0,m),v))).getPoints(e.latheSamples??20);a[0].x=Math.max(0,t[0][0]),a[a.length-1].x=Math.max(0,t[t.length-1][0]);const i=new wt(a,e.radialSegments??24),r=i.attributes.position,n=e.lobeCount??0,c=e.lobeAmp??0,l=e.scaleX??1,h=e.scaleY??1,s=e.scaleZ??1,p=new R;for(let m=0;m<r.count;m++){let v=r.getX(m),w=r.getY(m),d=r.getZ(m);if(n>0&&(Math.abs(v)>1e-4||Math.abs(d)>1e-4)){const f=Math.atan2(d,v),x=1+c*Math.cos(f*n);v*=x,d*=x}v*=l,w*=h,d*=s,e.deform?(e.deform(v,w,d,p),r.setXYZ(m,p.x,p.y,p.z)):r.setXYZ(m,v,w,d)}return Nt(i)}function Tt(t,e){const o=new ia;t(o);const a=e.bevelThickness??.025,i=e.bevelSize??.022,r=new ra(o,{depth:e.depth,bevelEnabled:!0,bevelSegments:2,steps:1,bevelThickness:a,bevelSize:i,curveSegments:e.curveSegments??10});if(r.translate(0,0,-e.depth*.5),e.deform){const n=r.attributes.position,c=new R;for(let l=0;l<n.count;l++)e.deform(n.getX(l),n.getY(l),n.getZ(l),c),n.setXYZ(l,c.x,c.y,c.z)}return Nt(r)}function Or(){const a=[],i=[],r=[];for(let s=0;s<=54;s++){const p=s/54,m=p*Math.PI*2.75-Math.PI*.62,v=.055+.52*Math.pow(p,1.42),w=.032+.3*Math.pow(p,1.35),d=1+.085*Math.sin(p*Math.PI*28),f=Math.cos(m),x=Math.sin(m),y=-.06+f*v,b=.52+x*v;for(let S=0;S<=18;S++){const P=S/18,k=P*Math.PI*2,A=Math.cos(k),C=Math.sin(k),O=1+.16*Math.pow(Math.max(0,A),3),G=w*d*O,U=w*(.86+.06*d),W=y+f*A*G,L=b+x*A*G,q=C*U;a.push(W,L,q),i.push(p,P)}}for(let s=0;s<54;s++)for(let p=0;p<18;p++){const m=s*19+p,v=(s+1)*19+p,w=(s+1)*19+(p+1),d=s*19+(p+1);r.push(m,v,d,v,w,d)}const l=a.length/3;a.push(-.06,.52,0),i.push(0,.5);for(let s=0;s<18;s++)r.push(l,s+1,s);const h=new kt;return h.setAttribute("position",new Pt(a,3)),h.setAttribute("uv",new Pt(i,2)),h.setIndex(r),Nt(h)}let bo=null;function os(){if(bo)return bo;const t=Nt(new Qt(.085,14,10)),e=pt([[0,-.34],[.2,-.22],[.3,0],[.2,.22],[0,.34]],{radialSegments:20,lobeCount:8,lobeAmp:.06}),o=pt([[0,-.58],[.24,-.32],[.38,.02],[.25,.36],[0,.62]],{radialSegments:18,lobeCount:6,lobeAmp:.14}),a=pt([[0,-.22],[.085,-.06],[.065,.1],[0,.26]],{radialSegments:12,lobeCount:5,lobeAmp:.12}),i=Nt(new Ea(1,2)),r=Nt(new fe(.44,.034,10,24)),n=pt([[3.48,.015],[3.12,.05],[2.72,.14],[2.32,.24],[1.98,.16],[1.58,.02],[1.12,-.14],[.68,-.26],[.32,-.34],[0,-.38]],{latheSamples:32,radialSegments:64}),c=pt([[1.56,.04],[1.92,.24],[2.28,.36],[2.68,.24],[3.12,.06]],{latheSamples:14,radialSegments:56}),l=pt([[.54,-.92],[.84,-.52],[1.22,-.14],[1.64,.16],[1.96,.22]],{latheSamples:14,radialSegments:48}),h=new mt(3.3,2.75,16,16);h.rotateX(-Math.PI/2),h.translate(-.32,0,0),Nt(h);const s=pt([[0,-.82],[.14,-.62],[.32,-.28],[.48,.12],[.44,.48],[.24,.72],[0,.82]],{latheSamples:22,radialSegments:24,deform:(M,ie,de,be)=>{const Ve=ie,Mt=M,It=de*1.18,Ca=Math.cos(Ve/.85*1.15)*.14,jt=Mt>=0?Mt*.72+Ca:Mt*.46+Ca*.35;be.set(Ve,jt,It)}}),p=St([new R(0,0,0),new R(.22,.03,.05),new R(.46,.08,-.04)],{radiusStart:.075,radiusEnd:.014,ovalAspectB:.55,tubularSegments:14,radialSegments:10}),m=Tt(M=>{M.moveTo(-.56,-.34),M.bezierCurveTo(-.28,.36,.08,.58,.36,.24),M.quadraticCurveTo(.46,.04,.34,-.36),M.quadraticCurveTo(-.08,-.44,-.56,-.34)},{depth:.075,bevelThickness:.022,bevelSize:.02}),v=St([new R(.12,.04,0),new R(0,0,.06),new R(-.14,-.03,.02)],{radiusStart:.024,radiusEnd:.012,tubularSegments:10,radialSegments:8}),w=Tt(M=>{M.moveTo(.36,0),M.bezierCurveTo(.28,.32,.06,.56,-.18,.68),M.lineTo(-.46,.64),M.bezierCurveTo(-.34,.36,-.32,.14,-.44,0),M.closePath()},{depth:.055,bevelThickness:.022,bevelSize:.02,deform:(M,ie,de,be)=>{const Ve=ie,Mt=Math.sin(Ve/.68*Math.PI)*.075+de;be.set(M,Mt,Ve)}}),d=Tt(M=>{M.moveTo(-.14,0),M.bezierCurveTo(-.22,.24,-.38,.48,-.62,.64),M.quadraticCurveTo(-.68,.56,-.56,.34),M.bezierCurveTo(-.48,.18,-.44,.06,-.44,0),M.closePath()},{depth:.036,bevelThickness:.016,bevelSize:.015,deform:(M,ie,de,be)=>{const Ve=ie,Mt=Math.pow(Math.max(0,Ve/.64),1.4)*.09+de;be.set(M,Mt,Ve)}}),f=St([new R(.3,.03,.02),new R(.12,.08,.34),new R(-.16,.05,.66)],{radiusStart:.032,radiusEnd:.014,tubularSegments:14,radialSegments:8}),x=St([new R(0,0,0),new R(-.34,-.05,.03),new R(-.68,.04,-.03),new R(-1.05,.02,0)],{radiusStart:.085,radiusEnd:.018,ridgeAmp:.14,ridgeCount:12,tubularSegments:22,radialSegments:10}),y=Tt(M=>{M.moveTo(.08,0),M.quadraticCurveTo(-.08,.09,-.28,0),M.quadraticCurveTo(-.08,-.07,.08,0)},{depth:.025,bevelThickness:.012,bevelSize:.012}),b=pt([[0,-.26],[.18,-.15],[.24,0],[.18,.15],[0,.26]],{radialSegments:18,lobeCount:6,lobeAmp:.1}),S=St([new R(.26,-.86,0),new R(0,-.42,.28),new R(-.28,-.05,0),new R(0,.2,-.26),new R(.22,.3,0)],{radiusStart:.032,radiusEnd:.012,tubularSegments:18,radialSegments:8}),P=pt([[0,-.32],[.045,-.22],[.105,-.04],[.125,.12],[.085,.25],[0,.33]],{latheSamples:12,radialSegments:12,deform:(M,ie,de,be)=>{const Ve=ie,Mt=M*1.15+(Ve>.12?-.018:0),It=de*.56;be.set(Ve,Mt,It)}}),k=Tt(M=>{M.moveTo(.09,0),M.quadraticCurveTo(.01,.15,-.14,.18),M.quadraticCurveTo(-.1,.06,-.13,0),M.closePath()},{depth:.016,bevelThickness:.008,bevelSize:.008,curveSegments:6}),A=Tt(M=>{M.moveTo(.03,0),M.quadraticCurveTo(-.08,.13,-.19,.16),M.quadraticCurveTo(-.11,.03,-.1,0),M.quadraticCurveTo(-.11,-.03,-.19,-.16),M.quadraticCurveTo(-.08,-.13,.03,0)},{depth:.014,bevelThickness:.007,bevelSize:.007,curveSegments:6}),C=pt([[.98,-.12],[1.06,.06],[.95,.28],[.74,.5],[.42,.66],[0,.74]],{latheSamples:22,radialSegments:28,lobeCount:10,lobeAmp:.055,scaleX:.96,scaleY:1,scaleZ:1.18}),O=pt([[0,-.44],[.62,-.36],[.94,-.16],[.99,.02]],{radialSegments:24,scaleX:.94,scaleZ:1.15}),G=Tt(M=>{M.moveTo(-.68,-.18),M.bezierCurveTo(-.45,.22,.45,.22,.68,-.18),M.quadraticCurveTo(.32,-.32,0,-.22),M.quadraticCurveTo(-.32,-.32,-.68,-.18)},{depth:.1,bevelThickness:.035,bevelSize:.03,deform:(M,ie,de,be)=>{const Ve=de-M*M*.34;be.set(Ve,ie,M)}}),U=St([new R(-.62,.28,0),new R(-.18,.56,.42),new R(.34,.44,.58),new R(.68,.2,.36)],{radiusStart:.045,radiusEnd:.028,midBulge:1.28,tubularSegments:18,radialSegments:8}),W=pt([[.2,-.18],[.16,.04],[.12,.22],[.15,.3],[.08,.32]],{radialSegments:14,lobeCount:6,lobeAmp:.08}),L=pt([[.36,-.16],[.32,.06],[.26,.2],[.14,.22]],{radialSegments:16,lobeCount:7,lobeAmp:.09}),q=St([new R(0,0,0),new R(.14,.16,.04),new R(.24,.28,.08)],{radiusStart:.052,radiusEnd:.032,tubularSegments:10,radialSegments:8}),j=St([new R(0,0,0),new R(.02,.22,.26),new R(0,.12,.52)],{radiusStart:.095,radiusEnd:.072,midBulge:1.18,ovalAspectB:.72,ridgeAmp:.1,ridgeCount:4,tubularSegments:14,radialSegments:10}),_=St([new R(0,.12,.5),new R(.02,-.18,.72),new R(0,-.58,.78)],{radiusStart:.074,radiusEnd:.016,ovalAspectB:.68,tubularSegments:14,radialSegments:10}),I=St([new R(0,0,0),new R(.24,.06,.16),new R(.5,.08,.04)],{radiusStart:.11,radiusEnd:.14,midBulge:1.15,ovalAspectB:.82,tubularSegments:14,radialSegments:10}),Y=Tt(M=>{M.moveTo(0,-.06),M.bezierCurveTo(.14,.24,.48,.28,.74,.04),M.lineTo(.62,-.05),M.lineTo(.5,.02),M.lineTo(.38,-.05),M.lineTo(.26,.01),M.lineTo(.14,-.06),M.closePath()},{depth:.16,bevelThickness:.036,bevelSize:.028}),V=Tt(M=>{M.moveTo(0,.03),M.lineTo(.2,-.02),M.lineTo(.32,.03),M.lineTo(.45,-.02),M.lineTo(.64,.02),M.bezierCurveTo(.48,-.18,.18,-.18,0,-.06),M.closePath()},{depth:.11,bevelThickness:.024,bevelSize:.02}),T=Or(),X=[];for(let M=10;M<=54;M+=2){const ie=M/54,de=ie*Math.PI*2.75-Math.PI*.62,be=.055+.52*Math.pow(ie,1.42)+(.032+.3*Math.pow(ie,1.35))*1.14;X.push(new R(-.06+Math.cos(de)*be,.52+Math.sin(de)*be,0))}const K=St(X,{radiusStart:.024,radiusEnd:.046,tubularSegments:32,radialSegments:8}),Z=Nt(new fe(1,.088,8,18)),H=Nt(new fe(.34,.042,12,24)),N=pt([[0,-.34],[.28,-.18],[.36,.08],[.24,.3],[0,.42]],{radialSegments:20,deform:(M,ie,de,be)=>{be.set(ie*1.15,M*.62+.08,de*.96)}}),B=St([new R(0,0,0),new R(.18,-.16,.04),new R(-.12,-.38,-.03),new R(-.56,-.48,.02),new R(-.94,-.42,0)],{radiusStart:.058,radiusEnd:.012,ridgeAmp:.12,ridgeCount:10,tubularSegments:20,radialSegments:9}),z=pt([[.64,-.42],[.74,-.26],[.72,-.02],[.6,.26],[.38,.48],[0,.58]],{latheSamples:22,radialSegments:32,lobeCount:8,lobeAmp:.075}),D=St([new R(.04,.56,0),new R(.42,.42,0),new R(.68,.12,0),new R(.75,-.32,0)],{radiusStart:.032,radiusEnd:.042,tubularSegments:16,radialSegments:8}),ae=pt([[.18,-.32],[.22,-.05],[.19,.18],[.28,.34],[.24,.36]],{radialSegments:18}),re=St([new R(0,0,0),new R(-.08,-.26,.05),new R(-.26,-.52,-.04),new R(-.48,-.74,.03)],{radiusStart:.085,radiusEnd:.022,ovalAspectB:.24,tubularSegments:18,radialSegments:10}),Se=St([new R(.02,.52,0),new R(-.08,.18,.08),new R(-.26,-.14,-.14),new R(-.54,-.3,.12),new R(-.88,-.26,-.06),new R(-1.18,-.14,0)],{radiusStart:.22,radiusEnd:.028,midBulge:1.06,ridgeAmp:.05,ridgeCount:14,tubularSegments:28,radialSegments:14}),De=Tt(M=>{M.moveTo(.08,0),M.bezierCurveTo(-.08,.24,-.32,.28,-.48,.16),M.quadraticCurveTo(-.34,.02,-.28,0),M.quadraticCurveTo(-.34,-.02,-.48,-.16),M.bezierCurveTo(-.32,-.28,-.08,-.24,.08,0)},{depth:.022,bevelThickness:.01,bevelSize:.01}),Ge=pt([[.21,-.36],[.16,-.12],[.25,.14],[.21,.3],[.1,.4],[0,.44]],{radialSegments:22,scaleX:.85,scaleZ:1.08}),ft=pt([[0,-.16],[.12,-.06],[.14,.06],[.1,.16],[0,.2]],{radialSegments:18,scaleX:1.08,scaleZ:.94}),Bt=Tt(M=>{M.moveTo(-.34,0),M.quadraticCurveTo(-.42,.22,-.3,.32),M.quadraticCurveTo(-.2,.18,-.16,.38),M.quadraticCurveTo(-.06,.24,0,.46),M.quadraticCurveTo(.06,.24,.16,.38),M.quadraticCurveTo(.2,.18,.3,.32),M.quadraticCurveTo(.42,.22,.34,0),M.quadraticCurveTo(0,-.06,-.34,0)},{depth:.032,bevelThickness:.014,bevelSize:.012,deform:(M,ie,de,be)=>{be.set(de-M*M*.42,ie,M)}}),lt=St([new R(0,0,0),new R(.16,-.12,.16),new R(.36,.02,.12)],{radiusStart:.058,radiusEnd:.034,tubularSegments:14,radialSegments:10}),ht=St([new R(.24,-.06,.04),new R(.32,.16,.26),new R(.16,.44,.32),new R(.04,.62,.18)],{radiusStart:.038,radiusEnd:.016,midBulge:1.15,tubularSegments:18,radialSegments:9}),vt=St([new R(-1.35,-.46,.18),new R(-.88,-.12,-.14),new R(-.42,.56,.06),new R(-.04,1.28,-.04),new R(.32,1.92,0),new R(.58,2.34,0)],{radiusStart:.52,radiusEnd:.36,midBulge:1.24,ridgeAmp:.08,ridgeCount:16,tubularSegments:34,radialSegments:16}),it=pt([[0,-.46],[.36,-.26],[.48,.06],[.32,.32],[0,.48]],{radialSegments:18,lobeCount:6,lobeAmp:.1,scaleX:.72,scaleZ:1.15}),ye=Tt(M=>{M.moveTo(0,.08),M.bezierCurveTo(.28,.24,.72,.18,.98,-.24),M.quadraticCurveTo(.68,-.08,.44,-.06),M.quadraticCurveTo(.18,-.06,0,-.08),M.closePath()},{depth:.075,bevelThickness:.028,bevelSize:.022,deform:(M,ie,de,be)=>{be.set(de+M*.34,ie,M)}}),pe=Tt(M=>{M.moveTo(.14,-.18),M.bezierCurveTo(-.18,.08,-.52,.28,-.78,.44),M.quadraticCurveTo(-.48,.08,-.56,-.08),M.quadraticCurveTo(-.22,-.14,.14,-.18)},{depth:.045,bevelThickness:.018,bevelSize:.016}),Fe=pt([[0,-.56],[.42,-.34],[.46,.04],[.31,.44],[.14,.74],[0,.86]],{radialSegments:20,lobeCount:6,lobeAmp:.08,deform:(M,ie,de,be)=>{const Ve=ie+.18,Mt=M>0?M*.82:M*.32;be.set(Ve,Mt,de*.92)}}),Le=pt([[0,-.34],[.28,-.18],[.3,.14],[.18,.48],[0,.66]],{radialSegments:18,deform:(M,ie,de,be)=>{const Ve=ie+.22,Mt=M<0?M*.68:M*.22;be.set(Ve,Mt,de*.78)}}),J=St([new R(0,0,0),new R(-.28,.28,.26),new R(-.68,.56,.38),new R(-.92,.78,.22)],{radiusStart:.14,radiusEnd:.022,ridgeAmp:.12,ridgeCount:10,tubularSegments:18,radialSegments:10}),xe=St([new R(0,0,0),new R(.04,.12,0),new R(-.02,.24,0)],{radiusStart:.042,radiusEnd:.008,tubularSegments:8,radialSegments:8}),Be=St([new R(.04,.92,0),new R(-.14,.34,.16),new R(-.46,-.18,-.24),new R(-.94,-.44,.22),new R(-1.46,-.34,-.12),new R(-1.88,-.12,0)],{radiusStart:.46,radiusEnd:.055,midBulge:1.12,ridgeAmp:.06,ridgeCount:18,tubularSegments:32,radialSegments:16}),Ne=pt([[.46,-.68],[.34,-.22],[.52,.28],[.42,.64],[.2,.88],[0,.96]],{radialSegments:24,lobeCount:8,lobeAmp:.05,scaleX:.88,scaleZ:1.08}),tt=Tt(M=>{M.moveTo(0,0),M.bezierCurveTo(.24,.32,.28,.84,0,1.24),M.bezierCurveTo(-.28,.84,-.24,.32,0,0)},{depth:.065,bevelThickness:.026,bevelSize:.022,deform:(M,ie,de,be)=>{const Ve=Math.sin(ie/1.24*Math.PI)*.16-M*M*.45;be.set(de+Ve,ie,M)}}),at=Tt(M=>{M.moveTo(-.68,0),M.quadraticCurveTo(-.82,.42,-.56,.66),M.quadraticCurveTo(-.36,.36,-.28,.78),M.quadraticCurveTo(-.12,.48,0,.94),M.quadraticCurveTo(.12,.48,.28,.78),M.quadraticCurveTo(.36,.36,.56,.66),M.quadraticCurveTo(.82,.42,.68,0),M.quadraticCurveTo(0,-.12,-.68,0)},{depth:.055,bevelThickness:.022,bevelSize:.02,deform:(M,ie,de,be)=>{be.set(de-M*M*.28,ie,M)}}),Ie=St([new R(0,0,0),new R(-.22,-.24,.28),new R(-.54,-.06,.56),new R(-.82,.28,.68)],{radiusStart:.085,radiusEnd:.024,midBulge:1.15,tubularSegments:18,radialSegments:10}),he=Tt(M=>{M.moveTo(0,.08),M.bezierCurveTo(.36,.38,.92,.46,1.42,.14),M.quadraticCurveTo(1.04,-.14,.58,-.12),M.quadraticCurveTo(.22,-.1,0,-.08),M.closePath()},{depth:.055,bevelThickness:.022,bevelSize:.018,deform:(M,ie,de,be)=>{be.set(de-M*.24,ie+Math.sin(M/1.42*Math.PI)*.12,M)}}),ee=pt([[0,-.96],[.24,-.58],[.56,-.12],[.72,.28],[.48,.48],[0,.54]],{radialSegments:20,lobeCount:8,lobeAmp:.09}),me=Tt(M=>{M.moveTo(.06,-.68),M.bezierCurveTo(.48,-.52,.66,.08,.54,.74),M.quadraticCurveTo(.32,.96,.08,.84),M.bezierCurveTo(.24,.36,.24,-.24,.06,-.68)},{depth:.36,bevelThickness:.045,bevelSize:.036,deform:(M,ie,de,be)=>{be.set(de+Math.cos(ie/.95*1.1)*.24,ie,M)}}),We=pt([[0,-.32],[.26,-.14],[.32,.14],[.22,.42],[.08,.64],[0,.76]],{radialSegments:18,lobeCount:6,lobeAmp:.12}),Te=Tt(M=>{M.moveTo(0,-.12),M.bezierCurveTo(.28,.36,.88,.82,1.56,.98),M.quadraticCurveTo(1.26,.52,1.38,.36),M.quadraticCurveTo(.96,.26,1.06,.1),M.bezierCurveTo(.64,.04,.28,-.12,0,-.12)},{depth:.06,bevelThickness:.025,bevelSize:.02,deform:(M,ie,de,be)=>{be.set(de-M*.16,ie,M)}}),He=Nt(new fe(.84,.048,12,36)),rt=Nt(new fe(1.12,.052,12,40)),ct=Nt(new fe(1.4,.056,12,44)),ot=Nt(new fe(.74,.048,12,32)),Qe=pt([[0,-.36],[.13,-.22],[.11,.14],[.15,.26],[0,.42]],{radialSegments:14,lobeCount:6,lobeAmp:.1}),st=pt([[0,-.16],[.085,-.04],[.095,0],[.085,.04],[0,.16]],{latheSamples:10,radialSegments:10,scaleX:1,scaleZ:.42}),yt=new mt(4.6,4.6,28,28);yt.rotateX(-Math.PI/2),Nt(yt);const ut=pt([[.68,-.18],[.72,.04],[.64,.28],[.44,.5],[.18,.64],[0,.68]],{latheSamples:18,radialSegments:20,lobeCount:10,lobeAmp:.085}),bt=Nt(new fe(.68,.052,8,20)),Vt=St([new R(0,0,0),new R(-.06,-.32,.05),new R(-.18,-.64,-.04),new R(-.34,-.92,.02)],{radiusStart:.095,radiusEnd:.024,ovalAspectB:.26,tubularSegments:16,radialSegments:8}),ce=St([new R(0,0,0),new R(-.12,-.36,.04),new R(-.28,-.72,-.03)],{radiusStart:.028,radiusEnd:.012,tubularSegments:14,radialSegments:7}),ne=pt([[0,-.96],[.13,-.72],[.3,-.34],[.44,.14],[.4,.54],[.24,.78],[0,.9]],{latheSamples:20,radialSegments:22,deform:(M,ie,de,be)=>{const Ve=ie,Mt=Math.cos(Ve/.96*1.1)*.12,It=(M>=0?M*.92:M*.64)+Mt;be.set(Ve,It,de*.88)}}),se=St([new R(0,0,0),new R(.46,.07,0),new R(.98,.16,0),new R(1.36,.24,0)],{radiusStart:.095,radiusEnd:.012,ridgeAmp:.18,ridgeCount:14,tubularSegments:22,radialSegments:10}),ve=Tt(M=>{M.moveTo(.18,0),M.bezierCurveTo(.08,.28,-.14,.48,-.36,.54),M.quadraticCurveTo(-.42,.42,-.28,.18),M.quadraticCurveTo(-.18,.04,-.16,0),M.closePath()},{depth:.042,bevelThickness:.018,bevelSize:.016,deform:(M,ie,de,be)=>{be.set(M,de-ie*.12,ie)}}),Ce=Tt(M=>{M.moveTo(.12,0),M.bezierCurveTo(-.08,.26,-.26,.44,-.44,.46),M.quadraticCurveTo(-.32,.18,-.24,0),M.quadraticCurveTo(-.32,-.18,-.44,-.46),M.bezierCurveTo(-.26,-.44,-.08,-.26,.12,0)},{depth:.036,bevelThickness:.015,bevelSize:.014,deform:(M,ie,de,be)=>{be.set(M,de,ie)}}),Re=pt([[0,-.26],[.18,-.16],[.23,.06],[.17,.28],[.08,.42],[0,.48]],{latheSamples:14,radialSegments:16,deform:(M,ie,de,be)=>{be.set(ie,M*.88,de*.82)}}),ge=pt([[0,-.26],[.18,-.16],[.22,0],[.18,.16],[0,.26]],{latheSamples:12,radialSegments:14,deform:(M,ie,de,be)=>{be.set(ie,M*1.05,de*.72)}}),je=Tt(M=>{M.moveTo(.2,0),M.lineTo(.08,.22),M.lineTo(-.02,.1),M.lineTo(-.14,.26),M.lineTo(-.22,0),M.closePath()},{depth:.022,bevelThickness:.01,bevelSize:.01,curveSegments:6}),Ye=pt([[.96,-.14],[1.08,.08],[.98,.34],[.76,.58],[.42,.76],[0,.84]],{latheSamples:22,radialSegments:26,lobeCount:8,lobeAmp:.068,scaleX:1.16,scaleY:1,scaleZ:1.02}),Je=pt([[0,-.26],[.24,-.14],[.28,.08],[.2,.28],[.08,.4],[0,.44]],{latheSamples:14,radialSegments:18,deform:(M,ie,de,be)=>{be.set(ie,M*.92-(ie>.22?.05:0),de*.94)}}),ke=Tt(M=>{M.moveTo(.24,0),M.bezierCurveTo(.18,.34,-.04,.68,-.34,.78),M.quadraticCurveTo(-.48,.64,-.34,.32),M.quadraticCurveTo(-.22,.08,-.18,0),M.closePath()},{depth:.068,bevelThickness:.026,bevelSize:.022,deform:(M,ie,de,be)=>{be.set(M,de-ie*.16,ie)}});return bo={eyeSphereGeo:t,pearlCoreGeo:e,flutedHeartCrystalGeo:o,smallCrystalSpireGeo:a,frozenShellGeo:i,eliteCrownTorusGeo:r,maelstromFunnelGeo:n,maelstromCrestRibbonGeo:c,maelstromInnerHelixGeo:l,bowWakePlaneGeo:h,mantaBodyGeo:s,mantaCephalicHornGeo:p,mantaDorsalCrestGeo:m,mantaGillFilamentGeo:v,mantaInnerWingGeo:w,mantaOuterWingGeo:d,mantaWingVeinGeo:f,mantaWhipTailGeo:x,mantaStingerBladeGeo:y,minnowNucleusPodGeo:b,minnowSwirlTendrilGeo:S,minnowBodyGeo:P,minnowDorsalFinGeo:k,minnowCaudalTailGeo:A,crabCarapaceDomeGeo:C,crabLowerApronGeo:O,crabFrontBrowShieldGeo:G,crabMagmaFissureArcGeo:U,crabChimneyVentGeo:W,crabRearCalderaGeo:L,crabEyeStalkGeo:q,crabLegFemurGeo:j,crabLegDactylGeo:_,crabChelipedArmGeo:I,crabUpperPincerGeo:Y,crabLowerPincerJawGeo:V,nautilusShellGeo:T,nautilusKeelSutureGeo:K,nautilusSutureBandGeo:Z,nautilusApertureLipGeo:H,nautilusMantleHoodGeo:N,nautilusTentacleGeo:B,siphonMedusaBellGeo:z,siphonBellCanalGeo:D,siphonMortarFunnelGeo:ae,siphonRibbonTentacleGeo:re,sirenNagaTailGeo:Se,sirenTailFlukeGeo:De,sirenTorsoGeo:Ge,sirenHeadGeo:ft,sirenCoralCrownGeo:Bt,sirenConduitArmGeo:lt,sirenLyreHornGeo:ht,sirenAegisWaterRingGeo:yt,jellyCrystalBellGeo:ut,jellyObsidianRimRingGeo:bt,jellyOralRibbonGeo:Vt,jellyFilamentGeo:ce,narwhalFuselageGeo:ne,narwhalSpiralHornGeo:se,narwhalPectoralFinGeo:ve,narwhalTailFlukeGeo:Ce,eelHeadGeo:Re,eelSegmentGeo:ge,eelSpikyFinGeo:je,dreadnoughtShellGeo:Ye,dreadnoughtBeakHeadGeo:Je,dreadnoughtFlipperGeo:ke,leviathanSpineTubeGeo:vt,leviathanDorsalPlateGeo:it,leviathanScytheRibGeo:ye,leviathanSailFinGeo:pe,leviathanUpperSkullGeo:Fe,leviathanLowerJawGeo:Le,leviathanRamHornGeo:J,leviathanFangGeo:xe,archSirenTailGeo:Be,archSirenTorsoGeo:Ne,archSirenCarapacePetalGeo:tt,archSirenTiaraFanGeo:at,archSirenHydraTendrilGeo:Ie,bossVeilBladeGeo:he,archonKeelSpireGeo:ee,archonCuirassHalfGeo:me,archonHelmGeo:We,archonSeraphWingGeo:Te,archonGyroRingInnerGeo:He,archonGyroRingMidGeo:rt,archonGyroRingOuterGeo:ct,bossCrownHaloGeo:ot,bossGapPylonGeo:Qe,bossRuneInlayGeo:st},bo}function Hr(t,e){const o=Na[t],a=os(),i=new E,r=new E;i.add(r);const{bodyMat:n,subArmorMat:c,coreMat:l}=e,h=[],s={outerGroup:i,bodyRoot:r,weakSpotLocalPos:new R(0,.85,0),weakSpotRadius:.36,ownedShieldGeos:h};if(t==="SHARD_RAY"){const _=new E;_.position.y=.22,r.add(_);const I=new u(a.mantaBodyGeo,n);I.castShadow=!0,_.add(I);for(const B of[-1,1]){const z=new u(a.mantaCephalicHornGeo,c);z.scale.set(1,1,B),z.position.set(.56,.04,B*.24),_.add(z);const D=new u(a.eyeSphereGeo,l);D.scale.set(1.35,.85,.9),D.position.set(.5,.13,B*.29),_.add(D);for(let ae=0;ae<3;ae++){const re=new u(a.mantaGillFilamentGeo,l);re.scale.set(1,1,B),re.position.set(.22-ae*.16,.04,B*(.34-ae*.03)),_.add(re)}}const Y=new u(a.mantaDorsalCrestGeo,c);Y.position.set(.04,.24,0),_.add(Y);for(let B=0;B<3;B++){const z=new u(a.mantaDorsalCrestGeo,c),D=.58-B*.1;z.scale.set(D,D*.72,D*1.45),z.position.set(-.18-B*.18,.16-B*.03,0),_.add(z)}const V=new u(a.pearlCoreGeo,l);V.scale.set(.58,.68,.44),V.position.set(.12,.36,0),_.add(V),s.heartCrystal=V,s.weakSpotLocalPos.set(.08,.78,0),s.weakSpotRadius=.34;const T=B=>{const z=new E;z.position.set(.04,.05,B*.26);const D=new u(a.mantaInnerWingGeo,n);D.scale.set(1,1,B),D.castShadow=!0,z.add(D);const ae=new u(a.mantaWingVeinGeo,l);ae.scale.set(1,1,B),z.add(ae);const re=new E;re.position.set(0,.02,B*.64);const Se=new u(a.mantaOuterWingGeo,c);return Se.scale.set(1,1,B),Se.castShadow=!0,re.add(Se),z.add(re),{inner:z,outer:re}},X=T(-1),K=T(1);s.leftWingPivot=X.inner,s.leftOuterWingPivot=X.outer,s.rightWingPivot=K.inner,s.rightOuterWingPivot=K.outer,_.add(X.inner,K.inner);const Z=new E;Z.position.set(-.68,.02,0);const H=new u(a.mantaWhipTailGeo,c),N=new u(a.mantaStingerBladeGeo,l);return N.position.set(-1.02,.02,0),Z.add(H,N),s.tailPivot=Z,_.add(Z),s}if(t==="VOID_MINNOW_SWARM"){const _=new E;_.position.set(.04,.38,0);const I=new u(a.minnowNucleusPodGeo,l);I.scale.setScalar(.68),_.add(I),r.add(_),s.heartCrystal=_,s.weakSpotLocalPos.set(.04,.38,0),s.weakSpotRadius=.32;const Y=[[.44,.36,0,1.12],[-.2,.39,.42,.96],[-.2,.34,-.42,.96]];s.minnowPivots=[],s.minnowTailPivots=[];for(let V=0;V<Y.length;V++){const[T,X,K,Z]=Y[V],H=new E;H.position.set(T,X,K),H.userData.baseY=X,H.userData.baseZ=K,H.scale.setScalar(Z*1.22);const N=new u(a.minnowBodyGeo,n);N.castShadow=!0;const B=new u(a.minnowDorsalFinGeo,c);B.position.set(.02,.095,0),H.add(N,B);for(const ae of[-1,1]){const re=new u(a.eyeSphereGeo,l);re.scale.setScalar(.46),re.position.set(.21,.032,ae*.056);const Se=new u(a.minnowDorsalFinGeo,c);Se.scale.set(.68,.62,.75),Se.position.set(.06,-.015,ae*.068),Se.rotation.x=ae*1.18,Se.rotation.y=-ae*.32,H.add(re,Se)}const z=new E;z.position.set(-.28,0,0);const D=new u(a.minnowCaudalTailGeo,c);z.add(D),H.add(z),s.minnowPivots.push(H),s.minnowTailPivots.push(z),r.add(H)}return s}if(t==="OBSIDIAN_CRAB"){const _=new E;_.position.y=.22,r.add(_);const I=new u(a.crabCarapaceDomeGeo,n);I.castShadow=!0;const Y=new u(a.crabLowerApronGeo,c);_.add(I,Y);const V=new u(a.crabFrontBrowShieldGeo,c);V.position.set(.92,.16,0),_.add(V);for(const H of[-1,1]){const N=new u(a.crabMagmaFissureArcGeo,l);N.scale.set(1,1,H),N.position.y=.04,_.add(N);const B=new u(a.crabChimneyVentGeo,c);B.position.set(-.26,.56,H*.42),B.rotation.x=H*.26,B.rotation.z=.22,_.add(B);const z=new u(a.crabEyeStalkGeo,c);z.scale.set(1,1,H),z.position.set(.76,.18,H*.28);const D=new u(a.eyeSphereGeo,l);D.scale.setScalar(.92),D.position.set(1,.46,H*.36),_.add(z,D)}const T=new u(a.crabRearCalderaGeo,c);T.rotation.z=Math.PI*.42,T.position.set(-.82,.32,0);const X=new u(a.pearlCoreGeo,l);X.scale.set(1.05,.95,1.15),X.position.set(-.92,.36,0),_.add(T,X),s.heartCrystal=X,s.weakSpotLocalPos.set(-.92,.58,0),s.weakSpotRadius=.4,s.legPivots=[];const K=[.38,-.06,-.5],Z=[.28,0,-.28];for(const H of[-1,1])for(let N=0;N<3;N++){const B=new E;B.position.set(K[N],.22,H*.88),B.rotation.y=-H*Z[N],B.userData.baseRotY=-H*Z[N],B.userData.side=H;const z=new u(a.crabLegFemurGeo,c);z.scale.set(1,1,H);const D=new u(a.crabLegDactylGeo,n);D.scale.set(1,1,H),B.add(z,D),s.legPivots.push(B),r.add(B)}s.clawPivots=[],s.pincerJawPivots=[];for(const H of[-1,1]){const N=new E;N.position.set(.62,.34,H*.68),N.rotation.y=-H*.22;const B=new u(a.crabChelipedArmGeo,c);B.scale.set(1,1,H),N.add(B);const z=new u(a.crabUpperPincerGeo,c);z.position.set(.46,.08,H*.04),z.rotation.x=H*.16,z.castShadow=!0,N.add(z);const D=new E;D.position.set(.48,.04,H*.04);const ae=new u(a.crabLowerPincerJawGeo,c),re=new u(a.eyeSphereGeo,l);re.scale.set(2.4,.36,.45),re.position.set(.36,.01,0),D.add(ae,re),N.add(D),s.clawPivots.push(N),s.pincerJawPivots.push(D),r.add(N)}return s}if(t==="PHANTOM_NAUTILUS"){const _=e.sutureMat??c,I=new E;I.position.y=.08,r.add(I);const Y=new u(a.nautilusShellGeo,n);Y.castShadow=!0;const V=new u(a.nautilusKeelSutureGeo,_);I.add(Y,V);const T=[.28,.4,.52,.64,.76,.88,.96];for(let H=0;H<T.length;H++){const N=T[H],B=N*Math.PI*2.75-Math.PI*.62,z=.055+.52*Math.pow(N,1.42),D=.032+.3*Math.pow(N,1.35),ae=new u(a.nautilusSutureBandGeo,_);ae.position.set(-.06+Math.cos(B)*z,.52+Math.sin(B)*z,0),ae.rotation.order="ZYX",ae.rotation.z=B+Math.PI*.5,ae.rotation.y=Math.PI*.5,ae.scale.set(D*.94,D*1.06,D*1.06),I.add(ae)}const X=new u(a.nautilusApertureLipGeo,c);X.position.set(.32,.42,0),X.rotation.y=Math.PI*.5,X.rotation.x=.28,I.add(X);const K=new u(a.nautilusMantleHoodGeo,c);K.position.set(.38,.62,0),K.rotation.z=-.18,I.add(K);for(const H of[-1,1]){const N=new u(a.eyeSphereGeo,l);N.scale.set(1.25,1.1,.85),N.position.set(.42,.5,H*.25),I.add(N)}const Z=new u(a.pearlCoreGeo,l);Z.scale.setScalar(.84),Z.position.set(.48,.44,0),I.add(Z),s.heartCrystal=Z,s.weakSpotLocalPos.set(.48,.52,0),s.weakSpotRadius=.36,s.tentaclePivots=[];for(let H=0;H<8;H++){const N=H/8*Math.PI*2,B=new E;B.position.set(.28,.34+Math.sin(N)*.16,Math.cos(N)*.2),B.rotation.x=Math.cos(N)*.22,B.userData.baseRotZ=Math.sin(N)*.14;const z=new u(a.nautilusTentacleGeo,H%2===0?l:c),D=new u(a.eyeSphereGeo,l);D.scale.setScalar(.6),D.position.set(-.92,-.42,0),B.add(z,D),s.tentaclePivots.push(B),I.add(B)}return s}if(t==="ABYSSAL_SIPHON"){const _=new E;_.position.set(-.04,.78,0),_.rotation.z=-.18,r.add(_),s.bellGroup=_;const I=new u(a.siphonMedusaBellGeo,n);I.castShadow=!0,_.add(I);for(let K=0;K<8;K++){const Z=new u(a.siphonBellCanalGeo,c);Z.rotation.y=K*Math.PI/4,_.add(Z)}const Y=new u(a.pearlCoreGeo,l);Y.scale.set(.55,.36,.55),Y.position.set(0,.56,0),_.add(Y);const V=new u(a.siphonMortarFunnelGeo,c);V.position.set(.44,.12,0),V.rotation.z=-1.05;const T=new u(a.eliteCrownTorusGeo,l);T.scale.setScalar(.58),T.position.set(.72,.28,0),T.rotation.z=-1.05,_.add(V,T);const X=new u(a.flutedHeartCrystalGeo,l);X.scale.setScalar(.92),X.position.set(-.08,.68,0),r.add(X),s.heartCrystal=X,s.weakSpotLocalPos.set(-.08,.68,0),s.weakSpotRadius=.4,s.tentaclePivots=[];for(let K=0;K<8;K++){const Z=K/8*Math.PI*2,H=new E;H.position.set(-.04+Math.cos(Z)*.48,.42,Math.sin(Z)*.48),H.rotation.y=-Z*.35;const N=new u(a.siphonRibbonTentacleGeo,c),B=new u(a.eyeSphereGeo,l);B.scale.setScalar(.54),B.position.set(-.46,-.72,.02),H.add(N,B),s.tentaclePivots.push(H),r.add(H)}return s}if(t==="TIDE_SIREN"){const _=new E;_.position.set(0,.14,0);const I=new u(a.sirenNagaTailGeo,n);I.castShadow=!0;const Y=new u(a.sirenTailFlukeGeo,c);Y.position.set(-1.14,-.14,0),Y.rotation.x=Math.PI*.5,_.add(I,Y),r.add(_),s.tailPivot=_;const V=new E;V.position.set(.04,.84,0),r.add(V);const T=new u(a.sirenTorsoGeo,n);T.castShadow=!0;const X=new u(a.sirenHeadGeo,n);X.position.set(.03,.52,0);const K=new u(a.sirenCoralCrownGeo,c);K.position.set(.06,.62,0);const Z=new u(a.eyeSphereGeo,l);Z.scale.setScalar(.76),Z.position.set(.11,.78,0),V.add(T,X,K,Z);for(const N of[-1,1]){const B=new u(a.eyeSphereGeo,l);B.scale.setScalar(.48),B.position.set(.16,.54,N*.075),V.add(B);const z=new E;z.position.set(.02,.22,N*.22);const D=new u(a.sirenConduitArmGeo,c);D.scale.set(1,1,N);const ae=new u(a.sirenLyreHornGeo,c);ae.scale.set(1,1,N);const re=new u(a.eyeSphereGeo,l);re.scale.setScalar(.52),re.position.set(.04,.62,N*.18),z.add(D,ae,re),V.add(z),N<0?s.leftWingPivot=z:s.rightWingPivot=z}const H=new u(a.flutedHeartCrystalGeo,l);return H.scale.setScalar(.62),H.position.set(.34,1.04,0),r.add(H),s.heartCrystal=H,s.weakSpotLocalPos.set(.34,1.04,0),s.weakSpotRadius=.35,s}if(t==="PRISM_JELLYFISH"){const _=new E;_.position.set(0,.72,0),r.add(_),s.bellGroup=_;const I=new u(a.jellyCrystalBellGeo,c);I.castShadow=!0,_.add(I);const Y=new u(a.jellyObsidianRimRingGeo,n);Y.rotation.x=Math.PI/2,Y.position.y=-.06,_.add(Y);for(let T=0;T<10;T++){const X=T/10*Math.PI*2,K=new u(a.smallCrystalSpireGeo,T%2===0?n:c);K.scale.set(.75,.92,.75),K.position.set(Math.cos(X)*.7,-.04,Math.sin(X)*.7),K.rotation.z=-Math.cos(X)*.32,K.rotation.x=Math.sin(X)*.32,_.add(K)}const V=new u(a.flutedHeartCrystalGeo,l);V.scale.setScalar(.84),V.position.set(0,.68,0),r.add(V),s.heartCrystal=V,s.weakSpotLocalPos.set(0,.68,0),s.weakSpotRadius=.38,s.tentaclePivots=[];for(let T=0;T<4;T++){const X=T/4*Math.PI*2+.4,K=new E;K.position.set(Math.cos(X)*.18,.58,Math.sin(X)*.18),K.rotation.y=-X;const Z=new u(a.jellyOralRibbonGeo,c);K.add(Z),s.tentaclePivots.push(K),r.add(K)}for(let T=0;T<8;T++){const X=T/8*Math.PI*2,K=new E;K.position.set(Math.cos(X)*.58,.64,Math.sin(X)*.58),K.rotation.y=-X*.3;const Z=new u(a.jellyFilamentGeo,n),H=new u(a.smallCrystalSpireGeo,l);H.scale.setScalar(.56),H.position.set(-.28,-.74,-.03),H.rotation.z=Math.PI,K.add(Z,H),s.tentaclePivots.push(K),r.add(K)}return s}if(t==="GLACIAL_NARWHAL"){const _=new E;_.position.y=.24,r.add(_);const I=new u(a.narwhalFuselageGeo,n);I.castShadow=!0,_.add(I);const Y=new u(a.narwhalSpiralHornGeo,c);Y.position.set(.74,.16,0),_.add(Y);const V=new u(a.smallCrystalSpireGeo,l);V.scale.set(.68,1.15,.68),V.position.set(1.88,.36,0),V.rotation.z=-Math.PI*.44,_.add(V);for(let Z=0;Z<4;Z++){const H=new u(a.smallCrystalSpireGeo,c),N=1.08-Z*.16;H.scale.set(N*.9,N*1.25,N*.75),H.position.set(.32-Z*.28,.44-Z*.06,0),H.rotation.z=.32,_.add(H)}for(const Z of[-1,1]){const H=new u(a.eyeSphereGeo,c);H.scale.set(1.15,.78,.9),H.position.set(.58,.14,Z*.25),_.add(H);for(let z=0;z<3;z++){const D=new u(a.mantaGillFilamentGeo,l);D.scale.set(1.25,1.35,Z*1.15),D.position.set(.3-z*.17,.08-z*.02,Z*(.36-z*.02)),_.add(D)}const N=new E;N.position.set(.22,-.04,Z*.32);const B=new u(a.narwhalPectoralFinGeo,c);B.scale.set(1,1,Z),N.add(B),_.add(N),Z<0?s.leftWingPivot=N:s.rightWingPivot=N}const T=new E;T.position.set(-.88,.02,0);const X=new u(a.narwhalTailFlukeGeo,c);T.add(X),_.add(T),s.tailPivot=T;const K=new u(a.pearlCoreGeo,l);return K.scale.set(.75,.55,1.18),K.position.set(.14,.12,0),_.add(K),s.heartCrystal=K,s.weakSpotLocalPos.set(.14,.38,0),s.weakSpotRadius=.42,s}if(t==="VOLTAIC_EEL"){const _=new E;_.position.set(.68,.28,0);const I=new u(a.eelHeadGeo,n);I.castShadow=!0,_.add(I);for(const H of[-1,1]){const N=new u(a.eyeSphereGeo,l);N.scale.set(1.1,.8,.9),N.position.set(.26,.08,H*.14);const B=new u(a.minnowDorsalFinGeo,c);B.scale.set(1.15,1.15,H),B.position.set(-.04,.04,H*.16),B.rotation.x=H*.65,_.add(N,B)}r.add(_),s.headPivot=_,s.spinePivots=[];const Y=[.34,-.02,-.38,-.74],V=[1,.92,.78,.62];for(let H=0;H<Y.length;H++){const N=new E;N.position.set(Y[H],.26,0),N.userData.baseX=Y[H];const B=new u(a.eelSegmentGeo,n);B.scale.setScalar(V[H]),B.castShadow=!0;const z=new u(a.eelSpikyFinGeo,c);z.scale.setScalar(V[H]),z.position.set(0,.18*V[H],0);const D=new u(a.eyeSphereGeo,l);D.scale.setScalar(.38*V[H]),D.position.set(.02,.24*V[H],0),N.add(B,z,D),s.spinePivots.push(N),r.add(N)}const T=new E;T.position.set(-1.02,.28,0);const X=new u(a.minnowCaudalTailGeo,c);X.scale.setScalar(1.45);const K=new u(a.pearlCoreGeo,l);K.scale.setScalar(.66);const Z=new u(a.eliteCrownTorusGeo,l);return Z.scale.setScalar(.52),Z.rotation.y=Math.PI*.35,T.add(X,K,Z),r.add(T),s.tailPivot=T,s.heartCrystal=K,s.weakSpotLocalPos.set(-1.02,.28,0),s.weakSpotRadius=.36,s}if(t==="BARNACLE_DREADNOUGHT"){const _=new E;_.position.y=.22,r.add(_);const I=new u(a.dreadnoughtShellGeo,n);I.castShadow=!0;const Y=new u(a.crabLowerApronGeo,c);Y.scale.set(1.14,.9,.94),_.add(I,Y);const V=new u(a.crabFrontBrowShieldGeo,c);V.scale.set(1.26,1.32,1.24),V.position.set(.98,.16,0),_.add(V);const T=[[.48,.56,.42,.65],[.48,.56,-.42,.65],[.14,.72,.28,.78],[.14,.72,-.28,.78],[.66,.38,.62,.55],[.66,.38,-.62,.55]];for(let N=0;N<T.length;N++){const[B,z,D,ae]=T[N],re=new u(a.crabChimneyVentGeo,c);re.scale.setScalar(ae),re.position.set(B,z,D),_.add(re)}const X=new E;X.position.set(1.12,.1,0);const K=new u(a.dreadnoughtBeakHeadGeo,n);K.castShadow=!0,X.add(K);for(const N of[-1,1]){const B=new u(a.eyeSphereGeo,c);B.scale.set(1.15,.75,.9),B.position.set(.24,.1,N*.17);const z=new u(a.smallCrystalSpireGeo,c);z.scale.setScalar(.62),z.position.set(.08,.22,N*.15),z.rotation.z=-.35,X.add(B,z)}_.add(X),s.headPivot=X,s.legPivots=[];for(const N of[-1,1]){const B=new E;B.position.set(.52,-.06,N*.82),B.userData.side=N,B.userData.isFront=!0;const z=new u(a.dreadnoughtFlipperGeo,n);z.scale.set(1.15,1,N*1.15),B.add(z),_.add(B),s.legPivots.push(B);const D=new E;D.position.set(-.62,-.08,N*.7),D.userData.side=N,D.userData.isFront=!1;const ae=new u(a.dreadnoughtFlipperGeo,n);ae.scale.set(.78,.85,N*.78),D.add(ae),_.add(D),s.legPivots.push(D)}const Z=new u(a.crabRearCalderaGeo,c);Z.scale.setScalar(1.38),Z.position.set(-.66,.42,0),Z.rotation.z=.48,_.add(Z);const H=new u(a.flutedHeartCrystalGeo,l);H.scale.set(1.08,1.24,1.08),H.position.set(-.74,.56,0),H.rotation.z=.44,_.add(H);for(const N of[-1,1]){const B=new u(a.smallCrystalSpireGeo,l);B.scale.set(1.35,1.75,1.35),B.position.set(-.68,.52,N*.24),B.rotation.set(N*.36,0,.52),_.add(B)}return s.heartCrystal=H,s.weakSpotLocalPos.set(-.74,.78,0),s.weakSpotRadius=.48,s}const p=as(),m=e.shieldArmorMat??Fo(new le({color:t==="SOLAR_ARCHON_BOSS"?"#fde68a":"#cbd5e1",emissive:"#fde047",emissiveIntensity:.16,normalMap:p,metalness:.14,roughness:.34,side:Me}),{rimColorHex:"#fde047",rimPower:2.25,rimIntensity:1.15,detailScale:1.35}).material,v=e.shieldRailMat??Fo(new le({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.32,metalness:.14,roughness:.3}),{rimColorHex:"#fef9c3",rimPower:2.25,rimIntensity:1.15,detailScale:1.2}).material,w=e.gapEdgeGlowMat??new $e({color:new $(2.65,2.22,.52)}),d=e.runeGlyphGlowMat??new $e({color:new $(.65,2.15,2.85),side:Me}),f=(_,I,Y,V)=>{const T=new E;T.position.y=V;const X=Math.max(.45,Math.PI-Y*2),K=new fe(_,.058,10,28,X),Z=new fe(_,I*.4,10,28,X);h.push(K,Z);for(let H=0;H<2;H++){const N=H*Math.PI+Y;for(const D of[-I*.5,I*.5]){const ae=new u(K,v);ae.rotation.x=Math.PI/2,ae.rotation.z=N,ae.position.y=D,T.add(ae)}const B=new u(Z,m);B.rotation.x=Math.PI/2,B.rotation.z=N,B.scale.set(1,1,1.35),T.add(B);const z=5;for(let D=0;D<z;D++){const ae=N+(D+.5)/z*X,re=new u(a.bossRuneInlayGeo,d);re.position.set(Math.cos(ae)*(_+.12),0,Math.sin(ae)*(_+.12)),re.rotation.y=-ae+Math.PI*.5,T.add(re)}for(const D of[N,N+X]){const ae=new u(a.bossGapPylonGeo,w);ae.scale.set(1,I*2.1,1),ae.position.set(Math.cos(D)*_,0,Math.sin(D)*_),T.add(ae)}}return T};if(t==="ECLIPSE_LEVIATHAN"){const _=new u(a.leviathanSpineTubeGeo,n);_.castShadow=!0,r.add(_);const I=[{x:-.78,y:.02,r:.96,rotZ:-.34},{x:-.42,y:.58,r:1.08,rotZ:-.16},{x:-.06,y:1.22,r:1.02,rotZ:.04},{x:.24,y:1.78,r:.82,rotZ:.22},{x:.46,y:2.18,r:.64,rotZ:.36}];s.spinePivots=[],s.ribFlarePivots=[];for(let B=0;B<I.length;B++){const z=I[B],D=new E;D.position.set(z.x,z.y,0),D.rotation.z=z.rotZ,D.userData.baseRotZ=z.rotZ;const ae=new u(a.leviathanDorsalPlateGeo,c);ae.scale.setScalar(z.r),D.add(ae);const re=new u(a.leviathanSailFinGeo,c);re.scale.setScalar(z.r),re.position.set(-z.r*.28,.24,0),D.add(re);for(const Se of[-1,1]){const De=new E;De.position.set(.08,0,Se*z.r*.32),De.userData.side=Se;const Ge=new u(a.leviathanScytheRibGeo,n);Ge.scale.set(z.r,z.r,Se*z.r),De.add(Ge),D.add(De),s.ribFlarePivots.push(De)}s.spinePivots.push(D),r.add(D)}const Y=new E;Y.position.set(.64,2.34,0),r.add(Y),s.headPivot=Y;const V=new u(a.leviathanUpperSkullGeo,n);V.castShadow=!0,Y.add(V);const T=new E;T.position.set(.08,-.14,0),T.rotation.z=-.22;const X=new u(a.leviathanLowerJawGeo,c);T.add(X);for(const B of[-1,1])for(let z=0;z<3;z++){const D=new u(a.leviathanFangGeo,l);D.position.set(.32+z*.16,.02,B*(.2-z*.03)),T.add(D)}Y.add(T),s.jawPivot=T;for(const B of[-1,1]){const z=new u(a.leviathanRamHornGeo,c);z.scale.set(1,1,B),z.position.set(-.08,.18,B*.24),Y.add(z);const D=new u(a.eyeSphereGeo,l);D.scale.set(1.4,.9,1),D.position.set(.42,.14,B*.28);const ae=new u(a.eyeSphereGeo,l);ae.scale.setScalar(.8),ae.position.set(.18,.22,B*.34),Y.add(D,ae)}const K=new E;K.position.set(.48,2.96,0);const Z=new u(a.bossCrownHaloGeo,l);Z.scale.setScalar(.82),Z.rotation.x=Math.PI/2,K.add(Z);for(let B=0;B<5;B++){const z=B*Math.PI*2/5,D=new u(a.smallCrystalSpireGeo,B%2===0?l:c);D.scale.setScalar(1.35),D.position.set(Math.cos(z)*.6,.22,Math.sin(z)*.6),K.add(D)}r.add(K),s.crownGroup=K;const H=new u(a.flutedHeartCrystalGeo,l);H.scale.set(1.32,1.55,1.32),H.position.set(.18,1.12,0),r.add(H),s.heartCrystal=H,s.weakSpotLocalPos.set(.18,1.12,0),s.weakSpotRadius=.56;const N=o.shieldGapHalfAngleRad;return s.ring1Group=f(2.58,.44,N,.68),s.ring2Group=f(2.04,.36,N+.16,1.04),s.ring3Group=f(1.56,.3,N+.24,1.38),s.ring3Group.visible=!1,i.add(s.ring1Group,s.ring2Group,s.ring3Group),s}if(t==="ARCH_SIREN_BOSS"){const _=new E;_.position.set(0,.18,0);const I=new u(a.archSirenTailGeo,n);I.castShadow=!0;const Y=new u(a.sirenTailFlukeGeo,c);Y.scale.setScalar(1.9),Y.position.set(-1.84,-.12,0),Y.rotation.x=Math.PI*.5,_.add(I,Y),r.add(_),s.tailPivot=_;const V=new u(a.archSirenTorsoGeo,n);V.position.set(.06,1.48,0),V.castShadow=!0,r.add(V);const T=new E;T.position.set(.12,2.48,0);const X=new u(a.sirenHeadGeo,c);X.scale.setScalar(1.75);const K=new u(a.archSirenTiaraFanGeo,c);K.position.set(.08,.18,0);const Z=new u(a.pearlCoreGeo,l);Z.scale.setScalar(.95),Z.position.set(.12,.58,0),T.add(X,K,Z);for(const z of[-1,1]){const D=new u(a.eyeSphereGeo,l);D.scale.setScalar(.85),D.position.set(.24,.04,z*.14),T.add(D)}r.add(T),s.headPivot=T,s.weakSpotLocalPos.set(.24,3.02,0),s.weakSpotRadius=.5,s.petalPivots=[],s.petalBasePositions=[];for(let z=0;z<6;z++){const D=z*Math.PI/3,ae=new E,re=new R(.06+Math.cos(D)*.44,.92,Math.sin(D)*.48);ae.position.copy(re),ae.rotation.y=-D,ae.rotation.z=-.18,ae.userData.ang=D;const Se=new u(a.archSirenCarapacePetalGeo,c);Se.castShadow=!0,ae.add(Se),s.petalPivots.push(ae),s.petalBasePositions.push(re),r.add(ae)}const H=z=>{const D=new E;D.position.set(-.04,1.68,z*.42);for(let re=0;re<3;re++){const Se=new u(a.bossVeilBladeGeo,re===1?c:n);Se.scale.set(1-re*.14,1-re*.12,z*(1-re*.1)),Se.position.set(-re*.12,.24-re*.28,0),Se.rotation.x=z*(.18+re*.2),D.add(Se)}const ae=new u(a.archSirenHydraTendrilGeo,c);return ae.scale.set(1,1,z),ae.position.set(-.1,.42,0),D.add(ae),D};s.leftWingPivot=H(-1),s.rightWingPivot=H(1),r.add(s.leftWingPivot,s.rightWingPivot);const N=new u(a.flutedHeartCrystalGeo,l);N.scale.setScalar(1.18),N.position.set(.32,1.48,0),r.add(N),s.heartCrystal=N;const B=o.shieldGapHalfAngleRad;return s.ring1Group=f(2.68,.44,B,.72),s.ring2Group=f(2.12,.36,B+.16,1.08),s.ring3Group=f(1.62,.3,B+.24,1.42),s.ring3Group.visible=!1,i.add(s.ring1Group,s.ring2Group,s.ring3Group),s}const x=new u(a.archonKeelSpireGeo,c);x.position.set(0,.48,0),r.add(x);const y=new E;y.position.set(.08,1.34,-.14);const b=new u(a.archonCuirassHalfGeo,n);b.scale.set(1,1,-1),b.castShadow=!0,y.add(b);const S=new E;S.position.set(.08,1.34,.14);const P=new u(a.archonCuirassHalfGeo,n);P.castShadow=!0,S.add(P),r.add(y,S),s.leftArmorHalf=y,s.rightArmorHalf=S;const k=new E;k.position.set(.12,2.42,0);const A=new u(a.archonHelmGeo,c);k.add(A);for(const _ of[-1,1]){const I=new u(a.leviathanRamHornGeo,c);I.scale.set(.75,.85,_*.75),I.position.set(0,.08,_*.18);const Y=new u(a.eyeSphereGeo,l);Y.scale.set(1.3,.55,1.1),Y.position.set(.26,.04,_*.12),k.add(I,Y)}r.add(k),s.headPivot=k;const C=new E;C.position.set(.08,2.94,0);const O=new u(a.bossCrownHaloGeo,l);O.rotation.x=.35,C.add(O);for(let _=0;_<6;_++){const I=_*Math.PI/3,Y=new u(a.smallCrystalSpireGeo,l);Y.scale.setScalar(1.4),Y.position.set(Math.cos(I)*.74,.18,Math.sin(I)*.74),C.add(Y)}r.add(C),s.crownGroup=C;const G=new R(.06,1.36,0),U=new u(a.archonGyroRingInnerGeo,l);U.position.copy(G);const W=new u(a.archonGyroRingMidGeo,c);W.position.copy(G),W.rotation.set(.55,.35,0);const L=new u(a.archonGyroRingOuterGeo,c);L.position.copy(G),L.rotation.set(-.45,0,.6),r.add(U,W,L),s.gyroRings=[U,W,L];const q=new u(a.flutedHeartCrystalGeo,l);q.scale.set(1.45,1.62,1.45),q.position.copy(G),r.add(q),s.heartCrystal=q,s.weakSpotLocalPos.copy(G),s.weakSpotRadius=.58,s.petalPivots=[];for(const _ of[-1,1])for(let I=0;I<3;I++){const Y=new E;Y.position.set(-.12,1.72-I*.34,_*.44),Y.userData.side=_,Y.userData.tier=I;const V=new u(a.archonSeraphWingGeo,I===1?c:n);V.scale.set(1-I*.12,1-I*.12,_*(1-I*.08)),V.castShadow=!0,Y.add(V),s.petalPivots.push(Y),r.add(Y)}const j=o.shieldGapHalfAngleRad;return s.ring1Group=f(2.68,.44,j,.72),s.ring2Group=f(2.12,.36,j+.16,1.08),s.ring3Group=f(1.62,.3,j+.24,1.42),s.ring3Group.visible=!1,i.add(s.ring1Group,s.ring2Group,s.ring3Group),s}function Dr(t,e,o,a,i){const r=!!i?.isPhase2,n=i?.lunge01??0,c=(i?.speedMultiplier??1)*(r?1.45:1),l=o*c;if(t.bodyRoot.rotation.z=-n*.22,e==="SHARD_RAY"){const s=Math.sin(l*6.4+a)*.36,p=Math.sin(l*6.4+a-.65)*.44;t.leftWingPivot&&(t.leftWingPivot.rotation.x=-s),t.rightWingPivot&&(t.rightWingPivot.rotation.x=s),t.leftOuterWingPivot&&(t.leftOuterWingPivot.rotation.x=-p),t.rightOuterWingPivot&&(t.rightOuterWingPivot.rotation.x=p),t.bodyRoot.rotation.z+=Math.cos(l*6.4+a)*.06,t.tailPivot&&(t.tailPivot.rotation.y=Math.sin(l*7.8+a)*.28,t.tailPivot.rotation.z=Math.cos(l*6.4+a)*.12+n*.25);return}if(e==="VOID_MINNOW_SWARM"){if(t.heartCrystal&&(t.heartCrystal.rotation.y=o*2.2+a),t.minnowPivots)for(let s=0;s<t.minnowPivots.length;s++){const p=t.minnowPivots[s],m=t.minnowTailPivots?.[s],v=o*9.5+a+s*1.15,w=p.userData.baseY??.36,d=p.userData.baseZ??0;p.position.y=w+Math.sin(v*.72)*.055,p.position.z=d+Math.cos(v*.58)*.07,p.rotation.y=Math.sin(v)*.24,p.rotation.z=Math.cos(v*.72)*.12-n*.18,m&&(m.rotation.y=Math.sin(v*1.65)*.46)}return}if(e==="OBSIDIAN_CRAB"){if(t.bodyRoot.rotation.x=Math.sin(l*7.5+a)*.055,t.legPivots)for(let s=0;s<t.legPivots.length;s++){const p=t.legPivots[s],m=p.userData.baseRotY??0,v=p.userData.side??1,w=s===0||s===4||s===2?0:Math.PI,d=Math.sin(l*8.4+a+w),f=Math.max(0,Math.cos(l*8.4+a+w));p.rotation.y=m+d*.18,p.rotation.x=-v*f*.22}if(t.clawPivots)for(let s=0;s<t.clawPivots.length;s++){const p=s===0?-1:1,m=.5+.5*Math.sin(l*4.8+a+s*1.4);t.clawPivots[s].rotation.z=Math.sin(l*3.6+s)*.08+n*.28,t.clawPivots[s].rotation.y=-p*(.22-n*.12);const v=t.pincerJawPivots?.[s];v&&(v.rotation.z=-.06-m*(.34+n*.22))}if(t.heartCrystal){const s=1+.12*Math.sin(o*7+a);t.heartCrystal.scale.set(1.05*s,.95*s,1.15*s)}return}if(e==="PHANTOM_NAUTILUS"){if(t.bodyRoot.rotation.z+=Math.sin(l*3.4+a)*.075,t.tentaclePivots)for(let s=0;s<t.tentaclePivots.length;s++){const p=t.tentaclePivots[s],m=p.userData.baseRotZ??0;p.rotation.z=m+Math.sin(l*5.6+a+s*.72)*.22,p.rotation.y=Math.cos(l*4.8+a+s*.85)*.18}if(t.heartCrystal){const s=.84+.09*Math.sin(o*6.2+a);t.heartCrystal.scale.setScalar(s)}return}if(e==="ABYSSAL_SIPHON"){const s=Math.sin(l*4.2+a);if(t.bellGroup){const p=1-s*.11,m=1+s*.13;t.bellGroup.scale.set(p,m,p)}if(t.heartCrystal){const p=.88+.14*Math.max(0,s);t.heartCrystal.scale.setScalar(p),t.heartCrystal.rotation.y=o*1.8}if(t.tentaclePivots)for(let p=0;p<t.tentaclePivots.length;p++){const m=t.tentaclePivots[p];m.rotation.z=Math.sin(l*4.2+a-.8+p*.65)*.24,m.rotation.x=Math.cos(l*3.6+p*.9)*.16}return}if(e==="TIDE_SIREN"){if(t.tailPivot&&(t.tailPivot.rotation.y=Math.sin(l*4.8+a)*.22,t.tailPivot.rotation.x=Math.cos(l*4.8+a)*.08),t.leftWingPivot&&t.rightWingPivot){const s=Math.sin(l*3.8+a)*.16;t.leftWingPivot.rotation.y=s,t.rightWingPivot.rotation.y=-s,t.leftWingPivot.rotation.z=Math.cos(l*3.8+a)*.09,t.rightWingPivot.rotation.z=Math.cos(l*3.8+a)*.09}t.heartCrystal&&(t.heartCrystal.rotation.y=o*2.6,t.heartCrystal.position.y=1.04+Math.sin(o*4.4+a)*.07);return}if(e==="PRISM_JELLYFISH"){const s=Math.sin(l*4.6+a);if(t.bellGroup){const p=1-s*.1,m=1+s*.12;t.bellGroup.scale.set(p,m,p)}if(t.heartCrystal&&(t.heartCrystal.rotation.y=o*2.8+a,t.heartCrystal.scale.setScalar(.82+.12*Math.max(0,s))),t.tentaclePivots)for(let p=0;p<t.tentaclePivots.length;p++){const m=t.tentaclePivots[p];m.rotation.z=Math.sin(l*4.6+a-.7+p*.55)*.24,m.rotation.x=Math.cos(l*3.8+p*.8)*.16}return}if(e==="GLACIAL_NARWHAL"){const s=Math.sin(l*6.8+a);if(t.bodyRoot.rotation.z+=s*.07-n*.12,t.tailPivot&&(t.tailPivot.rotation.z=Math.sin(l*6.8+a-.85)*.38),t.leftWingPivot&&t.rightWingPivot){const p=Math.cos(l*6.8+a)*.22;t.leftWingPivot.rotation.x=-p,t.rightWingPivot.rotation.x=p}if(t.heartCrystal){const p=1+.14*Math.sin(o*7.2+a);t.heartCrystal.scale.set(.75*p,.55*p,1.18)}return}if(e==="VOLTAIC_EEL"){const s=l*9.2+a;if(t.headPivot&&(t.headPivot.position.z=Math.sin(s)*.16,t.headPivot.rotation.y=-Math.cos(s)*.28),t.spinePivots)for(let p=0;p<t.spinePivots.length;p++){const m=t.spinePivots[p],v=s-(p+1)*.85;m.position.z=Math.sin(v)*(.2+p*.04),m.rotation.y=-Math.cos(v)*.34}if(t.tailPivot){const p=s-4.2;t.tailPivot.position.z=Math.sin(p)*.34,t.tailPivot.rotation.y=-Math.cos(p)*.42}return}if(e==="BARNACLE_DREADNOUGHT"){const s=Math.sin(l*3.8+a);if(t.bodyRoot.rotation.z+=s*.035,t.headPivot&&(t.headPivot.rotation.y=Math.sin(l*2.4+a)*.1),t.legPivots)for(let p=0;p<t.legPivots.length;p++){const m=t.legPivots[p],v=m.userData.side??1,w=!!m.userData.isFront,d=l*3.8+a+(w?0:Math.PI*.65);m.rotation.y=-v*(.18+Math.sin(d)*.28),m.rotation.x=v*Math.cos(d)*.18}if(t.heartCrystal){const p=1+.12*Math.sin(o*5.8+a);t.heartCrystal.scale.set(1.08*p,1.24*p,1.08*p)}return}if(t.heartCrystal&&(t.heartCrystal.rotation.y=o*(r?3.1:1.7),t.heartCrystal.rotation.z=Math.sin(o*3.4)*.16),t.crownGroup&&(t.crownGroup.rotation.y=-o*(r?1.85:.95)),i?.isCodex&&t.ring1Group&&t.ring2Group&&(t.ring1Group.rotation.y=o*(r?1.25:.72),t.ring2Group.rotation.y=-o*(r?1.05:.54),t.ring3Group&&(t.ring3Group.visible=r,t.ring3Group.rotation.y=o*1.55)),e==="ECLIPSE_LEVIATHAN"){if(t.spinePivots)for(let s=0;s<t.spinePivots.length;s++){const p=t.spinePivots[s],m=p.userData.baseRotZ??0;p.rotation.y=Math.sin(l*3.2+a-s*.55)*.14,p.rotation.z=m+Math.cos(l*3.2+a-s*.55)*.06}if(t.ribFlarePivots){const s=(r?.38:.06)+Math.sin(l*3.6)*.06;for(let p=0;p<t.ribFlarePivots.length;p++){const m=t.ribFlarePivots[p],v=m.userData.side??1;m.rotation.y=-v*s}}if(t.headPivot&&(t.headPivot.rotation.y=Math.sin(l*2.8+a)*.14,t.headPivot.rotation.z=(r?.08:0)-n*.18),t.jawPivot){const s=(r?.42:.2)+Math.max(0,Math.sin(l*4.4+a))*.24+n*.28;t.jawPivot.rotation.z=-s}return}if(e==="ARCH_SIREN_BOSS"){if(t.tailPivot&&(t.tailPivot.rotation.y=Math.sin(l*3.6+a)*.18),t.leftWingPivot&&t.rightWingPivot){const s=(r?.28:.08)+Math.sin(l*3.4+a)*.2;t.leftWingPivot.rotation.y=s,t.rightWingPivot.rotation.y=-s}if(t.petalPivots&&t.petalBasePositions){const s=r?-.68:-.18,p=r?.28:0;for(let m=0;m<t.petalPivots.length;m++){const v=t.petalPivots[m],w=t.petalBasePositions[m],d=v.userData.ang??0;v.position.set(w.x+Math.cos(d)*p,w.y+(r?.14:0),w.z+Math.sin(d)*p),v.rotation.z=s+Math.sin(l*3.2+m*.9)*.08}}return}const h=r?.46:.14;if(t.leftArmorHalf&&(t.leftArmorHalf.position.z=-h-Math.sin(l*3)*.03,t.leftArmorHalf.rotation.y=r?.24:0),t.rightArmorHalf&&(t.rightArmorHalf.position.z=h+Math.sin(l*3)*.03,t.rightArmorHalf.rotation.y=r?-.24:0),t.gyroRings&&t.gyroRings.length===3){const s=r?2.35:1;t.gyroRings[0].rotation.y=o*1.45*s,t.gyroRings[1].rotation.x=-o*1.15*s,t.gyroRings[2].rotation.z=o*.92*s}if(t.petalPivots)for(let s=0;s<t.petalPivots.length;s++){const p=t.petalPivots[s],m=p.userData.side??1,v=p.userData.tier??0,w=r?.42:.12;p.rotation.y=-m*(w+Math.sin(l*3.2+v*.7)*.14),p.rotation.x=m*(v*.18+(r?.16:0))}}function Nr(t){return new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,blending:et,side:Me,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Lock every vertex of the 28x28 water ring directly to the 3D Gerstner ocean wave height
        // so storm wave crests NEVER slice a diagonal triangle edge across the aura!
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.28;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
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
        if (r >= 0.94) discard;

        // Organic FBM wave-warped ocean caustics & delicate harmonic seafoam ripples (ZERO hard HUD circles!)
        float w1 = noise2(p * 3.6 + vec2(uTime * 0.42, -uTime * 0.35));
        float w2 = noise2(p * 6.4 - vec2(uTime * 0.55, uTime * 0.38) + w1 * 0.9);
        float caustics = pow(clamp(1.0 - abs(w1 - w2) * 2.3, 0.0, 1.0), 2.8);

        float rWarped = r + (w1 - 0.5) * 0.08 + (w2 - 0.5) * 0.04;
        float harmonicCrest = exp(-pow((rWarped - 0.72) * 10.5, 2.0)) * (0.42 + 0.58 * w2);
        float songPulse = fract(uTime * 0.45);
        float expandingWave = exp(-pow((rWarped - (0.22 + songPulse * 0.56)) * 12.0, 2.0)) * (1.0 - songPulse) * 0.48;
        float innerCausticPool = caustics * smoothstep(0.14, 0.42, r) * (1.0 - smoothstep(0.52, 0.86, r)) * 0.42;

        float strength = harmonicCrest * 0.72 + expandingWave + innerCausticPool;
        float outerFeather = 1.0 - smoothstep(0.64, 0.93, r);
        float alpha = clamp(strength * outerFeather * 0.62, 0.0, 0.54);
        if (alpha <= 0.004) discard;

        vec3 deepBiolum = vec3(0.06, 0.64, 0.72);
        vec3 seafoamMint = vec3(0.58, 0.98, 0.92);
        vec3 col = mix(deepBiolum, seafoamMint, clamp(harmonicCrest + expandingWave * 0.8, 0.0, 1.0));
        gl_FragColor = vec4(col * alpha * 1.25, alpha);
      }
    `})}const zr=new R(0,0,1),Mo=192,$s=[.76,1.02,.7,1.2,.86,1.32];function Ks(){const e=[],o=[],a=[],i=[];for(let n=0;n<2;n++){const c=e.length/3;for(let l=0;l<=48;l++){const h=l/48,s=h-.5;for(let p=0;p<=1;p++){const m=p,v=m-.5;e.push(v,s,0),o.push(m,h),a.push(n)}}for(let l=0;l<48;l++){const h=c+l*2,s=h+2;i.push(h,s,h+1,s,s+1,h+1)}}const r=new kt;return r.setAttribute("position",new Pt(e,3)),r.setAttribute("uv",new Pt(o,2)),r.setAttribute("aSheet",new Pt(a,1)),r.setIndex(i),r.computeVertexNormals(),r}function Ur(t){switch(t){case"SOLAR_CLASSIC":return .84;case"STARLIGHT_NEBULA":return .98;case"DRAGON_PLASMA":return .5;case"AURORA_RIBBON":return .86;case"ASTRAL_RUNES":return .62;case"ECLIPSE_VORTEX":return .72}}function Yr(t){switch(t){case"SOLAR_CLASSIC":return .86;case"STARLIGHT_NEBULA":return .96;case"DRAGON_PLASMA":return 1.06;case"AURORA_RIBBON":return .84;case"ASTRAL_RUNES":return .56;case"ECLIPSE_VORTEX":return .94}}function Vr(t){const e=Go(t),o={uTime:{value:0},uColor:{value:new $(e.haloHex)},uSecondaryColor:{value:new $(e.secondaryHex)},uOpacityScale:{value:1},uProfileIndex:{value:ro(t)},uSpiralFrequency:{value:e.config.shaderStyle.spiralFrequency},uPulseSpeed:{value:e.config.shaderStyle.pulseSpeed},uRibbonWaveAmp:{value:e.config.shaderStyle.ribbonWaveAmplitude},uRuneNodeScale:{value:e.config.shaderStyle.runeNodeScale},uDarkCoreInvert:{value:e.config.shaderStyle.darkCoreInvertRatio}};return{material:new Ze({uniforms:o,transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      attribute float aSheet;
      attribute vec3 aCoreColor;
      attribute vec3 aHaloColor;
      attribute vec3 aSecondaryColor;
      attribute vec4 aBeamParams;

      uniform float uTime;
      uniform float uProfileIndex;
      uniform float uRibbonWaveAmp;
      uniform float uPulseSpeed;

      varying vec2 vUv;
      varying float vSheet;
      varying vec3 vCoreColor;
      varying vec3 vHaloColor;
      varying vec3 vSecondaryColor;
      varying float vBeamLength;
      varying float vOpacityScale;
      varying float vRayFlags;
      varying float vElemStyle;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vUv = uv;
        vSheet = aSheet;
        vCoreColor = aCoreColor;
        vHaloColor = aHaloColor;
        vSecondaryColor = aSecondaryColor;
        vBeamLength = max(0.5, aBeamParams.x);
        vOpacityScale = aBeamParams.y;
        vRayFlags = aBeamParams.z;
        vElemStyle = aBeamParams.w;

        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif

        vec3 spineW = (instModel * vec4(0.0, position.y, 0.0, 1.0)).xyz;
        vec3 beamDirW = safeNormalize3(instModel[1].xyz);
        float halfW = 0.5 * length(instModel[0].xyz);

        vec3 toCam = safeNormalize3(cameraPosition - spineW);
        vec3 sidePrimary = cross(beamDirW, toCam);
        if (dot(sidePrimary, sidePrimary) < 1e-6) {
          vec3 refAxis = abs(beamDirW.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
          sidePrimary = cross(beamDirW, refAxis);
        }
        sidePrimary = safeNormalize3(sidePrimary);
        vec3 sideOrtho = safeNormalize3(cross(sidePrimary, beamDirW));

        // Horizontal lateral axis in world space for deterministic 3D Boreal S-curve undulation
        vec3 worldUp = vec3(0.0, 1.0, 0.0);
        vec3 sideHoriz = cross(beamDirW, worldUp);
        if (dot(sideHoriz, sideHoriz) < 1e-5) {
          sideHoriz = vec3(1.0, 0.0, 0.0);
        }
        sideHoriz = safeNormalize3(sideHoriz);

        vec3 latAxis = aSheet > 0.5
          ? safeNormalize3(sidePrimary * 0.3746 + sideOrtho * 0.9272)
          : sidePrimary;

        float vClamped = clamp(uv.y, 0.0, 1.0);
        float pin = sin(vClamped * 3.14159265);
        float isFreeRay = step(0.5, 1.5 - mod(vRayFlags, 2.0)); // 1.0 if NOT fence/wall

        // Profile-specific silhouette shaping matching the 6 official paintings (for main Beacon cosmetic beam vElemStyle < 0.5):
        if (vElemStyle < 0.5) {
          if (uProfileIndex < 0.5 && isFreeRay > 0.5) {
            // 0 SOLAR_CLASSIC: Sleek Fresnel projector searchlight taper
            halfW *= mix(0.76, 1.12, pow(vClamped, 0.82));
          } else if (uProfileIndex >= 3.5 && uProfileIndex < 4.5 && isFreeRay > 0.5 && vRayFlags < 1.5) {
            // 4 ASTRAL_RUNES: Crisp spear-tip taper at open-water/enemy tip!
            halfW *= mix(1.0, 0.10, smoothstep(0.78, 1.0, vClamped));
          } else if (uProfileIndex >= 4.5 && isFreeRay > 0.5 && vRayFlags < 1.5) {
            // 5 ECLIPSE_VORTEX: Relativistic pinch into Black Hole & razor spike exit!
            halfW *= mix(1.0, 0.12, smoothstep(0.82, 1.0, vClamped));
          }
        } else if (isFreeRay > 0.5 && vRayFlags < 1.5) {
          // Crisp crystalline lance tip taper on elemental prism rays ending at enemies / open sea!
          halfW *= mix(0.94, 1.04, sin(vClamped * 3.14159265)) * mix(1.0, 0.36, smoothstep(0.88, 1.0, vClamped));
        }

        vec3 spineOffset = vec3(0.0);
        if (vElemStyle < 0.5 && uProfileIndex >= 2.5 && uProfileIndex < 3.5 && isFreeRay > 0.5) {
          // 3 AURORA_RIBBON: Compact, graceful 3D Boreal silk S-curve undulation (pinned at start & target!)
          float ampScale = clamp(vBeamLength * 0.052, 0.08, 0.42);
          float sLat = (sin(vClamped * 6.8 - uTime * 1.85) * 0.82 + sin(vClamped * 12.6 - uTime * 2.75) * 0.22) * pin * ampScale;
          float sVert = (sin(vClamped * 6.2 - uTime * 1.50 - 1.15) * 0.44) * pin * ampScale;
          spineOffset = sideHoriz * sLat + worldUp * sVert;
        } else if (vElemStyle < 0.5 && isFreeRay > 0.5 && uProfileIndex < 1.5 && uProfileIndex > 0.5) {
          float sway = sin(vClamped * 10.0 - uTime * uPulseSpeed * 1.6) * uRibbonWaveAmp * 0.05 * pin;
          spineOffset = latAxis * sway;
        }

        float signedSide = (uv.x - 0.5) * 2.0;
        vec3 worldPos = spineW + spineOffset + latAxis * (signedSide * halfW);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProfileIndex;
      uniform float uSpiralFrequency;
      uniform float uPulseSpeed;
      uniform float uRuneNodeScale;
      uniform float uDarkCoreInvert;

      varying vec2 vUv;
      varying float vSheet;
      varying vec3 vCoreColor;
      varying vec3 vHaloColor;
      varying vec3 vSecondaryColor;
      varying float vBeamLength;
      varying float vOpacityScale;
      varying float vRayFlags;
      varying float vElemStyle;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float flowNoise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm2(vec2 p) {
        float v = 0.62 * flowNoise2D(p);
        v += 0.38 * flowNoise2D(p * 2.17 + vec2(4.7, -2.3));
        return v;
      }

      void main() {
        float d = (vUv.x - 0.5) * 2.0;
        float ad = abs(d);
        if (ad >= 0.99) discard;

        float axial = vUv.y * max(2.2, vBeamLength * 0.85);
        float axialFade = smoothstep(0.0, 0.045, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
        float sheetWeight = vSheet > 0.5 ? 0.42 : 1.0;

        vec3 hdrRgb = vec3(0.0);
        float alpha = 0.0;

        if (vElemStyle > 0.5) {
          // ==================================================================
          // PER-ELEMENT ARCANE PRISM SPECTRUM SHADERS (Ori / Genshin / Hades!)
          // ==================================================================
          if (vElemStyle < 1.5) {
            // 1. CRYSTAL_SPLITTER: Sleek Cut-Crystal Champagne Needle + Separated Prism Dispersion Rails (zero fat white bar!)
            float needle = exp(-d * d * 195.0);
            float innerFacet = exp(-d * d * 46.0);
            // Crisp separated outer prism rails with dark translucent crystal breathing gap around the needle!
            float railWarm = exp(-pow((d + 0.40) * 14.5, 2.0));
            float railCool = exp(-pow((d - 0.40) * 14.5, 2.0));
            float aura = exp(-d * d * 4.2) * (1.0 - smoothstep(0.58, 0.98, ad));
            float facetPulse = 0.86 + 0.14 * sin(axial * 7.5 - uTime * 8.5);
            hdrRgb =
              vec3(1.36, 1.28, 0.96) * needle +
              vec3(1.06, 0.78, 0.24) * (innerFacet * 0.85 * facetPulse) +
              vec3(1.14, 0.56, 0.24) * (railWarm * 0.82) +
              vec3(0.22, 0.88, 1.12) * (railCool * 0.78) +
              vec3(0.95, 0.72, 0.22) * (aura * 0.26);
            alpha = needle * 0.95 + innerFacet * 0.48 + (railWarm + railCool) * 0.58 + aura * 0.18;
          } else if (vElemStyle < 2.5) {
            // 2. THERMAL_RUBY: Living Caldera Fire Stream (Golden-Amber Core + Coiling Crimson-Ruby Flame Tongues!)
            float fireNeedle = exp(-d * d * 115.0);
            float flameTurb = fbm2(vec2(d * 2.6, axial * 1.95 - uTime * 11.5));
            float coil1 = sin(axial * 2.6 - uTime * 9.5) * 0.44;
            float coil2 = -sin(axial * 2.1 - uTime * 7.8 + 1.2) * 0.48;
            float ribbon1 = exp(-pow((d - coil1 + (flameTurb - 0.5) * 0.32) * 8.2, 2.0));
            float ribbon2 = exp(-pow((d - coil2 - (flameTurb - 0.5) * 0.28) * 8.8, 2.0));
            float rubyAura = exp(-d * d * 3.6) * (0.65 + 0.65 * flameTurb) * (1.0 - smoothstep(0.60, 0.98, ad));

            vec3 hotGold = vec3(1.46, 1.18, 0.42);
            vec3 moltenOrange = vec3(1.22, 0.36, 0.05);
            vec3 rubyCrimson = vec3(1.04, 0.07, 0.22);
            hdrRgb =
              hotGold * (fireNeedle * 1.02 + ribbon1 * 0.34) +
              moltenOrange * (ribbon1 * 1.20 + rubyAura * 0.46) +
              rubyCrimson * (ribbon2 * 1.28 + rubyAura * 0.92);
            alpha = fireNeedle * 0.95 + (ribbon1 + ribbon2) * 0.68 + rubyAura * 0.44;
          } else if (vElemStyle < 3.5) {
            // 3. CRYO_SAPPHIRE: Faceted Arctic Frost Lance + Travelling Diamond Ice-Prism Nodes!
            float iceNeedle = exp(-d * d * 155.0);
            float frostShaft = exp(-d * d * 28.0);
            float coldAura = exp(-d * d * 3.6) * (1.0 - smoothstep(0.58, 0.98, ad));
            float facetCell = abs(fract(axial * 1.35 - uTime * 2.8) - 0.5) * 2.0;
            float diamondNode = (1.0 - smoothstep(0.0, 0.40, ad + facetCell * 0.55)) * 1.08;
            vec2 spUv = vec2(d * 7.2, axial * 2.6 - uTime * 3.4);
            vec2 spF = fract(spUv) - 0.5;
            float spRnd = hash12(floor(spUv) + 17.3);
            float snowStar = step(0.81, spRnd) * (
              exp(-abs(spF.x) * 58.0) * exp(-abs(spF.y) * 12.0) +
              exp(-abs(spF.y) * 58.0) * exp(-abs(spF.x) * 12.0)
            ) * (1.0 - smoothstep(0.75, 0.98, ad));

            vec3 diamondWhite = vec3(0.96, 1.34, 1.52);
            vec3 arcticCyan = vec3(0.04, 0.78, 1.12);
            vec3 deepSapphire = vec3(0.05, 0.30, 0.98);
            hdrRgb =
              diamondWhite * (iceNeedle + diamondNode * 0.62 + snowStar * 1.35) +
              arcticCyan * (frostShaft * 1.14 + diamondNode * 0.62) +
              deepSapphire * (coldAura * 0.96);
            alpha = iceNeedle * 0.95 + frostShaft * 0.64 + diamondNode * 0.56 + coldAura * 0.36 + snowStar * 0.84;
          } else if (vElemStyle < 4.5) {
            // 4. ARC_EMERALD: Vivid Jade-Emerald & Warm Volt-Gold Storm Conduit (zero pale cyan washout!)
            float plasmaSpine = exp(-d * d * 185.0);
            float jadeSheath = exp(-d * d * 24.0);
            float viridianHalo = exp(-d * d * 3.6) * (1.0 - smoothstep(0.58, 0.98, ad));
            // Sharp triangular sawtooth zigzag lightning spikes + pulsing jade plasma nodes!
            float sawA = (abs(fract(axial * 2.1 - uTime * 9.5) - 0.5) * 4.0 - 1.0) * 0.46;
            float sawB = -(abs(fract(axial * 2.7 - uTime * 11.2 + 0.35) - 0.5) * 4.0 - 1.0) * 0.48;
            float boltA = exp(-pow((d - sawA) * 17.5, 2.0)) * (1.0 - smoothstep(0.78, 0.98, ad));
            float boltB = exp(-pow((d - sawB) * 18.5, 2.0)) * (1.0 - smoothstep(0.78, 0.98, ad));
            float nodeCell = abs(fract(axial * 1.15 - uTime * 5.2) - 0.5) * 2.0;
            float jadeNode = exp(-nodeCell * nodeCell * 16.0) * exp(-d * d * 9.0);

            vec3 voltGoldAccent = vec3(1.24, 1.38, 0.16);
            vec3 stormJade = vec3(0.02, 1.18, 0.36);
            vec3 deepViridian = vec3(0.01, 0.62, 0.20);
            hdrRgb =
              voltGoldAccent * (plasmaSpine * 0.85 + boltB * 0.95 + jadeNode * 0.88) +
              stormJade * (jadeSheath * 1.24 + boltA * 1.38 + jadeNode * 0.72) +
              deepViridian * (viridianHalo * 0.95 + boltB * 0.65);
            alpha = plasmaSpine * 0.95 + jadeSheath * 0.68 + (boltA + boltB) * 0.84 + jadeNode * 0.55 + viridianHalo * 0.34;
          } else if (vElemStyle < 5.5) {
            // 5. SINGULARITY_VOID: Dark Obsidian-Indigo Gravity Spine + Blazing Orchid-Amethyst Relativistic Ribbons!
            float darkRift = exp(-d * d * 78.0);
            float photonEdge = exp(-pow((ad - 0.19) * 16.0, 2.0));
            float coilA = sin(axial * 1.85 - uTime * 5.6) * 0.48;
            float coilB = -sin(axial * 1.45 - uTime * 4.4 + 1.7) * 0.54;
            float voidStrandA = exp(-pow((d - coilA) * 11.5, 2.0));
            float voidStrandB = exp(-pow((d - coilB) * 12.0, 2.0));
            float amethystMist = exp(-d * d * 3.1) * (1.0 - smoothstep(0.58, 0.98, ad));

            vec3 orchidHot = vec3(1.42, 0.78, 1.56);
            vec3 royalAmethyst = vec3(0.68, 0.22, 1.18);
            vec3 deepVoid = vec3(0.22, 0.06, 0.56);
            hdrRgb =
              orchidHot * (photonEdge * 1.28 + voidStrandA * 0.92) +
              royalAmethyst * (voidStrandB * 1.18 + amethystMist * 0.86) +
              deepVoid * (amethystMist * 0.55);
            // Invert inner spine luminance so a crisp dark gravity thread runs right down the luminous amethyst beam!
            hdrRgb *= (1.0 - darkRift * 0.78);
            alpha = photonEdge * 0.92 + (voidStrandA + voidStrandB) * 0.68 + amethystMist * 0.42 + darkRift * 0.35;
          } else {
            // 6. SYNERGY_WEAVE: Dual-Element Braided Arcane Helix (100% Pure Primary vHaloColor + Secondary vSecondaryColor!)
            float corePin = exp(-d * d * 115.0);
            float cA = sin(axial * 2.35 - uTime * 8.2) * 0.46;
            float cB = -sin(axial * 2.35 - uTime * 8.2) * 0.46;
            float strandA = exp(-pow((d - cA) * 9.5, 2.0));
            float strandB = exp(-pow((d - cB) * 9.5, 2.0));
            float blendAura = exp(-d * d * 3.4) * (1.0 - smoothstep(0.60, 0.98, ad));
            float mixWave = 0.5 + 0.5 * sin(axial * 2.35 - uTime * 8.2);
            hdrRgb =
              mix(vec3(1.45), vCoreColor * 1.25, 0.35) * corePin +
              vHaloColor * (strandA * 1.48 + blendAura * mixWave * 0.85) +
              vSecondaryColor * (strandB * 1.48 + blendAura * (1.0 - mixWave) * 0.85);
            alpha = corePin * 0.96 + (strandA + strandB) * 0.74 + blendAura * 0.36;
          }
        } else if (uProfileIndex < 0.5) {
          // ==================================================================
          // 0. SOLAR_CLASSIC: Golden-Amber Fresnel Projector + Crisp Flying Solar Sparks
          // ==================================================================
          float tightCore = exp(-d * d * 32.0);
          float warmSheath = exp(-d * d * 7.8);
          float amberCorona = exp(-d * d * 2.3) * (1.0 - smoothstep(0.60, 0.98, ad));

          float n1 = fbm2(vec2(d * 2.8, axial * 1.05 - uTime * 5.8));
          float flameWisps = pow(clamp(n1, 0.0, 1.0), 1.75) * exp(-pow((ad - 0.46) * 3.4, 2.0)) * 1.35;

          // Distinct pinpoint & elongated golden solar embers peeling outward along the beam!
          vec2 spUv1 = vec2(d * 7.5, axial * 1.75 - uTime * 9.8);
          vec2 spCell1 = floor(spUv1);
          vec2 spF1 = fract(spUv1) - 0.5;
          float rnd1 = hash12(spCell1);
          float spark1 = step(0.79, rnd1) * exp(-spF1.x * spF1.x * 78.0 - spF1.y * spF1.y * 18.0);

          vec2 spUv2 = vec2(d * 12.0 + 2.3, axial * 2.65 - uTime * 13.8);
          vec2 spCell2 = floor(spUv2);
          vec2 spF2 = fract(spUv2) - 0.5;
          float rnd2 = hash12(spCell2 + 19.3);
          float spark2 = step(0.82, rnd2) * exp(-spF2.x * spF2.x * 92.0 - spF2.y * spF2.y * 24.0);

          float sparks = (spark1 * 1.55 + spark2 * 1.25) * smoothstep(0.18, 0.36, ad) * (1.0 - smoothstep(0.78, 0.98, ad));

          vec3 ivoryGold = mix(vCoreColor, vec3(1.0, 0.94, 0.64), 0.68) * 1.56;
          vec3 solarGold = mix(vHaloColor, vec3(0.99, 0.74, 0.12), 0.58);
          vec3 moltenAmber = mix(vSecondaryColor, vec3(0.92, 0.35, 0.04), 0.68);

          hdrRgb =
            ivoryGold * tightCore +
            solarGold * (warmSheath * (0.82 + 0.42 * n1)) +
            vec3(1.65, 1.32, 0.42) * sparks +
            moltenAmber * (amberCorona * 0.85 + flameWisps * 1.28);

          alpha = tightCore * 0.94 + warmSheath * 0.58 + (amberCorona + flameWisps * 0.55) * 0.32 + sparks * 0.88;
        } else if (uProfileIndex < 1.5) {
          // ==================================================================
          // 1. STARLIGHT_NEBULA: Razor-Sharp Electric Cyan Needle + Weaving Comet Strands + 4-Pt Stars
          // ==================================================================
          float laserCore = exp(-d * d * 210.0);
          float cyanSheath = exp(-d * d * 42.0);
          float sapphireHalo = exp(-d * d * 8.5);

          // Soft cosmic indigo-sapphire nebula mist (never a solid slab!)
          float warp = fbm2(vec2(d * 2.1, axial * 0.58 - uTime * 1.8));
          float neb = fbm2(vec2(d * 2.8 + (warp - 0.5) * 1.4, axial * 0.82 - uTime * 2.4));
          float nebulaMask = pow(clamp(neb, 0.0, 1.0), 1.85) * exp(-d * d * 2.1) * (1.0 - smoothstep(0.55, 0.98, ad));

          // Three thin, delicate weaving comet-dust trails looping wide around the cyan needle
          float cPath1 = sin(axial * 0.92 - uTime * 2.7) * 0.52;
          float cPath2 = -sin(axial * 0.68 - uTime * 2.1 + 1.4) * 0.68;
          float cPath3 = sin(axial * 1.28 - uTime * 3.1 + 3.4) * 0.36;
          float strand1 = exp(-pow((d - cPath1) * 13.5, 2.0));
          float strand2 = exp(-pow((d - cPath2) * 12.0, 2.0));
          float strand3 = exp(-pow((d - cPath3) * 15.0, 2.0));

          // Pinpoint 4-pointed diamond star sparkles scattered through the nebula
          vec2 stUv = vec2(d * 6.4, axial * 2.25 - uTime * 1.5);
          vec2 stCell = floor(stUv);
          vec2 stF = fract(stUv) - 0.5;
          float stRnd = hash12(stCell);
          float twinkle = 0.45 + 0.55 * sin(uTime * 6.8 + stRnd * 31.4);
          float diamondStar = step(0.82, stRnd) * twinkle * (
            exp(-abs(stF.x) * 62.0) * exp(-abs(stF.y) * 11.5) +
            exp(-abs(stF.y) * 62.0) * exp(-abs(stF.x) * 11.5)
          ) * (1.0 - smoothstep(0.78, 0.98, ad));

          vec3 iceCyanCore = vec3(0.72, 0.98, 1.0) * 1.52;
          vec3 electricCyan = mix(vHaloColor, vec3(0.0, 0.86, 1.0), 0.68);
          vec3 royalSapphire = vec3(0.08, 0.30, 0.94);
          vec3 cosmicViolet = mix(vSecondaryColor, vec3(0.48, 0.16, 0.92), 0.72);

          vec3 cloudCol = mix(royalSapphire, cosmicViolet, smoothstep(0.30, 0.76, warp));
          hdrRgb =
            iceCyanCore * laserCore +
            electricCyan * (cyanSheath * 1.15 + strand1 * 1.12) +
            royalSapphire * (sapphireHalo * 0.68 + strand3 * 0.95) +
            mix(electricCyan, cosmicViolet, 0.62) * (strand2 * 1.02) +
            cloudCol * (nebulaMask * 0.82) +
            vec3(0.82, 0.97, 1.0) * (diamondStar * 1.95);

          alpha =
            laserCore * 0.96 +
            cyanSheath * 0.64 +
            sapphireHalo * 0.28 +
            (strand1 + strand2 + strand3) * 0.56 +
            nebulaMask * 0.32 +
            diamondStar * 0.88;
        } else if (uProfileIndex < 2.5) {
          // ==================================================================
          // 2. DRAGON_PLASMA: Slender White-Crimson Spine + Crackling Plasma Veins
          //    (Encircled in 3D by Layer B's Braided Caldera Fire-Dragon Helices!)
          // ==================================================================
          float hotSpine = exp(-d * d * 105.0);
          float crimsonSheath = exp(-d * d * 18.0);
          float outerGlow = exp(-d * d * 4.2) * (1.0 - smoothstep(0.65, 0.98, ad));

          float vNoise = flowNoise2D(vec2(axial * 2.4 - uTime * 10.5, 1.7));
          float vein = exp(-pow((d - (vNoise - 0.5) * 0.56) * 18.0, 2.0));

          vec3 roseWhite = vec3(1.48, 1.08, 1.18);
          vec3 crimsonPlasma = mix(vHaloColor, vec3(0.95, 0.12, 0.30), 0.72);
          vec3 deepRuby = vec3(0.68, 0.03, 0.10);

          hdrRgb =
            roseWhite * (hotSpine * 1.02 + vein * 0.74) +
            crimsonPlasma * (crimsonSheath * 1.18) +
            deepRuby * (outerGlow * 0.65);

          alpha = hotSpine * 0.94 + vein * 0.62 + crimsonSheath * 0.62 + outerGlow * 0.24;
        } else if (uProfileIndex < 3.5) {
          // ==================================================================
          // 3. AURORA_RIBBON: 3 Separated Translucent Boreal Silk Ribbons (Emerald / Cyan / Violet)
          // ==================================================================
          float b1Center = -0.44 + sin(axial * 0.82 - uTime * 2.0) * 0.16;
          float b2Center = 0.02 + sin(axial * 1.08 - uTime * 2.45 + 1.8) * 0.15;
          float b3Center = 0.46 + sin(axial * 0.76 - uTime * 1.85 + 3.7) * 0.16;

          float bandEmerald = exp(-pow((d - b1Center) * 7.8, 2.0));
          float bandCyan = exp(-pow((d - b2Center) * 8.4, 2.0));
          float bandViolet = exp(-pow((d - b3Center) * 7.4, 2.0));
          float softVeil = exp(-d * d * 2.8) * 0.22;
          float silkShimmer = 0.80 + 0.20 * sin(axial * 5.6 - uTime * 4.2 + d * 4.5);

          // Tiny crisp pinpoint Boreal starlight fireflies!
          vec2 orbUv = vec2(d * 6.2, axial * 2.1 - uTime * 1.6);
          vec2 orbCell = floor(orbUv);
          vec2 orbF = fract(orbUv) - 0.5;
          float orbRnd = hash12(orbCell + 7.1);
          float tw = 0.5 + 0.5 * sin(uTime * 6.2 + orbRnd * 27.0);
          float pastelOrb = step(0.84, orbRnd) * tw * exp(-dot(orbF, orbF) * 88.0) * (1.0 - smoothstep(0.78, 0.98, ad));

          vec3 colEmerald = mix(vHaloColor, vec3(0.08, 0.92, 0.56), 0.72);
          vec3 colTurquoise = vec3(0.10, 0.80, 0.98);
          vec3 colOrchid = mix(vSecondaryColor, vec3(0.70, 0.30, 0.98), 0.76);

          float edgeWindow = 1.0 - smoothstep(0.72, 0.98, ad);
          vec3 bandsRgb =
            colEmerald * (bandEmerald * 1.08 + softVeil * 0.5) +
            colTurquoise * (bandCyan * 1.12) +
            colOrchid * (bandViolet * 1.08 + softVeil * 0.5) +
            vec3(0.78, 1.0, 0.94) * (pastelOrb * 1.65);

          hdrRgb = bandsRgb * silkShimmer * edgeWindow;
          alpha = clamp(
            (bandEmerald * 0.76 + bandCyan * 0.78 + bandViolet * 0.74 + softVeil + pastelOrb * 0.88) * edgeWindow,
            0.0,
            0.94
          );
        } else if (uProfileIndex < 4.5) {
          // ==================================================================
          // 4. ASTRAL_RUNES: Rich Golden Core Encased in Vivid Royal-Sapphire Aura!
          //    (Piercing perpendicular 3D Golden Runic Hexagram Rings in Layer C!)
          // ==================================================================
          float goldPinCore = exp(-d * d * 125.0);
          float goldShaft = exp(-d * d * 32.0);
          float sapphireAura = exp(-d * d * 4.6) * (1.0 - smoothstep(0.54, 0.98, ad));

          float flow = 0.78 + 0.22 * flowNoise2D(vec2(d * 3.2, axial * 1.5 - uTime * 5.2));

          vec3 warmIvoryGold = vec3(1.38, 1.22, 0.56);
          vec3 astralGold = mix(vHaloColor, vec3(0.99, 0.75, 0.12), 0.72);
          vec3 electricSapphire = mix(vSecondaryColor, vec3(0.08, 0.54, 0.99), 0.72);
          vec3 deepRoyalBlue = vec3(0.04, 0.20, 0.84);

          // Subtract inner gold mask from sapphire so core stays pure gold & outer sheath stays vivid royal blue!
          float pureSapphireBand = sapphireAura * (1.0 - goldShaft * 0.72);

          hdrRgb =
            warmIvoryGold * (goldPinCore * 0.95) +
            astralGold * (goldShaft * 1.12) +
            mix(deepRoyalBlue, electricSapphire, flow) * (pureSapphireBand * 1.48);

          alpha = goldPinCore * 0.95 + goldShaft * 0.68 + pureSapphireBand * 0.72;
        } else {
          // ==================================================================
          // 5. ECLIPSE_VORTEX: Razor Crimson-Rose Spine + Jagged Crimson/Violet Lightning Bolts!
          // ==================================================================
          float roseNeedle = exp(-d * d * 145.0);
          float crimsonSpine = exp(-d * d * 26.0);
          float deepVioletMist = exp(-d * d * 3.2) * (1.0 - smoothstep(0.58, 0.98, ad));

          // High-frequency jagged ridge-noise lightning bolts (crimson + electric violet)
          float j1 = (flowNoise2D(vec2(axial * 3.4 - uTime * 11.5, 3.1)) - 0.5) * 1.12 +
                     (flowNoise2D(vec2(axial * 8.2 - uTime * 16.0, 1.4)) - 0.5) * 0.28;
          float j2 = (flowNoise2D(vec2(axial * 3.9 - uTime * 13.0, 8.7)) - 0.5) * 1.18 +
                     (flowNoise2D(vec2(axial * 9.1 - uTime * 17.5, 5.2)) - 0.5) * 0.28;
          float boltCrimson = exp(-pow((d - j1) * 18.5, 2.0)) * (1.0 - smoothstep(0.78, 0.98, ad));
          float boltViolet = exp(-pow((d - j2) * 20.0, 2.0)) * (1.0 - smoothstep(0.78, 0.98, ad));

          vec3 roseHot = vec3(1.36, 0.88, 1.08);
          vec3 eclipseCrimson = mix(vHaloColor, vec3(0.96, 0.10, 0.30), 0.74);
          vec3 electricViolet = mix(vSecondaryColor, vec3(0.64, 0.18, 0.98), 0.74);

          hdrRgb =
            roseHot * (roseNeedle * 0.96 + (boltCrimson + boltViolet) * 0.35) +
            eclipseCrimson * (crimsonSpine * 1.15 + boltCrimson * 1.38) +
            electricViolet * (deepVioletMist * 0.62 + boltViolet * 1.45);

          alpha =
            roseNeedle * 0.94 +
            crimsonSpine * 0.62 +
            (boltCrimson + boltViolet) * 0.78 +
            deepVioletMist * 0.26;
        }

        alpha *= axialFade * sheetWeight * vOpacityScale;
        if (alpha <= 0.003) discard;
        gl_FragColor = vec4(
          clamp(hdrRgb * axialFade * sheetWeight, vec3(0.0), vec3(1.62)),
          clamp(alpha, 0.0, 1.0)
        );
      }
    `}),uniforms:o}}function qr(t){const e=Go(t),o={uTime:{value:0},uColor:{value:new $(e.haloHex)},uSecondaryColor:{value:new $(e.secondaryHex)},uOpacityScale:{value:1},uProfileIndex:{value:ro(t)},uSpiralFrequency:{value:e.config.shaderStyle.spiralFrequency},uPulseSpeed:{value:e.config.shaderStyle.pulseSpeed},uRibbonWaveAmp:{value:e.config.shaderStyle.ribbonWaveAmplitude},uRuneNodeScale:{value:e.config.shaderStyle.runeNodeScale},uDarkCoreInvert:{value:e.config.shaderStyle.darkCoreInvertRatio}};return{material:new Ze({uniforms:o,transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      attribute vec3 aHaloColor;
      attribute vec3 aSecondaryColor;
      attribute vec4 aShellParams;

      uniform float uTime;
      uniform float uProfileIndex;

      varying vec2 vUv;
      varying vec3 vHaloColor;
      varying vec3 vSecondaryColor;
      varying float vBeamLength;
      varying float vOpacityScale;
      varying float vEdgeGrazing;
      varying float vElemStyle;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vUv = uv;
        vHaloColor = aHaloColor;
        vSecondaryColor = aSecondaryColor;
        vBeamLength = max(0.5, aShellParams.x);
        vOpacityScale = aShellParams.y;
        float hitsTower = aShellParams.z;
        vElemStyle = aShellParams.w;

        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif

        float vClamped = clamp(uv.y, 0.0, 1.0);
        float pin = sin(vClamped * 3.14159265);

        // Profile 3 (AURORA_RIBBON on Main Beacon beam): Morph cylinder into a 2-ply 3D Vertical Boreal Curtain rising in +Y!
        if (vElemStyle < 0.5 && uProfileIndex >= 2.5 && uProfileIndex < 3.5) {
          vec3 spineW = (instModel * vec4(0.0, position.y, 0.0, 1.0)).xyz;
          vec3 beamDirW = safeNormalize3(instModel[1].xyz);
          vec3 worldUp = vec3(0.0, 1.0, 0.0);
          vec3 sideHoriz = cross(beamDirW, worldUp);
          if (dot(sideHoriz, sideHoriz) < 1e-5) {
            sideHoriz = vec3(1.0, 0.0, 0.0);
          }
          sideHoriz = safeNormalize3(sideHoriz);

          float ampScale = clamp(vBeamLength * 0.052, 0.08, 0.42);
          float sLat = (sin(vClamped * 6.8 - uTime * 1.85) * 0.82 + sin(vClamped * 12.6 - uTime * 2.75) * 0.22) * pin * ampScale;
          float sVert = (sin(vClamped * 6.2 - uTime * 1.50 - 1.15) * 0.44) * pin * ampScale;

          float curtainH = abs(uv.x - 0.5) * 2.0;
          float plySign = uv.x >= 0.5 ? 1.0 : -1.0;
          float curtainDrape = sin(vClamped * 10.5 - uTime * 2.2 + plySign * 0.7) * 0.12 * curtainH;
          float curtainHeightW = curtainH * 1.35 * pow(max(0.02, pin), 0.48) * (0.45 + 0.55 * ampScale);

          vec3 worldPos = spineW + sideHoriz * (sLat + curtainDrape) + worldUp * (sVert + curtainHeightW);
          vEdgeGrazing = 1.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
          return;
        }

        // True 3D Cylindrical Shell around the beam axis
        float theta = uv.x * 6.2831853;
        float axial = vClamped * max(2.2, vBeamLength * 0.85);
        float radialScale = 1.0;

        if (vElemStyle > 0.5) {
          radialScale = (0.76 + 0.20 * pin) * (hitsTower > 0.5 ? 0.94 : mix(1.0, 0.42, smoothstep(0.88, 1.0, vClamped)));
        } else if (uProfileIndex >= 1.5 && uProfileIndex < 2.5) {
          float flare = mix(0.56, 1.02, pow(vClamped, 0.65));
          float helixPhase = axial * 2.55 - uTime * 6.0;
          float coilBulge = 0.88 + 0.16 * cos(theta * 2.0 - helixPhase * 2.0);
          radialScale = flare * coilBulge;
        } else if (uProfileIndex < 0.5) {
          radialScale = mix(0.72, 1.10, pow(vClamped, 0.8));
        } else if (uProfileIndex >= 0.5 && uProfileIndex < 1.5) {
          radialScale = 0.76 + 0.24 * sin(vClamped * 3.14159265);
        } else if (uProfileIndex >= 3.5 && uProfileIndex < 4.5) {
          radialScale = hitsTower > 0.5 ? 0.80 : mix(0.82, 0.12, smoothstep(0.78, 1.0, vClamped));
        } else {
          float pinch = hitsTower > 0.5 ? 0.88 : mix(0.78, 1.04, sin(vClamped * 3.14159265));
          radialScale = pinch * (hitsTower > 0.5 ? 1.0 : mix(1.0, 0.16, smoothstep(0.82, 1.0, vClamped)));
        }

        vec3 localPos = vec3(position.x * radialScale, position.y, position.z * radialScale);
        vec3 worldPos = (instModel * vec4(localPos, 1.0)).xyz;
        vec3 worldNormal = safeNormalize3(mat3(instModel) * vec3(position.x, 0.0, position.z));
        vec3 viewDir = safeNormalize3(cameraPosition - worldPos);
        vEdgeGrazing = pow(clamp(abs(dot(worldNormal, viewDir)), 0.0, 1.0), 2.05);

        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProfileIndex;

      varying vec2 vUv;
      varying vec3 vHaloColor;
      varying vec3 vSecondaryColor;
      varying float vBeamLength;
      varying float vOpacityScale;
      varying float vEdgeGrazing;
      varying float vElemStyle;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float flowNoise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        float axial = vUv.y * max(2.2, vBeamLength * 0.85);
        float axialFade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.93, vUv.y);
        float theta = vUv.x * 6.2831853;
        float cT = cos(theta);
        float sT = sin(theta);

        vec3 hdrRgb = vec3(0.0);
        float alpha = 0.0;

        if (vElemStyle > 0.5) {
          if (vElemStyle < 1.5) {
            // 1. CRYSTAL_SPLITTER: 3D Prismatic Diamond Sparkles & Spectral Crystal Motes!
            vec2 spUv = vec2((cT + 1.0) * 6.0 + sT * 2.5, axial * 2.4 - uTime * 7.5);
            vec2 spF = fract(spUv) - 0.5;
            float spRnd = hash12(floor(spUv) + 11.7);
            float prismMote = step(0.82, spRnd) * exp(-dot(spF, spF) * 72.0);
            float silk = pow(max(0.0, cos(theta * 2.0 - axial * 1.4 + uTime * 3.8)), 10.0);
            vec3 dispCol = mix(vec3(1.15, 0.88, 0.34), vec3(0.45, 0.96, 1.15), 0.5 + 0.5 * cT);
            hdrRgb = (dispCol * (silk * 0.92) + vec3(1.5, 1.45, 1.25) * (prismMote * 1.65)) * vEdgeGrazing;
            alpha = (silk * 0.44 + prismMote * 0.84) * vEdgeGrazing;
          } else if (vElemStyle < 2.5) {
            // 2. THERMAL_RUBY: Twin 3D Braided Crimson-Gold Fire Helices & Flying Caldera Embers!
            float hPhase = axial * 2.65 - uTime * 8.2;
            float turb = flowNoise2D(vec2(cT * 2.5 + sT * 2.5, axial * 3.0 - uTime * 11.0));
            float wTheta = theta + (turb - 0.5) * 0.85;
            float rope = pow(max(max(0.0, cos(wTheta - hPhase)), max(0.0, -cos(wTheta - hPhase))), 7.5);
            vec2 embUv = vec2((cT * 0.5 + 0.5) * 8.5 + sT * 2.8, axial * 3.0 - uTime * 12.5);
            vec2 embF = fract(embUv) - 0.5;
            float embRnd = hash12(floor(embUv) + 21.3);
            float ember = step(0.81, embRnd) * exp(-dot(embF, embF) * 68.0);
            vec3 rubyFire = mix(vec3(1.04, 0.08, 0.22), vec3(1.32, 0.52, 0.06), turb);
            hdrRgb = (rubyFire * (rope * 1.42) + vec3(1.58, 1.16, 0.22) * (ember * 1.75)) * vEdgeGrazing;
            alpha = (rope * 0.78 + ember * 0.86) * vEdgeGrazing;
          } else if (vElemStyle < 3.5) {
            // 3. CRYO_SAPPHIRE: 3D Crystalline Frost Spirals & Drifting Arctic Snow-Stars!
            float frostHelix = pow(max(0.0, cos(theta * 2.0 - axial * 1.65 + uTime * 3.4)), 12.0);
            vec2 iceUv = vec2((cT + 1.0) * 6.5 + sT * 2.2, axial * 2.6 - uTime * 3.6);
            vec2 iceF = fract(iceUv) - 0.5;
            float iceRnd = hash12(floor(iceUv) + 33.9);
            float iceCrystal = step(0.80, iceRnd) * exp(-dot(iceF, iceF) * 74.0);
            hdrRgb = (vec3(0.08, 0.78, 1.12) * (frostHelix * 1.18) + vec3(1.15, 1.48, 1.65) * (iceCrystal * 1.75)) * vEdgeGrazing;
            alpha = (frostHelix * 0.56 + iceCrystal * 0.88) * vEdgeGrazing;
          } else if (vElemStyle < 4.5) {
            // 4. ARC_EMERALD: Free-Floating 3D Helical Jade-Emerald & Volt-Gold Lightning Filaments!
            float nA = (flowNoise2D(vec2(axial * 3.6 - uTime * 14.0, 2.3)) - 0.5) * 2.1;
            float nB = (flowNoise2D(vec2(axial * 4.0 - uTime * 16.0, 7.9)) - 0.5) * 2.1;
            float arc1 = pow(max(0.0, cos(theta - (axial * 1.85 - uTime * 6.8 + nA))), 34.0);
            float arc2 = pow(max(0.0, cos(theta + (axial * 1.60 - uTime * 5.8 + nB))), 36.0);
            vec2 spUv = vec2((cT + 1.0) * 7.0, axial * 2.8 - uTime * 10.5);
            vec2 spF = fract(spUv) - 0.5;
            float spRnd = hash12(floor(spUv) + 61.3);
            float jadeSpark = step(0.82, spRnd) * exp(-dot(spF, spF) * 72.0);
            hdrRgb = (vec3(0.02, 1.24, 0.34) * (arc1 * 1.68) + vec3(0.68, 1.38, 0.16) * (arc2 * 1.48 + jadeSpark * 1.55)) * vEdgeGrazing;
            alpha = (arc1 * 0.88 + arc2 * 0.86 + jadeSpark * 0.84) * vEdgeGrazing;
          } else if (vElemStyle < 5.5) {
            // 5. SINGULARITY_VOID: 3D Spiraling Cosmic-Amethyst Strands & Astral Star-Sparks!
            float s1 = pow(max(0.0, cos(theta - axial * 1.35 + uTime * 3.8)), 12.0);
            float s2 = pow(max(0.0, cos(theta + axial * 1.15 - uTime * 3.1 + 1.8)), 14.0);
            vec2 vUv2 = vec2((cT + 1.0) * 6.0, axial * 2.5 - uTime * 4.8);
            vec2 vF = fract(vUv2) - 0.5;
            float vRnd = hash12(floor(vUv2) + 47.1);
            float voidStar = step(0.83, vRnd) * exp(-dot(vF, vF) * 78.0);
            hdrRgb = (vec3(1.24, 0.42, 1.48) * (s1 * 1.25) + vec3(0.58, 0.18, 1.18) * (s2 * 1.22) + vec3(1.45, 1.15, 1.6) * (voidStar * 1.65)) * vEdgeGrazing;
            alpha = (s1 * 0.62 + s2 * 0.58 + voidStar * 0.85) * vEdgeGrazing;
          } else {
            // 6. SYNERGY_WEAVE: Dual-Hue 3D Braided Arcane Helices!
            float hA = pow(max(0.0, cos(theta - axial * 2.1 + uTime * 6.4)), 9.0);
            float hB = pow(max(0.0, -cos(theta - axial * 2.1 + uTime * 6.4)), 9.0);
            hdrRgb = (vHaloColor * (hA * 1.52) + vSecondaryColor * (hB * 1.52)) * vEdgeGrazing;
            alpha = (hA * 0.72 + hB * 0.72) * vEdgeGrazing;
          }
        } else if (uProfileIndex >= 1.5 && uProfileIndex < 2.5) {
          // ==================================================================
          // 2. DRAGON_PLASMA: TRUE 3D DOUBLE-HELIX BRAIDED CALDERA FIRE DRAGON!
          //    Muscular separated fire-serpent coils with open gaps & roaring flame tongues!
          // ==================================================================
          float helixPhase = axial * 2.55 - uTime * 6.0;
          float n1 = flowNoise2D(vec2(cT * 2.2 + sT * 2.2, axial * 2.8 - uTime * 9.0));
          float n2 = flowNoise2D(vec2(cT * 4.8 - sT * 4.2 + 4.1, axial * 5.6 - uTime * 13.5));
          float n3 = flowNoise2D(vec2(cT * 8.5 + sT * 7.2 + 9.3, axial * 9.8 - uTime * 18.0));
          float flameTurb = n1 * 0.50 + n2 * 0.34 + n3 * 0.16;

          // Tighter braided fire-serpent ropes (pow 6.2 leaves crisp dark gaps between coils!)
          float warpedTheta = theta + (flameTurb - 0.5) * 0.92;
          float coilA = max(0.0, cos(warpedTheta - helixPhase));
          float coilB = max(0.0, -cos(warpedTheta - helixPhase));
          float dragonRope = pow(max(coilA, coilB), 6.2);

          // High-contrast roaring flame tongues & dragon-scale ridges
          float flameIntensity = dragonRope * (0.48 + 1.15 * pow(flameTurb, 1.15));
          float flameMask = smoothstep(0.10, 0.34, flameIntensity);

          // Crisp 3D orbiting fire sparks flying off the dragon coils
          vec2 embUv = vec2((cT * 0.5 + 0.5) * 9.0 + sT * 3.0, axial * 3.1 - uTime * 11.5);
          vec2 embCell = floor(embUv);
          vec2 embF = fract(embUv) - 0.5;
          float embRnd = hash12(embCell + 13.7);
          float fireEmber = step(0.84, embRnd) * exp(-dot(embF, embF) * 65.0);

          // Rich Caldera Fire ramp (Deep Ruby -> Crimson Red -> Blazing Orange -> Golden Flame Spine; zero pale whiteout!)
          vec3 darkRuby = vec3(0.45, 0.02, 0.03);
          vec3 calderaCrimson = mix(vHaloColor, vec3(0.92, 0.10, 0.08), 0.72);
          vec3 blazingOrange = vec3(1.12, 0.34, 0.03);
          vec3 goldenCrest = mix(vSecondaryColor, vec3(1.36, 0.96, 0.14), 0.76);

          vec3 fireCol = mix(darkRuby, calderaCrimson, smoothstep(0.10, 0.38, flameIntensity));
          fireCol = mix(fireCol, blazingOrange, smoothstep(0.36, 0.68, flameIntensity));
          fireCol = mix(fireCol, goldenCrest, smoothstep(0.68, 1.05, flameIntensity));

          float dragonGrazing = pow(vEdgeGrazing, 0.55);
          hdrRgb = fireCol * (flameMask * 1.24 * dragonGrazing) + goldenCrest * (fireEmber * 1.55);
          alpha = (flameMask * 0.90 + fireEmber * 0.85) * dragonGrazing;
        } else if (uProfileIndex >= 0.5 && uProfileIndex < 1.5) {
          // ==================================================================
          // 1. STARLIGHT_NEBULA: Delicate 3D Spiraling Comet Strands & Pinpoint Diamond Stars
          // ==================================================================
          float n1 = flowNoise2D(vec2(cT * 1.8 + 2.1, axial * 0.92 - uTime * 2.4));
          float n2 = flowNoise2D(vec2(sT * 2.8 - cT * 1.7, axial * 1.75 - uTime * 3.5));
          float nebCloud = pow(clamp(n1 * 0.6 + n2 * 0.4, 0.0, 1.0), 1.9);

          float spiral1 = pow(max(0.0, cos(theta - axial * 1.05 + uTime * 2.6)), 12.0);
          float spiral2 = pow(max(0.0, cos(theta + axial * 0.78 - uTime * 2.1 + 2.0)), 14.0);

          vec2 stUv = vec2((cT + 1.0) * 5.5 + sT * 3.0, axial * 2.5 - uTime * 1.8);
          vec2 stCell = floor(stUv);
          vec2 stF = fract(stUv) - 0.5;
          float stRnd = hash12(stCell + 31.1);
          float tw = 0.45 + 0.55 * sin(uTime * 7.0 + stRnd * 25.0);
          float star3d = step(0.83, stRnd) * tw * exp(-dot(stF, stF) * 78.0);

          vec3 cyanDust = mix(vHaloColor, vec3(0.04, 0.86, 1.0), 0.72);
          vec3 sapphire = vec3(0.08, 0.28, 0.94);
          vec3 deepViolet = mix(vSecondaryColor, vec3(0.46, 0.14, 0.92), 0.74);

          hdrRgb = (
            cyanDust * (spiral1 * 1.15) +
            mix(sapphire, deepViolet, n1) * (nebCloud * 0.55 + spiral2 * 1.05) +
            vec3(0.88, 0.98, 1.0) * (star3d * 1.85)
          ) * vEdgeGrazing;
          alpha = (spiral1 * 0.56 + spiral2 * 0.50 + nebCloud * 0.24 + star3d * 0.85) * vEdgeGrazing;
        } else if (uProfileIndex >= 2.5 && uProfileIndex < 3.5) {
          // ==================================================================
          // 3. AURORA_RIBBON: Crisp Fine-Rayed 3D Vertical Boreal Curtains (Emerald / Cyan / Violet)!
          // ==================================================================
          float curtainH = abs(vUv.x - 0.5) * 2.0;
          float macroWave = 0.5 + 0.5 * sin(axial * 3.4 - uTime * 1.3 + sin(axial * 1.6) * 1.4);
          float fineRays1 = 0.5 + 0.5 * sin(axial * 14.5 + uTime * 2.1);
          float fineRays2 = 0.5 + 0.5 * sin(axial * 27.0 - uTime * 2.8);
          float pillars = pow(macroWave, 1.35) * (0.32 + 0.68 * pow(fineRays1 * 0.6 + fineRays2 * 0.4, 1.6));

          float vertEnvelope = smoothstep(0.03, 0.16, curtainH) * pow(max(0.0, 1.0 - curtainH), 1.25);

          // Tiny pinpoint Boreal starlight motes floating in the curtain
          vec2 mUv = vec2(curtainH * 6.5, axial * 2.2 - uTime * 1.1);
          vec2 mCell = floor(mUv);
          vec2 mF = fract(mUv) - 0.5;
          float mRnd = hash12(mCell + 41.3);
          float tw = 0.5 + 0.5 * sin(uTime * 5.8 + mRnd * 23.0);
          float mote = step(0.84, mRnd) * tw * exp(-dot(mF, mF) * 92.0) * (1.0 - curtainH * 0.35);

          vec3 borealGreen = mix(vHaloColor, vec3(0.08, 0.92, 0.56), 0.72);
          vec3 borealCyan = vec3(0.10, 0.82, 0.98);
          vec3 borealViolet = mix(vSecondaryColor, vec3(0.68, 0.28, 0.98), 0.76);

          float bandHue = 0.5 + 0.5 * sin(axial * 1.55 - uTime * 1.2);
          vec3 curtainCol = mix(borealGreen, borealCyan, smoothstep(0.18, 0.58, curtainH));
          curtainCol = mix(curtainCol, borealViolet, bandHue * smoothstep(0.22, 0.80, curtainH));

          hdrRgb = curtainCol * (pillars * vertEnvelope * 1.22) + vec3(0.82, 1.0, 0.95) * (mote * 1.55);
          alpha = pillars * vertEnvelope * 0.62 + mote * 0.82;
        } else if (uProfileIndex >= 4.5) {
          // ==================================================================
          // 5. ECLIPSE_VORTEX: Free-Floating Jagged 3D Crimson & Electric-Violet Void Lightning!
          // ==================================================================
          float nA = (flowNoise2D(vec2(axial * 3.4 - uTime * 11.0, 2.3)) - 0.5) * 2.1 +
                     (flowNoise2D(vec2(axial * 8.5 - uTime * 16.5, 5.1)) - 0.5) * 0.55;
          float nB = (flowNoise2D(vec2(axial * 3.8 - uTime * 12.5, 7.9)) - 0.5) * 2.1 +
                     (flowNoise2D(vec2(axial * 9.2 - uTime * 17.5, 3.7)) - 0.5) * 0.55;
          float angA = theta - (axial * 1.55 - uTime * 5.4 + nA);
          float angB = theta + (axial * 1.35 - uTime * 4.8 + nB);

          // Razor-thin lightning filaments (pow 36 => ZERO cylinder wall haze!)
          float arcCrimson = pow(max(0.0, cos(angA)), 36.0);
          float arcViolet = pow(max(0.0, cos(angB)), 40.0);

          vec2 spUv = vec2((cT + 1.0) * 6.5, axial * 2.8 - uTime * 9.5);
          vec2 spCell = floor(spUv);
          vec2 spF = fract(spUv) - 0.5;
          float spRnd = hash12(spCell + 53.9);
          float voidSpark = step(0.85, spRnd) * exp(-dot(spF, spF) * 76.0);

          vec3 crimson = mix(vHaloColor, vec3(0.98, 0.12, 0.32), 0.74);
          vec3 violet = mix(vSecondaryColor, vec3(0.66, 0.20, 0.99), 0.76);

          hdrRgb = (
            crimson * (arcCrimson * 1.65 + voidSpark * 1.45) +
            violet * (arcViolet * 1.70) +
            vec3(1.0, 0.82, 0.94) * ((arcCrimson + arcViolet) * 0.42)
          ) * vEdgeGrazing;
          alpha = (arcCrimson * 0.88 + arcViolet * 0.88 + voidSpark * 0.82) * vEdgeGrazing;
        } else if (uProfileIndex < 0.5) {
          // ==================================================================
          // 0. SOLAR_CLASSIC: 3D Conical Stream of Crisp Golden Solar Sparks & Flame Wisps
          // ==================================================================
          float wispN = flowNoise2D(vec2(cT * 2.2 + sT * 2.2, axial * 1.25 - uTime * 6.5));
          float wisps = pow(clamp(wispN, 0.0, 1.0), 2.4) * 0.52;

          vec2 spUv = vec2((cT + 1.0) * 7.5 + sT * 3.5, axial * 2.3 - uTime * 11.8);
          vec2 spCell = floor(spUv);
          vec2 spF = fract(spUv) - 0.5;
          float spRnd = hash12(spCell + 9.4);
          float ember = step(0.80, spRnd) * exp(-spF.x * spF.x * 76.0 - spF.y * spF.y * 20.0);

          vec3 gold = mix(vHaloColor, vec3(1.0, 0.82, 0.22), 0.70);
          vec3 amber = mix(vSecondaryColor, vec3(0.94, 0.36, 0.04), 0.72);

          hdrRgb = (amber * wisps + gold * (ember * 1.95)) * vEdgeGrazing;
          alpha = (wisps * 0.24 + ember * 0.88) * vEdgeGrazing;
        } else {
          // ==================================================================
          // 4. ASTRAL_RUNES: Royal-Sapphire 3D Astral Sheath & Golden Motes
          // ==================================================================
          float stream = 0.5 + 0.5 * sin(theta * 3.0 - axial * 1.2 + uTime * 3.2);
          vec2 mUv = vec2((cT + 1.0) * 5.5, axial * 2.1 - uTime * 5.5);
          vec2 mCell = floor(mUv);
          vec2 mF = fract(mUv) - 0.5;
          float mRnd = hash12(mCell + 27.5);
          float goldMote = step(0.85, mRnd) * exp(-dot(mF, mF) * 74.0);

          vec3 sapph = vec3(0.08, 0.48, 0.98);
          vec3 gold = vec3(1.0, 0.82, 0.22);

          hdrRgb = (sapph * (stream * 0.48) + gold * (goldMote * 1.55)) * vEdgeGrazing;
          alpha = (stream * 0.22 + goldMote * 0.76) * vEdgeGrazing;
        }

        alpha *= axialFade * vOpacityScale;
        if (alpha <= 0.003) discard;
        gl_FragColor = vec4(clamp(hdrRgb * axialFade, vec3(0.0), vec3(1.56)), clamp(alpha, 0.0, 1.0));
      }
    `}),uniforms:o}}function Xr(){return new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      attribute vec3 aRingParams;
      varying vec2 vUv;
      varying vec3 vColor;
      varying float vSpin;
      varying float vVariant;
      varying float vOpacity;

      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(0.99, 0.76, 0.16);
        #endif
        vSpin = aRingParams.x;
        vVariant = aRingParams.y;
        vOpacity = aRingParams.z;

        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vColor;
      varying float vSpin;
      varying float vVariant;
      varying float vOpacity;

      float hash11(float p) {
        p = fract(p * 0.1031);
        p *= p + 33.33;
        p *= p + p;
        return fract(p);
      }

      float sdSegment(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a;
        vec2 ba = b - a;
        float h = clamp(dot(pa, ba) / max(1e-5, dot(ba, ba)), 0.0, 1.0);
        return length(pa - ba * h);
      }

      float crispLine(float dist, float halfWidth) {
        return 1.0 - smoothstep(halfWidth * 0.45, halfWidth * 1.45, dist);
      }

      void main() {
        vec2 rawP = (vUv - 0.5) * 2.0;
        float rSq = dot(rawP, rawP);
        if (rSq >= 0.98) discard;
        float r = sqrt(rSq);

        float cs = cos(vSpin);
        float sn = sin(vSpin);
        vec2 p = vec2(rawP.x * cs - rawP.y * sn, rawP.x * sn + rawP.y * cs);

        float safeX = abs(p.x) < 1e-4 ? (p.x >= 0.0 ? 1e-4 : -1e-4) : p.x;
        float ang = atan(p.y, safeX); // [-PI .. PI]

        // 1. Outer double astrolabe border rings + 48 fine degree ticks
        float outerRing1 = crispLine(abs(r - 0.93), 0.017);
        float outerRing2 = crispLine(abs(r - 0.74), 0.015);
        float tickMask = step(0.93, r) * step(r, 0.965) * pow(abs(cos(ang * 24.0)), 10.0) * 0.75;

        // 2. 24 Engraved Elder-Astral Runic Glyphs inside annulus [0.765 .. 0.905]
        float runes = 0.0;
        if (r > 0.755 && r < 0.915) {
          float sectorCount = 24.0;
          float normAng = (ang + 3.14159265) / 6.2831853 * sectorCount;
          float sectorId = floor(normAng);
          float gx = (fract(normAng) - 0.5) * 2.0; // [-1 .. 1] angularly
          float gy = ((r - 0.835) / 0.072);        // [-1 .. 1] radially
          vec2 gp = vec2(gx, gy);

          float seed = hash11(sectorId * 1.37 + vVariant * 17.0);
          // Primary vertical or angled rune stave
          float dRune = sdSegment(gp, vec2(-0.18, -0.68), vec2(-0.18, 0.68));
          if (seed < 0.34) {
            // Ansuz / Fehu twin diagonal branches
            dRune = min(dRune, sdSegment(gp, vec2(-0.18, 0.55), vec2(0.46, 0.12)));
            dRune = min(dRune, sdSegment(gp, vec2(-0.18, 0.05), vec2(0.44, -0.38)));
          } else if (seed < 0.67) {
            // Dagaz / Othala diamond-cross glyph
            dRune = sdSegment(gp, vec2(-0.44, -0.62), vec2(0.44, 0.62));
            dRune = min(dRune, sdSegment(gp, vec2(-0.44, 0.62), vec2(0.44, -0.62)));
            dRune = min(dRune, sdSegment(gp, vec2(-0.44, -0.62), vec2(-0.44, 0.62)));
          } else {
            // Algiz / Tiwaz trident-chevron glyph
            dRune = sdSegment(gp, vec2(0.0, -0.68), vec2(0.0, 0.68));
            dRune = min(dRune, sdSegment(gp, vec2(0.0, 0.12), vec2(0.48, 0.64)));
            dRune = min(dRune, sdSegment(gp, vec2(0.0, 0.12), vec2(-0.48, 0.64)));
          }
          runes = crispLine(dRune, 0.13) * smoothstep(0.98, 0.78, abs(gx));
        }

        // 3. Inscribed 6-Point Sacred Hexagram (two interlocking equilateral triangles, circumradius 0.74, apothem 0.37)
        vec2 n0 = vec2(0.0, -1.0);
        vec2 n1 = vec2(0.8660254, 0.5);
        vec2 n2 = vec2(-0.8660254, 0.5);
        float h0 = dot(p, n0);
        float h1 = dot(p, n1);
        float h2 = dot(p, n2);

        float triMax1 = max(h0, max(h1, h2));
        float triMax2 = max(-h0, max(-h1, -h2));
        float triEdge1 = crispLine(abs(triMax1 - 0.37), 0.015) * step(r, 0.745);
        float triEdge2 = crispLine(abs(triMax2 - 0.37), 0.015) * step(r, 0.745);

        // 6 small circular planetary sigils nestled inside the 6 star-tips of the hexagram
        float tipSigils = 0.0;
        if (r > 0.40 && r < 0.65) {
          float tipAng = mod(ang + 3.14159265 + 0.5235988, 1.04719755) - 0.5235988;
          vec2 tipLocal = vec2(r * cos(tipAng) - 0.52, r * sin(tipAng));
          tipSigils = crispLine(abs(length(tipLocal) - 0.052), 0.012);
        }

        // 4. Concentric inner compass rings + radial cardinal spokes
        float innerRing1 = crispLine(abs(r - 0.37), 0.014);
        float innerRing2 = crispLine(abs(r - 0.22), 0.012);
        float spokes = step(0.22, r) * step(r, 0.37) * pow(abs(cos(ang * 3.0)), 28.0) * 0.65;

        float goldLines = clamp(
          outerRing1 + outerRing2 + tickMask + runes * 0.92 +
          triEdge1 + triEdge2 + tipSigils * 0.85 + innerRing1 + innerRing2 + spokes,
          0.0,
          1.45
        );

        // Subtle royal-sapphire arcane field inside the golden astrolabe circle
        float sapphireField = (1.0 - smoothstep(0.18, 0.92, r)) * 0.16;

        vec3 radiantGold = mix(vColor, vec3(1.0, 0.78, 0.16), 0.72) * 1.38;
        vec3 hotGoldHighlight = vec3(1.52, 1.34, 0.68);
        vec3 sapphireGlow = vec3(0.10, 0.50, 0.99);

        vec3 hdrRgb =
          mix(radiantGold, hotGoldHighlight, clamp(goldLines - 0.65, 0.0, 1.0) * 0.45) * goldLines +
          sapphireGlow * sapphireField;

        float alpha = clamp((goldLines * 0.94 + sapphireField * 0.85) * vOpacity, 0.0, 0.96);
        if (alpha <= 0.004) discard;
        gl_FragColor = vec4(clamp(hdrRgb, vec3(0.0), vec3(2.15)), alpha);
      }
    `})}function Zr(){const t={value:0};return{material:new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,blending:Jt,side:Me,vertexShader:`
      attribute float aSheet;
      attribute vec2 aVoidSpineParams;
      varying vec2 vUv;
      varying float vSheet;
      varying float vBeamLength;
      varying float vOpacity;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vUv = uv;
        vSheet = aSheet;
        vBeamLength = max(0.5, aVoidSpineParams.x);
        vOpacity = aVoidSpineParams.y;

        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif

        vec3 spineW = (instModel * vec4(0.0, position.y, 0.0, 1.0)).xyz;
        vec3 beamDirW = safeNormalize3(instModel[1].xyz);
        float halfW = 0.5 * length(instModel[0].xyz);

        vec3 toCam = safeNormalize3(cameraPosition - spineW);
        vec3 sidePrimary = cross(beamDirW, toCam);
        if (dot(sidePrimary, sidePrimary) < 1e-6) {
          sidePrimary = vec3(1.0, 0.0, 0.0);
        }
        sidePrimary = safeNormalize3(sidePrimary);

        float signedSide = (uv.x - 0.5) * 2.0;
        vec3 worldPos = spineW + sidePrimary * (signedSide * halfW);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying float vSheet;
      varying float vBeamLength;
      varying float vOpacity;

      void main() {
        if (vSheet > 0.5) discard; // Primary camera-billboarded sheet only for clean dark tendrils
        float d = (vUv.x - 0.5) * 2.0;
        if (abs(d) >= 0.96) discard;

        float axial = vUv.y * max(2.2, vBeamLength * 0.85);
        float axialFade = smoothstep(0.04, 0.14, vUv.y) * smoothstep(0.98, 0.86, vUv.y);

        float coilPath1 = sin(axial * 1.45 - uTime * 4.8) * 0.54;
        float coilPath2 = -sin(axial * 1.08 - uTime * 3.9 + 1.6) * 0.62;
        float darkRibbon1 = exp(-pow((d - coilPath1) * 7.8, 2.0));
        float darkRibbon2 = exp(-pow((d - coilPath2) * 8.6, 2.0));
        float darkMask = max(darkRibbon1, darkRibbon2 * 0.88);

        float rim = smoothstep(0.22, 0.52, darkMask) * (1.0 - smoothstep(0.58, 0.88, darkMask));
        vec3 abyssBlack = vec3(0.012, 0.002, 0.022);
        vec3 crimsonRim = vec3(0.76, 0.06, 0.24);
        vec3 col = mix(abyssBlack, crimsonRim, rim * 0.55);

        float alpha = clamp(darkMask * 0.86 * axialFade * vOpacity, 0.0, 0.90);
        if (alpha <= 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),uTime:t}}function jr(){const t={value:0};return{material:new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,blending:Jt,side:Me,vertexShader:`
      attribute vec2 aOrbParams;
      varying vec2 vUv;
      varying float vOpacity;
      varying float vPhaseSeed;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        vUv = uv;
        vOpacity = aOrbParams.x;
        vPhaseSeed = aOrbParams.y;

        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif
        vec3 centerW = (instModel * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(instModel[0].xyz);
        float sy = length(instModel[1].xyz);

        vec3 toCam = safeNormalize3(cameraPosition - centerW);
        vec3 refUp = abs(toCam.y) > 0.94 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 camRight = safeNormalize3(cross(refUp, toCam));
        vec3 camUp = safeNormalize3(cross(toCam, camRight));

        vec3 worldPos = centerW + camRight * (position.x * sx) + camUp * (position.y * sy);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying float vOpacity;
      varying float vPhaseSeed;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float flowNoise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float rSq = dot(p, p);
        if (rSq >= 0.98) discard;
        float r = sqrt(rSq);

        float safeX = abs(p.x) < 1e-4 ? (p.x >= 0.0 ? 1e-4 : -1e-4) : p.x;
        float ang = atan(p.y, safeX);

        // 1. Pure Abyssal Pitch-Black Event Horizon Sphere (r < 0.285)
        float horizonRadius = 0.285;
        float blackDisc = 1.0 - smoothstep(horizonRadius - 0.012, horizonRadius + 0.010, r);

        // 2. Razor-Sharp Fiery Crimson-Magenta Photon Ring (r ~ 0.296)
        float photonRing = exp(-pow((r - 0.296) * 42.0, 2.0));

        // 3. Swirling Fiery Crimson-Red & Cosmic-Violet Relativistic Accretion Vortex (r in [0.285 .. 0.96])
        float logR = log(max(0.12, r));
        float spiralAng = ang + logR * 3.8 - uTime * 3.2 + vPhaseSeed;
        vec2 swirlCoord = vec2(cos(spiralAng) * 2.6 + sin(spiralAng) * 1.4, r * 5.6 - uTime * 1.7);
        float n1 = flowNoise2D(swirlCoord);
        float n2 = flowNoise2D(swirlCoord * 2.2 + vec2(3.7, -uTime * 2.3));
        float vortexArms = pow(clamp(n1 * 0.58 + n2 * 0.42, 0.0, 1.0), 1.42);

        float accretionEnvelope =
          smoothstep(horizonRadius - 0.008, horizonRadius + 0.055, r) *
          pow(max(0.0, 1.0 - smoothstep(0.30, 0.96, r)), 1.50);

        // Vertical & horizontal relativistic crimson lensing spikes (matching ECLIPSE_VORTEX.jpg!)
        float vertSpike = exp(-p.x * p.x * 115.0) * exp(-abs(p.y) * 2.5) * smoothstep(0.26, 0.31, r) * (1.0 - smoothstep(0.76, 0.98, r));
        float horizSpike = exp(-p.y * p.y * 130.0) * exp(-abs(p.x) * 2.9) * smoothstep(0.26, 0.31, r) * (1.0 - smoothstep(0.76, 0.98, r)) * 0.55;

        // 4. Orbiting Dark Obsidian / Void Debris Shards around the accretion vortex
        float debMask = 0.0;
        if (r > 0.36 && r < 0.88) {
          float orbAng = ang - uTime * (1.15 / max(0.35, r)) + vPhaseSeed;
          vec2 debGrid = vec2((orbAng + 6.2831853) * 3.5, r * 10.0);
          vec2 debCell = floor(debGrid);
          vec2 debF = fract(debGrid) - 0.5;
          float debRnd = hash12(debCell + 19.7);
          debMask = step(0.84, debRnd) * (1.0 - smoothstep(0.12, 0.25, max(abs(debF.x), abs(debF.y))));
        }

        vec3 eventHorizonCol = vec3(0.002, 0.0, 0.005);
        vec3 photonRoseWhite = vec3(1.52, 0.92, 1.22);
        vec3 fieryCrimson = vec3(1.36, 0.09, 0.28);
        vec3 cosmicViolet = vec3(0.58, 0.14, 1.18);
        vec3 deepVoidIndigo = vec3(0.14, 0.04, 0.44);

        // Inner accretion burns fiery crimson-red, outer spiral arms shift into cosmic violet-indigo!
        float radialVioletMix = smoothstep(0.34, 0.68, r);
        float armSwirlMix = 0.5 + 0.5 * sin(spiralAng * 2.0 + n1 * 2.6);
        vec3 vortexCol = mix(fieryCrimson, cosmicViolet, clamp(radialVioletMix * 0.68 + armSwirlMix * 0.42, 0.0, 1.0));
        vortexCol = mix(deepVoidIndigo, vortexCol, smoothstep(0.15, 0.68, vortexArms));

        float glowStrength = accretionEnvelope * (0.34 + 0.96 * vortexArms) + vertSpike * 0.92 + horizSpike;
        vec3 outerRgb =
          vortexCol * glowStrength +
          fieryCrimson * (vertSpike * 0.88 + exp(-pow((r - 0.33) * 18.0, 2.0)) * 0.55) +
          photonRoseWhite * (photonRing * 1.38);

        // Dark obsidian debris shards occlude the bright nebula
        outerRgb = mix(outerRgb, vec3(0.015, 0.003, 0.025), debMask * 0.94);
        float outerAlpha = clamp(photonRing * 0.96 + glowStrength * 0.86 + debMask * 0.90, 0.0, 0.96);

        // Composite pure pitch-black Event Horizon cleanly in the center!
        vec3 finalRgb = mix(outerRgb, eventHorizonCol, blackDisc);
        float finalAlpha = mix(outerAlpha, 0.996, blackDisc) * vOpacity;

        if (finalAlpha <= 0.004) discard;
        gl_FragColor = vec4(clamp(finalRgb, vec3(0.0), vec3(1.80)), clamp(finalAlpha, 0.0, 0.996));
      }
    `}),uTime:t}}function $r(t="#fde68a",e=.55){const o={uColor:{value:new $(t)},uSpin:{value:0},uOpacity:{value:.95},uAnamorphicBoost:{value:e}};return{material:new Ze({uniforms:o,transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      uniform float uSpin;
      varying vec2 vUv;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        vUv = uv;
        vec3 centerW = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(modelMatrix[0].xyz);
        float sy = length(modelMatrix[1].xyz);

        vec3 toCam = safeNormalize3(cameraPosition - centerW);
        vec3 refUp = abs(toCam.y) > 0.94 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 camRight = safeNormalize3(cross(refUp, toCam));
        vec3 camUp = safeNormalize3(cross(toCam, camRight));

        float cs = cos(uSpin);
        float sn = sin(uSpin);
        vec3 rotRight = camRight * cs + camUp * sn;
        vec3 rotUp = -camRight * sn + camUp * cs;

        vec3 worldPos = centerW + rotRight * (position.x * sx) + rotUp * (position.y * sy);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uAnamorphicBoost;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float rSq = dot(p, p);
        if (rSq >= 0.94) discard;
        float r = sqrt(rSq);

        float safeX = abs(p.x) < 1e-4 ? (p.x >= 0.0 ? 1e-4 : -1e-4) : p.x;
        float ang = atan(p.y, safeX);

        float radialWindow = 1.0 - smoothstep(0.60, 0.95, r);
        float pinpointCore = exp(-rSq * 24.0);
        float softHalo = exp(-rSq * 5.8) * radialWindow;

        // Crisp 6-ray optical diffraction spikes + sleek horizontal lens streak
        float rays6 = pow(abs(cos(ang * 3.0)), 18.0) * exp(-r * 2.6) * radialWindow;
        float streak = exp(-p.y * p.y * 58.0) * exp(-abs(p.x) * 3.1) * radialWindow * uAnamorphicBoost;
        float iris = (1.0 - smoothstep(0.018, 0.065, abs(r - 0.36))) * 0.24 * radialWindow;

        vec3 hotWhite = mix(uColor, vec3(1.0, 0.99, 0.94), 0.74);
        vec3 hdrRgb =
          hotWhite * pinpointCore * 2.25 +
          uColor * (rays6 * 1.65 + streak * 1.48 + softHalo * 0.72 + iris);

        float alpha = clamp(
          (pinpointCore + rays6 * 0.82 + streak * 0.68 + softHalo * 0.36 + iris) * uOpacity,
          0.0,
          1.0
        );
        if (alpha <= 0.003) discard;

        gl_FragColor = vec4(clamp(hdrRgb, vec3(0.0), vec3(2.85)), alpha);
      }
    `}),uniforms:o}}function Kr(){return new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,vertexShader:`
      attribute vec3 aFlareParams;
      varying vec2 vUv;
      varying vec3 vColor;
      varying float vOpacity;
      varying float vAnamorphicBoost;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 0.0, 1.0);
      }

      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(0.99, 0.90, 0.54);
        #endif
        float spin = aFlareParams.x;
        vOpacity = aFlareParams.y;
        vAnamorphicBoost = aFlareParams.z;

        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif
        vec3 centerW = (instModel * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(instModel[0].xyz);
        float sy = length(instModel[1].xyz);

        vec3 toCam = safeNormalize3(cameraPosition - centerW);
        vec3 refUp = abs(toCam.y) > 0.94 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 camRight = safeNormalize3(cross(refUp, toCam));
        vec3 camUp = safeNormalize3(cross(toCam, camRight));

        float cs = cos(spin);
        float sn = sin(spin);
        vec3 rotRight = camRight * cs + camUp * sn;
        vec3 rotUp = -camRight * sn + camUp * cs;

        vec3 worldPos = centerW + rotRight * (position.x * sx) + rotUp * (position.y * sy);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vColor;
      varying float vOpacity;
      varying float vAnamorphicBoost;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float rSq = dot(p, p);
        if (rSq >= 0.94) discard;
        float r = sqrt(rSq);

        float safeX = abs(p.x) < 1e-4 ? (p.x >= 0.0 ? 1e-4 : -1e-4) : p.x;
        float ang = atan(p.y, safeX);

        float radialWindow = 1.0 - smoothstep(0.56, 0.95, r);
        float pinpointCore = exp(-rSq * 26.0);
        float softHalo = exp(-rSq * 5.6) * radialWindow;

        // Dual-harmonic cut-crystal refraction rays (6 primary + 8 fine secondary facets)
        float rays6 = pow(abs(cos(ang * 3.0)), 14.0) * exp(-r * 1.95) * radialWindow;
        float rays8 = pow(abs(sin(ang * 4.0 + 0.38)), 22.0) * exp(-r * 2.55) * radialWindow * 0.72;
        float streak = exp(-p.y * p.y * 58.0) * exp(-abs(p.x) * 2.55) * radialWindow * vAnamorphicBoost;

        // Faceted hexagonal crystal bezel + true prismatic RGB dispersion crown inside 3D crystal cores
        float prismStrength = smoothstep(0.25, 0.58, vAnamorphicBoost);
        float hexR = max(abs(p.x) * 0.866025 + abs(p.y) * 0.5, abs(p.y));
        float crystalHexRim = exp(-pow((hexR - 0.44) * 26.0, 2.0)) * prismStrength * radialWindow;
        vec3 spectralIris = vec3(
          exp(-pow((r - 0.32) * 26.0, 2.0)),
          exp(-pow((r - 0.36) * 26.0, 2.0)),
          exp(-pow((r - 0.40) * 26.0, 2.0))
        ) * (0.34 + 0.62 * prismStrength) * radialWindow;

        vec3 hotWhite = mix(vColor, vec3(1.0, 0.99, 0.95), 0.72);
        vec3 hdrRgb =
          hotWhite * (pinpointCore * 1.85 + crystalHexRim * 0.95) +
          vColor * ((rays6 + rays8) * 1.65 + streak * 1.45 + softHalo * 0.55 + crystalHexRim * 0.85) +
          spectralIris * 1.42;

        float irisAlpha = (spectralIris.r + spectralIris.g + spectralIris.b) * 0.42 + crystalHexRim * 0.72;
        float alpha = clamp(
          (pinpointCore * 0.92 + (rays6 + rays8) * 0.86 + streak * 0.68 + softHalo * 0.30 + irisAlpha) * vOpacity,
          0.0,
          1.0
        );
        if (alpha <= 0.003) discard;

        gl_FragColor = vec4(clamp(hdrRgb, vec3(0.0), vec3(1.68)), alpha);
      }
    `})}function Qr(){const t={value:0};return{material:new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute float aWakeOpacity;
      varying vec2 vUv;
      varying vec3 vWakeColor;
      varying float vOpacity;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vWakeColor = instanceColor;
        #else
          vWakeColor = vec3(0.98, 0.75, 0.14);
        #endif
        vOpacity = aWakeOpacity;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWakeColor;
      varying float vOpacity;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        if (abs(x) >= 0.96) discard;

        float lateral = exp(-x * x * 5.2) * (1.0 - smoothstep(0.64, 0.96, abs(x)));
        float axial = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float caustic = 0.64 + 0.36 * sin(vUv.y * 34.0 - uTime * 6.5 + sin(x * 7.0) * 1.4);

        // Sparkling wave-crest glitter reflections (matching SOLAR_CLASSIC.jpg & AURORA_RIBBON.jpg!)
        vec2 glUv = vec2(x * 6.5, vUv.y * 28.0 - uTime * 2.4);
        vec2 glCell = floor(glUv);
        vec2 glF = fract(glUv) - 0.5;
        float glRnd = hash12(glCell);
        float twinkle = 0.5 + 0.5 * sin(uTime * 8.5 + glRnd * 24.0);
        float glitter = step(0.82, glRnd) * twinkle * exp(-dot(glF, glF) * 32.0) * (1.0 - smoothstep(0.55, 0.94, abs(x)));

        float alpha = (lateral * caustic + glitter * 0.95) * axial * vOpacity;
        if (alpha <= 0.002) discard;

        vec3 col = clamp(
          vWakeColor * 1.48 * caustic + mix(vWakeColor, vec3(1.0, 0.97, 0.86), 0.55) * (glitter * 2.15),
          vec3(0.0),
          vec3(3.2)
        );
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
      }
    `}),uTime:t}}const Qs=36,Js=7;class Bl{group=new E;unitBeamRibbonGeo;unit3dShellGeo;unitWaterRibbon;unitStarburstQuad;junctionQuadGeo;runicRingQuadGeo;voidOrbQuadGeo;coherenceRingGeo=new Ya(.62,.74,36);instancedBeams;beamMat;beamUniforms;beamCoreColorAttr;beamHaloColorAttr;beamSecColorAttr;beamParamsAttr;instanced3dShells;shell3dMat;shell3dUniforms;shellHaloColorAttr;shellSecColorAttr;shellParamsAttr;instancedRunicRings;runicRingMat;runicRingParamsAttr;instancedVoidSpines;voidSpineMat;voidSpineTimeUniform;voidSpineParamsAttr;instancedVoidOrbs;voidOrbMat;voidOrbTimeUniform;voidOrbParamsAttr;emitterFlareMesh;emitterFlareMat;emitterFlareUniforms;coherenceFocusRing;coherenceRingMat;instancedWaterWakes;waterWakeMat;waterWakeTimeUniform;waterWakeOpacityAttr;instancedJunctionFlares;junctionFlareMat;junctionFlareParamsAttr;arcLines;arcMat;arcPositions=new Float32Array(Qs*Js*6);arcColors=new Float32Array(Qs*Js*6);arcGeo=new kt;activeBeamEffect="SOLAR_CLASSIC";coherenceCharge01=0;dawnbreakerActive=!1;constructor(){this.unitBeamRibbonGeo=Ks(),this.beamCoreColorAttr=new Et(new Float32Array(Gt*3),3),this.beamCoreColorAttr.setUsage(Oe),this.beamHaloColorAttr=new Et(new Float32Array(Gt*3),3),this.beamHaloColorAttr.setUsage(Oe),this.beamSecColorAttr=new Et(new Float32Array(Gt*3),3),this.beamSecColorAttr.setUsage(Oe),this.beamParamsAttr=new Et(new Float32Array(Gt*4),4),this.beamParamsAttr.setUsage(Oe),this.unitBeamRibbonGeo.setAttribute("aCoreColor",this.beamCoreColorAttr),this.unitBeamRibbonGeo.setAttribute("aHaloColor",this.beamHaloColorAttr),this.unitBeamRibbonGeo.setAttribute("aSecondaryColor",this.beamSecColorAttr),this.unitBeamRibbonGeo.setAttribute("aBeamParams",this.beamParamsAttr);const e=Vr(this.activeBeamEffect);this.beamMat=e.material,this.beamUniforms=e.uniforms,this.instancedBeams=new nt(this.unitBeamRibbonGeo,this.beamMat,Gt),this.instancedBeams.instanceMatrix.setUsage(Oe),this.instancedBeams.count=0,this.instancedBeams.visible=!1,this.instancedBeams.frustumCulled=!1,this.instancedBeams.renderOrder=6;const o=typeof window<"u"&&(window.matchMedia?.("(pointer: coarse)").matches||(navigator.maxTouchPoints??0)>0);this.unit3dShellGeo=o?new we(.5,.5,1,16,12,!0):new we(.5,.5,1,44,56,!0),this.shellHaloColorAttr=new Et(new Float32Array(Gt*3),3),this.shellHaloColorAttr.setUsage(Oe),this.shellSecColorAttr=new Et(new Float32Array(Gt*3),3),this.shellSecColorAttr.setUsage(Oe),this.shellParamsAttr=new Et(new Float32Array(Gt*4),4),this.shellParamsAttr.setUsage(Oe),this.unit3dShellGeo.setAttribute("aHaloColor",this.shellHaloColorAttr),this.unit3dShellGeo.setAttribute("aSecondaryColor",this.shellSecColorAttr),this.unit3dShellGeo.setAttribute("aShellParams",this.shellParamsAttr);const a=qr(this.activeBeamEffect);this.shell3dMat=a.material,this.shell3dUniforms=a.uniforms,this.instanced3dShells=new nt(this.unit3dShellGeo,this.shell3dMat,Gt),this.instanced3dShells.instanceMatrix.setUsage(Oe),this.instanced3dShells.count=0,this.instanced3dShells.visible=!1,this.instanced3dShells.frustumCulled=!1,this.instanced3dShells.renderOrder=7,this.runicRingQuadGeo=new mt(1,1),this.runicRingParamsAttr=new Et(new Float32Array(Mo*3),3),this.runicRingParamsAttr.setUsage(Oe),this.runicRingQuadGeo.setAttribute("aRingParams",this.runicRingParamsAttr),this.runicRingMat=Xr(),this.instancedRunicRings=new nt(this.runicRingQuadGeo,this.runicRingMat,Mo),this.instancedRunicRings.instanceMatrix.setUsage(Oe),this.instancedRunicRings.setColorAt(0,Xe.set("#fbbf24")),this.instancedRunicRings.count=0,this.instancedRunicRings.visible=!1,this.instancedRunicRings.frustumCulled=!1,this.instancedRunicRings.renderOrder=8;const i=Ks();this.voidSpineParamsAttr=new Et(new Float32Array(Gt*2),2),this.voidSpineParamsAttr.setUsage(Oe),i.setAttribute("aVoidSpineParams",this.voidSpineParamsAttr);const r=Zr();this.voidSpineMat=r.material,this.voidSpineTimeUniform=r.uTime,this.instancedVoidSpines=new nt(i,this.voidSpineMat,Gt),this.instancedVoidSpines.instanceMatrix.setUsage(Oe),this.instancedVoidSpines.count=0,this.instancedVoidSpines.visible=!1,this.instancedVoidSpines.frustumCulled=!1,this.instancedVoidSpines.renderOrder=9,this.voidOrbQuadGeo=new mt(1,1),this.voidOrbParamsAttr=new Et(new Float32Array(Gt*2),2),this.voidOrbParamsAttr.setUsage(Oe),this.voidOrbQuadGeo.setAttribute("aOrbParams",this.voidOrbParamsAttr);const n=jr();this.voidOrbMat=n.material,this.voidOrbTimeUniform=n.uTime,this.instancedVoidOrbs=new nt(this.voidOrbQuadGeo,this.voidOrbMat,Gt),this.instancedVoidOrbs.instanceMatrix.setUsage(Oe),this.instancedVoidOrbs.count=0,this.instancedVoidOrbs.visible=!1,this.instancedVoidOrbs.frustumCulled=!1,this.instancedVoidOrbs.renderOrder=10,this.unitWaterRibbon=new mt(.68,1),this.unitStarburstQuad=new mt(1,1),this.junctionQuadGeo=new mt(1,1);const c=$r("#fef08a",.92);this.emitterFlareMat=c.material,this.emitterFlareUniforms=c.uniforms,this.emitterFlareMesh=new u(this.unitStarburstQuad,this.emitterFlareMat),this.emitterFlareMesh.position.set(1.18,4.55,0),this.emitterFlareMesh.scale.setScalar(1.55),this.emitterFlareMesh.frustumCulled=!1,this.emitterFlareMesh.renderOrder=8,this.emitterFlareMesh.visible=!1,this.coherenceRingMat=new $e({color:new $(2.8,2.35,1.05),transparent:!0,opacity:0,blending:et,depthWrite:!1,side:Me}),this.coherenceFocusRing=new u(this.coherenceRingGeo,this.coherenceRingMat),this.coherenceFocusRing.position.set(1.24,4.55,0),this.coherenceFocusRing.renderOrder=8,this.coherenceFocusRing.visible=!1,this.waterWakeOpacityAttr=new Et(new Float32Array(Gt),1),this.waterWakeOpacityAttr.setUsage(Oe),this.unitWaterRibbon.setAttribute("aWakeOpacity",this.waterWakeOpacityAttr);const l=Qr();this.waterWakeMat=l.material,this.waterWakeTimeUniform=l.uTime,this.instancedWaterWakes=new nt(this.unitWaterRibbon,this.waterWakeMat,Gt),this.instancedWaterWakes.instanceMatrix.setUsage(Oe),this.instancedWaterWakes.setColorAt(0,Xe.set("#fbbf24")),this.instancedWaterWakes.count=0,this.instancedWaterWakes.visible=!1,this.instancedWaterWakes.frustumCulled=!1,this.instancedWaterWakes.renderOrder=2,this.junctionFlareParamsAttr=new Et(new Float32Array(Gt*3),3),this.junctionFlareParamsAttr.setUsage(Oe),this.junctionQuadGeo.setAttribute("aFlareParams",this.junctionFlareParamsAttr),this.junctionFlareMat=Kr(),this.instancedJunctionFlares=new nt(this.junctionQuadGeo,this.junctionFlareMat,Gt),this.instancedJunctionFlares.instanceMatrix.setUsage(Oe),this.instancedJunctionFlares.setColorAt(0,Xe.set("#fde68a")),this.instancedJunctionFlares.count=0,this.instancedJunctionFlares.visible=!1,this.instancedJunctionFlares.frustumCulled=!1,this.instancedJunctionFlares.renderOrder=7,this.group.add(this.emitterFlareMesh,this.coherenceFocusRing,this.instancedBeams,this.instanced3dShells,this.instancedRunicRings,this.instancedVoidSpines,this.instancedVoidOrbs,this.instancedWaterWakes,this.instancedJunctionFlares),this.arcGeo.setAttribute("position",new dt(this.arcPositions,3)),this.arcGeo.setAttribute("color",new dt(this.arcColors,3)),this.arcGeo.setDrawRange(0,0),this.arcMat=new pn({vertexColors:!0,transparent:!0,opacity:.96,blending:et,depthWrite:!1}),this.arcLines=new mn(this.arcGeo,this.arcMat),this.arcLines.frustumCulled=!1,this.arcLines.visible=!1,this.group.add(this.arcLines)}setBeamEffect(e){this.activeBeamEffect=e}setCoherenceCharge(e){this.coherenceCharge01=Math.max(0,Math.min(1,e))}setDawnbreakerActive(e){this.dawnbreakerActive=e}update(e,o,a,i,r){if(this.group.visible=i,!i)return;const n=r?.beamEffectId??this.activeBeamEffect,c=sa[n]??sa.SOLAR_CLASSIC,l=r?.coherenceCharge01!==void 0?Math.max(0,Math.min(1,r.coherenceCharge01)):this.coherenceCharge01,h=r?.dawnbreakerActive??this.dawnbreakerActive,s=r?.reduceFlashes?.62:1,p=1/(1+Math.max(0,e.length-3)*.075),m=s*(.32+.68*p),v=(r?.reduceFlashes?.84:1)*(.62+.38*p),w=.68+.32*p;let d=null;for(let W=0;W<e.length;W++){const L=e[W];if(L.depth===0&&!L.isAutonomousPulse&&!L.isSpireCelestialBeam&&!L.isTeslaSeaFence&&Math.hypot(L.startX,L.startZ)<1.8){d=L;break}}if(d){const W=d.dirX*1.38,L=d.dirZ*1.38;this.emitterFlareMesh.visible=!0,this.emitterFlareMesh.position.set(W,4.54,L);const q=(h?1.42:1.18+l*.16)*w*(.95+.06*Math.sin(a*11));if(this.emitterFlareMesh.scale.setScalar(q),this.emitterFlareUniforms.uSpin.value=a*.55,this.emitterFlareUniforms.uOpacity.value=(h?.88:.82)*s*(.38+.62*p),Xe.set(h?"#fef9c3":c.haloColorHex),Xe.lerp(g.colA.setRGB(1,.95,.84),.38),this.emitterFlareUniforms.uColor.value.copy(Xe),l>.12){this.coherenceFocusRing.visible=!0,this.coherenceFocusRing.position.set(d.dirX*1.4,4.52,d.dirZ*1.4),this.coherenceFocusRing.lookAt(d.dirX*4.2,4.52-.65,d.dirZ*4.2);const j=.68-l*.26;this.coherenceFocusRing.scale.setScalar(j),this.coherenceFocusRing.rotateZ(-a*(2.2+l*4.2)),this.coherenceRingMat.opacity=l*.38}else this.coherenceFocusRing.visible=!1}else this.emitterFlareMesh.visible=!1,this.coherenceFocusRing.visible=!1;qs(this.beamUniforms,n),qs(this.shell3dUniforms,n),this.beamUniforms.uTime.value=a,this.shell3dUniforms.uTime.value=a,this.waterWakeTimeUniform.value=a,this.voidSpineTimeUniform.value=a,this.voidOrbTimeUniform.value=a;const f=Ur(n),x=Yr(n),y=n==="ASTRAL_RUNES",b=n==="ECLIPSE_VORTEX";let S=0,P=0,k=0,A=0,C=0,O=0,G=0;const U=Math.min(e.length,Gt);for(let W=0;W<U;W++){const L=e[W],q=!!L.isSpireCelestialBeam,j=!!L.isTeslaSeaFence,_=!!L.isPhotonBarrierWall,I=j||_,Y=!!L.isAutonomousPulse,V=!!L.hitModuleId,T=L.depth===0&&!Y&&!q&&!I&&Math.hypot(L.startX,L.startZ)<1.8,X=q?6.8:j?.68:_?.82:L.startAnchorY??(T?4.54:1.72),K=j?.68:_?.82:L.endAnchorY??(V?1.72:.56);T?aa.set(L.dirX*1.38,X,L.dirZ*1.38):aa.set(L.startX,X,L.startZ),da.set(L.endX,K,L.endZ),Pa.subVectors(da,aa);const Z=Pa.length();if(Z<.05)continue;La.addVectors(aa,da).multiplyScalar(.5),Pa.normalize(),go.setFromUnitVectors(Br,Pa);const H=Y?.68+.32*Math.sin(a*16+W*1.7):1,N=L.depth===0?1-l*.14:1,B=L.depth===0?1+l*.38:1,z=h||L.synergyId==="PRISMATIC_OMNI"&&L.width>1.85,D=z||I||L.synergyId!=="SOLAR_PURE",ae=Go(n);let re=0,Se=c.haloColorHex,De=ae.secondaryHex,Ge=!1;if(z||L.synergyId==="PRISMATIC_OMNI"){re=6,Ge=!0;const Fe=(a*.55+W*.14)%1,Le=(Fe+.38)%1;g.colC.setHSL(Fe,.96,.6),Zs.setHSL(Le,.96,.6),Se="#fde047",De="#38bdf8"}else L.synergyId==="THERMAL_RUBY"?(re=2,Se="#f43f5e",De="#fb923c"):L.synergyId==="CRYO_SAPPHIRE"||_?(re=3,Se="#06b6d4",De="#3b82f6"):L.synergyId==="ARC_EMERALD"||j?(re=4,Se="#10b981",De="#22d3ee"):L.synergyId==="SINGULARITY_VOID"?(re=5,Se="#c084fc",De="#7e22ce"):L.synergyId==="PYRO_STORM"?(re=6,Se="#f43f5e",De="#10b981"):L.synergyId==="ULTRAMARINE_PLASMA"?(re=6,Se="#f43f5e",De="#38bdf8"):L.synergyId==="ZERO_SUPERCONDUCTOR"?(re=6,Se="#06b6d4",De="#10b981"):(L.depth>0||Y)&&(re=1,Se="#fbbf24",De="#38bdf8");const ft=Go(n,re>.5?Se:void 0),Bt=I?Math.min(.56,L.width*.48):(L.depth===0?.74:.64)+Math.min(.2,Math.max(0,L.width-.85)*.12),lt=Bt*(Y?.58:1)*(h?1.24:z?1.14:1)*N,ht=I?Bt:re>.5?lt*1.16:lt*f;g.v3b.set(ht,Z,ht),g.m4a.compose(La,go,g.v3b),this.instancedBeams.setMatrixAt(S,g.m4a);const vt=z?"#ffffff":re>.5?L.coreHex:n==="ECLIPSE_VORTEX"?"#ffe4e6":c.coreColorHex;Xe.set(vt);const it=1.38*v;this.beamCoreColorAttr.setXYZ(S,Math.min(it,(Xe.r*.92+.09)*B*v),Math.min(it,(Xe.g*.92+.09)*B*v),Math.min(it,(Xe.b*.92+.09)*B*v)),Ge?(Xe.copy(g.colC),g.colA.copy(Zs)):(Xe.set(re>.5?Se:ft.haloHex),g.colA.set(re>.5?De:ft.secondaryHex)),this.beamHaloColorAttr.setXYZ(S,Xe.r,Xe.g,Xe.b),this.beamSecColorAttr.setXYZ(S,g.colA.r,g.colA.g,g.colA.b);const ye=I?1:V?2:0,pe=(Y?.72*H:.94)*m;if(this.beamParamsAttr.setXYZW(S,Z,pe,ye,re),S++,!I&&Z>=1.05){const Fe=re>.5?lt*1.18:lt*x;g.v3b.set(Fe,Z,Fe),g.m4a.compose(La,go,g.v3b),this.instanced3dShells.setMatrixAt(P,g.m4a),this.shellHaloColorAttr.setXYZ(P,Xe.r,Xe.g,Xe.b),this.shellSecColorAttr.setXYZ(P,g.colA.r,g.colA.g,g.colA.b),this.shellParamsAttr.setXYZW(P,Z,pe,V?1:0,re),P++}if(y&&re<.5&&!I&&Z>=1.85&&k<Mo){const Fe=Math.min(6,Math.max(2,Math.floor(Z/1.38)));g.qa.setFromUnitVectors(zr,Pa);const Le=L.depth===0?1:.72,J=h?1.16:1;for(let xe=0;xe<Fe&&k<Mo;xe++){const Be=.11+xe/Math.max(1,Fe-1)*.67;g.v3a.lerpVectors(aa,da,Fe===1?.5:Be);const tt=$s[xe%$s.length]*Le*J;g.v3b.set(tt,tt,1),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedRunicRings.setMatrixAt(k,g.m4a),g.colB.set(D?ft.haloHex:"#fbbf24"),D&&g.colB.lerp(g.colC.set("#fbbf24"),.58),this.instancedRunicRings.setColorAt(k,g.colB);const at=xe%2===0?1:-1,Ie=.52+xe%3*.16;this.runicRingParamsAttr.setXYZ(k,a*Ie*at+xe*1.047,xe+W*3,pe*(L.depth===0?.95:.8)),k++}}if(b&&re<.5&&!I&&Z>=1.2){const Fe=ht*.92;if(g.v3b.set(Fe,Z,Fe),g.m4a.compose(La,go,g.v3b),this.instancedVoidSpines.setMatrixAt(A,g.m4a),this.voidSpineParamsAttr.setXY(A,Z,pe),A++,(T||!V&&Z>=2.2)&&C<Gt){let Le;T&&!V?Le=Z>11.2?7.2:Z*.72:T&&V?Le=Z*.6:Le=Math.min(Z*.82,8.2),g.v3a.copy(aa).addScaledVector(Pa,Le),g.v3a.y=Math.max(1.05,g.v3a.y),g.qa.identity();const J=(T?V?1.12:1.56:Math.min(1.15,Math.max(.86,lt*1.48)))*(h?1.18:1),xe=.97+.04*Math.sin(a*7.2+W*1.3);g.v3b.setScalar(J*xe),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedVoidOrbs.setMatrixAt(C,g.m4a),this.voidOrbParamsAttr.setXY(C,Math.min(1,pe*1.08),W*2.17),C++}}if(!q){const Fe=Math.hypot(da.x-aa.x,da.z-aa.z),Le=Math.atan2(da.x-aa.x,da.z-aa.z);g.v3a.set(La.x,Lr,La.z),g.eulerA.set(-Math.PI/2,0,Le),g.qa.setFromEuler(g.eulerA),g.v3b.set(lt*.42*ft.wakeWidthMultiplier,Math.max(.15,Fe),1),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedWaterWakes.setMatrixAt(O,g.m4a),Xe.set(re>.5?Se:ft.waterWakeHex),this.instancedWaterWakes.setColorAt(O,Xe);const J=(L.depth===0?.16:.18)*m;this.waterWakeOpacityAttr.setX(O,Y?J*.65*H:J),O++}if(G<Gt){const Fe=.95+.09*Math.sin(a*11.5+W),Le=!V&&Z<22,J=(V?Math.min(1.56,Math.max(1.18,lt*1.72)):Le?Math.min(.9,Math.max(.64,lt*1.02)):Math.min(.46,Math.max(.32,lt*.54)))*w;g.v3a.copy(da),g.qa.identity(),g.v3b.setScalar(Fe*J),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedJunctionFlares.setMatrixAt(G,g.m4a),Xe.set(re>.5?Se:c.haloColorHex),this.instancedJunctionFlares.setColorAt(G,Xe),this.junctionFlareParamsAttr.setXYZ(G,a*(V?.95:-1.55)+W*.7,(Y?.38*H:V?.82:Le?.66:.36)*s*p,V?.8:Le?.4:.2),G++}if(L.depth>0&&!Y&&!I&&!q&&G<Gt){const Fe=Math.min(1.92,Math.max(1.36,lt*2.1))*w;g.v3a.copy(aa).addScaledVector(Pa,.28),g.qa.identity(),g.v3b.setScalar(Fe*(.95+.08*Math.cos(a*11+W))),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedJunctionFlares.setMatrixAt(G,g.m4a),Xe.set(Se),this.instancedJunctionFlares.setColorAt(G,Xe),this.junctionFlareParamsAttr.setXYZ(G,-a*.95+W*1.1,.82*s*p,.84),G++}}this.instancedBeams.count=S,this.instancedBeams.visible=S>0,S>0&&(this.instancedBeams.instanceMatrix.needsUpdate=!0,this.beamCoreColorAttr.needsUpdate=!0,this.beamHaloColorAttr.needsUpdate=!0,this.beamSecColorAttr.needsUpdate=!0,this.beamParamsAttr.needsUpdate=!0),this.instanced3dShells.count=P,this.instanced3dShells.visible=P>0,P>0&&(this.instanced3dShells.instanceMatrix.needsUpdate=!0,this.shellHaloColorAttr.needsUpdate=!0,this.shellSecColorAttr.needsUpdate=!0,this.shellParamsAttr.needsUpdate=!0),this.instancedRunicRings.count=k,this.instancedRunicRings.visible=k>0,k>0&&(this.instancedRunicRings.instanceMatrix.needsUpdate=!0,this.instancedRunicRings.instanceColor&&(this.instancedRunicRings.instanceColor.needsUpdate=!0),this.runicRingParamsAttr.needsUpdate=!0),this.instancedVoidSpines.count=A,this.instancedVoidSpines.visible=A>0,A>0&&(this.instancedVoidSpines.instanceMatrix.needsUpdate=!0,this.voidSpineParamsAttr.needsUpdate=!0),this.instancedVoidOrbs.count=C,this.instancedVoidOrbs.visible=C>0,C>0&&(this.instancedVoidOrbs.instanceMatrix.needsUpdate=!0,this.voidOrbParamsAttr.needsUpdate=!0),this.instancedWaterWakes.count=O,this.instancedWaterWakes.visible=O>0,O>0&&(this.instancedWaterWakes.instanceMatrix.needsUpdate=!0,this.instancedWaterWakes.instanceColor&&(this.instancedWaterWakes.instanceColor.needsUpdate=!0),this.waterWakeOpacityAttr.needsUpdate=!0),this.instancedJunctionFlares.count=G,this.instancedJunctionFlares.visible=G>0,G>0&&(this.instancedJunctionFlares.instanceMatrix.needsUpdate=!0,this.instancedJunctionFlares.instanceColor&&(this.instancedJunctionFlares.instanceColor.needsUpdate=!0),this.junctionFlareParamsAttr.needsUpdate=!0),this.arcGeo.setDrawRange(0,0),this.arcLines.visible=!1}getWarmupMaterials(){return[this.emitterFlareMat,this.coherenceRingMat,this.arcMat]}getInstancedWarmupMaterials(){return[this.runicRingMat,this.waterWakeMat,this.junctionFlareMat]}getInstancedNoColorWarmupMaterials(){return[this.beamMat,this.shell3dMat,this.voidSpineMat,this.voidOrbMat]}dispose(){this.group.traverse(e=>{e instanceof nt&&e.dispose()}),this.unitBeamRibbonGeo.dispose(),this.unit3dShellGeo.dispose(),this.runicRingQuadGeo.dispose(),this.instancedVoidSpines.geometry.dispose(),this.voidOrbQuadGeo.dispose(),this.unitWaterRibbon.dispose(),this.unitStarburstQuad.dispose(),this.junctionQuadGeo.dispose(),this.coherenceRingGeo.dispose(),this.emitterFlareMat.dispose(),this.coherenceRingMat.dispose(),this.beamMat.dispose(),this.shell3dMat.dispose(),this.runicRingMat.dispose(),this.voidSpineMat.dispose(),this.voidOrbMat.dispose(),this.waterWakeMat.dispose(),this.junctionFlareMat.dispose(),this.arcGeo.dispose(),this.arcMat.dispose()}}const $t=128,Ln=new Ee,So=new R,Ia=new R,en=new dn,ga=new R,tn=new $("#fde047"),an=new $("#334155"),on=new $("#f43f5e");let xo=null;function ss(t){let e=0;for(let h=0;h<t.length;h++){const s=t[h].geo,p=s.getIndex();e+=p?p.count:s.attributes.position.count}const o=new Float32Array(e*3),a=new Float32Array(e*3),i=new Float32Array(e*2),r=new Float32Array(e*3),n=new Float32Array(e);let c=0;for(let h=0;h<t.length;h++){const{geo:s,relMatrix:p,color:m,role:v}=t[h],w=s.attributes.position,d=s.attributes.normal,f=s.attributes.uv,x=s.getIndex(),y=Math.floor((x?x.count:w.count)/3),b=p.determinant()<0;en.getNormalMatrix(p);const S=m.r,P=m.g,k=m.b;for(let A=0;A<y;A++){const C=A*3,O=x?x.getX(C):C,G=x?x.getX(C+1):C+1,U=x?x.getX(C+2):C+2,q=[O,b?U:G,b?G:U];for(let j=0;j<3;j++){const _=q[j],I=c*3,Y=c*2;if(So.fromBufferAttribute(w,_).applyMatrix4(p),o[I]=So.x,o[I+1]=So.y,o[I+2]=So.z,d){Ia.fromBufferAttribute(d,_).applyMatrix3(en);const V=Ia.lengthSq();V>1e-10?Ia.multiplyScalar(1/Math.sqrt(V)):Ia.set(0,1,0),a[I]=Ia.x,a[I+1]=Ia.y,a[I+2]=Ia.z}else a[I]=0,a[I+1]=1,a[I+2]=0;f?(i[Y]=f.getX(_),i[Y+1]=f.getY(_)):(i[Y]=0,i[Y+1]=0),r[I]=S,r[I+1]=P,r[I+2]=k,n[c]=v,c++}}}const l=new kt;return l.setAttribute("position",new dt(o,3)),l.setAttribute("normal",new dt(a,3)),l.setAttribute("uv",new dt(i,2)),l.setAttribute("color",new dt(r,3)),l.setAttribute("aPartRole",new dt(n,1)),l}function sn(){if(xo)return xo;const t=new mt(1.78,1.78,16,16);return t.rotateX(-Math.PI/2),xo=t,xo}function Jr(t){return new Ze({uniforms:{uTime:t,uColor:{value:new $(1.25,1.05,.45)}},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.29;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r >= 0.94 || r < 0.34) discard;

        float safeX = abs(p.x) < 1e-4 ? 1e-4 : p.x;
        float ang = atan(p.y, safeX);

        // Delicate engraved astrolabe double-filigree around the Elite/Warlord's waterline base (ZERO mid-air plastic cones!)
        float outerRing = exp(-pow((r - 0.80) * 44.0, 2.0));
        float arcGap = smoothstep(-0.15, 0.35, cos(ang * 4.0));
        float innerRing = exp(-pow((r - 0.66) * 52.0, 2.0)) * (0.35 + 0.65 * arcGap);
        float compassTicks = pow(max(0.0, cos(ang * 4.0)), 18.0) * exp(-pow((r - 0.73) * 18.0, 2.0));
        float softHalo = exp(-pow((r - 0.74) * 9.5, 2.0)) * 0.22;

        float filigree = outerRing * 0.78 + innerRing * 0.62 + compassTicks * 0.85 + softHalo;
        float outerFeather = 1.0 - smoothstep(0.84, 0.94, r);
        float alpha = clamp(filigree * outerFeather * 0.68, 0.0, 0.58);
        if (alpha <= 0.004) discard;

        vec3 tint = clamp(uColor, vec3(0.15), vec3(1.35));
        vec3 col = mix(tint, vec3(1.35, 1.32, 1.25), clamp(compassTicks * 0.65 + outerRing * 0.25, 0.0, 1.0));
        gl_FragColor = vec4(col * alpha * 1.25, alpha);
      }
    `})}function el(){const t=new mt(1.12,.12),e=new mt(1.06,.082),o=ss([{geo:t,relMatrix:new Ee().makeTranslation(0,0,-.005),color:new $("#ffffff"),role:0},{geo:e,relMatrix:Ln,color:new $("#020617"),role:0}]);return t.dispose(),e.dispose(),o}function tl(t){return new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:Jt,side:Me,vertexShader:`
      uniform float uTime;
      attribute vec3 aWakeParams;
      varying vec2 vLocalXZ;
      varying vec3 vWakeColor;
      varying vec3 vWakeParams;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        #ifdef USE_INSTANCING_COLOR
          vWakeColor = instanceColor;
        #else
          vWakeColor = vec3(0.13, 0.83, 0.93);
        #endif
        vWakeParams = aWakeParams;
        mat4 instM = modelMatrix;
        #ifdef USE_INSTANCING
          instM = modelMatrix * instanceMatrix;
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.23;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;
      varying vec3 vWakeColor;
      varying vec3 vWakeParams;

      void main() {
        float localTime = uTime + vWakeParams.x;
        float speedFactor = vWakeParams.y;
        float wakeOpacity = vWakeParams.z;

        vec2 p = vLocalXZ;
        vec2 qNorm = vec2((p.x + 0.32) / 1.62, p.y / 1.34);
        float quadEdgeFade = 1.0 - smoothstep(0.76, 0.98, length(qNorm));
        if (quadEdgeFade <= 0.002) discard;

        vec2 pPool = vec2((p.x + 0.06) / 1.18, p.y / 0.98);
        float rPool = length(pPool);
        float poolShimmer = 0.86 + 0.14 * sin(rPool * 7.5 - localTime * 3.4 + sin(p.y * 5.0) * 0.8);
        float poolMask = (1.0 - smoothstep(0.16, 1.0, rPool)) * poolShimmer * quadEdgeFade;
        float poolAlpha = poolMask * 0.075;
        vec3 poolColor = clamp(vWakeColor * 0.78 + vec3(0.04, 0.14, 0.22), vec3(0.0), vec3(0.96));

        float rHull = length(vec2((p.x - 0.08) * 0.86, p.y * 1.04));
        float safeHX = abs(p.x - 0.08) < 1e-4 ? 1e-4 : (p.x - 0.08);
        float hullAng = atan(p.y, safeHX);
        float churn = 0.68 + 0.32 * sin(hullAng * 8.0 - localTime * 5.2 + rHull * 8.5);
        float hullRing = (1.0 - smoothstep(0.0, 0.15, abs(rHull - 0.56))) * churn;

        float bowArcX = 0.76 - p.y * p.y * 0.82;
        float bowMask = step(-0.22, p.x) * (1.0 - smoothstep(0.66, 1.04, abs(p.y)));
        float bowRipple = 0.82 + 0.18 * cos(p.y * 9.0 - localTime * 5.6);
        float bowHorseshoe = (1.0 - smoothstep(0.0, 0.17, abs(p.x - bowArcX))) * bowMask * bowRipple;

        float outerBowArcX = 0.98 - p.y * p.y * 0.72;
        float outerBow =
          (1.0 - smoothstep(0.0, 0.10, abs(p.x - outerBowArcX))) *
          step(0.05, p.x) *
          (1.0 - smoothstep(0.50, 0.88, abs(p.y))) *
          0.52;

        float trailDist = max(0.0, 0.46 - p.x);
        float sternFade = (1.0 - smoothstep(0.42, 2.24, trailDist)) * step(p.x, 0.50);
        float vWave = 0.62 + 0.38 * sin(trailDist * 9.8 - localTime * (4.6 + speedFactor * 2.0));

        float vOuterHalfZ = 0.24 + trailDist * 0.44;
        float vOuter =
          (1.0 - smoothstep(0.0, 0.13 + trailDist * 0.045, abs(abs(p.y) - vOuterHalfZ))) *
          vWave *
          sternFade;

        float vInnerHalfZ = 0.10 + trailDist * 0.22;
        float vInner =
          (1.0 - smoothstep(0.0, 0.09 + trailDist * 0.03, abs(abs(p.y) - vInnerHalfZ))) *
          (0.58 + 0.42 * cos(trailDist * 11.2 - localTime * 5.2)) *
          sternFade *
          0.68;

        float foamMask = clamp(
          max(bowHorseshoe, hullRing * 0.72) + outerBow + vOuter * 0.94 + vInner * 0.68,
          0.0,
          1.0
        ) * quadEdgeFade;
        float foamAlpha = foamMask * 0.62;
        vec3 foamWhiteCyan = vec3(0.88, 0.975, 1.0);

        // Grounding Contact AO Shadow Disc beneath creature hull (works across ALL quality presets including mobile!)
        float aoShadow = (1.0 - smoothstep(0.18, 0.74, rHull)) * 0.56 * quadEdgeFade;
        float baseAlpha = max(poolAlpha, aoShadow);
        vec3 baseCol = mix(poolColor, vec3(0.01, 0.03, 0.08), clamp(aoShadow / max(baseAlpha, 1e-4), 0.0, 1.0));

        float outAlpha = clamp(baseAlpha + foamAlpha * (1.0 - baseAlpha * 0.52), 0.0, 0.94) * clamp(wakeOpacity, 0.0, 1.0);
        if (outAlpha < 0.008) discard;

        float foamMix = smoothstep(0.08, 0.62, foamAlpha / max(baseAlpha + foamAlpha, 1e-4));
        vec3 outCol = mix(baseCol, foamWhiteCyan, foamMix);
        gl_FragColor = vec4(clamp(outCol, vec3(0.0), vec3(1.18)), outAlpha);
      }
    `})}function al(t,e,o,a){const i=Na[t];if(t==="SHARD_RAY")e.leftOuterWingPivot=void 0,e.rightOuterWingPivot=void 0,e.heartCrystal=void 0;else if(t==="VOID_MINNOW_SWARM"&&e.minnowPivots){const y=new E;y.userData.baseY=0,y.userData.baseZ=0;const b=new E;b.userData.baseY=0,b.userData.baseZ=0,e.heartCrystal&&y.add(e.heartCrystal);for(let S=0;S<e.minnowPivots.length;S++)(S%2===0?y:b).add(e.minnowPivots[S]);e.bodyRoot.add(y,b),e.minnowPivots=[y,b],e.minnowTailPivots=void 0,e.heartCrystal=void 0}else if(t==="OBSIDIAN_CRAB"&&e.legPivots&&e.legPivots.length===6){const y=new E;y.userData.baseRotY=0,y.userData.side=1;const b=new E;b.userData.baseRotY=0,b.userData.side=-1,y.add(e.legPivots[0],e.legPivots[2],e.legPivots[4]),b.add(e.legPivots[1],e.legPivots[3],e.legPivots[5]),e.bodyRoot.add(y,b),e.legPivots=[y,b],e.pincerJawPivots=void 0,e.heartCrystal=void 0}else if((t==="PHANTOM_NAUTILUS"||t==="ABYSSAL_SIPHON"||t==="PRISM_JELLYFISH")&&e.tentaclePivots&&e.tentaclePivots.length>=4){const y=e.tentaclePivots[0].parent??e.bodyRoot,b=new E;b.userData.baseRotZ=0;const S=new E;S.userData.baseRotZ=0;for(let P=0;P<e.tentaclePivots.length;P++)(P%2===0?b:S).add(e.tentaclePivots[P]);y.add(b,S),e.tentaclePivots=[b,S],e.heartCrystal=void 0}else if(t==="VOLTAIC_EEL"&&e.spinePivots&&e.spinePivots.length===4){const y=new E;y.position.set(.16,.26,0);const b=new E;b.position.set(-.56,.26,0),e.spinePivots[0].position.set(.18,0,0),e.spinePivots[1].position.set(-.18,0,0),e.spinePivots[2].position.set(.18,0,0),e.spinePivots[3].position.set(-.18,0,0),y.add(e.spinePivots[0],e.spinePivots[1]),b.add(e.spinePivots[2],e.spinePivots[3]),e.bodyRoot.add(y,b),e.spinePivots=[y,b],e.heartCrystal=void 0}else if(t==="TIDE_SIREN"||t==="GLACIAL_NARWHAL"||t==="BARNACLE_DREADNOUGHT")e.heartCrystal=void 0;else if(t==="ECLIPSE_LEVIATHAN"&&e.spinePivots&&e.spinePivots.length===5){const y=new E;y.position.set(-.6,.3,0),y.userData.baseRotZ=0;const b=new E;b.position.set(.21,1.72,0),b.userData.baseRotZ=0;for(let S=0;S<2;S++){const P=e.spinePivots[S];P.position.x-=-.6,P.position.y-=.3,y.add(P)}for(let S=2;S<5;S++){const P=e.spinePivots[S];P.position.x-=.21,P.position.y-=1.72,b.add(P)}e.bodyRoot.add(y,b),e.spinePivots=[y,b],e.ribFlarePivots=void 0}const r=new Set,n=y=>{y&&r.add(y)},c=y=>{if(y)for(let b=0;b<y.length;b++)r.add(y[b])};n(e.bodyRoot),n(e.leftWingPivot),n(e.rightWingPivot),n(e.leftOuterWingPivot),n(e.rightOuterWingPivot),n(e.tailPivot),n(e.bellGroup),n(e.headPivot),n(e.jawPivot),n(e.leftArmorHalf),n(e.rightArmorHalf),n(e.heartCrystal),n(e.crownGroup),n(e.ring1Group),n(e.ring2Group),n(e.ring3Group),c(e.legPivots),c(e.clawPivots),c(e.pincerJawPivots),c(e.tentaclePivots),c(e.minnowPivots),c(e.minnowTailPivots),c(e.spinePivots),c(e.ribFlarePivots),c(e.petalPivots),c(e.gyroRings);const l=new $(i.primaryColorHex),h=new $(i.secondaryColorHex),s=new $("#6b3410"),p=new $(t==="SOLAR_ARCHON_BOSS"?"#fde68a":"#cbd5e1"),m=new $("#fde047"),v=new $(1,1,1),w=new $(1.45,1.24,.34),d=new $(.38,1.25,1.45),f=y=>{const b=Array.isArray(y)?y[0]:y;return b===a.coreTag?{color:v,role:2}:b===a.gapGlowTag?{color:w,role:3}:b===a.runeGlowTag?{color:d,role:3}:b===a.sutureTag?{color:s,role:1}:b===a.shieldArmorTag?{color:p,role:1}:b===a.shieldRailTag?{color:m,role:1}:b===a.subTag?{color:h,role:1}:{color:l,role:0}};e.outerGroup.updateMatrixWorld(!0);const x=new Ee;for(const y of r){if(y instanceof u){const C=f(y.material),O=ss([{geo:y.geometry,relMatrix:Ln,color:C.color,role:C.role}]);y.geometry=O,y.material=o,e.ownedShieldGeos.push(O);continue}x.copy(y.matrixWorld).invert();const b=[],S=[],P=[];let k=!1;const A=C=>{for(let O=0;O<C.children.length;O++){const G=C.children[O];if(!r.has(G)){if(G instanceof u){const U=f(G.material);b.push({geo:G.geometry,relMatrix:x.clone().multiply(G.matrixWorld),color:U.color,role:U.role}),G.castShadow&&(k=!0),S.push(G)}G.children.length>0?(P.push(G),A(G)):G instanceof u||P.push(G)}}};A(y);for(let C=0;C<S.length;C++){const O=S[C];O.parent?.remove(O)}for(let C=P.length-1;C>=0;C--){const O=P[C];O.children.length===0&&O.parent?.remove(O)}if(b.length>0){const C=ss(b);e.ownedShieldGeos.push(C);const O=new u(C,o);O.castShadow=k,y.add(O)}}}function ol(t,e="#2dd4bf",o=!1){return new Ze({transparent:!0,depthWrite:!1,blending:Jt,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:t,uAccentColor:{value:new $(e)},uPreviewFade:{value:o?.92:1}},vertexShader:`
      attribute float aArchetype;
      uniform float uTime;
      uniform vec3 uAccentColor;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vAccentColor;
      varying float vArchetype;
      varying vec2 vViewLocalDir;

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        vArchetype = aArchetype;
        float r = length(position.xz);
        float safeX = abs(position.x) < 1e-4 ? (position.x >= 0.0 ? 1e-4 : -1e-4) : position.x;
        float ang = atan(position.z, safeX);

        // Live 3D churning wave undulation along the rolling outer maelstrom crest
        float crestEnv = exp(-pow((r - 2.28) * 1.5, 2.0));
        float swellY =
          (sin(ang * 4.0 - uTime * 3.1) * 0.058 + sin(ang * 7.0 + r * 3.0 - uTime * 4.4) * 0.032) *
          crestEnv;
        vec3 pos = vec3(position.x, position.y + swellY, position.z);

        #ifdef USE_INSTANCING_COLOR
          vAccentColor = instanceColor;
        #else
          vAccentColor = uAccentColor;
        #endif
        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif

        vLocalPos = pos;
        vec4 wpTrue = instModel * vec4(pos, 1.0);
        vWorldPos = wpTrue.xyz;
        vNormalW = safeNormalize3(mat3(instModel) * normal);

        // View vector projected into local XZ for true 3D multi-layer interior parallax depth!
        vec3 viewW = safeNormalize3(wpTrue.xyz - cameraPosition);
        vViewLocalDir = viewW.xz / max(0.32, abs(viewW.y));

        vec4 clipTrue = projectionMatrix * viewMatrix * wpTrue;
        float surfFloor = mix(0.62, 0.06, smoothstep(1.18, 2.08, r));
        vec4 wpSurf = instModel * vec4(pos.x, max(pos.y, surfFloor), pos.z, 1.0);
        vec4 clipSurf = projectionMatrix * viewMatrix * wpSurf;
        float safeSurfW = abs(clipSurf.w) < 1e-5 ? 1e-5 : clipSurf.w;

        gl_Position = vec4(clipTrue.xy, clipSurf.z * (clipTrue.w / safeSurfW), clipTrue.w);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPreviewFade;

      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vAccentColor;
      varying float vArchetype;
      varying vec2 vViewLocalDir;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm3(vec2 p) {
        float sum = 0.0;
        float amp = 0.54;
        for (int i = 0; i < 3; i++) {
          sum += amp * noise2D(p);
          p = mat2(1.62, 1.18, -1.18, 1.62) * p;
          amp *= 0.5;
        }
        return sum;
      }

      vec3 safeNormalize3(vec3 v) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : vec3(0.0, 1.0, 0.0);
      }

      void main() {
        float r = length(vLocalPos.xz);
        if (r > 3.46) discard;

        float safeX = abs(vLocalPos.x) < 1e-4 ? (vLocalPos.x >= 0.0 ? 1e-4 : -1e-4) : vLocalPos.x;
        float angle = atan(vLocalPos.z, safeX);

        // Archetype selectors (0=StormReef, 1=RunicGate, 2=VolcanicRift, 3=GlacialCrown, 4=BossLeviathanMaw)
        float isRunic = 1.0 - smoothstep(0.35, 0.65, abs(vArchetype - 1.0));
        float isVolcanic = 1.0 - smoothstep(0.35, 0.65, abs(vArchetype - 2.0));
        float isGlacial = 1.0 - smoothstep(0.35, 0.65, abs(vArchetype - 3.0));
        float isBoss = smoothstep(3.5, 3.85, vArchetype);

        // True 3D View-Ray Interior Depth Parallax inside the recessed vortex throat (zero triangle folding!)
        float throatDepth = pow(clamp(1.0 - r / 2.25, 0.0, 1.0), 1.45);
        vec2 pParallaxMid = vLocalPos.xz + vViewLocalDir * (throatDepth * 0.42);
        vec2 pParallaxDeep = vLocalPos.xz + vViewLocalDir * (throatDepth * 0.88);
        float rMid = length(pParallaxMid);
        float angMid = atan(pParallaxMid.y, abs(pParallaxMid.x) < 1e-4 ? 1e-4 : pParallaxMid.x);
        float rDeep = length(pParallaxDeep);
        float angDeep = atan(pParallaxDeep.y, abs(pParallaxDeep.x) < 1e-4 ? 1e-4 : pParallaxDeep.x);

        float logR = log(max(r, 0.038));
        float spinSpeed = mix(3.25, 4.15, isBoss);
        vec2 spiralCoord = vec2(angle * 2.0 + logR * 3.3, logR * 3.9 - uTime * 2.1);
        float warpA = fbm3(spiralCoord);
        float warpB = fbm3(vec2(angle * 4.0 - logR * 2.9 + warpA * 1.45, logR * 6.2 - uTime * 3.1));

        float armCount = mix(4.0, 5.0, max(isBoss, isRunic));
        float phaseMain = angle * armCount + logR * 6.3 - uTime * spinSpeed + (warpA - 0.5) * 1.75;
        float phase8 = angle * 8.0 + logR * 10.6 - uTime * 4.85 + (warpB - 0.5) * 2.05;
        float phase14 = angle * 14.0 + logR * 14.6 - uTime * 6.35 + warpB * 2.45;

        float primaryArm = pow(0.5 + 0.5 * sin(phaseMain), 1.50);
        float armRazorCrest = pow(max(0.5 + 0.5 * sin(phaseMain + 0.42), 1e-4), 6.2);
        float ridge8 = pow(clamp(1.0 - abs(sin(phase8 * 0.5)), 0.0, 1.0), 2.35);
        float fineThread = pow(max(0.5 + 0.5 * sin(phase14), 1e-4), 4.6);

        // 3D Perturbed wet-water normal for crisp specular sun glints on swirling water walls
        vec2 radialDir = vLocalPos.xz / max(r, 1e-3);
        vec2 tangDir = vec2(-radialDir.y, radialDir.x);
        float waveSlope = cos(phaseMain) * 0.36 + cos(phase8) * 0.25;
        vec3 baseNormal = vNormalW.y < 0.0 ? -vNormalW : vNormalW;
        vec3 N = safeNormalize3(
          baseNormal + vec3(
            tangDir.x * waveSlope + radialDir.x * (warpB - 0.5) * 0.32,
            0.0,
            tangDir.y * waveSlope + radialDir.y * (warpB - 0.5) * 0.32
          )
        );
        vec3 V = safeNormalize3(cameraPosition - vWorldPos);
        vec3 keyDir = normalize(vec3(0.42, 0.80, -0.42));
        float wallLit = 0.58 + 0.42 * clamp(dot(N, keyDir), 0.0, 1.0);
        float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.6);
        vec3 H = safeNormalize3(keyDir + V);
        float wetSpec = pow(clamp(dot(N, H), 0.0, 1.0), 54.0) * 0.72;

        // Archetype-distinct rich ocean water palettes (luminous deep sapphire-turquoise, never empty black!)
        vec3 troughCol = vec3(0.018, 0.095, 0.205);
        vec3 midWaterCol = vec3(0.035, 0.28, 0.48);
        vec3 glowCrestCol = mix(vec3(0.08, 0.76, 0.92), vAccentColor * 1.18, 0.52);

        // 1: Sunken Runic Gate — deep royal sapphire & electric cyan astrolabe light
        troughCol = mix(troughCol, vec3(0.022, 0.085, 0.235), isRunic);
        midWaterCol = mix(midWaterCol, vec3(0.045, 0.30, 0.60), isRunic);
        glowCrestCol = mix(glowCrestCol, vec3(0.24, 0.86, 1.10), isRunic);

        // 2: Volcanic Coral Rift — dark obsidian-indigo water boiled by magma-orange & crimson currents
        troughCol = mix(troughCol, vec3(0.075, 0.024, 0.052), isVolcanic);
        midWaterCol = mix(midWaterCol, vec3(0.32, 0.085, 0.14), isVolcanic);
        glowCrestCol = mix(glowCrestCol, vec3(1.22, 0.42, 0.20), isVolcanic);

        // 3: Glacial Ice Crown — crystalline arctic sapphire & pale frost-cyan
        troughCol = mix(troughCol, vec3(0.028, 0.125, 0.255), isGlacial);
        midWaterCol = mix(midWaterCol, vec3(0.11, 0.44, 0.66), isGlacial);
        glowCrestCol = mix(glowCrestCol, vec3(0.58, 0.95, 1.12), isGlacial);

        // 4: Boss Leviathan Maw — eldritch abyssal indigo, royal violet & astral gold
        troughCol = mix(troughCol, vec3(0.052, 0.020, 0.125), isBoss);
        midWaterCol = mix(midWaterCol, vec3(0.24, 0.09, 0.46), isBoss);
        glowCrestCol = mix(glowCrestCol, vec3(0.92, 0.46, 1.24), isBoss);

        vec3 waterCol = mix(troughCol, midWaterCol, clamp(primaryArm * 0.88 + warpA * 0.32, 0.0, 1.0));
        waterCol = mix(waterCol, glowCrestCol, clamp(pow(primaryArm, 1.26) * 0.84 + ridge8 * 0.46, 0.0, 0.96));
        waterCol *= (0.68 + 0.32 * wallLit);

        // True 3D Multi-Layer Parallax Swirling Vortex Eye (accelerating depth coils + boiling luminous cavitation core!)
        float deepCaustic = fbm3(pParallaxDeep * 3.0 + vec2(uTime * 0.9, -uTime * 1.2));
        float midCaustic = fbm3(pParallaxMid * 3.8 - vec2(uTime * 1.3, uTime * 1.0));
        float parallaxCoilMid = pow(0.5 + 0.5 * sin(angMid * armCount + log(max(rMid, 0.04)) * 6.8 - uTime * (spinSpeed * 1.35) + midCaustic * 1.6), 1.6);
        float parallaxCoilDeep = pow(0.5 + 0.5 * sin(angDeep * (armCount + 1.0) + log(max(rDeep, 0.035)) * 7.6 - uTime * (spinSpeed * 1.75) + deepCaustic * 1.8), 1.8);
        float subDepthGlow = pow(clamp(1.0 - rDeep / 1.55, 0.0, 1.0), 1.35);

        vec3 abyssLight = mix(midWaterCol * 1.35, glowCrestCol * 1.15, parallaxCoilMid * 0.62 + parallaxCoilDeep * 0.48) * (0.72 + 0.68 * deepCaustic);
        // Runic Gate: submerged concentric glowing runic rings + fast inner spiral coils!
        float runeRings = exp(-pow(fract(rDeep * 2.6 - uTime * 0.45) - 0.5, 2.0) * 24.0) * (0.60 + 0.40 * cos(angDeep * 12.0 + uTime * 1.8));
        abyssLight = mix(abyssLight, mix(vec3(0.08, 0.48, 0.85), vec3(0.32, 0.94, 1.28), parallaxCoilMid * 0.65 + runeRings * 0.55) * (0.82 + 0.55 * deepCaustic), isRunic);
        // Volcanic Rift: glowing molten magma spirals & rising thermal embers from the crater eye!
        float magmaCracks = pow(clamp(1.0 - abs(deepCaustic - midCaustic) * 2.4, 0.0, 1.0), 2.1);
        abyssLight = mix(abyssLight, mix(vec3(0.88, 0.20, 0.10), vec3(1.55, 0.78, 0.22), max(magmaCracks, parallaxCoilDeep * 0.75)) * (0.78 + magmaCracks * 0.85), isVolcanic);
        // Glacial Crown: shimmering arctic aurora ice coils
        abyssLight = mix(abyssLight, mix(vec3(0.16, 0.56, 0.86), vec3(0.58, 0.96, 1.22), parallaxCoilMid * 0.7 + midCaustic * 0.4), isGlacial);
        // Boss Leviathan Maw: pulsing royal-violet & golden eldritch lightning coils!
        float voidBolts = pow(clamp(1.0 - abs(sin(angDeep * 6.0 + log(max(rDeep, 0.04)) * 4.8 - uTime * 4.4)), 0.0, 1.0), 4.2);
        abyssLight = mix(abyssLight, mix(vec3(0.58, 0.22, 1.08), vec3(1.48, 1.08, 0.40), max(voidBolts, parallaxCoilDeep * 0.65)) * (0.78 + voidBolts * 0.92), isBoss);

        // Layer parallax inner vortex coils smoothly WITH surface spiral arms so the center churns with 3D depth!
        float throatWindow = 1.0 - smoothstep(0.08, 1.08, r + (warpB - 0.5) * 0.10);
        waterCol = mix(waterCol, abyssLight, throatWindow * 0.62);
        waterCol += abyssLight * subDepthGlow * 0.36;

        // Wet seawater specular glints & Fresnel sheen right down into the throat walls
        float outerSlopeMask = smoothstep(0.06, 0.85, r);
        vec3 specTint = mix(vec3(0.35, 0.86, 1.0), vec3(1.1, 0.65, 0.35), isVolcanic);
        waterCol += specTint * (wetSpec + fresnel * 0.24) * outerSlopeMask;

        // Continuous Whitewater Spiral Foam + Frothy Cavitation Eye-Wall Collar (reaches all the way into the swirling eye!)
        float crestBand = exp(-pow((r - 2.18) * 3.8, 2.0));
        float eyeCavitationBand = exp(-pow((r - 0.34) * 3.6, 2.0)) * (0.52 + 0.48 * parallaxCoilMid);
        float centerBoilMist = exp(-r * r * 7.5) * (0.42 + 0.45 * midCaustic);
        float foamBreakup = smoothstep(0.36, 0.84, warpB * 0.58 + ridge8 * 0.56);
        float armFoam =
          armRazorCrest *
          (0.44 + 0.56 * foamBreakup) *
          smoothstep(0.04, 0.36, r) *
          (1.0 - smoothstep(2.18, 2.68, r));
        float glacialSlush = isGlacial * smoothstep(0.50, 0.84, midCaustic) * smoothstep(0.20, 2.25, r) * (1.0 - smoothstep(2.18, 2.65, r)) * 0.48;
        float totalFoam = clamp(
          crestBand * foamBreakup * 0.72 +
          armFoam * 0.92 +
          fineThread * foamBreakup * 0.40 +
          eyeCavitationBand * 0.62 +
          centerBoilMist * 0.54 +
          glacialSlush,
          0.0,
          0.95
        );

        vec3 foamColor = mix(vec3(0.55, 0.94, 1.0), vec3(0.97, 0.99, 1.0), 0.72);
        foamColor = mix(foamColor, vec3(1.0, 0.82, 0.62), isVolcanic * 0.65);
        foamColor = mix(foamColor, vec3(0.86, 0.97, 1.0), isGlacial * 0.85);
        foamColor = mix(foamColor, vec3(0.94, 0.82, 1.0), isBoss * 0.55);
        waterCol = mix(waterCol, foamColor, totalFoam);

        // Orbiting elemental sparks / embers / ice crystals / astral motes
        float sparkCell = noise2D(vec2(angle * 16.0 - uTime * 3.8, logR * 15.0 - uTime * 2.6));
        float sparkMask = smoothstep(0.83, 0.96, sparkCell) * smoothstep(0.22, 0.72, r) * (1.0 - smoothstep(2.25, 2.95, r));
        vec3 sparkTint = mix(vec3(0.75, 0.98, 1.0), vec3(1.55, 0.78, 0.24), max(isVolcanic, isBoss));
        waterCol += sparkTint * sparkMask * 1.05;

        // Organic wave-warped outer surf dissolve tucked flush inside the 3D Tripo portal rock/ice/bone ring
        float rOrganic =
          r +
          (warpA - 0.5) * 0.34 +
          (warpB - 0.5) * 0.18 +
          sin(angle * 4.0 + logR * 4.4 - uTime * 2.6) * 0.12;
        float outerFeather = 1.0 - smoothstep(1.86, 2.52, rOrganic);
        float alpha = clamp(max(outerFeather, totalFoam * (1.0 - smoothstep(2.10, 2.72, r))) * uPreviewFade, 0.0, 0.97);
        if (alpha <= 0.005) discard;

        gl_FragColor = vec4(clamp(waterCol, vec3(0.0), vec3(2.25)), alpha);
      }
    `})}function sl(t){return new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,uniforms:{uTime:t,uOpacityScale:{value:.78}},vertexShader:`
      attribute float aArchetype;
      varying vec2 vUv;
      varying vec3 vAccentColor;
      varying float vArchetype;
      void main() {
        vUv = uv;
        vArchetype = aArchetype;
        #ifdef USE_INSTANCING_COLOR
          vAccentColor = instanceColor;
        #else
          vAccentColor = vec3(0.25, 0.88, 0.92);
        #endif
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacityScale;
      varying vec2 vUv;
      varying vec3 vAccentColor;
      varying float vArchetype;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        // vUv.y = 0 at water surface, 1 at top of 3D mist crown
        float h = clamp(vUv.y, 0.0, 1.0);
        float ang = vUv.x * 6.2831853;

        float n1 = noise2D(vec2(vUv.x * 10.0 + uTime * 0.38, h * 3.2 - uTime * 0.95));
        float n2 = noise2D(vec2(vUv.x * 18.0 - uTime * 0.52, h * 5.8 - uTime * 1.45) + n1 * 0.8);
        float plumeWisps = pow(clamp(n1 * 0.58 + n2 * 0.48, 0.0, 1.0), 1.75);

        float vertEnv = smoothstep(0.0, 0.22, h) * pow(1.0 - h, 1.45);
        // Rising elemental sparks / droplets inside the 3D spray crown
        float sparkGrid = noise2D(vec2(vUv.x * 26.0 + sin(h * 4.0) * 1.5, h * 11.0 - uTime * 2.4));
        float sparks = smoothstep(0.84, 0.96, sparkGrid) * vertEnv;

        float isVolcanic = 1.0 - smoothstep(0.35, 0.65, abs(vArchetype - 2.0));
        float isBoss = smoothstep(3.5, 3.85, vArchetype);

        vec3 mistCol = mix(vAccentColor, vec3(0.84, 0.96, 1.0), 0.55);
        mistCol = mix(mistCol, vec3(1.15, 0.52, 0.24), isVolcanic * 0.65);
        mistCol = mix(mistCol, vec3(0.88, 0.56, 1.25), isBoss * 0.55);
        vec3 sparkCol = mix(vec3(0.85, 0.98, 1.0), vec3(1.55, 0.92, 0.32), max(isVolcanic, isBoss));

        float alpha = clamp((plumeWisps * 0.34 + sparks * 0.48) * vertEnv * uOpacityScale, 0.0, 0.72);
        if (alpha <= 0.004) discard;
        vec3 rgb = mistCol * plumeWisps * 0.95 + sparkCol * sparks * 1.35;
        gl_FragColor = vec4(rgb * alpha * 1.4, alpha);
      }
    `})}function nn(t,e="#2dd4bf",o=!1,a=!1){return new Ze({transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uTime:t,uAccentColor:{value:new $(e)},uInnerMode:{value:o?1:0},uOpacityScale:{value:a?.68:.88}},vertexShader:`
      uniform vec3 uAccentColor;
      varying vec3 vLocalPos;
      varying vec3 vAccentColor;
      void main() {
        vLocalPos = position;
        #ifdef USE_INSTANCING_COLOR
          vAccentColor = instanceColor;
        #else
          vAccentColor = uAccentColor;
        #endif
        mat4 instModel = modelMatrix;
        #ifdef USE_INSTANCING
          instModel = modelMatrix * instanceMatrix;
        #endif
        vec4 wpTrue = instModel * vec4(position, 1.0);
        vec4 clipTrue = projectionMatrix * viewMatrix * wpTrue;
        float rLocal = length(position.xz);
        float surfFloor = mix(0.50, 0.08, smoothstep(1.25, 2.08, rLocal));
        vec4 wpSurf = instModel * vec4(position.x, max(position.y, surfFloor), position.z, 1.0);
        vec4 clipSurf = projectionMatrix * viewMatrix * wpSurf;
        float safeSurfW = abs(clipSurf.w) < 1e-5 ? 1e-5 : clipSurf.w;
        gl_Position = vec4(clipTrue.xy, clipSurf.z * (clipTrue.w / safeSurfW), clipTrue.w);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uInnerMode;
      uniform float uOpacityScale;
      varying vec3 vLocalPos;
      varying vec3 vAccentColor;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
          mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        float r = length(vLocalPos.xz);
        float safeX = abs(vLocalPos.x) < 1e-4 ? 1e-4 : vLocalPos.x;
        float ang = atan(vLocalPos.z, safeX);

        float minR = mix(1.58, 0.56, uInnerMode);
        float maxR = mix(3.10, 1.94, uInnerMode);
        float radialEnv =
          smoothstep(minR, minR + 0.36, r) * (1.0 - smoothstep(maxR - 0.45, maxR, r));
        if (radialEnv <= 0.003) discard;

        float armFreq = mix(4.0, 5.0, uInnerMode);
        float spiral = ang * armFreq + log(max(r, 0.12)) * mix(6.5, 8.5, uInnerMode) - uTime * mix(1.6, 2.8, uInnerMode);
        float n = noise2D(vec2(ang * 4.0 + r * 2.5, r * 4.2 - uTime * 2.2));
        float ribbonArc = pow(max(0.5 + 0.5 * sin(spiral + (n - 0.5) * 1.9), 1e-4), mix(3.2, 3.8, uInnerMode));

        // Fine sparkling sea-spray droplets orbiting inside the current arcs
        float dropletGrid = noise2D(vec2(ang * 18.0 - uTime * 3.5, r * 14.0));
        float droplets = smoothstep(0.78, 0.95, dropletGrid) * smoothstep(0.25, 0.85, ribbonArc + 0.25);

        vec3 sprayRgb = mix(vAccentColor, vec3(0.76, 0.95, 1.0), mix(0.58, 0.32, uInnerMode));
        float alpha = radialEnv * (ribbonArc * 0.42 + droplets * 0.52) * uOpacityScale;
        if (alpha <= 0.004) discard;

        gl_FragColor = vec4(sprayRgb * alpha, alpha);
      }
    `})}const wa=8,Co=["portal_storm_reef_rim","portal_sunken_runic_gate","portal_volcanic_coral_rift","portal_glacial_ice_crown","portal_boss_leviathan_maw"];function nl(t){return new Ze({uniforms:{uTime:t},transparent:!0,depthWrite:!1,blending:et,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      uniform float uTime;
      attribute float aFrostIntensity;
      varying vec2 vLocalXZ;
      varying float vFrost;

      float evalGerstnerWaveY(vec2 dir, float steepness, float wavelength, vec2 xz, float t) {
        vec2 d = normalize(dir);
        float k = 6.2831853 / wavelength;
        float c = sqrt(9.8 / k);
        float a = steepness / k;
        return a * sin(k * (dot(d, xz) - c * t * 0.82));
      }

      float evalOceanWaveY(vec2 xz, float t) {
        float centerDamp = smoothstep(1.8, 7.5, length(xz));
        float stormSwell = 1.18;
        float y = 0.0;
        y += evalGerstnerWaveY(vec2(0.92, 0.39), 0.135 * stormSwell, 11.4, xz, t);
        y += evalGerstnerWaveY(vec2(0.38, 0.92), 0.105 * stormSwell, 7.6, xz, t);
        y += evalGerstnerWaveY(vec2(-0.68, 0.73), 0.080 * stormSwell, 5.1, xz, t);
        y += evalGerstnerWaveY(vec2(-0.28, -0.96), 0.055 * stormSwell, 3.4, xz, t);
        return y * mix(0.32, 1.0, centerDamp);
      }

      void main() {
        vLocalXZ = position.xz;
        vFrost = aFrostIntensity;
        vec4 wp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp.y = evalOceanWaveY(wp.xz, uTime) + 0.30;
        gl_Position = projectionMatrix * modelViewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vLocalXZ;
      varying float vFrost;
      void main() {
        float intensity = clamp(vFrost, 0.0, 1.0);
        if (intensity <= 0.01) discard;
        float r = length(vLocalXZ);
        if (r >= 0.96) discard;

        float safeX = abs(vLocalXZ.x) < 1e-4 ? 1e-4 : vLocalXZ.x;
        float ang = atan(vLocalXZ.y, safeX);

        float outerHalo = exp(-pow((r - 0.72) * 14.5, 2.0));
        float innerHalo = exp(-pow((r - 0.50) * 16.0, 2.0)) * 0.48;
        float hexSpikes = pow(0.5 + 0.5 * cos(ang * 6.0 + uTime * 0.85), 8.0)
                        * exp(-pow((r - 0.72) * 8.0, 2.0)) * 0.55;
        float softMist = smoothstep(0.76, 0.22, r) * 0.14;
        float borderFeather = 1.0 - smoothstep(0.82, 0.96, r);

        float alpha = (outerHalo * 0.78 + innerHalo + hexSpikes + softMist)
                    * intensity * borderFeather * 0.82;
        if (alpha <= 0.004) discard;

        vec3 col = mix(vec3(0.24, 0.78, 1.02), vec3(0.82, 0.97, 1.15), clamp(outerHalo + hexSpikes, 0.0, 1.0));
        gl_FragColor = vec4(col * (0.85 + 0.30 * intensity), alpha);
      }
    `})}class Ll{group=new E;arenaSubRenderers=new xr;sporeStreamRenderer=new Ar;visuals=new Map;dyingVisuals=[];freeVisualPools=new Map;aliveIdsScratch=new Set;staleIdsScratch=[];lastSyncElapsedSec=-1;whirlpoolGroup=new E;whirlpoolGlbSlots=[];unsubscribePortalTemplates=null;boundOceanUniforms=null;animatedWhirlpools=[];vortexShaderUniforms={uTime:{value:0}};maelstromFunnelGeoInst;maelstromMistGeoInst;maelstromArchetypeAttr;maelstromFunnelMat;maelstromCrestMat;maelstromHelixMat;maelstromMistMat;instancedMaelstromFunnels;instancedMaelstromCrests;instancedMaelstromHelices;instancedMaelstromMistPlumes;warmupEnemyRimMat;warmupEnemyGlbBiomechMat;sharedSirenAuraMat;bowWakeInstGeo;bowWakeParamsAttr;instancedBowWakeMat;instancedBowWakes;frostRingInstGeo;frostRingIntensityAttr;instancedFrostRingMat;instancedFrostRings;hpBackdropGeo;hpFillInstGeo;aegisFillInstGeo;hpBackdropMat;hpFillInstMat;aegisFillInstMat;instancedHpBackdrops;instancedHpFills;instancedAegisFills;sharedFrozenMat=new le({color:"#67e8f9",emissive:"#0891b2",emissiveIntensity:.12,roughness:.16,metalness:.22,transparent:!0,opacity:.16,depthWrite:!1});constructor(){const e=os();sn(),this.maelstromArchetypeAttr=new Et(new Float32Array(wa),1),this.maelstromArchetypeAttr.setUsage(Oe),this.maelstromFunnelGeoInst=e.maelstromFunnelGeo.clone(),this.maelstromFunnelGeoInst.setAttribute("aArchetype",this.maelstromArchetypeAttr),this.maelstromMistGeoInst=new we(2.96,2.02,1.18,36,1,!0),this.maelstromMistGeoInst.translate(0,.62,0),this.maelstromMistGeoInst.setAttribute("aArchetype",this.maelstromArchetypeAttr),this.maelstromFunnelMat=ol(this.vortexShaderUniforms.uTime),this.maelstromCrestMat=nn(this.vortexShaderUniforms.uTime,"#2dd4bf",!1),this.maelstromHelixMat=nn(this.vortexShaderUniforms.uTime,"#2dd4bf",!0),this.maelstromMistMat=sl(this.vortexShaderUniforms.uTime),this.instancedMaelstromFunnels=new nt(this.maelstromFunnelGeoInst,this.maelstromFunnelMat,wa),this.instancedMaelstromFunnels.instanceMatrix.setUsage(Oe),this.instancedMaelstromFunnels.setColorAt(0,Xe.set("#2dd4bf")),this.instancedMaelstromFunnels.count=0,this.instancedMaelstromFunnels.visible=!1,this.instancedMaelstromFunnels.frustumCulled=!1,this.instancedMaelstromFunnels.renderOrder=1,this.instancedMaelstromCrests=new nt(e.maelstromCrestRibbonGeo,this.maelstromCrestMat,wa),this.instancedMaelstromCrests.instanceMatrix.setUsage(Oe),this.instancedMaelstromCrests.setColorAt(0,Xe.set("#2dd4bf")),this.instancedMaelstromCrests.count=0,this.instancedMaelstromCrests.visible=!1,this.instancedMaelstromCrests.frustumCulled=!1,this.instancedMaelstromCrests.renderOrder=2,this.instancedMaelstromHelices=new nt(e.maelstromInnerHelixGeo,this.maelstromHelixMat,wa),this.instancedMaelstromHelices.instanceMatrix.setUsage(Oe),this.instancedMaelstromHelices.setColorAt(0,Xe.set("#2dd4bf")),this.instancedMaelstromHelices.count=0,this.instancedMaelstromHelices.visible=!1,this.instancedMaelstromHelices.frustumCulled=!1,this.instancedMaelstromHelices.renderOrder=3,this.instancedMaelstromMistPlumes=new nt(this.maelstromMistGeoInst,this.maelstromMistMat,wa),this.instancedMaelstromMistPlumes.instanceMatrix.setUsage(Oe),this.instancedMaelstromMistPlumes.setColorAt(0,Xe.set("#2dd4bf")),this.instancedMaelstromMistPlumes.count=0,this.instancedMaelstromMistPlumes.visible=!1,this.instancedMaelstromMistPlumes.frustumCulled=!1,this.instancedMaelstromMistPlumes.renderOrder=4,this.whirlpoolGroup.add(this.instancedMaelstromFunnels,this.instancedMaelstromCrests,this.instancedMaelstromHelices,this.instancedMaelstromMistPlumes);for(let o=0;o<wa;o++)this.whirlpoolGlbSlots.push([null,null,null,null,null]);this.populateReadyPortalRimGlbs(),this.unsubscribePortalTemplates=Ke.onTemplateLoaded(o=>{Co.includes(o)&&this.populateReadyPortalRimGlbs()}),this.sharedSirenAuraMat=Nr(this.vortexShaderUniforms.uTime),this.bowWakeInstGeo=e.bowWakePlaneGeo.clone(),this.bowWakeParamsAttr=new Et(new Float32Array($t*3),3),this.bowWakeParamsAttr.setUsage(Oe),this.bowWakeInstGeo.setAttribute("aWakeParams",this.bowWakeParamsAttr),this.instancedBowWakeMat=tl(this.vortexShaderUniforms.uTime),this.instancedBowWakes=new nt(this.bowWakeInstGeo,this.instancedBowWakeMat,$t),this.instancedBowWakes.instanceMatrix.setUsage(Oe),this.instancedBowWakes.setColorAt(0,Xe.set("#22d3ee")),this.instancedBowWakes.count=0,this.instancedBowWakes.visible=!1,this.instancedBowWakes.frustumCulled=!1,this.instancedBowWakes.renderOrder=2,this.frostRingInstGeo=new mt(2,2,8,8),this.frostRingInstGeo.rotateX(-Math.PI/2),this.frostRingIntensityAttr=new Et(new Float32Array($t),1),this.frostRingIntensityAttr.setUsage(Oe),this.frostRingInstGeo.setAttribute("aFrostIntensity",this.frostRingIntensityAttr),this.instancedFrostRingMat=nl(this.vortexShaderUniforms.uTime),this.instancedFrostRings=new nt(this.frostRingInstGeo,this.instancedFrostRingMat,$t),this.instancedFrostRings.instanceMatrix.setUsage(Oe),this.instancedFrostRings.count=0,this.instancedFrostRings.visible=!1,this.instancedFrostRings.frustumCulled=!1,this.instancedFrostRings.renderOrder=3,this.hpBackdropGeo=el(),this.hpFillInstGeo=new mt(1.02,.062),this.hpFillInstGeo.translate(.51,0,0),this.aegisFillInstGeo=new mt(1.02,.04),this.aegisFillInstGeo.translate(.51,0,0),this.hpBackdropMat=new $e({vertexColors:!0,transparent:!0,opacity:.84,depthWrite:!1}),this.hpFillInstMat=new $e({transparent:!0,opacity:.9,depthWrite:!1}),this.aegisFillInstMat=new $e({color:"#2dd4bf",transparent:!0,opacity:.92,depthWrite:!1}),this.instancedHpBackdrops=new nt(this.hpBackdropGeo,this.hpBackdropMat,$t),this.instancedHpBackdrops.instanceMatrix.setUsage(Oe),this.instancedHpBackdrops.setColorAt(0,an),this.instancedHpBackdrops.count=0,this.instancedHpBackdrops.visible=!1,this.instancedHpBackdrops.frustumCulled=!1,this.instancedHpBackdrops.renderOrder=12,this.instancedHpFills=new nt(this.hpFillInstGeo,this.hpFillInstMat,$t),this.instancedHpFills.instanceMatrix.setUsage(Oe),this.instancedHpFills.setColorAt(0,on),this.instancedHpFills.count=0,this.instancedHpFills.visible=!1,this.instancedHpFills.frustumCulled=!1,this.instancedHpFills.renderOrder=13,this.instancedAegisFills=new nt(this.aegisFillInstGeo,this.aegisFillInstMat,$t),this.instancedAegisFills.instanceMatrix.setUsage(Oe),this.instancedAegisFills.count=0,this.instancedAegisFills.visible=!1,this.instancedAegisFills.frustumCulled=!1,this.instancedAegisFills.renderOrder=13,this.warmupEnemyRimMat=Fo(new le({color:"#ffffff",normalMap:as(),roughnessMap:js(),roughness:.4,metalness:.12}),{rimColorHex:"#e0f2fe",subRimColorHex:"#fde047",unifiedMultiRole:!0,rimPower:2.25,rimIntensity:1.15}).material,this.warmupEnemyGlbBiomechMat=Yi(),this.group.add(this.whirlpoolGroup,this.sporeStreamRenderer.group,this.arenaSubRenderers.group,this.instancedBowWakes,this.instancedFrostRings,this.instancedHpBackdrops,this.instancedHpFills,this.instancedAegisFills)}setWhirlpools(e,o=!1,a){this.clearWhirlpools(),e.length>0&&Ke.preloadKeys(Co),this.sporeStreamRenderer.setLanes(e,o),this.maelstromFunnelMat.uniforms.uPreviewFade.value=o?.92:1,this.maelstromCrestMat.uniforms.uOpacityScale.value=o?.68:.88,this.maelstromHelixMat.uniforms.uOpacityScale.value=o?.68:.88,this.maelstromMistMat.uniforms.uOpacityScale.value=o?.52:.84;const i=!!(a&&a.includes("FROST")),r=!!(a&&(a.includes("CALDERA")||a.includes("VOLCAN"))),n=!!(a&&a.includes("ASTRAL")),c=Math.min(e.length,wa);for(let l=0;l<c;l++){const h=e[l],s=!!h.hasBoss,p=!!h.hasArmored,m=!!h.isFlankBreach;let v=0;if(s)v=4;else if(m)v=2;else if(i){const b=[3,0,1,2];v=b[l%b.length]}else if(r){const b=[2,0,1,3];v=b[l%b.length]}else if(n){const b=[1,3,0,2];v=b[l%b.length]}else{const b=p?[1,0,2,3]:[0,1,3,2];v=b[l%b.length]}const w=v===4?"#c084fc":v===2?"#fb7185":v===3?"#7dd3fc":v===1?n?"#c084fc":"#38bdf8":"#2dd4bf",d=s?1.34:m||p?1.24:1.16,f=typeof h.openedAtElapsedSec=="number",x=f?d*.08:d;this.maelstromArchetypeAttr.setX(l,v),Xe.set(w),this.instancedMaelstromFunnels.setColorAt(l,Xe),this.instancedMaelstromCrests.setColorAt(l,Xe),this.instancedMaelstromHelices.setColorAt(l,Xe),this.instancedMaelstromMistPlumes.setColorAt(l,Xe),g.v3a.set(h.x,Xs,h.z),g.qa.identity(),g.v3b.setScalar(x),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedMaelstromFunnels.setMatrixAt(l,g.m4a),this.instancedMaelstromCrests.setMatrixAt(l,g.m4a),this.instancedMaelstromHelices.setMatrixAt(l,g.m4a),this.instancedMaelstromMistPlumes.setMatrixAt(l,g.m4a);const y=this.whirlpoolGlbSlots[l]?.[v];y&&(y.visible=!0,y.position.set(h.x,0,h.z),y.rotation.set(0,l*1.93,0),y.scale.setScalar(x)),this.animatedWhirlpools.push({x:h.x,z:h.z,phaseOffset:l*1.93,baseScale:d,openedAtElapsedSec:f?h.openedAtElapsedSec:null,archetype:v})}this.instancedMaelstromFunnels.count=c,this.instancedMaelstromCrests.count=c,this.instancedMaelstromHelices.count=c,this.instancedMaelstromMistPlumes.count=c,this.instancedMaelstromFunnels.visible=c>0,this.instancedMaelstromCrests.visible=c>0,this.instancedMaelstromHelices.visible=c>0,this.instancedMaelstromMistPlumes.visible=c>0,c>0&&(this.maelstromArchetypeAttr.needsUpdate=!0,this.instancedMaelstromFunnels.instanceMatrix.needsUpdate=!0,this.instancedMaelstromCrests.instanceMatrix.needsUpdate=!0,this.instancedMaelstromHelices.instanceMatrix.needsUpdate=!0,this.instancedMaelstromMistPlumes.instanceMatrix.needsUpdate=!0,this.instancedMaelstromFunnels.instanceColor&&(this.instancedMaelstromFunnels.instanceColor.needsUpdate=!0),this.instancedMaelstromCrests.instanceColor&&(this.instancedMaelstromCrests.instanceColor.needsUpdate=!0),this.instancedMaelstromHelices.instanceColor&&(this.instancedMaelstromHelices.instanceColor.needsUpdate=!0),this.instancedMaelstromMistPlumes.instanceColor&&(this.instancedMaelstromMistPlumes.instanceColor.needsUpdate=!0)),this.syncOceanWhirlpoolUniforms()}bindOceanUniforms(e){this.boundOceanUniforms=e,this.syncOceanWhirlpoolUniforms()}syncOceanWhirlpoolUniforms(){const e=this.boundOceanUniforms?.uWhirlpools?.value;if(!e||!this.boundOceanUniforms)return;const o=Math.min(this.animatedWhirlpools.length,e.length);this.boundOceanUniforms.uActiveWhirlpoolCount.value=o;for(let a=0;a<e.length;a++)if(a<o){const i=this.animatedWhirlpools[a];e[a].set(i.x,i.z,2.75*i.baseScale,1)}else e[a].set(0,0,2.8,0)}populateReadyPortalRimGlbs(){for(let e=0;e<Co.length;e++){const o=Co[e];if(Ke.isLoaded(o))for(let a=0;a<wa;a++){if(this.whirlpoolGlbSlots[a][e]!==null)continue;const i=Ke.getCachedClone(o);if(i&&(i.visible=!1,this.whirlpoolGroup.add(i),this.whirlpoolGlbSlots[a][e]=i,a<this.animatedWhirlpools.length)){const r=this.animatedWhirlpools[a];r.archetype===e&&(i.visible=!0,i.position.set(r.x,0,r.z),i.rotation.set(0,r.phaseOffset,0),i.scale.setScalar(r.baseScale))}}}}clearWhirlpools(){this.sporeStreamRenderer.clearAll(),this.animatedWhirlpools.length=0,this.instancedMaelstromFunnels.count=0,this.instancedMaelstromCrests.count=0,this.instancedMaelstromHelices.count=0,this.instancedMaelstromMistPlumes.count=0,this.instancedMaelstromFunnels.visible=!1,this.instancedMaelstromCrests.visible=!1,this.instancedMaelstromHelices.visible=!1,this.instancedMaelstromMistPlumes.visible=!1;for(let e=0;e<this.whirlpoolGlbSlots.length;e++){const o=this.whirlpoolGlbSlots[e];for(let a=0;a<o.length;a++){const i=o[a];i&&(i.visible=!1)}}this.syncOceanWhirlpoolUniforms()}syncEnemies(e,o,a,i,r,n){const c=r!==void 0?Math.max(0,Math.min(.05,r)):this.lastSyncElapsedSec>=0?Math.max(.004,Math.min(.05,a-this.lastSyncElapsedSec)):.016;this.lastSyncElapsedSec=a,this.vortexShaderUniforms.uTime.value=a,this.sporeStreamRenderer.sync(a);const l=this.animatedWhirlpools.length,h=this.boundOceanUniforms?.uWhirlpools?.value;for(let w=0;w<l;w++){const d=this.animatedWhirlpools[w];let f;if(d.openedAtElapsedSec!==null){const y=Math.max(0,Math.min(1,(a-d.openedAtElapsedSec)/2.6)),b=1-Math.pow(1-y,3);f=d.baseScale*(.08+.92*b)}else{const y=1+Math.sin(a*1.35+d.phaseOffset)*.024;f=d.baseScale*y}h&&h[w]&&h[w].set(d.x,d.z,2.75*f,1),g.v3a.set(d.x,Xs,d.z),g.v3b.setScalar(f),g.qa.identity(),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedMaelstromFunnels.setMatrixAt(w,g.m4a),g.eulerA.set(0,-(a*.88+d.phaseOffset),0),g.qa.setFromEuler(g.eulerA),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedMaelstromCrests.setMatrixAt(w,g.m4a),g.eulerA.set(0,-(a*1.95+d.phaseOffset*1.5),0),g.qa.setFromEuler(g.eulerA),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedMaelstromHelices.setMatrixAt(w,g.m4a),g.eulerA.set(0,-(a*.54+d.phaseOffset),0),g.qa.setFromEuler(g.eulerA),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedMaelstromMistPlumes.setMatrixAt(w,g.m4a);const x=this.whirlpoolGlbSlots[w]?.[d.archetype];if(x){const y=Math.sin(a*1.45+d.phaseOffset)*.024,b=Math.sin(a*1.05+d.phaseOffset)*.014,S=Math.cos(a*1.15+d.phaseOffset)*.014,P=d.archetype===3?d.phaseOffset-a*.06:d.phaseOffset;x.position.set(d.x,y,d.z),x.rotation.set(b,P,S),x.scale.setScalar(f)}}l>0&&(this.instancedMaelstromFunnels.instanceMatrix.needsUpdate=!0,this.instancedMaelstromCrests.instanceMatrix.needsUpdate=!0,this.instancedMaelstromHelices.instanceMatrix.needsUpdate=!0,this.instancedMaelstromMistPlumes.instanceMatrix.needsUpdate=!0),i&&this.arenaSubRenderers.syncAll({telegraphs:i.telegraphs,projectiles:i.projectiles,modules:i.modules,geysers:i.geysers,lavaPools:i.lavaPools,sirenTethers:i.sirenTethers,raySegments:i.raySegments,enemies:e,elapsedTime:a}),this.aliveIdsScratch.clear();let s=0,p=0,m=0,v=0;for(let w=0;w<e.length;w++){const d=e[w];this.aliveIdsScratch.add(d.id);let f=this.visuals.get(d.id);(!f||f.type!==d.type)&&(f&&(this.releaseVisualToPool(f),this.visuals.delete(d.id)),f=this.acquireEnemyVisual(d.type),this.visuals.set(d.id,f));const x=Na[d.type],y=d.phaseOffset,b=d.status.frozenTimer>0,S=d.status.shockedTimer>0,P=d.emergenceDurationSec>0&&d.emergenceTimer>0,k=P?Math.max(0,Math.min(1,1-d.emergenceTimer/d.emergenceDurationSec)):1,A=P?1-Math.pow(1-k,3):1,C=P?-.92*(1-A):0,O=P?.54+.46*A:1,G=P?.34*(1-A):0,U=b?.015:.055,W=Math.sin(a*3.4+y)*U*A,L=d.type==="VOID_MINNOW_SWARM"?.3:.24,q=d.leapHeightY||0,j=L+W+q+C,_=!P&&n?n.getEnemyKinestheticState(d.id):null,I=d.isBoss?.45:d.isElite?.78:1,Y=d.x+(_?_.joltX*I:0),V=d.z+(_?_.joltZ*I:0);f.group.position.set(Y,j,V);const T=d.facingRad||Math.atan2(-d.z,-d.x);f.group.rotation.y=-T;let X=x.visualScale*O;d.isAbyssalPylon?X=1.05:d.isWarlord?X*=1.32:d.isElite&&d.eliteAffixes.length>0&&(X*=Ss[d.eliteAffixes[0]].scaleMultiplier);const K=Math.max(d.armorMelt,d.burnTimer>0?Math.min(1,.35+d.burnTimer*.22):0,d.enragedSteamTriggered?.55:0),Z=b?1:d.slowTimer>0?Math.max(.32,Math.min(.82,d.slowRatio)):0,H=S?1:0;if(f.rimUniforms.uStatusHeat.value=K,f.rimUniforms.uStatusFrost.value=Z,f.rimUniforms.uStatusShock.value=H,f.rimUniforms.uStatusTime.value=a,f.sirenAuraMesh){f.sirenAuraMesh.position.y=Ra+.015-j;const J=1+.04*Math.sin(a*3.2+y);f.sirenAuraMesh.scale.setScalar(J*(X*.82))}const N=Math.max(0,Math.min(1,d.hitFlashTimer/jn.DURATION_SEC)),B=Math.max(N,_?_.hitFlashRatio:0);f.rimUniforms.uHitFlash.value=B;const z=_&&_.scaleX!==1?_.scaleX:1+B*.06,D=_&&_.scaleY!==1?_.scaleY:1-B*.048,ae=X*z,re=X*D;if(f.rig.bodyRoot.scale.set(ae,re,ae),d.isWarlord||d.isElite&&d.eliteAffixes.length>0){f.eliteCrownMesh.visible=!P||k>=.45,f.eliteCrownMesh.position.y=Ra+.02-j;const J=(d.isWarlord?1.28:1.04)*Math.max(.84,x.hitRadius*.92*(x.isBoss?1.15:1));f.eliteCrownMesh.scale.setScalar(J),f.eliteCrownMesh.rotation.y=a*1.15+y,Xe.set(d.isWarlord?"#fde047":Ss[d.eliteAffixes[0]].crownColorHex),f.eliteCrownMat.uniforms.uColor.value.setRGB(Math.min(1.38,Xe.r*1.14+.12),Math.min(1.38,Xe.g*1.12+.12),Math.min(1.38,Xe.b*1.1+.1))}else f.eliteCrownMesh.visible=!1;if(f.frozenShellMesh.visible=!1,Z>.25&&p<$t){const J=Math.max(.82,x.hitRadius*1.18*(.78+.22*Math.min(1.5,X)));g.v3a.set(d.x,Ra+.012,d.z),g.eulerA.set(0,y*.5,0),g.qa.setFromEuler(g.eulerA),g.v3b.setScalar(J),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedFrostRings.setMatrixAt(p,g.m4a),this.frostRingIntensityAttr.setX(p,b?1:Z*.68),p++}const Se=Math.hypot(d.x,d.z);let De=Se<6.2?Math.max(0,Math.min(1,(6.2-Se)/3.4)):0;if((d.sirenChordCastTimer>0||d.leapTelegraphTimer>0)&&(De=Math.max(De,.78)),d.isBoss&&i?.telegraphs){for(let J=0;J<i.telegraphs.length;J++)if(i.telegraphs[J].bossId===d.id){De=Math.max(De,.85);break}}const Ge=P||d.enragedSteamTriggered?1.45:d.leapAirTimer>0?1.5:1;b||(f.rig.bodyRoot.rotation.set(0,0,0),!f.glbAnimState.isLoaded&&!(d.isAbyssalPylon&&f.glbAnimState.isPylonLoaded)&&Dr(f.rig,d.type,a,y,{isPhase2:d.bossPhase>=2,lunge01:De,speedMultiplier:Ge,isCodex:!1}),f.rig.bodyRoot.rotation.x+=d.bankRollRad,(d.leapPitchRad||G>0)&&(f.rig.bodyRoot.rotation.z+=(d.leapPitchRad||0)+G));const ft=q>.2?Math.max(.24,1-q*.38):1;if(d.resonanceCritFlash>.05||d.phaseShiftInvulnTimer>0)f.rimUniforms.uCoreGlowColor.value.setRGB(1.45,1.28,.52),Xe.setRGB(1,.88,.35);else{Xe.set(x.emissiveColorHex);const J=d.type==="VOID_MINNOW_SWARM"?.96:1.18,xe=d.type==="VOID_MINNOW_SWARM"?.06:.1;f.rimUniforms.uCoreGlowColor.value.setRGB(Math.min(1.42,Xe.r*J+xe),Math.min(1.42,Xe.g*J+xe),Math.min(1.42,Xe.b*J+xe)),Xe.set(x.primaryColorHex).lerp(g.colA.set("#38bdf8"),.48)}if(s<$t){const J=Math.max(.54,x.hitRadius*.88*(x.isBoss?1.05:1)),xe=P?1.12:1,Be=J*(1.04+.12*Math.min(1.5,X))*xe;g.v3a.set(d.x,Ra,d.z),g.eulerA.set(0,-T,0),g.qa.setFromEuler(g.eulerA),g.v3b.setScalar(Be),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedBowWakes.setMatrixAt(s,g.m4a),this.instancedBowWakes.setColorAt(s,Xe),this.bowWakeParamsAttr.setXYZ(s,y*.35,b?.1:Math.min(2.2,d.speed*(P?.82:.55)),ft),s++}const Bt=Oa(d.type,!1),lt=Oa(d.type,!0);if(b||d.slowTimer>0)f.bodyMat.emissive.set("#0891b2"),f.bodyMat.emissiveIntensity=b?.05:.03,f.rimUniforms.uRimColor.value.set("#67e8f9"),f.rimUniforms.uSubRimColor.value.set("#cffafe"),f.rimUniforms.uRimIntensity.value=b?.84:.76;else if(d.armorMelt>.05||d.burnTimer>0||d.enragedSteamTriggered){const J=Math.max(d.armorMelt,d.burnTimer>0?.35:.45);f.bodyMat.emissive.set("#ea580c"),f.bodyMat.emissiveIntensity=.02+J*.03,f.rimUniforms.uRimColor.value.set("#fb923c"),f.rimUniforms.uSubRimColor.value.set("#fde047"),f.rimUniforms.uRimIntensity.value=.8}else if(S){const J=.78+.22*Math.sin(a*28+y);f.bodyMat.emissive.set("#10b981"),f.bodyMat.emissiveIntensity=.03*J,f.rimUniforms.uRimColor.value.set("#34d399"),f.rimUniforms.uSubRimColor.value.set("#a7f3d0"),f.rimUniforms.uRimIntensity.value=.82*J}else if(d.beingHitColor)f.bodyMat.emissive.set(x.emissiveColorHex).lerp(g.colA.set(d.beingHitColor),.28),f.bodyMat.emissiveIntensity=.025,f.rimUniforms.uRimColor.value.set(Bt).lerp(g.colA.set(d.beingHitColor),.28),f.rimUniforms.uSubRimColor.value.set(lt),f.rimUniforms.uRimIntensity.value=.78;else{const J=d.bossPhase>=2?.82:.72;f.bodyMat.emissive.set(x.emissiveColorHex),f.bodyMat.emissiveIntensity=d.bossPhase>=2?.04:.02,f.rimUniforms.uRimColor.value.set(Bt),f.rimUniforms.uSubRimColor.value.set(lt),f.rimUniforms.uRimIntensity.value=J}d.isBoss&&f.rig.ring1Group&&f.rig.ring2Group&&(f.rig.ring1Group.rotation.y=T-d.ringAngle1,f.rig.ring2Group.rotation.y=T-d.ringAngle2,f.rig.ring3Group&&(f.rig.ring3Group.visible=d.bossPhase>=2||Math.abs(d.ringAngle3)>.001,f.rig.ring3Group.rotation.y=T-d.ringAngle3));const ht=d.eliteAffixes.includes("REFRACTIVE_CLOAK")&&d.cloakBrokenTimer<=0&&!b,vt=ht?.4+.08*Math.sin(a*8.5+y):1;f.glbAnimState.isLoaded||(f.bodyMat.transparent!==ht&&(f.bodyMat.transparent=ht,f.bodyMat.needsUpdate=!0),f.bodyMat.opacity=vt);const it=b||d.slowTimer>0?"#67e8f9":K>.05?"#fb923c":S?"#34d399":Bt;Bs(f.glbAnimState,{elapsedSec:a,phaseOffset:y,isFrozen:b,isShocked:S,isAbyssalPylon:d.isAbyssalPylon,isPhase2:d.bossPhase>=2,lunge01:De,speedMultiplier:Ge,hitFlash01:B,heatAmt01:K,frostAmt01:Z,shockAmt01:H,rimColorHex:it,rimStrength:d.bossPhase>=2?.42:.28,opacity:vt},f.proceduralBodyChildren),f.lastWorldX=d.x,f.lastWorldZ=d.z,f.lastCenterY=j,f.lastRoleScale=X,f.lastAngleToCenter=T,f.lastIsBoss=x.isBoss,f.lastIsAbyssalPylon=d.isAbyssalPylon,f.lastIsPhase2=d.bossPhase>=2,f.lastPhaseOffset=y,f.lastRimHex=it,f.sinkRollSign=(d.id&1)===0?1:-1;const ye=d.isBoss||!!(d.isWarlord&&d.warlordTitleId),pe=Math.max(0,Math.min(1,d.hp/Math.max(1,d.maxHp))),Fe=d.aegisShieldHp>.5&&d.maxAegisShieldHp>0,Le=d.isBoss||d.isElite||Fe||pe<.992;if(!ye&&Le&&(!P||k>=.55)&&m<$t){const J=x.isBoss?3.65:d.type==="VOID_MINNOW_SWARM"||d.type==="VOLTAIC_EEL"?1.08:d.type==="SHARD_RAY"||d.type==="GLACIAL_NARWHAL"?1.22:d.type==="OBSIDIAN_CRAB"||d.type==="BARNACLE_DREADNOUGHT"?1.38:d.type==="TIDE_SIREN"||d.type==="PRISM_JELLYFISH"?1.62:1.44,xe=j+J*X,Be=d.isBoss?1.38:d.isElite?1.04:d.role==="SWARM"?.72:.9;if(g.v3a.set(d.x,xe,d.z),g.v3b.setScalar(Be),g.m4a.compose(g.v3a,o.quaternion,g.v3b),this.instancedHpBackdrops.setMatrixAt(m,g.m4a),this.instancedHpBackdrops.setColorAt(m,d.isBoss?tn:an),ga.set(-.51*Be,0,.01*Be).applyQuaternion(o.quaternion),g.v3a.set(d.x+ga.x,xe+ga.y,d.z+ga.z),g.v3b.set(Math.max(.02,pe)*Be,Be,Be),g.m4a.compose(g.v3a,o.quaternion,g.v3b),this.instancedHpFills.setMatrixAt(m,g.m4a),this.instancedHpFills.setColorAt(m,d.isBoss?tn:on),m++,Fe&&v<$t){const Ne=Math.max(.02,Math.min(1,d.aegisShieldHp/d.maxAegisShieldHp));ga.set(-.51*Be,.064*Be,.015*Be).applyQuaternion(o.quaternion),g.v3a.set(d.x+ga.x,xe+ga.y,d.z+ga.z),g.v3b.set(Ne*Be,Be,Be),g.m4a.compose(g.v3a,o.quaternion,g.v3b),this.instancedAegisFills.setMatrixAt(v,g.m4a),v++}}}n&&n.pruneDeadEnemies(this.aliveIdsScratch),this.staleIdsScratch.length=0;for(const w of this.visuals.keys())this.aliveIdsScratch.has(w)||this.staleIdsScratch.push(w);for(let w=0;w<this.staleIdsScratch.length;w++){const d=this.staleIdsScratch[w],f=this.visuals.get(d);f&&(this.visuals.delete(d),f.eliteCrownMesh.visible=!1,f.frozenShellMesh.visible=!1,f.sirenAuraMesh&&(f.sirenAuraMesh.visible=!1),f.sinkElapsed=0,f.sinkDuration=f.lastIsBoss?.68:.4,this.dyingVisuals.push(f))}for(let w=this.dyingVisuals.length-1;w>=0;w--){const d=this.dyingVisuals[w];if(d.sinkElapsed+=c,d.sinkElapsed>=d.sinkDuration){this.releaseVisualToPool(d);const A=this.dyingVisuals.length-1;w!==A&&(this.dyingVisuals[w]=this.dyingVisuals[A]),this.dyingVisuals.pop();continue}const f=Math.max(0,Math.min(1,d.sinkElapsed/d.sinkDuration)),x=f*f,y=(d.lastIsBoss?2.35:1.32)*d.lastRoleScale*x;d.group.position.set(d.lastWorldX,d.lastCenterY-y,d.lastWorldZ),d.rig.bodyRoot.rotation.set(x*.38*d.sinkRollSign,0,-x*.28);const b=d.lastRoleScale*(1-.22*x);d.rig.bodyRoot.scale.setScalar(b);const S=f>=.36,P=S?Math.max(.02,1-(f-.36)/.64):1,k=Math.max(0,1-f*3.4)*.52;if(d.glbAnimState.isLoaded||S&&d.rig.bodyRoot.scale.setScalar(b*Math.max(.001,P)),d.rimUniforms.uHitFlash.value=k,Bs(d.glbAnimState,{elapsedSec:a,phaseOffset:d.lastPhaseOffset,isFrozen:!1,isShocked:!1,isAbyssalPylon:d.lastIsAbyssalPylon,isPhase2:d.lastIsPhase2,lunge01:0,speedMultiplier:.32*(1-f),hitFlash01:k,heatAmt01:0,frostAmt01:0,shockAmt01:0,rimColorHex:d.lastRimHex,rimStrength:.26*(1-x),opacity:P},d.proceduralBodyChildren),f<.64&&s<$t){const A=Na[d.type],C=Math.max(.52,A.hitRadius*.86)*(1+.12*Math.min(1.5,d.lastRoleScale))*(1-f*.45);g.v3a.set(d.lastWorldX,Ra,d.lastWorldZ),g.eulerA.set(0,-d.lastAngleToCenter,0),g.qa.setFromEuler(g.eulerA),g.v3b.setScalar(C),g.m4a.compose(g.v3a,g.qa,g.v3b),this.instancedBowWakes.setMatrixAt(s,g.m4a),Xe.set(A.primaryColorHex).lerp(g.colA.set("#38bdf8"),.55),this.instancedBowWakes.setColorAt(s,Xe),this.bowWakeParamsAttr.setXYZ(s,d.lastPhaseOffset*.35,.45*(1-f),(1-f/.64)*.72),s++}}this.instancedBowWakes.count=s,this.instancedBowWakes.visible=s>0,s>0&&(this.instancedBowWakes.instanceMatrix.needsUpdate=!0,this.instancedBowWakes.instanceColor&&(this.instancedBowWakes.instanceColor.needsUpdate=!0),this.bowWakeParamsAttr.needsUpdate=!0),this.instancedFrostRings.count=p,this.instancedFrostRings.visible=p>0,p>0&&(this.instancedFrostRings.instanceMatrix.needsUpdate=!0,this.frostRingIntensityAttr.needsUpdate=!0),this.instancedHpBackdrops.count=m,this.instancedHpBackdrops.visible=m>0,this.instancedHpFills.count=m,this.instancedHpFills.visible=m>0,m>0&&(this.instancedHpBackdrops.instanceMatrix.needsUpdate=!0,this.instancedHpFills.instanceMatrix.needsUpdate=!0,this.instancedHpBackdrops.instanceColor&&(this.instancedHpBackdrops.instanceColor.needsUpdate=!0),this.instancedHpFills.instanceColor&&(this.instancedHpFills.instanceColor.needsUpdate=!0)),this.instancedAegisFills.count=v,this.instancedAegisFills.visible=v>0,v>0&&(this.instancedAegisFills.instanceMatrix.needsUpdate=!0)}clearAll(){for(const[,e]of this.visuals)this.releaseVisualToPool(e);this.visuals.clear();for(let e=0;e<this.dyingVisuals.length;e++)this.releaseVisualToPool(this.dyingVisuals[e]);this.dyingVisuals.length=0,this.lastSyncElapsedSec=-1,this.instancedBowWakes.count=0,this.instancedBowWakes.visible=!1,this.instancedFrostRings.count=0,this.instancedFrostRings.visible=!1,this.instancedHpBackdrops.count=0,this.instancedHpBackdrops.visible=!1,this.instancedHpFills.count=0,this.instancedHpFills.visible=!1,this.instancedAegisFills.count=0,this.instancedAegisFills.visible=!1,this.clearWhirlpools(),this.arenaSubRenderers.clearAll()}getWarmupMaterials(){return[this.sharedFrozenMat,this.sharedSirenAuraMat,this.warmupEnemyRimMat,this.warmupEnemyGlbBiomechMat,...this.sporeStreamRenderer.getWarmupMaterials(),...this.arenaSubRenderers.getWarmupMaterials()]}getInstancedWarmupMaterials(){return[this.maelstromFunnelMat,this.maelstromCrestMat,this.maelstromHelixMat,this.maelstromMistMat,this.instancedBowWakeMat,this.hpBackdropMat,this.hpFillInstMat,...this.sporeStreamRenderer.getInstancedWarmupMaterials(),...this.arenaSubRenderers.getInstancedWarmupMaterials()]}getInstancedNoColorWarmupMaterials(){return[this.instancedFrostRingMat,this.aegisFillInstMat,...this.arenaSubRenderers.getInstancedNoColorWarmupMaterials()]}dispose(){this.unsubscribePortalTemplates?.(),this.unsubscribePortalTemplates=null,this.clearAll(),this.group.traverse(e=>{e instanceof nt&&e.dispose()});for(const e of this.freeVisualPools.values())for(const o of e)this.disposeSingleVisual(o);this.freeVisualPools.clear(),this.maelstromFunnelGeoInst.dispose(),this.maelstromMistGeoInst.dispose(),this.maelstromFunnelMat.dispose(),this.maelstromCrestMat.dispose(),this.maelstromHelixMat.dispose(),this.maelstromMistMat.dispose(),this.sharedSirenAuraMat.dispose(),this.sharedFrozenMat.dispose(),this.bowWakeInstGeo.dispose(),this.instancedBowWakeMat.dispose(),this.frostRingInstGeo.dispose(),this.instancedFrostRingMat.dispose(),this.hpBackdropGeo.dispose(),this.hpFillInstGeo.dispose(),this.aegisFillInstGeo.dispose(),this.hpBackdropMat.dispose(),this.hpFillInstMat.dispose(),this.aegisFillInstMat.dispose(),this.warmupEnemyRimMat.dispose(),this.warmupEnemyGlbBiomechMat.map?.dispose(),this.warmupEnemyGlbBiomechMat.dispose(),this.sporeStreamRenderer.dispose(),this.arenaSubRenderers.dispose()}acquireEnemyVisual(e){const o=this.freeVisualPools.get(e);if(o&&o.length>0){const i=o.pop();return i.group.visible=!0,i.rig.bodyRoot.rotation.set(0,0,0),i.rig.bodyRoot.scale.setScalar(1),i.glbAnimState.lastElapsedSec=-1,i.sirenAuraMesh&&(i.sirenAuraMesh.visible=!0),i.rig.ring3Group&&(i.rig.ring3Group.visible=!1),i}const a=this.createEnemyVisual(e);return this.group.add(a.group),a}releaseVisualToPool(e){e.group.visible=!1,e.rig.bodyRoot.rotation.set(0,0,0),e.rig.bodyRoot.scale.setScalar(1),e.bodyMat.transparent&&(e.bodyMat.transparent=!1,e.bodyMat.needsUpdate=!0),e.bodyMat.depthWrite=!0,e.bodyMat.opacity=1,e.sirenAuraMesh&&(e.sirenAuraMesh.visible=!0);let o=this.freeVisualPools.get(e.type);o||(o=[],this.freeVisualPools.set(e.type,o)),o.push(e)}disposeSingleVisual(e){this.group.remove(e.group),e.bodyMat.dispose(),e.eliteCrownMat.dispose(),Vi(e.glbAnimState);for(const o of e.rig.ownedShieldGeos)o.dispose()}createEnemyVisual(e){const o=Na[e],a=os(),i=as(),r=js(),n=new le({color:"#ffffff",emissive:o.emissiveColorHex,emissiveIntensity:.04,normalMap:i,normalScale:new F(.88,.88),roughnessMap:r,roughness:.4,metalness:.12,side:o.isBoss?Me:si}),{material:c,uniforms:l}=Fo(n,{rimColorHex:Oa(e,!1),subRimColorHex:Oa(e,!0),coreGlowHex:o.emissiveColorHex,unifiedMultiRole:!0,rimPower:2.75,rimIntensity:.72,detailScale:1,detailStrength:1,wetnessBoost:1,subsurfaceStrength:.42}),h=new $e,s=new $e,p=new $e,m=e==="PHANTOM_NAUTILUS"?new $e:void 0,v=o.isBoss?new $e:void 0,w=o.isBoss?new $e:void 0,d=o.isBoss?new $e:void 0,f=o.isBoss?new $e:void 0,x=Hr(e,{bodyMat:h,subArmorMat:s,coreMat:p,sutureMat:m,shieldArmorMat:v,shieldRailMat:w,gapEdgeGlowMat:d,runeGlyphGlowMat:f});al(e,x,c,{subTag:s,coreTag:p,sutureTag:m,shieldArmorTag:v,shieldRailTag:w,gapGlowTag:d,runeGlowTag:f}),h.dispose(),s.dispose(),p.dispose(),m?.dispose(),v?.dispose(),w?.dispose(),d?.dispose(),f?.dispose();const y=[...x.bodyRoot.children],b=zi(e,x.bodyRoot,y,Oa(e,!1)),S=x.outerGroup,P=Jr(this.vortexShaderUniforms.uTime),k=new u(sn(),P);k.position.y=Ra+.02-(e==="VOID_MINNOW_SWARM"?.3:.24),k.renderOrder=3,k.visible=!1,S.add(k);const A=new u(a.frozenShellGeo,this.sharedFrozenMat),C=Math.max(.75,o.hitRadius*.98*o.visualScale);A.scale.setScalar(C),A.position.y=o.isBoss?1.42:.72,A.visible=!1,S.add(A);const O=e==="VOID_MINNOW_SWARM"?.3:.24;let G=null;return e==="TIDE_SIREN"&&(G=new u(a.sirenAegisWaterRingGeo,this.sharedSirenAuraMat),G.position.y=Ra+.015-O,G.renderOrder=3,S.add(G)),{group:S,rig:x,type:e,bodyMat:c,rimUniforms:l,glbAnimState:b,proceduralBodyChildren:y,sirenAuraMesh:G,eliteCrownMesh:k,eliteCrownMat:P,frozenShellMesh:A,lastWorldX:0,lastWorldZ:0,lastCenterY:O,lastRoleScale:o.visualScale,lastAngleToCenter:0,lastIsBoss:o.isBoss,lastIsAbyssalPylon:!1,lastIsPhase2:!1,lastPhaseOffset:0,lastRimHex:Oa(e,!1),sinkElapsed:0,sinkDuration:o.isBoss?.68:.4,sinkRollSign:1}}}export{Rl as $,wi as A,cs as B,yl as C,Fl as D,_l as E,cl as F,Ll as G,dl as H,Gl as I,kl as J,fl as K,Bl as L,Ao as M,pi as N,Cl as O,pl as P,xl as Q,Tn as R,ml as S,Al as T,bl as U,Hi as V,Ml as W,gl as X,vn as Y,In as Z,wl as _,Pl as a,ll as a0,Mi as a1,Il as b,Sl as c,is as d,eo as e,js as f,as as g,Fo as h,Hr as i,zi as j,Dr as k,so as l,Ke as m,Da as n,hl as o,ul as p,Tl as q,Oa as r,kr as s,Wr as t,Bs as u,El as v,Wl as w,xs as x,ni as y,vl as z};

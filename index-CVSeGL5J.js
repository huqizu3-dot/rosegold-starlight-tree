import{W as At,P as Ct}from"./three-webgl-mh6bY5aI.js";import{e as F,ci as C,cm as de,ad as Ne,cn as O,G as le,co as Tt,z as ne,C as I,cp as xe,v as ie,by as re,l as Se,i as U,cq as Pt,j as Ge,cr as Dt,cs as Rt,ct as Xe,cu as Ye,cv as se,cw as Me,cx as he,cy as Lt,S as ht,bV as Gt,c6 as It,cz as Bt,c7 as ve,B as Ke,cA as ot,cB as Et,c8 as qt,P as _t,a as dt,H as ut,cj as $,c9 as ae,M as we,aB as jt,cC as qe,D as pt,cD as Ft,cE as Ht,cF as $t}from"./three-core-CTsbGQS7.js";import{R as Vt,O as Wt,E as Ot,a as Ut,U as Qt,S as Zt,b as Nt,P as Xt,F as Yt,c as Kt}from"./three-addons-BB0ZCgEV.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function s(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(n){if(n.ep)return;n.ep=!0;const a=s(n);fetch(n.href,a)}})();const Jt=new URL("./bgm.mp3",document.baseURI),ue=[830.61,932.33,1046.5,1244.51,1396.91],st=.2;async function at(){try{const t=await fetch(Jt);if(!t.ok)throw new Error("HTTP "+t.status);return await t.arrayBuffer()}catch(t){return console.warn("无法加载背景音乐，将在下次轻触时重试",t),null}}function en(t){const{sampleRate:e,numberOfChannels:s,length:o}=t,n=Array.from({length:s},(r,d)=>t.getChannelData(d)),a=r=>n.every(d=>Math.abs(d[r])<.0018),l=Math.round(e*.04);let i=0,h=o;for(;i<Math.min(o/4,e*.65)&&a(i);)i++;for(;o-h<Math.min(o/4,e*1.4)&&a(h-1);)h--;i=Math.max(0,i-l),h=Math.min(o,h+l);const c=Math.min(Math.round(e*.008),Math.floor((h-i)/2));for(const r of n)for(let d=0;d<c;d++)r[i+d]*=d/c,r[h-d-1]*=d/c;return{start:i/e,end:h/e}}function tn(t){const e=Math.round(t.sampleRate*2.4),s=t.createBuffer(2,e,t.sampleRate);for(let o=0;o<2;o++){const n=s.getChannelData(o);let a=0;for(let l=0;l<e;l++){const i=l/e,h=Math.pow(1-i,2.7)*Math.min(1,l/(t.sampleRate*.018)),c=Math.random()*2-1;a=a*.68+c*.32,n[l]=a*h*.55}}return s}class nn{context;master;bgmGain;sfxInput;pending=at();music;loading=!1;level=.42;lastBrush=-1/0;climaxed=!1;muted=!1;connect(e){const s=this.master=e.createGain();s.connect(e.destination);const o=this.bgmGain=e.createGain();o.gain.value=this.level,o.connect(s);const n=this.sfxInput=e.createGain();n.gain.value=this.level*st;const a=e.createGain(),l=e.createGain();a.gain.value=.55,l.gain.value=.48;const i=e.createConvolver();i.buffer=tn(e),n.connect(a).connect(s),n.connect(i).connect(l).connect(s)}async startMusic(e){this.loading=!0;try{const s=await(this.pending??at());if(this.pending=void 0,!s)return;const o=await e.decodeAudioData(s),n=en(o),a=e.createBufferSource();a.buffer=o,a.loop=!0,a.loopStart=n.start,a.loopEnd=n.end;const l=e.createGain();a.connect(l).connect(this.bgmGain);const i=e.currentTime;l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(1,i+2),a.start(i,n.start),this.music=a}catch(s){console.warn("无法播放背景音乐，将在下次轻触时重试",s)}finally{this.loading=!1}}unlock(){if(this.muted)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.context||(this.context=new e,this.connect(this.context));const s=this.context;s.state!=="running"&&s.resume().catch(()=>{}),!this.music&&!this.loading&&this.startMusic(s)}toggle(){return this.muted=!this.muted,this.muted||this.unlock(),this.master&&this.context&&this.master.gain.setTargetAtTime(this.muted?0:1,this.context.currentTime,this.muted?.008:.06),this.muted}update(e,s){const o=this.climaxed?.72:.42+.22*e+.04*s;if(this.level===o||(this.level=o,!this.context))return;const n=this.context.currentTime;this.bgmGain.gain.setTargetAtTime(o,n,.38),this.sfxInput.gain.setTargetAtTime(o*st,n,.38)}playChime(e,s,o){const n=this.context,a=this.sfxInput;if(!n||!a||this.muted||n.state==="closed")return;const l=n.currentTime,i=n.createGain();i.gain.setValueAtTime(1e-4,l),i.gain.linearRampToValueAtTime(s,l+.018),i.gain.exponentialRampToValueAtTime(1e-4,l+o),i.connect(a);const h=n.createOscillator();h.type="sine",h.frequency.setValueAtTime(e,l),h.connect(i);const c=n.createOscillator(),r=n.createGain();c.type="sine",c.frequency.setValueAtTime(e*2,l),r.gain.setValueAtTime(.09,l),r.gain.exponentialRampToValueAtTime(.001,l+Math.min(.5,o*.45)),c.connect(r).connect(i);const d=n.createOscillator(),f=n.createGain();d.type="triangle",d.frequency.setValueAtTime(e*4,l),f.gain.setValueAtTime(.018,l),f.gain.exponentialRampToValueAtTime(5e-4,l+.055),d.connect(f).connect(i);const v=l+o+.04;h.start(l),c.start(l),d.start(l),h.stop(v),c.stop(v),d.stop(l+.07)}brush(){const e=performance.now();!this.context||this.muted||e-this.lastBrush<200||(this.lastBrush=e,this.playChime(ue[Math.floor(Math.random()*ue.length)],.18,.74))}light(){this.playChime(ue[2],.32,1.25)}wish(){this.playChime(ue[3],.28,1.45)}release(){this.climaxed=!0,this.playChime(ue[0],.38,1.85)}}const M={night:"#080614",twilight:"#150e29",mist:"#1c1533",pine:"#252c3d",silver:"#495268",frost:"#f7eef6",snow:"#fff6fa",champagne:"#ffe0a3",amber:"#f5c278",blossom:"#ffb7d5",blush:"#f28db8",roseGold:"#e8a2b5",pearl:"#fff4f7",gold:"#f3d28e",lilac:"#a98bff",sunset:"#f7a1c4",silk:"#ffe4b5"},_e={exposure:1,bloom:{threshold:.84,strength:.35,radius:.58},fogDensity:.018},ke={opening:"轻抚枝雪，唤醒今晚的童话星光",hold:"长按树顶星芒，点亮整片粉金星河",lines:["第一缕星光，替你拂去这一年所有的疲惫与风雪","你本身就像一颗会发光的星星，走到哪里都自带温柔","愿你永远保留童话般的浪漫，也有随时奔赴山海的底气","新的一年，愿好心情、好运气和喜欢的一切都奔你而来","最后一束星河已就位——准备好收下今晚的童话了吗？"],wishes:["岁岁常欢愉","永远闪闪发光","自由且被偏爱"]},De={to:"你",from:"祝你永远快乐",msg:["这一年辛苦啦，谢谢你一直像一束很温柔的光，让平凡的日子也多了很多闪亮的瞬间。","把这片冬夜的粉金星河与漫天初雪都送给你——愿你永远被温柔与惊喜偏爱，既有相信童话的浪漫，也有随心而活的自在与底气。","圣诞快乐，愿你今年、明年、年年都闪闪发光，岁岁常欢愉。"].join(`
`)},E=2*Math.PI,ce=Math.PI*(3-Math.sqrt(5));function W(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Ie=7.05;function te(t){const e=Math.min(1,Math.max(0,(t-.53)/6.19)),s=1-C.smoothstep(e,.085,.5),o=C.smoothstep(e,.44,.86),n=.055+2.08*Math.pow(1-e,1.03)+.065*Math.sin(2.6*t);return Math.max(.04,n*(1+.2*s-.23*o))}function X(t,e,s){return new F(t*Math.sin(e),s,t*Math.cos(e))}function Je(t){const e=document.createElement("canvas");return e.width=e.height=t,e.getContext("2d")}function Y(t=0){const e=Je(256);e.translate(128,128);function s(o){const n=e.createRadialGradient(0,0,0,0,0,128);for(const[a,l]of o)n.addColorStop(a,"rgba(255,255,255,"+l+")");e.fillStyle=n,e.fillRect(-128,-128,256,256)}s([[0,1],[.058,.75],[.16,.38],[.36,.13],[.7,.025],[1,0]]);for(let o=0;o<t/2;o++)e.save(),e.rotate(o*E/t),e.scale(.014,o%2&&t>4?.61:1),s([[0,1],[.3,.78],[.58,.29],[1,0]]),e.restore();return new de(e.canvas)}function on(){const t=Je(512),e=t.createImageData(512,512),s=W(935),o=new Float32Array(512*512);for(let a=8;a<=256;a*=2){const l=Float32Array.from({length:a*a},()=>s()-.5),i=c=>c*c*(3-2*c),h=(8/a)**.76;for(let c=0;c<512;c++){const r=c*a/512,d=Math.floor(r),f=i(r-d);for(let v=0;v<512;v++){const m=v*a/512,g=Math.floor(m),u=i(m-g),p=w=>C.lerp(l[w*a+g],l[w*a+(g+1)%a],u);o[c*512+v]+=h*C.lerp(p(d),p((d+1)%a),f)}}}for(let a=0;a<o.length;a++){const l=128+133*o[a];e.data.set([l,l,l,255],a*4)}t.putImageData(e,0,0);const n=new de(t.canvas);return n.wrapS=n.wrapT=Ne,n}function sn(){const t=W(378),e=Je(1024);e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.strokeStyle="#fff";function s(n,a,l,i,h){e.globalAlpha=.23+t()*.65,e.beginPath(),e.moveTo(n,a),e.lineWidth=h;for(let c=0;c<i;c++)l+=(t()-.5)*.7,n+=Math.sin(l)*(4+14*t()),a+=Math.cos(l)*(4+14*t()),e.lineTo(n,a),i>9&&t()<.18&&(e.stroke(),s(n,a,l+(t()<.5?-1:1),6,.48),e.beginPath(),e.moveTo(n,a),e.lineWidth=h);e.stroke()}for(let n=0;n<40;n++)s(t()*1024,t()*1024,t()*E,4+24*t(),.5+t());e.fillStyle="#fff";for(let n=0;n<16e3;n++)e.globalAlpha=t()**2,e.fillRect(t()*1024,t()*1024,.4+t()*3,.3+1.6*t());const o=new de(e.canvas);return o.wrapS=o.wrapT=Ne,o.anisotropy=4,o}const Fe=16,He=240,$e=128,oe=28*Fe,ze=5*He,Ae=oe+ze+3*$e,Ve=Ae+2880,ft=Ve+3648,We=ft+864,pe=We+1280,an=`
  uniform float clockTime, charge, elapsed, screenHeight, summit;
  uniform vec3 champagne, rose, snow;
  attribute vec4 event; // world-space anchor, start time
  attribute vec2 slot;  // effect number, fraction along this strand
  varying vec3 light;
  varying float glint;
  const float tau = 6.28318530718;

  vec3 orbit(float radius, float theta, float height) {
    return vec3(radius * sin(theta), height, radius * cos(theta));
  }
  float envelope(float age, float attack, float decay) {
    return smoothstep(0., attack, age) * (1. - smoothstep(decay, 1., age));
  }
  void main() {
    // The position attribute holds three independent, stable random seeds.
    vec3 seed = position;
    float kind = slot.x, u = slot.y;
    float angle = tau * seed.x;
    float pulse = .5 + .5 * sin(clockTime * (2.8 + 2. * seed.y) + 12. * angle);
    float size = .034 + .066 * seed.z * seed.z;
    float energy = .64 + .94 * pulse * pulse;
    vec3 tint = mix(champagne, rose, smoothstep(.4, .65, seed.y));
    glint = step(.96, seed.z);
    vec3 p = vec3(0.);
    vec2 ring = vec2(0.);
    gl_Position = vec4(2., 2., 2., 1.);
    gl_PointSize = 1.;
    light = vec3(0.);

    if (kind < 3.) {
      float age = clockTime - event.w;
      if (age > 1.5 || age < 0.) return;
      p = event.xyz;
      if (kind == 0.) {
        // Gravity separates falling snow from the lighter gold motes.
        bool flake = u < .47;
        float t = age / (.68 + .55 * seed.y);
        vec2 outwards = p.xz / max(.01, length(p.xz));
        p.xz += outwards * (.11 + .43 * t) + vec2(cos(angle), sin(angle)) * (.06 + t * .46);
        p.y += t * (.21 + seed.z - (flake ? 2.14 : 1.29) * t);
        if (flake) { tint = snow; size *= 1.56; glint = 0.; }
        energy *= (flake ? 1.1 : 1.85) * envelope(t, .025, .42) * smoothstep(.04, .21, p.y);
      } else if (kind == 1.) {
        // Two little comets race in opposite directions around this tier.
        float s = fract(2. * u);
        float t = (age - .55 * s) / (.42 + .37 * seed.y);
        float a = atan(p.x, p.z) + sign(u - .5) * 3.21 * s;
        float r = length(p.xz) + .12 + (seed.x - .5) * (.09 + .4 * t);
        p = orbit(r, a, p.y + .28 * s + .11 * sin(tau * s) + (seed.z - .32) * .29 * t);
        tint = mix(champagne, rose, seed.x * .34);
        energy *= 2.45 * envelope(t, .06, .23);
      } else {
        float t = age / (.73 + .24 * seed.z);
        float r = .08 + .58 * (1. - pow(max(0., 1. - t), 2.)) + .065 * seed.x;
        ring = r * vec2(cos(tau * u), sin(tau * u));
        energy *= 2.1 * envelope(t, .09, .23);
      }
    } else if (kind == 3.) {
      // The permanent Milky Way: a fine braided thread inside a wider cloud
      // of drifting dust. Wrap particles only where the strand fades out.
      bool thread = u < .5;
      float s = fract(2. * u + clockTime * (thread ? .013 : .024 + .014 * seed.z));
      float wave = sin(23. * s - clockTime * .69);
      float width = thread ? .018 : .14 + .57 * seed.y * seed.y;
      float a = tau * (1.35 * s - .19) + .105 * clockTime + .11 * wave;
      float r = 2.97 - 2.21 * s + .39 * (1. - smoothstep(.02, .48, s)) + .105 * sin(clockTime * .57 + 15. * s);
      float y = .32 + 5.97 * s + .095 * wave + .06 * sin(clockTime * .7);
      p = orbit(r + width * (seed.z - .5), a, y + width * (seed.x - .5));
      float breath = .5 + .5 * sin(12. * s - clockTime * 1.33);
      tint = mix(rose, champagne, .22 + .52 * breath + .26 * seed.x);
      if (thread) {
        glint = 0.;
        size = .067;
        energy = .24 + .27 * breath;
      } else {
        energy *= .56 + 1.35 * pulse * pulse;
      }
      energy *= envelope(s, .12, .83) * smoothstep(.62, 1.6, elapsed - 1.16 * s);
    } else if (kind == 4.) {
      float t = (elapsed - 1.29 * u) / (1.24 + .27 * seed.y);
      if (t <= 0. || t >= 1.) return;
      float s = .76 * t + .24 * t * t;
      float a = 2.18 * tau * s + elapsed * 1.05 + .38;
      // A second finer crest gleams across the lake behind the leading wave.
      a += seed.y < .29 ? tau * .5 : 0.;
      float spread = .18 + .71 * seed.x * seed.x;
      float r = (2.69 - 2.55 * s + .44 * (1. - smoothstep(.04, .48, s))) + spread * (seed.z - .5);
      p = orbit(r, a + .14 * (seed.x - .5), .23 + (summit - .23) * s + spread * (seed.y - .5));
      size *= 1.2;
      energy *= 1.52 * envelope(t, .10, .77) * (1. - .65 * s);
    } else if (kind == 5.) {
      // A soft spray rolls off the top of the star and falls in parabolas.
      float t = (elapsed - 1.25 - .69 * u) / (1.25 + .59 * seed.z);
      if (t <= 0. || t >= 1.) return;
      float a = tau * floor(12. * seed.x) / 12. + .54 * t + .29 * seed.y;
      float r = .09 + (2.4 + 2.8 * seed.y) * t * (1.54 - .64 * t);
      p = orbit(r, a, summit + (1.8 + 2.64 * seed.x) * t - 6.5 * t * t);
      energy *= 1.66 * envelope(t, .14, .42);
    } else {
      if (charge <= .001) return;
      float t = fract(u + clockTime * (.52 + .18 * seed.z));
      float r = (2.8 + 5.7 * seed.y) * pow(1. - t, 1.55);
      float a = tau * (floor(4. * seed.x) * .25 + .91 * t) + 1.3 * seed.y;
      float y = mix(.38 + 8.5 * seed.z, summit, 1. - (1. - t) * (1. - t));
      p = orbit(r, a, y);
      energy *= 1.21 * charge * envelope(t, .14, .61);
    }

    if (energy < .002) return;
    vec4 view = modelViewMatrix * vec4(p, 1.);
    view.xy += ring;
    gl_Position = projectionMatrix * view;
    float scale = .5 * screenHeight * projectionMatrix[1][1] / max(.1, -view.z);
    gl_PointSize = clamp(size * (1. + glint * 1.25) * scale, 1.5, 75.);
    light = tint * energy;
  }
`;function rn(){const t=new O,e=W(521),s=Float32Array.from({length:pe*3},()=>e()),o=new Float32Array(pe*2),n=new le(new Float32Array(pe*4),4);n.setUsage(Tt);const a=[oe,oe+ze,Ae,Ve,ft,We,pe];let l=0;a.forEach((m,g)=>{const u=[Fe,He,$e][g]??m-l;for(let p=l;p<m;p++)o[2*p]=g,o[2*p+1]=((p-l)%u+.5)/u,n.setW(p,-10);l=m});const i=new ne;i.setAttribute("position",new le(s,3)),i.setAttribute("slot",new le(o,2)),i.setAttribute("event",n);const h={clockTime:{value:0},charge:{value:0},elapsed:{value:-1},screenHeight:{value:1},summit:{value:Ie},champagne:{value:new I(M.champagne)},rose:{value:new I(M.blush)},snow:{value:new I(M.snow)},soft:{value:Y()},shine:{value:Y(4)}},c=new xe(i,new ie({uniforms:h,vertexShader:an,transparent:!0,depthWrite:!1,blending:re,fragmentShader:`
      uniform sampler2D soft, shine;
      varying vec3 light;
      varying float glint;
      void main() {
        float alpha = mix(texture2D(soft, gl_PointCoord).a, texture2D(shine, gl_PointCoord).a, glint);
        gl_FragColor = vec4(light, alpha);
      }`}));c.frustumCulled=!1,c.onBeforeRender=m=>{h.screenHeight.value=m.getRenderTarget()?.height??m.domElement.height},t.add(c);let r=-10,d=-10;function f(m,g,u){let p=m;return w=>{r=h.clockTime.value;for(let x=p;x<p+u;x++)n.setXYZW(x,w.x,w.y,w.z,r);n.addUpdateRange(4*p,4*u),n.needsUpdate=!0,p+=u,p>=g&&(p=m)}}const v=f(0,oe,Fe);return{group:t,brush(m){h.clockTime.value-d<.046||(d=h.clockTime.value,v(m))},ignite:f(oe,oe+ze,He),ripple:f(oe+ze,Ae,$e),update(m,g,u){h.clockTime.value=m,h.charge.value=g,h.elapsed.value=u,c.visible=m-r<1.5||g>.001||u>=0;const p=g>.001?pe:u<0?Ae:u<3.8?We:Ve;i.setDrawRange(0,p)}}}const it=1.8,Oe=3.8,mt=[1.05,2.22,3.42,4.57,5.72];function ln(t){return C.clamp(Math.round((t-mt[0])/1.17),0,4)}class cn{lit=new Set;layers=new Float32Array(5);wishes=0;pressedAt=null;burstAt=null;transition=0;galaxy=!1;charge=0;elapsed=-1;progress=0;get ready(){return this.lit.size===5&&this.burstAt===null}get holding(){return this.pressedAt!==null}get finished(){return this.elapsed>=Oe}get blend(){return C.smootherstep(this.transition,0,1)}get flash(){return this.elapsed<0?0:C.smoothstep(this.elapsed,0,.65)*(1-C.smoothstep(this.elapsed,1.4,Oe))}begin(e){!this.ready||this.holding||(this.pressedAt=e,this.charge=0)}release(e,s){if(this.pressedAt===null)return!1;const o=!s&&e-this.pressedAt>=it*1e3;return this.pressedAt=null,o&&(this.burstAt=e,this.elapsed=0),o}advance(e,s){this.pressedAt!==null?this.charge=C.clamp((e-this.pressedAt)/(it*1e3),0,1):this.charge=C.damp(this.charge,0,7,s),this.burstAt!==null&&(this.elapsed=Math.max(0,(e-this.burstAt)/1e3)),this.progress=0;for(let o=0;o<this.layers.length;o++)this.lit.has(o)&&(this.layers[o]=Math.min(1,this.layers[o]+s/.94)),this.progress+=this.layers[o]/5;this.transition=C.clamp(this.transition+(this.galaxy?s:-s)/1.65,0,1)}}function hn(t,e,s){const o=Array.from({length:24},(y,S)=>{const R=.36+6.32*S/23;return new Se(te(R)+.04,R)}),n=new U(new Pt(o,32),new Ge),a=new Rt(new F(0,Ie,0),.62),l=new Dt,i=new Se,h=new F;function c(y){const{left:S,top:R,width:k,height:j}=t.getBoundingClientRect();i.set(2*(y.clientX-S)/k-1,1-2*(y.clientY-R)/j),l.setFromCamera(i,e);function B(L){return h.copy(L).project(e),Math.abs(h.z)>1?1/0:Math.hypot((h.x-i.x)*k,(h.y-i.y)*j)/2}const V=y.pointerType==="touch";let Z=V?32:23,P;for(const L of s.activeSparks()){const q=B(L.point);q<Z&&(Z=q,P=L.id)}const D=P===void 0&&s.canCharge()&&(l.ray.intersectsSphere(a)||B(a.center)<(V?36:26)),z=D?void 0:l.intersectObject(n,!1)[0]?.point;return{spark:P,star:D,branch:z}}const r=new Set;let d=null,f=!1,v=-1/0;const m=new Se(1/0,1/0);function g(){d?.hit.star&&s.endCharge(!0),d=null}function u(y){if(s.start(),r.add(y.pointerId),r.size>1||!y.isPrimary||y.button!==0)g();else{const S=c(y),R=S.star?y.pointerType==="touch"?50:34:y.pointerType==="touch"?12:6;d={id:y.pointerId,x:y.clientX,y:y.clientY,tolerance:R,hit:S},S.star&&(f=!0,s.beginCharge())}f&&(y.stopImmediatePropagation(),y.preventDefault(),t.setPointerCapture(y.pointerId)),t.style.cursor=f?"pointer":"grabbing"}function p(y){return d&&Math.hypot(y.clientX-d.x,y.clientY-d.y)>d.tolerance}function w(y){if(p(y)&&g(),f||r.size>1||!y.isPrimary)return;const S=c(y);if(!y.buttons){const R=S.star||S.spark!==void 0||S.branch&&s.canWish();t.style.cursor=R?"pointer":"grab"}d||!S.branch||y.timeStamp-v<35||Math.hypot(y.clientX-m.x,y.clientY-m.y)<4||(v=y.timeStamp,m.set(y.clientX,y.clientY),s.brush(S.branch))}function x(y){if(!r.delete(y.pointerId)||(f&&y.stopImmediatePropagation(),r.size||(f=!1,t.style.cursor="grab"),!d||d.id!==y.pointerId))return;if(y.type!=="pointerup"||p(y))return g();const{star:S,spark:R,branch:k}=d.hit;d=null,R!==void 0?s.spark(R):S?s.endCharge(!1):k&&s.canWish()&&s.wish(k)}function b(){if(g(),f)for(const y of r)t.hasPointerCapture(y)&&t.releasePointerCapture(y);r.clear(),f=!1,t.style.cursor="grab"}const A=new AbortController,T={capture:!0,signal:A.signal};return t.addEventListener("pointerdown",u,T),t.addEventListener("pointermove",w,T),t.addEventListener("pointerup",x,T),t.addEventListener("pointercancel",x,T),t.addEventListener("lostpointercapture",x,T),t.addEventListener("wheel",y=>{f&&(y.preventDefault(),y.stopImmediatePropagation())},{...T,passive:!1}),t.addEventListener("contextmenu",y=>y.preventDefault(),T),window.addEventListener("blur",b,T),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},T),()=>{A.abort(),b(),n.geometry.dispose(),n.material.dispose()}}function dn(t){const e=t?7e3:14e3,s=t?1200:2400,o=W(613027),n=new Float32Array(e*3),a=new Float32Array(e*4);for(let i=0;i<e;i++){const h=i<s,r=1-(1-(h?(i+o())/s:o()))**.55,d=h?E*(5.1*r+.029*Math.sin(11*r))-.36:i*ce;let f=.52+r*6.17,v=te(f);if(h){const p=(i%2?1:-1)*Math.sin(d*1.7),w=.026+.09*o()**3;v=v*.97+.034+w*(o()-.5),f+=.04*p+w*(o()+o()-1)}else{const p=Math.floor(12*r),w=.44+p*.517,x=Math.sqrt(o()),b=.09*Math.sin(5*d+p)+.047*Math.sin(13*d-p),A=w+(1-x)*.74+b+.21*(o()+o()-1);f=C.lerp(f,A,(1-r**5)*o()**.36),v=te(f)*(x+.06-.33*b+.2*o()**9)}n.set([v*Math.sin(d),f,v*Math.cos(d)],i*3);const g=o()<.007?.19+.22*o():.031+.066*o()**2,u=(.59+.95*o())*(h?1.67:1.05);a.set([o()*E,t?g*1.22:g,t?u*1.2:u,Number(h)],i*4)}const l=new ne;return l.setAttribute("position",new le(n,3)),l.setAttribute("traits",new le(a,4)),l}function un(t){const e=new O,s={time:{value:0},blend:{value:0},height:{value:1},rose:{value:new I("#f79ac0")},champagne:{value:new I(M.champagne)},moon:{value:new I("#fff8fc")},dust:{value:Y()},sparkle:{value:Y(4)}},o=new ie({uniforms:s,transparent:!0,depthWrite:!1,blending:re,vertexShader:`
      uniform float time, blend, height;
      uniform vec3 rose, champagne, moon;
      attribute vec4 traits;
      varying float flare;
      varying vec3 light;
      void main() {
        float phase = traits.x;
        flare = step(.2, traits.y);
        float trail = traits.w;
        float h = clamp((position.y - .5) / 6.2, 0., 1.);
        float wave = sin(time * .91 - h * 9.);
        float pulse = .5 + .5 * sin(phase + time * (2.2 + sin(phase)));
        float sway = sin(time * .75 + phase);
        // The helix overtakes the slowly turning crown. A loose vortex
        // settles into the silhouette as the frosted tree dissolves.
        float sweep = (1. - blend) * (.75 + .48 * sway);
        float yaw = time * mix(.084, .245, trail) + .06 * wave + sweep;
        mat2 spin = mat2(cos(yaw), -sin(yaw), sin(yaw), cos(yaw));
        vec3 p = position;
        p.xz = spin * p.xz * (1. + .023 * wave + sweep * .21);
        p.y += (.042 - .031 * trail + .19 * sweep) * sway;
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        float size = traits.y * height * .5 * projectionMatrix[1][1] / max(.1, -view.z);
        gl_PointSize = max(2., size);
        float hue = h + .09 * sin(phase);
        vec3 tint = mix(rose, champagne, smoothstep(.16, .55, hue));
        tint = mix(tint, moon, smoothstep(.61, .98, hue));
        tint = mix(tint, champagne, .21 * trail * (1. - h));
        float twinkle = mix(.46 + .94 * pulse * pulse, .15 + 1.43 * pow(pulse, 6.), flare);
        float energy = traits.z * twinkle * (.92 + .08 * wave) * (1.18 + .57 * flare);
        // Conserve brightness if a distant point is smaller than two pixels.
        light = tint * energy * pow(size / gl_PointSize, 2.);
      }`,fragmentShader:`
      uniform sampler2D dust, sparkle;
      varying float flare;
      varying vec3 light;
      void main() {
        float mask = mix(texture2D(dust, gl_PointCoord).a, texture2D(sparkle, gl_PointCoord).a, flare);
        float core = 1. - smoothstep(.025, .14, length(gl_PointCoord - .5));
        mask += core * (.49 + .76 * flare);
        gl_FragColor = vec4(light, mask);
      }`}),n=new xe(dn(t),o);return n.name="万点粉金星河",n.onBeforeRender=a=>{s.height.value=a.getRenderTarget()?.height??a.domElement.height},e.add(n),e.visible=!1,{group:e,update(a,l){e.visible=l>0,s.time.value=a,s.blend.value=l}}}function pn(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.translate(128,128);const s=e.createRadialGradient(0,0,0,0,0,117);s.addColorStop(0,"#fff4dc"),s.addColorStop(.23,"#ffdbbcca"),s.addColorStop(.51,"#ffa7c369"),s.addColorStop(1,"#f79ac000"),e.fillStyle=s,e.fillRect(-128,-128,256,256),e.strokeStyle="#ffdfb5",e.lineWidth=2.6,e.fillStyle="#fffbe7";for(let n=0;n<4;n++)e.rotate(E/4),e.beginPath(),e.arc(0,0,72,.25,1.32),e.stroke(),e.beginPath(),e.arc(0,72,4.1,0,E),e.fill();e.beginPath(),e.moveTo(0,-74),e.quadraticCurveTo(5,-6,49,0),e.quadraticCurveTo(5,6,0,74),e.quadraticCurveTo(-5,6,-49,0),e.quadraticCurveTo(-5,-6,0,-74),e.fill();const o=new de(t);return o.colorSpace=ht,o}function fn(){const t=new O,e=pn(),s=mt.map((o,n)=>{const a=new Xe(new Ye({map:e,depthWrite:!1,fog:!1,transparent:!0}));return a.renderOrder=4,t.add(a),{id:n,y:o,sprite:a,point:a.position}});return{group:t,lights:s,update(o,n,a){const l=Math.atan2(o.position.x,o.position.z);for(const{id:i,y:h,point:c,sprite:r}of s){const d=l+[-.45,.54,-.27,.45,-.43][i],f=Math.sin(2.73*a-1.4*i);c.copy(X(te(h)+.42,d,h+.027*f));const m=2*o.position.distanceTo(c)/(o.projectionMatrix.elements[5]*window.innerHeight),g=1-C.smoothstep(n.layers[i],0,.48);r.visible=g>.001,r.scale.setScalar(Math.max(.65-.027*i,m*43)*(1+.085*f+.39*(1-g))),r.material.color.setRGB(1.58+f*.42,1.22+f*.34,1.03+f*.24),r.material.opacity=(.88+.12*f)*g}}}}function mn(){const t=new O,e=[],s=new se({color:M.gold,metalness:.85,roughness:.16,clearcoat:1}),o=Y(4),n=new Me(.169,32,24),a=new he(.006,.006,.16,6),l=new he(.028,.042,.04,12),i=new Lt(.171,.006,6,56);function h(r){const d=e.length!==1,f=new O;f.position.copy(r),f.rotation.y=Math.atan2(r.x,r.z),f.translateZ(.16);const v=new U(a,s);v.position.y=-.08;const m=new U(l,s);m.position.y=-.16;const g=new U(n,new se({color:d?M.pearl:M.roseGold,clearcoat:1,roughness:d?.21:.11,iridescence:.36,metalness:d?.36:.75,envMapIntensity:1.3,emissive:M.blush,emissiveIntensity:d?.09:.18}));g.position.y=-.334;for(const p of[-.23,.23]){const w=new U(i,s);w.rotation.x=Math.PI/2+p,g.add(w)}const u=new Xe(new Ye({color:M.champagne,blending:re,map:o,depthWrite:!1}));return u.position.set(-.044,.045,.17),u.scale.setScalar(.44),g.add(u),f.add(g,v,m),t.add(f),e.push({pivot:f,age:0,angle:d?.58:-.65,speed:0,glint:u}),f.position}function c(r){for(const d of e){d.age+=r;const f=r/4;for(let v=0;v<4;v++)d.speed+=(-67*Math.sin(d.angle)-3.3*d.speed)*f,d.angle+=d.speed*f;d.pivot.rotation.z=d.angle,d.pivot.scale.setScalar(C.smoothstep(d.age,0,.31)),d.glint.material.opacity=.74+1.9*Math.exp(-d.age*1.6)+.22*Math.sin(2.5*d.age)}}return{group:t,add:h,update:c}}function gn(t){const e=s=>s.map((o,n)=>`<stop offset="${n/(s.length-1)}" stop-color="#${o}"/>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="${t}-edge" x2=".52" y2="1">
        ${e(["ffefd1","f9ad92","b36067","773244","522032"])}
      </linearGradient>
      <linearGradient id="${t}-wax" x2=".72" y2="1">
        ${e(["da777a","ffc3a6","eb9290","c1656e","9c4354","e98580","a24152"])}
      </linearGradient>
      <linearGradient id="${t}-rim" x2=".6" y2="1">
        ${e(["792e44","ad515e","e68d86","ffd4ac"])}
      </linearGradient>
      <radialGradient id="${t}-stamp" cx=".62" cy=".72" r=".78">
        ${e(["ea9181","d07477","b35563","91384e","6f293e"])}
      </radialGradient>
      <linearGradient id="${t}-gold" x2=".35" y2="1">
        ${e(["fff4bf","fffde3","ffd188","fff1bb","f0a366"])}
      </linearGradient>
      <path id="${t}-pool" d="M48 3C61 2 63 8 73 10S87 17 89 26C91 34 98 39 97 50S92 62 91 70Q89 82 78 85C68 88 66 95 55 96S42 93 32 92C23 91 20 86 15 80S5 72 6 61C6 55 1 48 4 39S11 29 14 21Q17 12 27 11C36 10 38 4 48 3Z"/>
      <path id="${t}-star" d="M50 21L54 41 66 34 59 46 74 50 59 54 66 66 54 59 50 79 46 59 34 66 41 54 26 50 41 46 34 34 46 41Z"/>
    </defs>
    <g stroke="none" stroke-linejoin="round">
      <use href="#${t}-pool" fill="url(#${t}-edge)"/>
      <use href="#${t}-pool" transform="translate(1.6 .5) scale(.965 .96)" fill="url(#${t}-wax)"/>
      <path fill="#ffe1c3" d="M6 47Q4 37 14 29C11 35 8 37 6 47M17 23Q19 13 31 14Q21 16 17 23M35 11Q47 1 58 7Q49 5 35 11M69 12Q84 13 85 24Q81 16 69 12"/>
      <circle cx="50" cy="50" r="37.5" fill="url(#${t}-rim)"/>
      <circle cx="50" cy="50" r="34.5" fill="url(#${t}-stamp)" stroke="url(#${t}-edge)" stroke-width="2"/>
      <circle cx="50" cy="50" r="31" fill="none" stroke="url(#${t}-rim)" stroke-width="1.3"/>
      <use href="#${t}-star" transform="translate(.6 1.9)" fill="#823440" stroke="#823440" stroke-width="1.4"/>
      <use href="#${t}-star" fill="url(#${t}-gold)" stroke="#ffefbd" stroke-width=".85"/>
      <path fill="#c98152" opacity=".65" d="M50 50V21L54 41 66 34 50 50 59 46 74 50ZM50 50V79L46 59 34 66 50 50 41 54 26 50Z"/>
      <path fill="#fff9de" d="M50 21V50L46 41ZM50 50H74L59 54ZM30 37L31 40 34 41 31 42 30 45 29 42 26 41 29 40ZM70 55L71 58 74 59 71 60 70 63 69 60 66 59 69 58Z"/>
    </g>
  </svg>`}function gt(t){const e=document.createElement("article");e.className="paper",e.setAttribute("aria-labelledby",t+"-title"),e.innerHTML=`
    <div class="seal">${gn(t)}</div>
    <div class="paper-scroll" tabindex="0">
      <h2 id="${t}-title" lang="en">Merry Christmas</h2>
      <div class="flourish" aria-hidden="true">✦</div>
      <div class="salutation"></div>
      <div class="message"></div>
      <div class="signature"></div>
    </div>`;function s(o){e.querySelector(".salutation").textContent="亲爱的"+o.to+"：",e.querySelector(".signature").textContent=o.from;const n=o.msg.split(/\n+/).map(a=>{const l=document.createElement("p");return l.textContent=a,l});e.querySelector(".message").replaceChildren(...n)}return{paper:e,fill:s}}function vn(t,e,s){const{paper:o,fill:n}=gt("letter");n(s);const a=document.createElement("aside");a.id="greeting",a.hidden=!0,a.setAttribute("aria-label","圣诞祝福信"),a.innerHTML=`<button class="dismiss" aria-label="收起祝福信" type="button">
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
  </button>`,a.append(o),t.append(a),e.setAttribute("aria-controls",a.id);const l=matchMedia("(max-aspect-ratio: 1/1) and (min-height: 440px)"),i={right:0,bottom:0,top:0};let h=!1;function c(){if(a.hidden)return;const d=innerWidth,f=innerHeight;i.right=l.matches?0:d-a.offsetLeft,i.bottom=l.matches?f-a.offsetTop+26:0,i.top=l.matches?Math.max(44,t.querySelector(".audio").getBoundingClientRect().bottom-5):0}new ResizeObserver(c).observe(a),window.addEventListener("resize",c);function r(d){a.hidden=!d,e.setAttribute("aria-expanded",String(d)),e.querySelector("span").textContent=d?"收起信件":"展开信件",d?(c(),o.querySelector(".paper-scroll").scrollTop=0):(i.right=i.bottom=i.top=0,e.focus({preventScroll:!0}))}return e.onclick=()=>r(a.hidden),a.querySelector("button").onclick=()=>r(!1),window.addEventListener("keydown",d=>{d.key==="Escape"&&!a.hidden&&!document.querySelector("dialog[open]")&&r(!1)}),{space:i,fill:n,update(d){!h&&d>=2.2&&(h=!0,e.hidden=!1,r(!0))}}}const Ce={to:24,from:48,msg:600},et=["to","from","msg"];function Ue(t){const e={...De};for(const s of et){const o=String(t.get(s)??"").replace(/\r\n?/g,`
`).trim(),n=s==="msg"?o:o.replace(/\n/g," ");n&&!n.includes("�")&&(e[s]=Array.from(n).slice(0,Ce[s]).join(""))}return e}function wn(){return Ue(new URLSearchParams(location.search))}function yn(t){const e=new URL(location.pathname,location.origin);for(const s of et)t[s]!==De[s]&&e.searchParams.set(s,t[s]);return e.href}function bn(t,e,s){const o=document.createElement("dialog");o.id="share",o.setAttribute("aria-labelledby","share-title"),o.innerHTML=`
    <button class="dismiss" aria-label="关闭定制面板" type="button">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
    </button>
    <div class="editor">
      <form>
        <h2 id="share-title">定制祝福</h2>
        <div class="names">
          <label>收件人昵称<input name="to" autocomplete="off" maxlength="${Ce.to}"></label>
          <label>落款<input name="from" autocomplete="off" maxlength="${Ce.from}"></label>
        </div>
        <label>祝福语<textarea name="msg" rows="5" maxlength="${Ce.msg}"></textarea></label>
        <p class="notice">留空沿用默认内容。收到链接的人都能看到你填写的文字。</p>
        <button type="submit">复制专属链接</button>
        <p class="local-note" hidden>当前是本地预览。部署后，请在公开网址重新复制链接。</p>
        <label class="manual" hidden>请长按或选中链接复制<input readonly aria-label="专属链接"></label>
      </form>
      <div class="preview"></div>
    </div>`,document.body.append(o);const n=o.querySelector("form"),a=n.querySelector("button"),l=n.querySelector(".manual"),i=l.querySelector("input"),h=gt("preview");o.querySelector(".preview").append(h.paper),["127.0.0.1","localhost","[::1]"].includes(location.hostname)&&(n.querySelector(".local-note").hidden=!1);function c(){l.hidden=!0,h.fill(Ue(new FormData(n)))}return n.oninput=c,n.onsubmit=async r=>{r.preventDefault();const d=Ue(new FormData(n)),f=yn(d);a.disabled=!0;let v=!1;try{await navigator.clipboard.writeText(f),v=!0}catch{l.hidden=!1,i.value=f,i.focus(),i.select();try{v=document.execCommand("copy")}catch{}}finally{a.disabled=!1}o.open&&(e(d),v&&(o.close(),s("专属星河链接已复制")))},o.querySelector("button.dismiss").addEventListener("click",()=>o.close()),o.onclick=r=>{if(r.target!==o)return;const d=o.getBoundingClientRect();(r.clientX<d.left||r.clientX>d.right||r.clientY<d.top||r.clientY>d.bottom)&&o.close()},()=>{for(const r of et){const d=n.elements.namedItem(r);d.placeholder=r==="msg"?"写下想对朋友说的话，换行即可分段。":De[r],d.value=t[r]===De[r]?"":t[r]}c(),o.showModal(),o.querySelector(".editor").scrollTop=0}}function xn(t,e,s){const o=document.createElement("div");o.className="shutter",document.body.append(o);const n=document.createElement("dialog");n.id="print",n.setAttribute("aria-label","留念照片"),n.innerHTML=`
    <button class="dismiss" aria-label="关闭照片" type="button">✕</button>
    <p>长按照片，可保存到相册</p>
    <img alt="粉金星河圣诞树拍立得">
    <a download="Starlight-Christmas-2026.png">下载照片</a>`,document.body.append(n);const a=n.querySelector("a"),l=n.querySelector("img");n.querySelector("button").onclick=()=>n.close(),n.onclose=()=>{URL.revokeObjectURL(l.src),l.removeAttribute("src"),a.removeAttribute("href")},t.onclick=async()=>{if(!t.disabled){t.disabled=!0,matchMedia("(prefers-reduced-motion: reduce)").matches||o.animate([{opacity:.36},{opacity:0}],{duration:460,easing:"ease-out"});try{const i=URL.createObjectURL(await e()),h=matchMedia("(pointer: coarse)").matches||/MicroMessenger|iPhone|iPad|Android/i.test(navigator.userAgent);a.href=i,"download"in a&&a.click(),h||!("download"in a)?(l.src=i,n.showModal()):(s("星河留念已生成"),window.setTimeout(()=>URL.revokeObjectURL(i),3e4))}catch{s("照片暂未生成，请稍后再试")}finally{t.disabled=!1}}}}function Mn(t,e,s){const o=document.createElement("div");o.id="hud",o.innerHTML=`
    <div class="verse" role="status" aria-live="polite"></div>
    <button class="custom" type="button" aria-label="定制祝福" title="定制祝福" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
        <path d="M4 20 10 14m-4 3c0-8 5-14 15-14-1 3-2 6-4 8l-4 1 2 1c-2 3-6 4-9 4Zm4-3 7-7M10 21h10"/>
      </svg><span>定制祝福</span>
    </button>
    <button class="photo" type="button" aria-label="留念拍照" title="留念拍照">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/>
        <circle cx="12" cy="13" r="4"/><path d="M18.5 10h.3"/>
      </svg><span>留念拍照</span>
    </button>
    <div class="toast" role="status" hidden></div>
    <button class="audio" type="button" aria-label="静音" title="静音" aria-pressed="false">
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z"/>
        <path class="wave" d="M15.3 8.4a5.3 5.3 0 0 1 0 7.2M18.1 5.6a9.1 9.1 0 0 1 0 12.8"/>
        <path class="muted" d="m16 9 6 6m0-6-6 6"/>
      </svg>
    </button>
    <div class="hint"><div class="gems"></div><span></span></div>
    <svg class="charge" hidden viewBox="0 0 100 100" aria-hidden="true">
      <circle class="track" cx="50" cy="50" r="47"/>
      <circle class="arc" cx="50" cy="50" r="47" pathLength="1" stroke-dasharray="1"/>
    </svg>
    <div class="final-actions">
    <button class="letter-toggle" type="button" hidden>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>
      </svg><span>展开信件</span>
    </button>
    <button class="mode" type="button" hidden>
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
        <path d="M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q11 12 10 3ZM18 2v6m-3-3h6m-1 12v4m-2-2h4"/>
      </svg><span>万点星河树</span>
    </button></div>`,document.body.append(o);const n=k=>o.querySelector(k),a=n(".toast");let l;function i(k){clearTimeout(l),a.textContent=k,a.hidden=!1,l=window.setTimeout(()=>{a.hidden=!0},2600)}const h=wn(),c=vn(o,n(".letter-toggle"),h);n(".custom").onclick=bn(h,k=>{Object.assign(h,k),c.fill(h)},i),xn(n(".photo"),()=>s(h.to),i);const r=n(".audio"),d=n(".mode"),f=n(".verse"),v=n(".hint"),m=n(".gems"),g=n(".charge"),u=n(".arc");r.onclick=()=>{const k=e();r.setAttribute("aria-pressed",String(k)),r.title=k?"开启声音":"静音",r.setAttribute("aria-label",r.title)},d.onclick=()=>{t.finished&&(t.galaxy=!t.galaxy,n(".mode span").textContent=t.galaxy?"银霜粉金树":"万点星河树")};const p=[];function w(k,j){const B=document.createElement("span");B.className="wish-label",B.textContent=ke.wishes[j],o.append(B),p.push({el:B,p:k.clone(),birth:performance.now()})}let x="",b=0,A="";function T(k,j){x=k,b=performance.now()+j}const y=new F(0,Ie,0),S=new F;function R(k,j){const B=window.innerWidth,V=window.innerHeight,Z=t.lit.size,P=t.elapsed>=0?"":t.holding?t.charge>=1?"松开，点亮星河":"星光正在汇聚":j<b?x:t.ready?ke.hold:ke.opening;f.textContent!==P&&(f.hidden=!P,f.textContent=P,f.animate([{opacity:0},{opacity:1}],{duration:610,easing:"ease-out"}));const D=Z+"/"+t.wishes;if(D!==A){A=D;const z=t.ready?3:5;m.classList.toggle("pearls",t.ready),m.childElementCount!==z&&(m.innerHTML="<i></i>".repeat(z)),Array.from(m.children).forEach((L,q)=>L.classList.toggle("on",q<(t.ready?t.wishes:Z))),n(".hint span").textContent=t.ready?"轻点枝梢，挂上祈愿珠":"轻触树上的星火"}if(v.hidden=t.holding||t.elapsed>=0||t.wishes===3,c.update(t.elapsed),d.hidden=!t.finished,g.toggleAttribute("hidden",!t.holding),t.holding){S.copy(y).project(k);const z=Math.max(83,.86*V*k.projectionMatrix.elements[5]/k.position.distanceTo(y));g.style.width=g.style.height=z+"px",g.style.left=(S.x+1)*B/2+"px",g.style.top=(1-S.y)*V/2+"px",u.style.strokeDashoffset=String(1-t.charge)}for(let z=p.length-1;z>=0;z--){const{p:L,el:q,birth:H}=p[z],_=(j-H)/2300;if(_>=1){q.remove(),p.splice(z,1);continue}S.copy(L).project(k),q.style.left=C.clamp((S.x+1)*B/2,85,B-85)+"px",q.style.top=(1-S.y)*V/2-8-40*_+"px",q.style.opacity=String(C.smoothstep(_,0,.13)*(1-C.smoothstep(_,.64,1)))}}return{update:R,say:T,wish:w,space:c.space}}const je='Georgia, "Times New Roman", "Songti SC", STSong, SimSun, "Noto Serif CJK SC", serif';function Sn(t){t.save(),t.translate(0,32),t.fillStyle="#b47b54",t.strokeStyle="#bc8961",t.lineWidth=.9;for(const e of[-1,1])t.save(),t.scale(e,1),t.beginPath(),t.moveTo(22,0),t.bezierCurveTo(42,-9,60,9,85,0),t.lineTo(124,0),t.stroke(),t.beginPath(),t.arc(16,0,1.5,0,Math.PI*2),t.moveTo(131.2,0),t.arc(130,0,1.2,0,Math.PI*2),t.fill(),t.restore();t.beginPath();for(let e=0;e<8;e++)t.lineTo(0,e%2?-8:-13),t.lineTo(1.3,-3.1),t.rotate(Math.PI/4);t.closePath(),t.fill(),t.restore()}function kn(t,e,s){t.textAlign="center",t.textBaseline="middle",t.fillStyle="#4b3145",t.font=`34px ${je}`,t.letterSpacing="4px";const o=e.trim()||"你";let n=`愿${o}岁岁常欢愉`;const a=s*.9;if(t.measureText(n).width>a&&(t.font=`28px ${je}`,t.letterSpacing="2px",t.measureText(n).width>a)){const l=typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(o):o;let i="";for(const h of l){const c=i+(typeof h=="string"?h:h.segment);if(t.measureText(`愿${c}…岁岁常欢愉`).width>a)break;i=c}n=`愿${i}…岁岁常欢愉`}t.fillText(n,0,77,a),t.fillStyle="#8e5a46",t.font=`italic 21px ${je}`,t.letterSpacing="1.5px",t.fillText("Christmas 2026 · Starlight Edition",0,120,a)}async function zn(t,e){const{width:s,height:o}=t,n=Math.min(s/720,Math.max(s/1080,o/660)),a=Math.round(34*n),l=document.createElement("canvas");l.width=s+a*2,l.height=o+a+Math.round(160*n);const i=l.getContext("2d");if(!i||!s||!o)throw new Error("无法创建留念相纸");const h=i.createLinearGradient(0,0,l.width,l.height);h.addColorStop(0,"#fffaf0"),h.addColorStop(.56,"#f8ebde"),h.addColorStop(1,"#fff9ee"),i.fillStyle=h,i.fillRect(0,0,l.width,l.height);const c=i.createLinearGradient(0,0,l.width,l.height*.25);c.addColorStop(0,"#b8815d"),c.addColorStop(.38,"#ebc998"),c.addColorStop(.74,"#b57958"),c.addColorStop(1,"#e0bc89");const r=12*n;return i.lineWidth=n,i.strokeStyle=c,i.strokeRect(r,r,l.width-2*r,l.height-2*r),i.translate(a,a),i.strokeRect(-6*n,-6*n,s+12*n,o+12*n),i.fillStyle="#241831",i.fillRect(-2*n,-2*n,s+4*n,o+4*n),i.drawImage(t,0,0),i.translate(s/2,o),i.scale(n,n),Sn(i),kn(i,e,s/n),new Promise((d,f)=>{l.toBlob(v=>{l.width=l.height=0,v?d(v):f(new Error("无法生成留念照片"))},"image/png")})}class An extends Xt{image=new dt(1,1,{type:ut});material=new Ge({map:this.image.texture,transparent:!0,depthTest:!1,depthWrite:!1});quad=new Yt(this.material);constructor(){super(),this.needsSwap=!1,this.enabled=!1}render(e,s,o){const n=e.autoClear;e.autoClear=!1,e.setRenderTarget(o),this.quad.render(e),e.autoClear=n}}function Cn(t,e){const s=new At({canvas:t,powerPreference:"high-performance"});s.toneMapping=Gt,s.toneMappingExposure=_e.exposure;const o=new It;o.background=new I(M.night),o.fog=new Bt(M.mist,_e.fogDensity);const n=new Vt;n.traverse(P=>{P instanceof U&&P.material instanceof ve&&P.material.color.set(P.material.side===Ke?10918588:4470609)});const a=new Ct(s);o.environment=a.fromScene(n,.012).texture,o.environmentIntensity=.68,n.dispose(),a.dispose();const l=new ot(14606335,1.02);l.position.set(-4,7,5);const i=new ot(M.blossom,1.72);i.position.set(3,4,-5),o.add(l,i,new Et(15130111,3615574,.38));const h=[];for(const[P,D]of[1.2,3.3,5.3,6.96].entries()){const z=new qt(P%2?M.champagne:M.blush,P===3?.45:1.82,3.8);z.position.set(0,D,0),h.push(z),o.add(z)}const c=new _t(40.5,1,.08,240);c.position.set(0,2.15,14.65);const r=new Wt(c,t);r.target.set(0,3.48,0),r.enablePan=!1,r.enableDamping=!0,r.dampingFactor=.065,r.rotateSpeed=.43,r.zoomSpeed=.68,r.minPolarAngle=1.246,r.minDistance=13.8,r.maxDistance=30,r.autoRotate=!0,r.autoRotateSpeed=0;let d=!1,f=0;r.addEventListener("start",()=>{d=!0}),r.addEventListener("end",()=>{d=!1,f=0});const v=new dt(1,1,{type:ut,samples:4}),m=new Ot(s,v);m.writeBuffer.samples=0,m.writeBuffer.depthBuffer=!1;const{threshold:g,strength:u,radius:p}=_e.bloom,w=new An;m.addPass(new Ut(o,c)),m.addPass(w),m.addPass(new Qt(new Se(1,1),u,p,g)),m.addPass(new Zt({uniforms:{tDiffuse:{value:null}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - .5) * 2.;
        float falloff = smoothstep(.25, 1.95, dot(p, p));
        // A small optical footprint smooths subpixel needles and glints.
        vec2 texel = vec2(.45) / vec2(textureSize(tDiffuse, 0));
        vec3 c = texture2D(tDiffuse, vUv).rgb * .48;
        c += .13 * (texture2D(tDiffuse, vUv + texel).rgb + texture2D(tDiffuse, vUv - texel).rgb);
        texel.y = -texel.y;
        c += .13 * (texture2D(tDiffuse, vUv + texel).rgb + texture2D(tDiffuse, vUv - texel).rgb);
        gl_FragColor = vec4(c * (1. - .225 * falloff), 1.);
      }`})),m.addPass(new Nt);function x(P,D){const z=Math.max(1,Math.round(P)),L=Math.max(1,Math.round(D));m.renderTarget2.samples=z*L>(e?1e6:25e5)?0:4,s.setSize(z,L,!1),m.setSize(z,L)}function b(P,D){const z=Math.min(window.devicePixelRatio,e?1.5:2,Math.sqrt((e?18e5:36e5)/(P*D)));return x(P*z,D*z),c.aspect=P/D,c.fov=C.radToDeg(2*Math.atan(Math.max(.369,.243/c.aspect))),c.updateProjectionMatrix(),z}const A=new F,T=new F(0,1,0);let y=0;function S(P,D,z){const L=z.elapsed>=0&&!z.finished;r.minDistance=z.finished?9.25:13.8,r.enabled=!L;const q=C.smootherstep(z.elapsed,0,Oe);A.copy(c.position).sub(r.target).applyAxisAngle(T,(q-y)*1.83),c.position.copy(r.target).add(A),y=q,d||(f+=P),r.autoRotateSpeed=d||L||z.holding?0:C.smoothstep(f,2,5)*(.092+Math.sin(D*.17)*.025);const H=r.getDistance(),_=z.charge*z.charge,K=(3.48+_*.19-.54*q)*(1-C.smoothstep(H,15,26))+.1*C.smoothstep(H,15,26),N=K-r.target.y;r.target.y=K,c.position.y+=N,r.maxPolarAngle=Math.acos((.65-K)/H),r.update(P),c.zoom=1+.062*_-.076*z.flash,c.updateProjectionMatrix(),c.projectionMatrix.elements[8]+=.0017*_*Math.sin(D*31),c.projectionMatrix.elements[9]+=.0012*_*Math.cos(D*27),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),c.updateMatrixWorld();for(const[J,Be]of h.entries()){const Ee=J===3?z.layers[4]:(z.layers[J*2]+z.layers[J===2?3:J*2+1])/2;Be.intensity=(J===3?.45:1.82)*(.036+.964*Ee+.25*z.flash)}o.environmentIntensity=.27+.41*z.progress,i.intensity=.56+1.16*z.progress}const R=new F,k=new F,j=matchMedia("(prefers-reduced-motion: reduce)");function B(P,D){const z=j.matches?1:1-Math.exp(-6.1*P);if(k.x+=(D.right-k.x)*z,k.y+=(D.bottom-k.y)*z,k.z+=(D.top-k.z)*z,k.lengthSq()<.01)return;const L=1-k.x/innerWidth,q=Math.max(.1,1-(k.y+k.z)/innerHeight),H=2*r.getDistance()*Math.tan(C.degToRad(c.fov/2)),_=C.smoothstep(Math.max(1-L,1-q),0,.28),K=Math.min(c.zoom,q*H/8.7,L*H*c.aspect/7.2);c.zoom=C.lerp(c.zoom,K,_),c.updateProjectionMatrix(),R.set(0,3.56,0).project(c),c.projectionMatrix.elements[8]+=1-L,c.projectionMatrix.elements[9]+=R.y*_+(k.z-k.y)/innerHeight,c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}function V(P,D){const{width:z,height:L}=t,H=Math.max(1,Math.min((e?1920:2560)/Math.max(z,L),Math.sqrt((e?185e4:36e5)/(z*L))));try{if(H>1&&x(z*H,L*H),P(),s.getContext().isContextLost())throw new Error("WebGL unavailable");return D()}finally{H>1&&x(z,L)}}function Z(P,D,z,L){const q=D>0&&D<1;e&&w.enabled&&!q&&w.image.setSize(1,1),w.enabled=q,w.enabled&&(z.visible=!1,L.visible=!0,w.material.opacity=D,w.image.setSize(m.readBuffer.width,m.readBuffer.height),s.setRenderTarget(w.image),s.render(o,c),s.setRenderTarget(null)),z.visible=D<1,L.visible=D===1,m.render(P)}return{scene:o,camera:c,move:S,render:Z,resize:b,frameLetter:B,capture:V}}function Tn(t){const e=new O,s={value:0},o=d=>({value:new I(d)}),n=new U(new Me(175,64,40),new ie({side:Ke,depthWrite:!1,uniforms:{time:s,aurora:{value:0},clouds:{value:t},night:o(M.night),dusk:o(M.twilight),lilac:o(M.lilac),pink:o(M.sunset),gold:o(M.silk)},vertexShader:`
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D clouds;
      uniform float time, aurora;
      uniform vec3 night, dusk, lilac, pink, gold;
      varying vec3 ray;
      float noise(vec2 p) { return texture2D(clouds, p).r; }
      float gaussian(float x) { return exp(-x * x); }
      void main() {
        vec3 d = normalize(ray);
        float a = atan(d.x, -d.z);
        float h = max(d.y, 0.);
        float u = a / 6.2831853;
        vec2 q = vec2(u * 4., h * 1.42);
        float n = noise(q + .2 * noise(q * 2.));
        float veil = noise(q * vec2(1., 1.7) + vec2(n * .17, .2));
        float detail = noise(q * 6.);
        // Lift the scene-linear night just enough for the dark toe of ACES.
        vec3 base = night * 2. + vec3(.0055, .0048, .007);
        base += dusk * (.23 + .78 * n) * gaussian(h / .185);
        vec3 horizon = mix(lilac, pink, .26 + .28 * noise(q * .5));
        base += horizon * (.006 + .021 * n) * gaussian(h / .119);
        base += mix(pink, gold, .14) * .061 * gaussian(h / .047);
        float lane = h - .32 - .12 * sin(a * 3. + .18) - .085 * (n - .5);
        float dust = smoothstep(.28, .81, veil + .26 * (detail - .5));
        float rift = lane + .024 * (detail - .5);
        base += lilac * (.004 + .043 * dust * dust) * gaussian(lane / .059);
        base += pink * .027 * dust * gaussian(rift / .016);

        // Draped curtains with a sharp lower fold and diffuse vertical rays.
        float t = time * .048;
        float x = a + .53 * h + .018 * sin(9. * a + t);
        float fold = .24 + .078 * sin(x * 4. - .73 + t) + .028 * sin(9. * x + t);
        fold += .013 * sin(15. * x + 3.1 + t) + .017 * (n - .5);
        float y = h - fold;
        float beams = noise(vec2(u * 56. + h * 4. + .042 * t, h * .24));
        float opacity = (.37 + .63 * pow(abs(sin(3. * a + t)), 1.6)) * (.59 + .72 * veil);
        float glow = gaussian(y / .03) * .032 + gaussian(y / .006) * .019;
        glow += smoothstep(-.021, .014, y) * exp(-abs(y) * 14.) * (.009 + .067 * beams);
        vec3 hue = mix(lilac, pink, .45 + .42 * sin(x * 5. + t - .9));
        base += aurora * (hue * opacity * glow + gold * opacity * .009 * gaussian((y + .003) / .008));
        base += aurora * lilac * .019 * gaussian((y - .064 - .042 * sin(6. * x)) / .021) * veil;
        gl_FragColor = vec4(base, 1.);
      }`}));n.renderOrder=-12,e.add(n);const a=W(873),l=[],i=[],h=[];for(let d=0;d<13500;d++){const f=a()*E,v=d<9100?a():.32+.12*Math.sin(3*f+.18)+(a()+a()-1)*.11,m=158*Math.sqrt(1-v*v);l.push(Math.sin(f)*m,v*158,-Math.cos(f)*m);const g=new I(a()<.35?M.silk:M.frost);g.lerp(new I(M.lilac),a()*.6),i.push(g.r,g.g,g.b);const u=a()<.032,p=a()**3,w=a()*E,x=u?12+19*p:1.7+4.9*p,b=u?1.5+3.1*a():(.1+1.4*p)*(.55+a());h.push(x,w,b)}const c=new ne;c.setAttribute("position",new $(l,3)),c.setAttribute("tint",new $(i,3)),c.setAttribute("traits",new $(h,3));const r=new xe(c,new ie({uniforms:{time:s,height:{value:1},shine:{value:Y(4)}},transparent:!0,depthWrite:!1,blending:re,vertexShader:`
      uniform float time, height;
      attribute vec3 tint, traits;
      varying vec3 light;
      varying float flare;
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_PointSize = max(2., traits.x * pow(height / 900., .72));
        flare = smoothstep(7., 26., traits.x);
        float pulse = .5 + .5 * sin(time * (1.28 + .58 * sin(traits.y)) + traits.y);
        light = tint * traits.z * (.46 + .76 * pulse * pulse);
        light *= smoothstep(.035, .132, position.y / 158.);
      }`,fragmentShader:`
      uniform sampler2D shine;
      varying vec3 light;
      varying float flare;
      void main() {
        vec2 p = abs(gl_PointCoord * 2. - 1.);
        float glow = texture2D(shine, gl_PointCoord).a;
        // Tight cores on the brightest stars, with fine four-point rays.
        float ray = exp(-min(p.x, p.y) * 54.) * max(0., 1. - length(p));
        float alpha = mix(glow, glow * glow + .24 * ray, flare);
        gl_FragColor = vec4(light, min(1., alpha));
      }`}));return r.renderOrder=-8,r.onBeforeRender=d=>{r.material.uniforms.height.value=d.getRenderTarget()?.height??window.innerHeight},e.add(r),{group:e,update(d,f,v){s.value=d,n.material.uniforms.aurora.value=.036+.964*f+.84*v}}}function Qe(t,e){const s=document.createElement("canvas");return s.width=t,s.height=e,s.getContext("2d")}function rt(t){const o=Qe(4096,144),n=o.createImageData(4096,144),a=W(t?4715:9041),l=Float32Array.from({length:65536},()=>a()-.5),i=new Float32Array(4096),h=new Float32Array(4096),c=Float32Array.from({length:4096},(m,g)=>{const u=g*E/4096;return .5*Math.sin(12*u+2.6)+.31*Math.cos(25*u)}),r=Float32Array.from({length:4096/128},()=>.48+.5*a());r.set(t?[.67,.98,.57,.38,.65,.92,.62]:[.97,.63,.45,.64,.48,.68,.96],13);const d=t?119:84,f=t?[71,62,103]:[55,45,80];for(let m=0;m<144;m++){for(let u=0;u<4096;u+=128)i[u]=r[u/128]*d-m;for(let u=64;u>=1;u/=2){const p=Math.pow(u,.79)*(t?1.16:.88)*Math.min(1,.38+u/16),w=m/(1.25*u),x=Math.floor(w);for(let b=u;b<4096;b+=u*2){const A=b+x*193,T=C.lerp(l[A],l[A+193],w-x);i[b]=(i[b-u]+i[(b+u)%4096])*.5+p*T}}const g=1.5*Math.sin(m*.18);for(let u=0;u<4096;u++){const p=Math.floor(4096+u+m*c[u]+g)%4096,w=Math.max(0,Math.floor(i[p])),x=m?h[u]:w;if(h[u]=w,x<w)continue;const b=(i[(p+2)%4096]-i[(p+4096-2)%4096])/8+(i[(p+10)%4096]-i[(p+4096-10)%4096])/40,A=.5+.5*b/Math.hypot(.6,b),y=(.09+.91*C.smoothstep(w/d+.25*A,.64,.98))*(.22+.78*A)*(t?51:23),S=(1-C.smoothstep(w/d,.2,.72))*42;for(let R=w;R<=x;R++){const k=((144-R-1)*4096+u)*4;n.data[k]=f[0]+y+S,n.data[k+1]=f[1]+y*.83+S*.66,n.data[k+2]=f[2]+y*.89+S*.79,n.data[k+3]=255}}}o.putImageData(n,0,0);const v=Qe(4096,144);return v.filter="blur(0.85px)",v.drawImage(o.canvas,0,0),v.canvas}function Pn(){const s=Qe(8192,224),o=W(51409);for(const[n,a]of["#594a72","#45385f","#2c233f"].entries()){s.fillStyle=a;const l=h=>{const c=h/8192*E;return 224-32*(3-n)+17*Math.cos(9*c+n)+9*Math.sin(21*c-3*n)+5*Math.cos(56*c)};s.beginPath(),s.moveTo(0,224);for(let h=0;h<=8192;h+=2)s.lineTo(h,l(h));s.lineTo(8192,224),s.fill();for(let h=0;h<8192;h+=1+o()*6){const c=l(h)+4,r=9+(19+15*n)*o()**2,d=r*(.095+o()*.1),f=r*.06*(o()-.5),v=3+Math.floor(r/2.4);s.beginPath(),s.moveTo(h+f,c-r);for(let m=1;m<2*v;m++){const g=1-Math.abs(m/v-1),u=m<=v?-1:1,p=u*d*Math.sqrt(g)*(.42+.76*o()),w=c-r*(1-g),x=h+f*(1-g);s.lineTo(x+p,w+o()*1.3),s.lineTo(x+p*.43,w-u*.65)}s.fill()}const i=s.createLinearGradient(0,75+n*39,0,224);i.addColorStop(0,"rgba(154,123,162,0)"),i.addColorStop(.68,"rgba(154,123,162,0.35)"),i.addColorStop(1,"rgba(167,119,155,0.71)"),s.globalCompositeOperation="source-atop",s.fillStyle=i,s.fillRect(0,0,8192,224),s.globalCompositeOperation="source-over"}return s.canvas}function Dn(){const t=new O;function e(s,o,n,a){const l=E*o*s.height/s.width,i=new de(s);i.colorSpace=ht,i.wrapS=Ne;const h=new Ge({map:i,color:a,side:Ke,transparent:!0,opacity:n,depthWrite:!1,fog:!1}),c=new U(new he(o,o,l,192,1,!0),h);c.position.y=l/2-.12,c.renderOrder=t.children.length-6,t.add(c)}return e(rt(!0),78,.83,new I(.31,.31,.43)),e(rt(!1),49,.92,new I(.27,.28,.37)),e(Pn(),31,.98,new I(.23,.22,.32)),t}function Rn(){const t=W(5460),e=[],s=[],o=[],n=new I(M.silver),a=new I(M.snow),l=new I(M.blossom),i=new I,h=168,c=32;for(let m=0;m<=c;m++){const g=m/c;for(let u=0;u<h;u++){const p=E*u/h,w=g*(1.86+.225*Math.sin(7*p)+.064*Math.sin(16*p)+.047*Math.sin(29*p)),x=Math.cos(p)*w,b=Math.sin(p)*w,A=.033*Math.sin(7*x+b)*Math.sin(8*b-1.3)+.024*Math.cos(4*b-14*x)+.004*t(),T=.25-.185*g-.147*g**12+A*g;e.push(x,T,b),i.copy(n).lerp(a,.08+.76*g**4).lerp(l,.1*g*(1+Math.sin(5*p))).multiplyScalar((.084+.28*g**2)*(.86+.14*Math.cos(9*p+2*g))),s.push(i.r,i.g,i.b);const y=m*h+u,S=m*h+(u+1)%h;m&&o.push(y-h,S-h,y,y,S-h,S)}}const r=new ne;r.setAttribute("position",new $(e,3)),r.setAttribute("color",new $(s,3)),r.setIndex(o),r.computeVertexNormals();const d=new O;d.add(new U(r,new ve({vertexColors:!0,roughness:1})));const f=new ae(new Me(1,8,6),new ve({color:new I(M.frost).multiplyScalar(.46),roughness:.95}),580),v=new we;for(let m=0;m<f.count;m++){const g=E*t(),u=1.72+.32*t()+1.39*t()**3,p=(.005+.071*t()**5)/(1+2.8*Math.abs(u-1.85));v.makeScale(p,.39*p,p*.87),v.setPosition(Math.cos(g)*u,-.002,Math.sin(g)*u),f.setMatrixAt(m,v)}return d.add(f),d}function Ln(t){const e=new Kt(new jt(280,280),{textureWidth:1,textureHeight:1,multisample:0,clipBias:.001,color:M.night,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},strength:{value:1},frost:{value:null},noiseMap:{value:null},silver:{value:new I(M.frost)},lilac:{value:new I(M.lilac)}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 mirror;
        varying vec2 ground;
        void main() {
          ground = position.xy;
          mirror = textureMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        uniform sampler2D tDiffuse, frost, noiseMap;
        uniform float time, strength;
        uniform vec3 color, silver, lilac;
        varying vec4 mirror;
        varying vec2 ground;
        float noise(vec2 p) { return texture2D(noiseMap, p).r; }
        void main() {
          vec2 p = ground;
          float radius = length(p);
          vec2 uv = mirror.xy / mirror.w;
          float t = .004 * time;
          float grain = noise(p * .23);
          float cloud = noise(p * .058 + .036 * grain);
          float ripple = noise(p * vec2(.14, .83) + vec2(t, .23 * t));
          float rough = texture2D(frost, p / 8.).r;
          float haze = smoothstep(.48, .97, cloud + .17 * grain);
          float farEdge = smoothstep(15., 54., radius);
          float foot = 1. - smoothstep(1.53, 2.18, radius + .34 * (grain - .5));
          float shade = (1. - smoothstep(.63, 2.35, radius)) * .72;
          vec2 shift = vec2(grain - .5, ripple - .5) * vec2(.0021, .0084);
          vec2 coord = uv + shift * (.63 + haze) + .004 * rough;
          vec2 blur = vec2(.00032, .00098) * (.83 + 2.7 * haze);
          vec3 reflection = texture2D(tDiffuse, coord).rgb * .48;
          reflection += .15 * (texture2D(tDiffuse, coord + blur).rgb + texture2D(tDiffuse, coord - blur).rgb);
          reflection += .11 * (texture2D(tDiffuse, coord + 2. * blur).rgb + texture2D(tDiffuse, coord - 2. * blur).rgb);
          // The dark shoreline stays translucent. Bright garlands and the
          // topper keep their full reflection even where the ice is hazy.
          float luminance = dot(reflection, vec3(.2126, .7152, .0722));
          float glint = smoothstep(.025, .21, luminance);
          vec3 ice = color * 1.5 + vec3(.0034, .0029, .004);
          ice += lilac * (.001 + .009 * haze);
          float mirrorGain = mix(.32, .76, glint) * (1. - .38 * haze);
          ice += reflection * strength * mirrorGain * (1. - .81 * farEdge) * (1. - .85 * foot);
          ice += silver * (rough * (.046 + .149 * grain) + .015 * pow(haze, 3.));
          ice += lilac * (.018 + .046 * grain) * foot;
          ice *= 1. - shade;
          ice = mix(ice, color + lilac * .021, farEdge * .72);
          gl_FragColor = vec4(ice, 1.);
        }`}});e.rotation.x=-Math.PI*.5;const s=e.material;return s.uniforms.noiseMap.value=t,s.uniforms.frost.value=sn(),{lake:e,update(o,n,a){s.uniforms.time.value=o,s.uniforms.strength.value=.56+.44*n+.14*a},resize(o,n,a){const l=Math.min(a,1440/Math.max(o,n));e.getRenderTarget().setSize(Math.round(o*l),Math.round(n*l))}}}function Gn(){const t=W(243),e=[],s=[],o=[],n=[];function a(h,c,r){return e.push(h.x,h.y,h.z),s.push(c.x,c.y,c.z),o.push(r),o.length-1}function l(h,c,r,d,f,v){const m=new F(Math.cos(d),0,Math.sin(d)),g=new F(-m.z,0,m.x),u=b=>new F(h,.032+v*b*b,c).addScaledVector(m,r*b),p=6,w=r>.7?8:4,x=E*t();for(let b=0;b<=w;b++){const A=b/w,T=u(A),y=f*(.05+Math.sin(Math.PI*A)**.48);T.y+=.022*Math.sin(A*12+x);for(let S=0;S<p;S++){const R=S*E/p,k=g.clone().multiplyScalar(Math.sin(R));k.y=Math.cos(R);const j=T.clone().addScaledVector(k,y*(.78+t()*.36));k.addScaledVector(m,.21*(A-.5)-2*A*v*k.y/r).normalize();const B=a(j,k,.73+.25*t());if(b){const V=S===p-1?B-S:B+1;n.push(B-p,V-p,B,B,V-p,V)}}}for(let b=0;b<r*49;b++){const A=t(),T=b%2?-1:1,y=u(A);y.y-=.06;const S=g.clone().multiplyScalar(T);S.y=t()-.35,S.normalize();const R=S.clone().multiplyScalar(.055+.15*t()).addScaledVector(m,.08+t()*.15);R.y-=t()*.085;const k=new F().crossVectors(R,S).normalize().multiplyScalar(.022),j=t()*.14;n.push(a(y.clone().sub(k),S,j),a(y.clone().add(k),S,j),a(y.add(R),S,t()<.42?.65:.23))}}l(0,0,1,0,.118,.1);for(const h of[-1,1])l(.12,0,.59,h*.62,.093,.043),l(.43,0,.47,h*.52,.084,.082);const i=new ne;return i.setAttribute("position",new $(e,3)),i.setAttribute("normal",new $(s,3)),i.setAttribute("frost",new $(o,1)),i.setIndex(n),i}function In(t,e,s,o){let n=1/0,a=1/0,l=e[0],i=e[1];for(const h of e){const c=t.distanceToSquared(h.point);c<n?(a=n,i=l,n=c,l=h):c<a&&(a=c,i=h)}for(const[h,c]of[[l,s],[i,o]])c.push(h.point.x,h.point.y,h.point.z,h.pink?1:0);return Math.sqrt(n)}function Bn(){const t=e=>({value:new I(e)});return new ie({side:pt,uniforms:{pine:t(M.pine),silver:t(M.silver),snow:t(M.frost),layers:{value:new Float32Array(5)},flash:{value:0},gold:t(M.amber),rose:t(M.blush),time:{value:0}},vertexShader:`
      uniform float time, flash, layers[5];
      uniform vec3 pine, silver, snow, gold, rose;
      attribute vec4 lampA, lampB;
      attribute float frost;
      attribute vec2 exposure;
      varying vec3 tint;
      vec3 illuminate(vec4 lamp, vec3 p, vec3 n) {
        vec3 v = lamp.xyz - p;
        float d2 = dot(v, v);
        float diffuse = .28 + .72 * max(dot(n, v * inversesqrt(.0001 + d2)), 0.);
        int i = int(clamp(floor((lamp.y - 1.05) / 1.17 + .5), 0., 4.));
        float lit = smoothstep(0., 1., layers[i]);
        return mix(gold, rose, lamp.w) * (.005 + lit * (1. + .28 * flash)) * diffuse / (.022 + d2);
      }
      void main() {
        vec4 p = instanceMatrix * vec4(position, 1.);
        mat3 basis = mat3(instanceMatrix);
        vec3 n = normalize(basis * (normal / vec3(dot(basis[0], basis[0]),
          dot(basis[1], basis[1]), dot(basis[2], basis[2]))));
        vec3 view = normalize(cameraPosition - p.xyz);
        float edge = pow(1. - abs(dot(view, n)), 3.);
        float up = max(n.y, 0.);
        float key = max(0., dot(n, normalize(vec3(-.58, .72, .39))));
        float fill = max(0., dot(n, normalize(vec3(.8, .43, -.4))));
        float cover = smoothstep(.17, .95, frost) * exposure.y;
        vec3 base = mix(mix(pine, silver, position.x), snow, cover);
        vec3 moonlight = vec3(.071,.079,.143) + vec3(.22,.26,.43) * up +
          vec3(.38,.41,.58) * key + vec3(.45,.21,.34) * fill + edge * vec3(.14,.15,.25);
        vec3 lit = illuminate(lampA, p.xyz, n) + illuminate(lampB, p.xyz, n);
        float breath = 1. + .09 * sin(time * 1.35 + p.y * 3.);
        float occlusion = exposure.x * (.55 + .45 * smoothstep(-.18, .91, position.x));
        int layer = int(clamp(floor((p.y - 1.05) / 1.17 + .5), 0., 4.));
        vec3 dusk = mix(vec3(.51, .61, .87), vec3(1.), layers[layer]);
        tint = base * moonlight * occlusion * dusk +
          (base + .06) * lit * .036 * breath * (.52 + .48 * exposure.x);
        tint += max(n.y, 0.) * cover * vec3(.008, .012, .029);
        gl_Position = projectionMatrix * modelViewMatrix * p;
      }`,fragmentShader:`
      varying vec3 tint;
      void main() { gl_FragColor = vec4(tint, 1.); }`})}function En(t,e){const s=W(7245),o=[],n=[],a=[],l=[],i=new F(0,1,0);function h(u,p,w,x,b){const A=X(Math.cos(w),p,Math.sin(w)),T=new F().crossVectors(A,i).normalize(),y=new F().crossVectors(T,A),S=new we().makeBasis(A,y,T);S.multiply(new we().makeRotationX((s()-.5)*.66));const R=.54+.84*s(),k=u.clone().addScaledVector(A,x*.62),j=In(k,t,a,l),B=C.lerp(.55,1,C.smoothstep(j,.06,.21));S.scale(new F(x,x*R*Math.sqrt(B),x*(.67+.5*s())*B)),o.push(S.setPosition(u)),n.push(b*(.76+.38*s()),s()<.22?.16:.69+s()*.36)}const c=W(8273);let r=0;for(let u=0;u<18;u++){const p=u/17,w=C.smoothstep(p,.51,.97),x=.55+5.93*p+(c()-.5)*.115*Math.sin(Math.PI*p),b=Math.round(17-12*p),A=Math.round(12-9*p);for(let T=0;T<b;T++){const y=r++*ce+(c()-.5)*.19,S=.96+.18*Math.sin(3*y+2.1*u)+.18*(c()-.5),R=te(x)*S,k=(.66+.46*c())*S,j=(.79*(1-p)-.21*w)*k,B=x+(c()-.5)*(.31-.16*p)-(S-.96)*(.27-.16*p)+.092*(1-C.smoothstep(p,0,.13)),V=.036+.088*c(),Z=_=>B+j*(1-.31*_-.69*_*_)+V*Math.sin(_*Math.PI),P=.37*(c()-.5),D=(.48-.26*p)*(.8+.28*c())*(1-.25*w),z=Math.max(0,R-.75*D),L=-.46*k*(1-p)+.92*p**2+.28*(c()-.5),q=.53+.4*c(),H=c()<.5?1:-1;for(let _=0;_<A;_++)for(const K of[-1,1]){const N=(_+.62+s()*.35)/A;if(K===H&&Math.abs(N-q)<.115)continue;const J=y+P*N**1.4,Be=X(z*N,J,Z(N)+(s()-.5)*.069),Ee=(.39+s()*.8)*(1-.49*N**3),kt=C.lerp(-.17+.48*p,L,N)+(s()-.55)*.49,zt=D*(.62+.57*s());h(Be,J+K*Ee,kt,zt,.09+.82*N**2)}h(X(z,y+P,B),y+P,L,D,.89)}}for(let u=0;u<12;u++)h(X(.02,u*ce,6.25+u*.019),u*ce,1.04+u*.044,.264,.82);for(const u of e){const p=Math.atan2(u.x,u.z)+(s()-.5)*.84,w=-.46+u.y*.086,x=X(Math.cos(w),p,Math.sin(w)),b=(.34+s()*.21-u.y*.027)*(1-.28*C.smoothstep(u.y,4.4,6.35)),A=u.clone().addScaledVector(x,-.78*b);h(A,p,w,b,.77),h(A,p+(s()-.5)*1.6,w+.16,.76*b,.64)}const d=Gn();d.setAttribute("lampA",new qe(new Float32Array(a),4)),d.setAttribute("lampB",new qe(new Float32Array(l),4)),d.setAttribute("exposure",new qe(new Float32Array(n),2));const f=Bn(),v=new ae(d,f,o.length);o.forEach((u,p)=>v.setMatrixAt(p,u)),v.name="银霜冷杉";const m=new U(new he(.048,.175,6.65,12),new ve({color:M.pine,roughness:1}));m.position.y=3.31;const g=new O;return g.add(v,m),{group:g,update(u,p){f.uniforms.time.value=u,f.uniforms.layers.value=p.layers,f.uniforms.flash.value=p.flash}}}function qn(t){const e=W(2457),s=[],o=new ve({color:M.gold,metalness:.82,roughness:.36});for(let n=0;n<2;n++){const a=[];for(let h=0;h<=352;h++){const c=h/352,r=c*16%1,d=(Math.cosh(1.15)-Math.cosh(2.3*(r-.5)))*(.39-.22*c),f=.85+c*5.59-d+n*.085,v=(c*3.24+n*.5)*E-.48,m=te(f)*(.958+.042*Math.sin(v*3+n))+.026;a.push(X(m,v,f))}const i=new Ft(a);i.arcLengthDivisions=700,t.add(new U(new Ht(i,440,.006,5,!1),o));for(const[h,c]of i.getSpacedPoints(184).entries())s.push({point:c,pink:n===1,phase:h*.23+e()*2,size:(.014+.015*e())*(1.1-c.y*.038)})}for(let n=0;n<230;n++){const a=.72+e()*5.62,l=X(te(a)*(.765+e()*.215),ce*n,a);s.push({point:l,pink:e()<.35,phase:e()*E,size:.013+e()*.018})}return s}function _n(t,e){const s=new ae(new Me(1,8,6),new Ge({fog:!1}),t.length),o=new ne,n=[],a=[],l=new we;t.forEach((m,g)=>{const{size:u,point:p}=m;s.setMatrixAt(g,l.makeScale(u,u,u).setPosition(p)),n.push(p.x,p.y,p.z),a.push(u,g%13===0?1:0)}),o.setAttribute("position",new $(n,3)),o.setAttribute("traits",new $(a,2));const i=new le(new Float32Array(n.length),3);o.setAttribute("hue",i);const h=new xe(o,new ie({uniforms:{falloff:{value:Y()},sparkle:{value:Y(4)},height:{value:1}},vertexShader:`
      uniform float height;
      attribute vec3 hue;
      attribute vec2 traits;
      varying vec3 tint;
      varying float star;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        p.z += .046;
        gl_Position = projectionMatrix * p;
        gl_PointSize = traits.x * (8.5 + 7. * traits.y) * height * projectionMatrix[1][1] / -p.z;
        tint = hue;
        star = traits.y;
      }`,fragmentShader:`
      uniform sampler2D falloff, sparkle;
      varying vec3 tint;
      varying float star;
      void main() {
        float alpha = mix(texture2D(falloff, gl_PointCoord).a, texture2D(sparkle, gl_PointCoord).a, star);
        gl_FragColor = vec4(tint, alpha);
      }`,depthWrite:!1,transparent:!0,blending:re}));h.onBeforeRender=m=>{h.material.uniforms.height.value=m.getRenderTarget()?.height??window.innerHeight},e.add(s,h);const c=new I(M.blossom),r=new I(M.blush),d=new I(M.champagne),f=new I(M.amber),v=new I;return(m,g)=>{t.forEach(({phase:u,pink:p},w)=>{const x=.5+.5*Math.sin(u+m*(1.2+.3*Math.cos(u))),b=C.smoothstep(g.layers[ln(t[w].point.y)],0,1),A=(1.22+1.4*x**2)*(.009+.991*b)*(1+g.flash*.28);p?v.copy(r).lerp(c,x*.72):v.copy(f).lerp(d,x*.64),v.multiplyScalar(A),s.setColorAt(w,v),i.setXYZ(w,v.r*.69,v.g*.4,v.b*.47)}),s.instanceColor.needsUpdate=!0,i.needsUpdate=!0}}function jn(t){const e=W(28514),s=[],o=new se({color:M.gold,metalness:.97,roughness:.09,clearcoat:1,iridescence:.09}),n=new se({color:M.roseGold,metalness:.82,roughness:.095,clearcoat:1,iridescence:.22}),a=new se({color:M.pearl,metalness:.31,roughness:.24,clearcoat:.96,iridescence:.34,iridescenceIOR:1.37,sheen:.46,sheenColor:M.blossom}),l=new se({color:M.pearl,metalness:.38,roughness:.08,iridescence:.38,clearcoat:1,transparent:!0,opacity:.7,flatShading:!0,envMapIntensity:2}),i=new Me(1,28,18),h=[n,o,a].map(v=>new ae(i,v,32)),c=new ae(new $t(1),l,36),r=new ae(new he(.86,1,1,12),o,132),d=new ae(new he(1,1,1,5),o,132),f=new we;for(let v=0;v<132;v++){const m=v>=96,g=m?(v-96)/36:v/96,u=.54+g*5.54+.22*(e()-.5),p=v*ce+(e()-.5)*.28+(v===0?.23:0),w=(.085+.082*e())*(1-.46*g-.09*g**4),x=te(u)*.917+w*(e()-.32),b=X(x,p,u),A=m?w*1.84:w;m?c.setMatrixAt(v-96,f.makeScale(.42*w,A,.42*w).setPosition(b)):h[v%3].setMatrixAt(Math.floor(v/3),f.makeScale(w,w,w).setPosition(b)),b.y+=A,r.setMatrixAt(v,f.makeScale(w*.24,w*.24,w*.24).setPosition(b));const T=.058+.094*e();b.y+=T*.5,d.setMatrixAt(v,f.makeScale(.0033,T,.0033).setPosition(b)),b.y+=T*.5,s.push(b)}return t.add(...h,r,d,c),s}function Fn(){const t=new O;t.position.y=Ie;const e=[],s=[],o=(r,d,f,v,m)=>{const g=new I(v).multiplyScalar(m);for(const u of[r,d,f])e.push(u.x,u.y,u.z),s.push(g.r,g.g,g.b)},n=(r,d,f)=>{const v=E*r/16,m=(r%2?.159:r%4?.34:.48)*d;return new F(Math.sin(v)*m,Math.cos(v)*m*1.22,f)};for(let r=0;r<16;r++){const d=n(r,1,0),f=n(r+1,1,0),v=n(r,.86,.041),m=n(r+1,.86,.041),g=new F(0,0,.138),u=n(r,1.13,.015),p=n(r+1,1.13,.015),w=n(r,1.075,.008),x=n(r+1,1.075,.008);o(u,p,w,M.silk,1.45),o(p,x,w,M.champagne,1.42),o(d,f,v,M.champagne,r%2?1.42:.62),o(f,m,v,M.gold,r%2?.72:1.38),o(v,m,g,r%2?M.roseGold:M.silk,r%2?.28:1.49)}const a=new ne;a.setAttribute("position",new $(e,3)),a.setAttribute("color",new $(s,3)),a.computeVertexNormals();const l=new U(a,new se({vertexColors:!0,side:pt,clearcoat:1,metalness:.63,roughness:.13,iridescence:.16,emissive:M.amber,emissiveIntensity:.22,envMapIntensity:1.34}));t.add(l);function i(r,d,f,v){const m=new Xe(new Ye({color:d,map:Y(f),blending:re,depthWrite:!1,fog:!1}));return m.position.z=v,m.scale.setScalar(r),t.add(m),m}const h=i(1.69,M.champagne,8,.145),c=i(3.35,M.amber,0,-.03);return{star:t,update(r,d,f){t.lookAt(d.position);const v=Math.sin(r*1.48),m=.23+.77*f.progress+.69*f.charge+.97*f.flash,g=Math.sin(r*3.6)*C.smoothstep(f.progress,.8,1);l.material.emissiveIntensity=.065+.155*m,h.material.opacity=(1.28+.22*v+.21*g)*m,c.material.opacity=(.41+.065*v+.13*g)*m,t.scale.setScalar(1+.045*g+.09*f.charge+.12*f.flash)}}}function Hn(){const t=new O,e=qn(t),s=_n(e,t),o=jn(t),n=Fn();return{group:t,star:n.star,lamps:e,hangers:o,update(a,l,i){s(a,i),n.update(a,l,i)}}}function $n(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillRect(0,0,128,128),e.translate(64,64),e.globalCompositeOperation="lighter";function s(o,n){const a=e.createRadialGradient(0,0,0,0,0,64);for(const[l,i]of n)a.addColorStop(l,`rgba(${o},${i})`);e.fillStyle=a,e.fillRect(-64,-64,128,128)}s("255,0,0",[[0,1],[.21,.78],[.48,.12],[.9,0]]),e.strokeStyle="rgba(255,0,0,0.56)",e.lineCap="round",e.lineWidth=4;for(let o=0;o<6;o++)e.beginPath(),e.moveTo(0,0),e.lineTo(0,46),e.moveTo(-10,36),e.lineTo(0,26),e.lineTo(10,36),e.stroke(),e.rotate(E/6);s("0,255,0",[[0,.95],[.24,.69],[.39,.68],[.51,.37],[.64,.13],[.82,.036],[1,0]]),s("0,0,255",[[0,1],[.09,.94],[.25,.19],[.54,.04],[1,0]]);for(let o=0;o<2;o++)e.save(),e.scale(.085,1),s("0,0,255",[[0,1],[.3,.42],[1,0]]),e.restore(),e.rotate(E/4);return new de(t)}const Vn=`
  uniform float time, focalLength, screenHeight;
  attribute vec3 tint;
  attribute vec4 traits; // kind, diameter, phase, brightness
  varying vec3 light, mask;

  void main() {
    vec3 p = position;
    float phase = traits.z;
    float wave = sin(time * 0.48 + phase);
    float size = traits.y;
    light = tint * traits.w;

    // Soft lights beyond the tree move with the shore, including in the
    // reflection. Fade close lights as the orbit approaches their radius.
    if (traits.x > 2.5) {
      vec4 view = modelViewMatrix * vec4(p, 1.0);
      float depth = max(-view.z, 0.1);
      gl_Position = projectionMatrix * view;
      float reflected = step(cameraPosition.y, 0.);
      gl_PointSize = clamp((1.14 + .2 * reflected) * size * focalLength / depth, 1., screenHeight * .1);
      light *= 1. - .48 * reflected;
      float side = smoothstep(.18, .63, abs(gl_Position.x / depth));
      light *= (.54 + .46 * side) * (.89 + .11 * wave) * smoothstep(8., 23., depth);
      mask = vec3(0, 1, 0);
      return;
    }

    // Lens bokeh occupies the outer edges only. Omit it from the lake camera.
    if (traits.x > 1.5) {
      p.xy += vec2(0.031 * wave, 0.05 * cos(time * 0.24 + phase));
      gl_Position = vec4(p.xy, 0.0, 1.0);
      gl_PointSize = screenHeight * size;
      mask = vec3(0, 1, 0);
      light *= (0.8 + 0.2 * wave) * step(0.0, cameraPosition.y);
      return;
    }

    bool dust = traits.x > 0.5;
    if (dust) {
      p += vec3(0.11 * wave, 0.16 * sin(time * 0.52 + phase), 0.1 * cos(phase + time * 0.38));
      float pulse = 0.5 + 0.5 * sin(time * (1.7 + 0.7 * cos(phase)) + phase);
      light *= 0.16 + 1.88 * pow(pulse, 5.0);
      mask = vec3(0, 0, 1);
    } else {
      p.y = mod(p.y - time * (0.11 + 1.55 * size), 16.0);
      p.x += 0.46 * sin(time * 0.34 + p.y * 0.59) + 0.24 * wave;
      p.z += 0.21 * cos(phase + time * 0.4);
      light *= smoothstep(0.0, 0.48, p.y) * (1.0 - smoothstep(14.0, 16.0, p.y));
    }

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    float depth = max(-view.z, 0.1);
    if (!dust) {
      // Continuous bands avoid any popping when orbiting or zooming.
      float nearBlur = 1.0 - smoothstep(3.0, 9.0, depth);
      float farHaze = smoothstep(16.0, 32.0, depth);
      float edge = smoothstep(0.36, 0.94, abs(gl_Position.x / depth));
      mask = vec3(1.0 - nearBlur, nearBlur, 0.0);
      light *= mix(1.0, 0.34, farHaze);
      light *= mix(1.0, 0.045 + 0.18 * edge, nearBlur);
      size *= 1.0 + 0.73 * nearBlur;
    }
    light *= smoothstep(1.2, 2.9, depth);
    gl_PointSize = clamp(size * focalLength / depth, 1.0, screenHeight * 0.087);
  }
`;function Wn(t){const e=W(618),s=[],o=[],n=[],a=new I,l=()=>e()<.53?M.champagne:M.blossom;function i(g,u,p,w){o.push(g,u,e()*E,p),a.set(w).toArray(n,n.length)}for(let g=0;g<2100;g++){const u=e()*E,p=24*Math.sqrt(e());s.push(p*Math.cos(u),16*e(),p*Math.sin(u)),i(0,.041+.078*e()**2,.14+.56*e(),M.frost)}for(let g=0;g<170;g++){const u=e()*E,p=.25+6.85*e(),w=2.64-.29*p+3.6*e()**2;s.push(w*Math.cos(u),p,w*Math.sin(u)),i(1,.059+.173*e()**2,.49+.61*e(),l())}for(let g=0;g<16;g++)s.push((g%2?1:-1)*(.76+.26*e()),1.84*e()-.95,0),i(2,.016+.071*e()**2,.021+.074*e(),l());for(let g=0;g<41;g++){const u=(g+e())*E/41,p=.45+2.25*e()**1.6,w=2+Math.floor(6*e());for(let x=0;x<w;x++){const b=u+(e()-.5)*.19,A=22+e()*7,T=p+(e()-.5)*1.5,y=e()**1.6;s.push(A*Math.cos(b),Math.max(.24+.42*y,T),A*Math.sin(b));const S=(.13+.86*e()**2)/(1+2.9*y);i(3,.24+1.63*y,S,e()<.19?M.lilac:l())}}for(let g=0;g<29;g++){const u=(g+e())*E/29,p=.38+.84*e(),w=2+Math.floor(6*e());for(let x=0;x<w;x++){const b=u+(e()-.5)*.14,A=p+(e()-.5)*.48;s.push(28*Math.cos(b),A,28*Math.sin(b)),i(3,.15+.37*e(),.26+.8*e()**2,l())}}const h=new ne;h.setAttribute("position",new $(s,3)),h.setAttribute("traits",new $(o,4)),h.setAttribute("tint",new $(n,3));const c={sprites:{value:$n()},time:{value:0},focalLength:{value:1},screenHeight:{value:1}},r=new ie({uniforms:c,vertexShader:Vn,transparent:!0,depthWrite:!1,blending:re,fragmentShader:`
      uniform sampler2D sprites;
      varying vec3 light, mask;
      void main() {
        gl_FragColor = vec4(light, dot(texture2D(sprites, gl_PointCoord).rgb, mask));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),d=new O,f=new xe(h,r);d.add(f);let v=1;f.onBeforeRender=g=>{const u=g.getRenderTarget()?.height??v;c.screenHeight.value=u,c.focalLength.value=u*t.projectionMatrix.elements[5]*.5};function m(g,u){c.time.value=g,v=window.innerHeight*u}return{group:d,update:m}}const ye=document.querySelector("#night"),vt=matchMedia("(pointer: coarse), (max-width: 680px)").matches,{scene:On,camera:fe,move:Un,resize:Qn,render:lt,frameLetter:Zn,capture:Nn}=Cn(ye,vt),wt=on(),yt=Tn(wt),tt=Ln(wt),be=Hn(),bt=En(be.lamps,be.hangers),xt=Wn(fe),G=new cn,ee=new nn;window.addEventListener("click",()=>ee.unlock());let Te;const me=Mn(G,()=>ee.toggle(),t=>new Promise((e,s)=>{Te={recipient:t,resolve:e,reject:s}})),Re=fn(),nt=mn(),ge=rn(),Pe=un(vt),Le=new O;Le.add(bt.group,be.group,nt.group);On.add(yt.group,Dn(),tt.lake,Rn(),xt.group,Le,be.star,Re.group,ge.group,Pe.group);hn(ye,fe,{start:()=>ee.unlock(),brush:t=>{G.blend>.5||G.elapsed>=0&&!G.finished||(ge.brush(t),ee.brush())},activeSparks:()=>Re.lights.filter(t=>!G.lit.has(t.id)),spark:t=>{G.lit.has(t)||(G.lit.add(t),ge.ignite(Re.lights[t].point),ee.light(),me.say(ke.lines[G.lit.size-1],3500))},canWish:()=>G.ready&&G.wishes<3,wish:t=>{const e=nt.add(t);ge.ripple(e),me.wish(e,G.wishes++),ee.wish()},canCharge:()=>G.ready,beginCharge:()=>G.begin(performance.now()),endCharge:t=>{G.release(performance.now(),t)?ee.release():t||me.say("按住星芒 1.8 秒，待光环满后松开",2100)}});let Ze=1;function Mt(){const t=Math.max(1,ye.clientWidth),e=Math.max(1,ye.clientHeight);Ze=Qn(t,e),tt.resize(t,e,Ze)}window.addEventListener("resize",Mt);Mt();let ct=performance.now(),Q=0;function St(t){const e=Math.min(.05,(t-ct)/1e3);if(ct=t,Q+=e,G.advance(t,e),Un(e,Q,G),yt.update(Q,G.progress,Math.min(1,Math.max(0,G.elapsed)/2.6)),tt.update(Q,G.progress,G.flash),be.update(Q,fe,G),bt.update(Q,G),xt.update(Q,Ze),Re.update(fe,G,Q),nt.update(e),Pe.update(Q,G.blend),ge.update(Q,G.charge,G.elapsed),ee.update(G.progress,G.charge),me.update(fe,t),Te){const{recipient:s,resolve:o,reject:n}=Te;Te=void 0;try{o(Nn(()=>lt(0,G.blend,Le,Pe.group),()=>zn(ye,s)))}catch(a){n(a)}}Zn(e,me.space),lt(e,G.blend,Le,Pe.group),requestAnimationFrame(St)}requestAnimationFrame(St);

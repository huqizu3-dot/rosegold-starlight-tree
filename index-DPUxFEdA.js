import{W as _t,P as qt}from"./three-webgl-CNw7uwCN.js";import{ci as B,cm as xe,ad as Ye,z as Y,cj as G,C as _,cn as pe,v as ee,by as ne,co as K,e as V,G as we,cp as Et,l as he,cq as ce,D as Ke,c9 as J,cr as Me,M as ue,i as oe,cs as ht,ct as mt,cu as gt,cv as vt,V as Bt,B as Je,cw as It,S as Gt,j as wt,cx as Te,bV as jt,c6 as Vt,cy as $t,c7 as ye,cz as rt,cA as Ht,c8 as Ft,P as Wt,a as Ot,H as Ut,cB as Ee,cC as Nt}from"./three-core-4C2cE9wO.js";import{R as Zt,a as Qt,O as Xt,E as Yt,b as Kt,U as Jt,S as en,c as tn}from"./three-addons-BqoHVgw5.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function o(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=o(n);fetch(n.href,a)}})();const nn=new URL("./bgm.mp3",document.baseURI),lt=[830.61,932.33,1046.5,1244.51,1396.91],Be=.2;async function yt(){try{const t=await fetch(nn);if(!t.ok)throw new Error("HTTP "+t.status);return await t.arrayBuffer()}catch(t){return console.warn("无法加载背景音乐，将在下次轻触时重试",t),null}}async function on(){const t=await yt();if(!t||!window.OfflineAudioContext)return t;try{return await new OfflineAudioContext(2,1,44100).decodeAudioData(t.slice(0))}catch{return t}}function sn(t){const{sampleRate:e,numberOfChannels:o,length:s}=t,n=Array.from({length:o},(r,p)=>t.getChannelData(p)),a=r=>n.every(p=>Math.abs(p[r])<.0018),c=Math.round(e*.04);let l=0,d=s;for(;l<Math.min(s/4,e*.65)&&a(l);)l++;for(;s-d<Math.min(s/4,e*1.4)&&a(d-1);)d--;l=Math.max(0,l-c),d=Math.min(s,d+c);const i=Math.min(Math.round(e*.008),Math.floor((d-l)/2));for(const r of n)for(let p=0;p<i;p++)r[l+p]*=p/i,r[d-p-1]*=p/i;return{start:l/e,end:d/e}}function an(t){const e=Math.round(t.sampleRate*2.4),o=t.createBuffer(2,e,t.sampleRate);for(let s=0;s<2;s++){const n=o.getChannelData(s);let a=0;for(let c=0;c<e;c++){const l=c/e,d=Math.pow(1-l,2.7)*Math.min(1,c/(t.sampleRate*.018)),i=Math.random()*2-1;a=a*.68+i*.32,n[c]=a*d*.55}}return o}class rn{context;master;bgmGain;sfxInput;pending=on();music;envelope;loading=!1;level=.42;lastBrush=-1/0;recording;loop;started=!1;paused=!1;startedAt=0;requestedAt=0;getTime;muted=!1;connect(e){const o=this.master=e.createGain();o.gain.value=this.muted?0:1,o.connect(e.destination);const s=this.bgmGain=e.createGain();s.gain.value=this.level,s.connect(o);const n=this.sfxInput=e.createGain();n.gain.value=this.level*Be;const a=e.createGain(),c=e.createGain();a.gain.value=.55,c.gain.value=.48;const l=e.createConvolver();l.buffer=an(e),n.connect(a).connect(o),n.connect(l).connect(c).connect(o)}async startMusic(e){this.loading=!0;try{if(!this.recording){const r=await(this.pending??yt());if(this.pending=void 0,!r)return;this.recording=r instanceof ArrayBuffer?await e.decodeAudioData(r):r,this.loop=sn(this.recording)}const o=this.recording,s=this.loop,n=e.createBufferSource();n.buffer=o,n.loop=!0,n.loopStart=s.start,n.loopEnd=s.end;const a=this.envelope=e.createGain();n.connect(a).connect(this.bgmGain);const c=e.currentTime,l=this.getTime?.()??0,d=l<.14?0:l,i=d%(s.end-s.start);a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(1,c+2),n.start(c,s.start+i),this.startedAt=c-d,this.music=n}catch(o){console.warn("无法播放背景音乐，将在下次轻触时重试",o)}finally{this.loading=!1}}start(e){if(this.getTime=e,this.requestedAt=performance.now(),this.started=!0,this.paused=!1,this.music&&this.context&&this.envelope){const o=this.context.currentTime,s=this.music;this.envelope.gain.cancelScheduledValues(o),this.envelope.gain.setTargetAtTime(0,o,.029),s.onended=()=>s.disconnect(),s.stop(o+.18),this.music=void 0}this.unlock(),this.context&&(this.level=.42,this.bgmGain.gain.setValueAtTime(.42,this.context.currentTime),this.sfxInput.gain.setValueAtTime(.42*Be,this.context.currentTime))}get seconds(){if(this.loading&&performance.now()-this.requestedAt<800)return 0;if(!(this.context?.state!=="running"||!this.music))return this.context.currentTime-this.startedAt}setPaused(e){this.paused!==e&&(this.paused=e,e?this.context&&this.context.suspend().catch(()=>{}):this.unlock())}unlock(){if(!this.started||this.paused)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;if(!this.context){try{this.context=new e}catch{return}this.connect(this.context)}const o=this.context;o.state!=="running"&&o.resume().catch(()=>{}),!this.music&&!this.loading&&this.startMusic(o)}toggle(){return this.muted=!this.muted,this.muted||this.unlock(),this.master&&this.context&&this.master.gain.setTargetAtTime(this.muted?0:1,this.context.currentTime,this.muted?.008:.06),this.muted}update(e){const o=.42+.3*e;if(this.level===o||(this.level=o,!this.context))return;const s=this.context.currentTime;this.bgmGain.gain.setTargetAtTime(o,s,.38),this.sfxInput.gain.setTargetAtTime(o*Be,s,.38)}playChime(e,o,s){const n=this.context,a=this.sfxInput;if(!n||!a||this.muted||n.state==="closed")return;const c=n.currentTime,l=n.createGain();l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(o,c+.018),l.gain.exponentialRampToValueAtTime(1e-4,c+s),l.connect(a);const d=n.createOscillator();d.type="sine",d.frequency.setValueAtTime(e,c),d.connect(l);const i=n.createOscillator(),r=n.createGain();i.type="sine",i.frequency.setValueAtTime(e*2,c),r.gain.setValueAtTime(.09,c),r.gain.exponentialRampToValueAtTime(.001,c+Math.min(.5,s*.45)),i.connect(r).connect(l);const p=n.createOscillator(),h=n.createGain();p.type="triangle",p.frequency.setValueAtTime(e*4,c),h.gain.setValueAtTime(.018,c),h.gain.exponentialRampToValueAtTime(5e-4,c+.055),p.connect(h).connect(l);const f=c+s+.04;d.start(c),i.start(c),p.start(c),d.stop(f),i.stop(f),p.stop(c+.07)}brush(){const e=performance.now();!this.context||this.muted||e-this.lastBrush<200||(this.lastBrush=e,this.playChime(lt[Math.floor(Math.random()*lt.length)],.18,.74))}}const k={night:"#080614",twilight:"#150e29",mist:"#1c1533",pine:"#252c3d",silver:"#495268",frost:"#f7eef6",snow:"#fff6fa",champagne:"#ffe0a3",amber:"#f5c278",blossom:"#ffb7d5",blush:"#f28db8",roseGold:"#e8a2b5",pearl:"#fff4f7",gold:"#f3d28e",lilac:"#a98bff",sunset:"#f7a1c4",silk:"#ffe4b5"},Ie={exposure:1,bloom:{threshold:.84,strength:.35,radius:.58},fogDensity:.018},Ce={to:"你",from:"祝你永远快乐",msg:["这一年辛苦啦，谢谢你一直像一束很温柔的光，让平凡的日子也多了很多闪亮的瞬间。","把这片冬夜的粉金星河与漫天初雪都送给你——愿你永远被温柔与惊喜偏爱，既有相信童话的浪漫，也有随心而活的自在与底气。","圣诞快乐，愿你今年、明年、年年都闪闪发光，岁岁常欢愉。"].join(`
`)},I=2*Math.PI,me=Math.PI*(3-Math.sqrt(5));function U(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function et(t){const e=document.createElement("canvas");return e.width=e.height=t,e.getContext("2d")}function N(t=0){const e=et(256);e.translate(128,128);function o(s){const n=e.createRadialGradient(0,0,0,0,0,128);for(const[a,c]of s)n.addColorStop(a,"rgba(255,255,255,"+c+")");e.fillStyle=n,e.fillRect(-128,-128,256,256)}o([[0,1],[.058,.75],[.16,.38],[.36,.13],[.7,.025],[1,0]]);for(let s=0;s<t/2;s++)e.save(),e.rotate(s*I/t),e.scale(.014,s%2&&t>4?.61:1),o([[0,1],[.3,.78],[.58,.29],[1,0]]),e.restore();return new xe(e.canvas)}function ln(){const t=et(512),e=t.createImageData(512,512),o=U(935),s=new Float32Array(512*512);for(let a=8;a<=256;a*=2){const c=Float32Array.from({length:a*a},()=>o()-.5),l=i=>i*i*(3-2*i),d=(8/a)**.76;for(let i=0;i<512;i++){const r=i*a/512,p=Math.floor(r),h=l(r-p);for(let f=0;f<512;f++){const u=f*a/512,v=Math.floor(u),m=l(u-v),g=y=>B.lerp(c[y*a+v],c[y*a+(v+1)%a],m);s[i*512+f]+=d*B.lerp(g(p),g((p+1)%a),h)}}}for(let a=0;a<s.length;a++){const c=128+133*s[a];e.data.set([c,c,c,255],a*4)}t.putImageData(e,0,0);const n=new xe(t.canvas);return n.wrapS=n.wrapT=Ye,n}function cn(){const t=U(378),e=et(1024);e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.strokeStyle="#fff";function o(n,a,c,l,d){e.globalAlpha=.23+t()*.65,e.beginPath(),e.moveTo(n,a),e.lineWidth=d;for(let i=0;i<l;i++)c+=(t()-.5)*.7,n+=Math.sin(c)*(4+14*t()),a+=Math.cos(c)*(4+14*t()),e.lineTo(n,a),l>9&&t()<.18&&(e.stroke(),o(n,a,c+(t()<.5?-1:1),6,.48),e.beginPath(),e.moveTo(n,a),e.lineWidth=d);e.stroke()}for(let n=0;n<40;n++)o(t()*1024,t()*1024,t()*I,4+24*t(),.5+t());e.fillStyle="#fff";for(let n=0;n<16e3;n++)e.globalAlpha=t()**2,e.fillRect(t()*1024,t()*1024,.4+t()*3,.3+1.6*t());const s=new xe(e.canvas);return s.wrapS=s.wrapT=Ye,s.anisotropy=4,s}const dn=`
  uniform float seconds, clockTime, screenHeight, scale, altitude, jewelRadius, motion;
  uniform vec3 gold, pink, moon;
  attribute vec2 strand;
  varying vec3 light;
  varying float glitter;
  const float tau = 6.2831853;
  vec3 polar(float r, float a, float y) { return vec3(r * sin(a), y, r * cos(a)); }
  float smooth01(float t) {
    t = clamp(t, 0., 1.);
    return t * t * (3. - 2. * t);
  }
  vec3 skater(float t, float i) {
    float outset = smooth01((t - 2.51) / 1.31);
    float lift = smooth01((t - 5.31) / 8.5);
    float angle = tau * (i / 3. + .196 * (t - 2.51) + 1.41 * lift);
    float r = 3.18 - 2.98 * lift + (.54 + .45 * sin(2. * angle + 1.)) * (1. - smooth01(lift * 3.7));
    r += (1. - lift) * .15 * sin(3. * angle + t);
    float y = .16 + 6.89 * lift + .13 * sin(t * 3. + 2. * i) * (1. - lift);
    return polar(r * outset * (1. - smoothstep(.95, 1., lift)), angle, y);
  }
  void main() {
    vec3 seed = position;
    float u = strand.y, kind = strand.x;
    float t = seconds;
    float phase = tau * seed.x;
    float flicker = .5 + .5 * sin(phase + clockTime * (2.1 + 2.4 * seed.y));
    float energy = .62 + 1.26 * flicker * flicker;
    float size = .032 + .068 * seed.z * seed.z;
    vec3 tint = mix(gold, pink, seed.y);
    vec3 p = vec3(0.);
    glitter = step(.976, seed.z);
    light = vec3(0.);
    gl_PointSize = 1.;
    gl_Position = vec4(3., 3., 3., 1.);

    if (kind == 0.) {
      if (t >= 3.15) return;
      // A loose ellipse of tiny gems orbits behind and in front of the ice.
      float band = floor(u * 3.);
      float a = u * 3. * tau + clockTime * (.17 + band * .11);
      float width = pow(seed.y, 5.);
      float r = (1.22 + .086 * band + .46 * width);
      float fall = smoothstep(1.02 + .91 * seed.z, 2.51 + .49 * seed.z, t);
      a += motion * (1.24 * fall + .74 * smoothstep(0., 1.28, t));
      float x = cos(a), y = sin(a);
      float slant = band == 0. ? .87 : .22 + .088 * band;
      float twist = (band - 1.) * .46 + .16 * sin(clockTime * .36);
      p = vec3(x * cos(twist) - y * slant * sin(twist), y * slant * cos(twist) + x * sin(twist),
        y * sqrt(1. - slant * slant));
      p = p * (r + .42 * sin(3.14 * fall)) * jewelRadius;
      p.y += altitude;
      p = mix(p, polar(1.48 * seed.x, a, .085), fall);
      size *= .48 + .43 * width;
      energy *= (.23 + .62 * width + 1.23 * glitter) * (1. - fall);
      tint = mix(gold, moon, seed.z * .61);
    } else if (kind == 1.) {
      if (t < 2.51 || t > 15.75) return;
      // Three counterpoints with a fine continuous core and a fading halo.
      float i = floor(3. * u);
      float tail = fract(3. * u);
      float s = t - tail * (1.42 + .38 * seed.z);
      if (s < 2.51 || s > 13.86) return;
      float spread = (.023 + .49 * tail) * seed.y * seed.y;
      p = skater(s, i);
      p += vec3(cos(phase), 1.17 * seed.z - .44, sin(phase)) * spread;
      p.y = max(.045, p.y - .12 * tail * tail);
      float head = 1. - smoothstep(0., .034, tail);
      tint = mix(i == 0. ? pink : gold, moon, .08 + .32 * head);
      energy *= (1. - smoothstep(.14, 1., tail)) * (1. - smoothstep(13.58, 13.86, s));
      energy *= (.78 + 2.12 * head) * (.42 + .58 * motion);
      size *= 1.06 + 1.16 * head;
      if (tail < .001) { size = .4; glitter = 1.; energy = 2.6 * (1. - smoothstep(13.18, 13.86, s)); }
    } else if (kind == 2.) {
      if (t < 2.51 || t >= 6.1) return;
      float d = (t - 2.51 - .65 * u) / (1.58 + 1.24 * seed.y);
      if (d < 0. || d >= 1.) return;
      float speed = 2.9 + seed.z * 3.4;
      float a = .43 * d + phase;
      p = polar(.03 + speed * d * (1.63 - .84 * d), a,
        .077 + 5.4 * (1. - seed.z) * d * (1. - d) * motion);
      tint = mix(gold, moon, seed.y * .74);
      energy *= 1.6 * (1. - smoothstep(.3, 1., d));
    } else if (kind == 3.) {
      if (t < 12.75 || t >= 16.9) return;
      float d = (t - 13.61 - u * .57) / (1.82 + .79 * seed.z);
      if (d <= 0. || d >= 1.) return;
      float r = (1.22 + 2.14 * seed.y) * (1. - pow(1. - d, 3.));
      p = polar(r, phase + .32 * d, 7.05 + (1.5 + 3.65 * seed.z) * d - 6.8 * d * d);
      energy *= motion * smoothstep(0., .16, d) * (1. - smoothstep(.26, 1., d));
      tint = mix(gold, moon, seed.z * .64);
    } else if (kind == 4.) {
      if (scale < .001 || scale > .999) return;
      float a = tau * u + clockTime * .93;
      float y = 8.55 * scale - .91 + .68 * (seed.x + seed.y - 1.);
      float r = max(.08, 2.92 - .42 * y) * (.52 + .64 * seed.z);
      p = polar(r, a, y + .14 * sin(5. * a));
      energy *= 1.23 * smoothstep(.17, .95, y) * (1. - smoothstep(6.71, 7.4, y)) * motion;
      tint = mix(gold, moon, seed.x * .42);
    } else {
      if (t < 19.3) return;
      bool thread = u < .48;
      float s = fract(u * 2. + clockTime * (thread ? .014 : .018 + .019 * seed.z));
      float wave = sin(23. * s - clockTime * .69);
      float width = thread ? .018 : .14 + .56 * seed.y * seed.y;
      float a = tau * (1.35 * s - .19) + .105 * clockTime + .11 * wave;
      float r = 2.97 - 2.21 * s + .39 * (1. - smoothstep(.02, .48, s)) + .105 * sin(clockTime * .57 + 15. * s);
      float y = .32 + 5.97 * s + .095 * wave + .06 * sin(clockTime * .7);
      p = polar(r + width * (seed.z - .5), a, y + width * (seed.x - .5));
      float breath = .5 + .5 * sin(12. * s - clockTime * 1.33);
      tint = mix(pink, gold, .22 + .52 * breath + .26 * seed.x);
      if (thread) { glitter = 0.; size = .068; energy = .24 + .27 * breath; }
      else energy *= .56 + 1.35 * flicker * flicker;
      energy *= smoothstep(0., .12, s) * (1. - smoothstep(.83, 1., s)) * smoothstep(19.3, 21., t - 1.25 * s);
    }
    if (energy < .002) return;
    vec4 view = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * view;
    float pixels = size * (1. + 1.2 * glitter) * screenHeight * .5 * projectionMatrix[1][1] / max(.1, -view.z);
    gl_PointSize = clamp(pixels, 1.65, 150.);
    light = tint * energy * min(1., pixels / gl_PointSize);
  }
`,tt=`
  uniform sampler2D soft, shine;
  varying vec3 light;
  varying float glitter;
  void main() {
    float alpha = mix(texture2D(soft, gl_PointCoord).a, texture2D(shine, gl_PointCoord).a, glitter);
    gl_FragColor = vec4(light, alpha);
  }`;function un(t){const e=U(719),o=[],s=[],n=t?[690,2658,1320,750,540,1940]:[1080,4311,2200,1300,1080,2880];n.forEach((r,p)=>{for(let h=0;h<r;h++)o.push(p,(h+.5)/r),s.push(e(),e(),e())});const a=new Y;a.setAttribute("position",new G(s,3)),a.setAttribute("strand",new G(o,2));const c={clockTime:{value:0},seconds:{value:0},screenHeight:{value:1},scale:{value:1},jewelRadius:{value:1},altitude:{value:2.48},motion:{value:1},gold:{value:new _(k.champagne)},pink:{value:new _(k.blush)},moon:{value:new _(k.frost)},soft:{value:N()},shine:{value:N(4)}},l=new pe(a,new ee({vertexShader:dn,fragmentShader:tt,uniforms:c,transparent:!0,blending:ne,depthWrite:!1}));l.frustumCulled=!1,l.onBeforeRender=r=>{c.screenHeight.value=r.getRenderTarget()?.height??r.domElement.height};const d=n[5],i=o.length/2;return{group:l,update(r,p,h){if(c.clockTime.value=h,c.seconds.value=r.elapsed,c.altitude.value=p.position.y,c.jewelRadius.value=p.scale.x,c.scale.value=r.blend,c.motion.value=r.ambient,!r.playing)a.setDrawRange(0,n[0]);else if(r.finished){const f=d+(r.blend>0&&r.blend<1?n[4]:0);a.setDrawRange(i-f,f)}else a.setDrawRange(0,i)}}}const Ge=new V,ct=new V;function He(t,e,o,s){t.getWorldDirection(ct),Ge.set(e,o,.44).unproject(t).sub(t.position);const n=t.position.clone().addScaledVector(Ge,s/Ge.dot(ct));if(n.y<.09&&t.position.y>.1){const c=(t.position.y-.09)/(t.position.y-n.y);n.lerp(t.position,1-c),s*=c}const a=2*s*Math.min(1,t.aspect)/t.projectionMatrix.elements[5];return{position:n,span:a}}const fn=`
  attribute vec4 seed;
  uniform float seconds, diameter, screenHeight, willow, motion, direct;
  uniform vec3 champagne, tint;
  varying vec3 light;
  varying float glitter;
  void main() {
    vec3 p = vec3(0.);
    float age = seconds;
    float size = .014, power = 0.;
    vec3 hue = tint;
    glitter = 0.;
    if (seed.x < -.5) {
      // Tiny comet climbing toward the burst.
      float s = (age + .65) / .65 - seed.y * .47;
      if (s > 0. && s < 1. && direct < .5) {
        p = vec3(.06 * sin(6.283 * s), -2.57 * (1. - s) * (1. - .48 * s), 0.);
        p.x += seed.y * .044 * (seed.z - .5);
        power = 1.94 * smoothstep(0., .3, s) * (1. - seed.y);
        size = .038 + .021 * seed.z;
        hue = champagne;
      }
    } else if (seed.x > 1.5) {
      // Optical bloom at the heart. Never flash the whole screen.
      size = seed.y * (.32 + smoothstep(0., .51, age));
      power = 2.14 * smoothstep(-.06, .042, age) * (1. - smoothstep(.048, .67, age));
      glitter = seed.z;
      hue = mix(champagne, tint, .5);
    } else {
      float lag = seed.x * mix(.58, 1.24, willow);
      float d = age - lag;
      float life = .93 + .59 * seed.z + .38 * willow;
      if (d > 0. && d < life) {
        float a = d / life;
        float r = (1. - exp(-3.9 * d)) * (.94 + .06 * seed.w);
        p = position * r;
        p.y -= (.23 + willow * .17) * d * d + lag * (.093 + .31 * willow) * age;
        p.x += .049 * d * d + .039 * lag * sin(seed.w * 56. + 3. * d);
        p.z += .07 * lag * cos(seed.y * 36.);
        float head = 1. - smoothstep(.0, .069, seed.x);
        float twinkle = .5 + .5 * sin(seed.w * 151. + d * 17.);
        float fleck = step(.79, seed.w);
        glitter = head * step(.91, seed.z);
        hue = mix(tint, champagne, clamp(head * .43 + .58 * seed.z, 0., 1.));
        power = (1.22 + 1.64 * head + fleck * twinkle * twinkle * 1.91) * (1. - smoothstep(.29, 1., a));
        power *= (1. - smoothstep(.06, 1., seed.x)) * smoothstep(.0, .08, d);
        power *= .77 + .23 * cos(seed.y * 51. + 2. * d);
        size = .014 + .021 * head + .009 * seed.w + .041 * glitter + .01 * fleck * twinkle;
      }
    }
    vec4 view = modelViewMatrix * vec4(p * diameter, 1.);
    gl_Position = projectionMatrix * view;
    float pixels = size * diameter * .5 * screenHeight * projectionMatrix[1][1] / max(.01, -view.z);
    gl_PointSize = clamp(pixels, 1.64, 211.);
    light = hue * (power * (.42 + .58 * motion)) * min(1., pixels / gl_PointSize);
    if (power < .001) gl_Position = vec4(3.,3.,3.,1.);
  }`;function pn(t){const e=[],o=[],s=U(2797),n=t?94:144,a=t?39:61;for(let l=0;l<n;l++){const d=(l+s()*.54)*2.399963,i=2*s()-1,r=Math.sqrt(1-i*i)*(.74+.3*s())*(l%5?1:.58),p=s();for(let h=0;h<a;h++){const f=h/a;e.push(Math.cos(d)*r,Math.sin(d)*r,i*.79),o.push(f,l/n,p,.5+Math.sin(d*17)*.26+.39*(s()-.5))}}for(let l=0;l<92;l++)e.push(0,0,0),o.push(-1,l/92,s(),0);e.push(0,0,0,0,0,0),o.push(2,.78,1,0,2,.62,0,0);const c=new Y;return c.setAttribute("position",new G(e,3)),c.setAttribute("seed",new G(o,4)),c}const je=[[20.7,-.56,.36,.218,k.amber,.82],[21.38,.57,.42,.2,k.blush,.5],[21.82,.045,.39,.312,k.silk,1],[22.39,-.73,.14,.128,k.blossom,.14],[22.86,.73,.07,.134,k.amber,.2],[23.89,-.36,.58,.143,k.blush,.5],[25.67,.49,.35,.224,k.gold,.93],[26.48,-.53,.43,.19,k.roseGold,.75],[27.26,.12,.55,.193,k.blossom,.38],[27.67,-.12,.36,.305,k.champagne,1]];function hn(t){const e=new K,o=pn(t),s=N(),n=N(4),a=Array.from({length:10},()=>{const h={seconds:{value:-1},diameter:{value:1},screenHeight:{value:1},willow:{value:0},champagne:{value:new _(k.champagne)},tint:{value:new _},motion:{value:1},direct:{value:0},soft:{value:s},shine:{value:n}},f=new pe(o,new ee({vertexShader:fn,fragmentShader:tt,uniforms:h,blending:ne,transparent:!0,depthWrite:!1}));return f.frustumCulled=!1,f.visible=!1,f.onBeforeRender=u=>{h.screenHeight.value=u.getRenderTarget()?.height??u.domElement.height},e.add(f),{dots:f,uniforms:h,birth:-10,manual:!1}});let c=0,l=0,d=-10;function i(h,f,u,v,m,g,y,S,w){const b=w?6:0,T=w?10:6;let x=a[b];for(let C=b+1;C<T;C++)a[C].birth<x.birth&&(x=a[C]);const M=h.position.length()*(w?.6:1.55),{position:z,span:P}=He(h,u,v,M);x.birth=S,x.manual=w,x.dots.position.copy(z),x.dots.rotation.set(0,Math.atan2(h.position.x,h.position.z)+.18*Math.sin(S*12),0),x.dots.visible=!0,x.uniforms.tint.value.set(g),x.uniforms.diameter.value=m*P*(f.reduced?.6:1),x.uniforms.motion.value=f.ambient,x.uniforms.direct.value=Number(w),x.uniforms.willow.value=y}function r(h,f,u,v){if(f.clock-d<.24)return;d=f.clock;const m=[k.amber,k.blush,k.blossom,k.gold][l++%4];i(h,f,u,v,f.elapsed<18?.095:.145,m,.34,f.clock,!0)}function p(h,f){for(;c<je.length&&je[c][0]-.65<=f.elapsed;){const[u,v,m,g,y,S]=je[c++];if(f.finished||f.reduced&&c%3!==0)continue;const w=1-B.smoothstep(h.aspect,.5,1.45);i(h,f,v*(1-w*.12),m+w*.125,g,y,S,u,!1)}for(const u of a){if(!u.dots.visible)continue;const v=(u.manual?f.clock:f.elapsed)-u.birth;u.uniforms.seconds.value=v,(v>3.25||!u.manual&&f.finished)&&(u.dots.visible=!1)}}return{group:e,tap:r,update:p,reset(){c=l=0,d=-10;for(const h of a)h.birth=-10,h.dots.visible=!1}}}function mn(){const s=new we(new Float32Array(11240),4).setUsage(Et),n=U(184),a=new Y,c=Float32Array.from({length:2810*3},()=>n());a.setAttribute("position",new we(c,3)),a.setAttribute("ink",s);for(let g=0;g<2810;g++)s.setW(g,-10);const l={seconds:{value:0},screenHeight:{value:1},champagne:{value:new _(k.champagne)},rose:{value:new _(k.blossom)},soft:{value:N()},shine:{value:N(4)}},d=new pe(a,new ee({uniforms:l,transparent:!0,depthWrite:!1,blending:ne,vertexShader:`
      uniform float seconds, screenHeight;
      uniform vec3 champagne, rose;
      attribute vec4 ink;
      varying vec3 light;
      varying float glitter;
      void main() {
        bool echo = gl_VertexID >= 1350;
        float t = (seconds - ink.w) / (echo ? 1.19 + .48 * position.z : .58 + .57 * position.z);
        vec3 p = ink.xyz;
        float a = 6.283 * position.x;
        float scatter = echo ? smoothstep(.07, .98, t) : t;
        p.xz += vec2(cos(a),sin(a)) * (.026 + (echo ? .9 : .37) * scatter) * position.y;
        p.y += ((echo ? 1.12 : .63) * position.z + .08) * scatter - (echo ? 1.41 : .72) * scatter * scatter;
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        glitter = step(.936, position.y);
        float size = .024 + .093 * position.z + .139 * glitter;
        gl_PointSize = max(1., size * screenHeight * .5 * projectionMatrix[1][1] / max(.1, -view.z));
        light = mix(champagne, rose, position.x) * (1.15 + 1.29 * position.y) * (1. - smoothstep(0., 1., t));
        if (echo) light *= 1.22 + .84 * cos(15. * t + position.x * 3.);
        if (t > 1. || t < 0.) gl_Position = vec4(2.,2.,2.,1.);
      }`,fragmentShader:tt}));d.frustumCulled=!1,d.onBeforeRender=g=>{l.screenHeight.value=g.getRenderTarget()?.height??g.domElement.height};let i=0,r=-10,p=-10;const h=new V,f=new V,u=[];function v(g,y){let S=0;const w=u.map((M,z)=>(z&&(S+=Math.hypot(g.aspect*(M.x-u[z-1].x),M.y-u[z-1].y)),S));if(S<.04)return;const b=Math.min(1460,Math.ceil(S*202/Math.min(g.aspect,1))),T=new he;let x=1;for(let M=0;M<b;M++){const z=M/b,P=S*z;for(;x<w.length-1&&w[x]<P;)x++;const C=(P-w[x-1])/Math.max(1e-4,w[x]-w[x-1]);T.lerpVectors(u[x-1],u[x],C);const{position:q}=He(g,T.x,T.y,g.position.length()*.62);s.setXYZW(1350+M,q.x,q.y,q.z,y.clock+.48*z)}for(let M=1350+b;M<2810;M++)s.setW(M,-10);p=y.clock,s.needsUpdate=!0,u.length=0}function m(g,y,S,w,b){if(y.stopped||y.reduced)return;const T=b==="start";if(T&&(u.length=0),b!=="hover"){if(u.length>=512){for(let z=0;z<256;z++)u[z]=u[z*2];u.length=256}if(u.push(new he(S,w)),b==="release")return v(g,y)}if(!T&&y.clock-r<.011)return;const{position:x}=He(g,S,w,g.position.length()*.66);(T||y.clock-r>.12||h.distanceToSquared(x)>3.6)&&h.copy(x);const M=Math.min(16,Math.ceil(h.distanceTo(x)*23)+1);for(let z=1;z<=M;z++){f.lerpVectors(h,x,z/M);const P=T?15:3;for(let C=0;C<P;C++)s.setXYZW(i,f.x,f.y,f.z,y.clock),i=(i+1)%1350}h.copy(x),r=y.clock,s.needsUpdate=!0}return{group:d,paint:m,update(g){l.seconds.value=g,d.visible=g-r<1.2||g-p<2.2}}}function gn(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillRect(0,0,128,128),e.translate(64,64),e.globalCompositeOperation="lighter";function o(s,n){const a=e.createRadialGradient(0,0,0,0,0,64);for(const[c,l]of n)a.addColorStop(c,`rgba(${s},${l})`);e.fillStyle=a,e.fillRect(-64,-64,128,128)}o("255,0,0",[[0,1],[.21,.78],[.48,.12],[.9,0]]),e.strokeStyle="rgba(255,0,0,0.56)",e.lineCap="round",e.lineWidth=4;for(let s=0;s<6;s++)e.beginPath(),e.moveTo(0,0),e.lineTo(0,46),e.moveTo(-10,36),e.lineTo(0,26),e.lineTo(10,36),e.stroke(),e.rotate(I/6);o("0,255,0",[[0,.95],[.24,.69],[.39,.68],[.51,.37],[.64,.13],[.82,.036],[1,0]]),o("0,0,255",[[0,1],[.09,.94],[.25,.19],[.54,.04],[1,0]]);for(let s=0;s<2;s++)e.save(),e.scale(.085,1),o("0,0,255",[[0,1],[.3,.42],[1,0]]),e.restore(),e.rotate(I/4);return new xe(t)}const vn=`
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
`;function wn(t){const e=U(618),o=[],s=[],n=[],a=new _,c=()=>e()<.53?k.champagne:k.blossom;function l(v,m,g,y){s.push(v,m,e()*I,g),a.set(y).toArray(n,n.length)}for(let v=0;v<2100;v++){const m=e()*I,g=24*Math.sqrt(e());o.push(g*Math.cos(m),16*e(),g*Math.sin(m)),l(0,.041+.078*e()**2,.14+.56*e(),k.frost)}for(let v=0;v<170;v++){const m=e()*I,g=.25+6.85*e(),y=2.64-.29*g+3.6*e()**2;o.push(y*Math.cos(m),g,y*Math.sin(m)),l(1,.059+.173*e()**2,.49+.61*e(),c())}for(let v=0;v<16;v++)o.push((v%2?1:-1)*(.76+.26*e()),1.84*e()-.95,0),l(2,.016+.071*e()**2,.021+.074*e(),c());for(let v=0;v<41;v++){const m=(v+e())*I/41,g=.45+2.25*e()**1.6,y=2+Math.floor(6*e());for(let S=0;S<y;S++){const w=m+(e()-.5)*.19,b=22+e()*7,T=g+(e()-.5)*1.5,x=e()**1.6;o.push(b*Math.cos(w),Math.max(.24+.42*x,T),b*Math.sin(w));const M=(.13+.86*e()**2)/(1+2.9*x);l(3,.24+1.63*x,M,e()<.19?k.lilac:c())}}for(let v=0;v<29;v++){const m=(v+e())*I/29,g=.38+.84*e(),y=2+Math.floor(6*e());for(let S=0;S<y;S++){const w=m+(e()-.5)*.14,b=g+(e()-.5)*.48;o.push(28*Math.cos(w),b,28*Math.sin(w)),l(3,.15+.37*e(),.26+.8*e()**2,c())}}const d=new Y;d.setAttribute("position",new G(o,3)),d.setAttribute("traits",new G(s,4)),d.setAttribute("tint",new G(n,3));const i={sprites:{value:gn()},time:{value:0},focalLength:{value:1},screenHeight:{value:1}},r=new ee({uniforms:i,vertexShader:vn,transparent:!0,depthWrite:!1,blending:ne,fragmentShader:`
      uniform sampler2D sprites;
      varying vec3 light, mask;
      void main() {
        gl_FragColor = vec4(light, dot(texture2D(sprites, gl_PointCoord).rgb, mask));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),p=new K,h=new pe(d,r);p.add(h);let f=1;h.onBeforeRender=v=>{const m=v.getRenderTarget()?.height??f;i.screenHeight.value=m,i.focalLength.value=m*t.projectionMatrix.elements[5]*.5};function u(v,m){i.time.value=v,f=window.innerHeight*m}return{group:p,update:u}}const F={fall:1.35,impact:2.51,rise:5.31,crown:13.81,frost:16.56,fireworks:20.7,lastBloom:27.67,letter:30.73},Ve=B.smootherstep,X=B.smoothstep;function ze(t,e,o){return Math.exp(-(((t-e)/o)**2))}class yn{preference=matchMedia("(prefers-reduced-motion: reduce)");manualBlend=0;lastAt=0;playing=!1;paused=!1;obstructed=!1;elapsed=0;clock=0;dt=0;galaxy=!1;get reduced(){return this.preference.matches}get finished(){return this.elapsed>=F.letter}get running(){return this.playing&&!this.finished}get stopped(){return this.paused||this.obstructed||document.hidden}get ambient(){return this.reduced?.22:1}get progress(){return X(this.elapsed,4,F.fireworks)}get summit(){return Ve(this.elapsed,F.crown-.53,F.crown+.54)}get growth(){return X(this.elapsed,F.rise,F.crown)}get blend(){return this.finished?Ve(this.manualBlend,0,1):1-Ve(this.elapsed,F.frost,F.fireworks-.18)}get frostLine(){return-1.05+this.blend*8.55}get flash(){const e=this.elapsed;return this.ambient*(ze(e,F.crown,.55)+.91*ze(e,21.82,.87)+.64*ze(e,F.lastBloom,.65))}begin(e){this.lastAt=e,this.playing=!0,this.paused=this.galaxy=!1,this.manualBlend=this.elapsed=0}skip(){this.elapsed=F.letter,this.paused=!1,this.manualBlend=0}advance(e,o){const s=this.lastAt?Math.max(0,(e-this.lastAt)/1e3):0;if(this.lastAt=e,this.stopped){this.dt=0;return}if(this.dt=Math.min(s,.1),this.clock+=this.dt,this.running){const n=o??this.elapsed+this.dt;this.elapsed=B.clamp(n,this.elapsed,F.letter)}if(this.finished){const n=this.dt/(this.reduced?.5:1.88);this.manualBlend=B.clamp(this.manualBlend+(this.galaxy?n:-n),0,1)}}}function bn(){const t=[],e=[],o=new _,s=[],n=(u,v,m)=>new V(u,v,m),a=["#fff6ff","#c4bde2","#ffe6db","#837297","#ffdeeb","#fffafd"],c=["#ffddcd","#b66680","#ffd9db","#f697ab","#8e465a","#ffb09d"],l=["#fff4cb","#cc8155","#ffe8a4","#af6c45","#ffd2a6","#fff1c9"];function d(u,v,m,g,y){o.set(g).multiplyScalar(y);for(const S of[u,v,m])t.push(S.x,S.y,S.z),e.push(o.r,o.g,o.b)}function i(u,v,m,g,y,S,w=a,b=8,T=0){const x=(m-u)/2,M=(g-v)/2,z=y/Math.hypot(x,M),P=u+x,C=v+M,q=(A,L,D)=>{const E=A*I/b,$=L*Math.cos(E),H=L*(1-.49*Math.abs(Math.cos(E))+T*$)*z*Math.sin(E);return n(P+$*x-H*M,C+$*M+H*x,S+D*y)},O=n(P,C,S-y*.63),Z=n(P,C,S+y*.85);for(let A=0;A<b;A++){const L=q(A,1,0),D=q(A+1,1,0),E=q(A+.3,.6,.56),$=q(A+1.3,.6,.56);d(L,D,E,w[(A+3)%6],A%2?1.76:.72),d(D,$,E,w[(A+1)%6],A%3?.89:2.27),d(E,$,Z,w[A*5%6],A%2?.83:1.54),d(L,O,D,w[A%6],.79)}}function r(u,v=.006,m=-.02,g=k.gold){const y=u.map(([M,z])=>n(M,z,m)),S=new gt(y),w=y.length>2?14:1,b=new vt(S,w,v,6),T=b.attributes.position,x=b.index;o.set(g).multiplyScalar(1.32);for(let M=0;M<x.count;M++){const z=x.getX(M);t.push(T.getX(z),T.getY(z),T.getZ(z)),e.push(o.r,o.g,o.b)}b.dispose()}function p(u,v,m,g){s.push(new Bt(u,v,m,g))}r([[0,.09],[0,.99]],.012),i(0,.12,0,.54,.054,.01),i(0,.52,0,.81,.031,.017,a),i(0,.768,0,1.018,.055,.028,c,8,-.22),p(0,1.024,.025,.018),p(0,.76,.045,.018),i(0,.458,0,.586,.05,.048,l);for(const u of[-1,1]){r([[0,.15],[.079*u,.29],[.06*u,.402],[0,.54]],.007),r([[0,.26],[.189*u,.498],[.315*u,.585]],.011),i(.044*u,.313,.301*u,.579,.047,.005),i(.218*u,.52,.331*u,.607,.028,.039,l),p(.331*u,.607,.042,.018),r([[0,.54],[.205*u,.742]],.008,.008),i(.013*u,.563,.206*u,.754,.036,.022),p(.21*u,.755,.035,.014),r([[0,.706],[.083*u,.867],[0,1.017]],.006,-.005),r([[0,.17],[.077*u,.26],[.162*u,.279],[.195*u,.224],[.165*u,.191],[.142*u,.215]],.006,.017),p(.141*u,.215,.02,.012);for(let v=0;v<4;v++)p(u*(.118+v*.043),.388+v*.045,.043,.009)}r([[.094,.162],[.263,.456]],.006),i(.125,.217,.253,.438,.033,.019,c),p(.263,.456,.029,.015),i(0,.073,0,.243,.042,.067,c),r([[0,.158],[.13684,.079]],.008,.067);const h=new Y;h.setAttribute("position",new G(t,3)),h.setAttribute("color",new G(e,3)),h.computeVertexNormals(),t.length=e.length=0,i(0,-.158,0,.158,.158,.091,l,18),i(0,-.107,0,.107,.107,.155,c,18);const f=new Y;return f.setAttribute("position",new G(t,3)),f.setAttribute("color",new G(e,3)),f.computeVertexNormals(),{geometry:h,centre:f,pearl:s}}function xn(){const t=new K,e=new K;t.add(e);const{geometry:o,centre:s,pearl:n}=bn(),a=new ce({vertexColors:!0,metalness:.38,roughness:.134,clearcoat:.87,envMapIntensity:1.34,side:Ke,iridescence:.095}),c=new J(o,a,6),l=new J(new Me(1,12,8),new ce({color:k.pearl,metalness:.32,roughness:.24,clearcoat:1,iridescence:.35,envMapIntensity:1.4}),6*n.length),d=new ue,i=new ue;for(let w=0;w<6;w++)i.makeRotationZ(w*I/6),c.setMatrixAt(w,i),n.forEach(({x:b,y:T,z:x,w:M},z)=>{d.makeScale(M,M,M).setPosition(b,T,x).premultiply(i),l.setMatrixAt(w*n.length+z,d)});e.add(c,l,new oe(s,a));const r=N(),p=N(8),h=(w,b,T,x,M,z)=>{const P=new ht(new mt({map:z,fog:!1,color:M,transparent:!0,depthWrite:!1,blending:ne}));return P.position.set(Math.sin(b)*w,Math.cos(b)*w,T),P.scale.setScalar(x),e.add(P),P},f=Array.from({length:18},(w,b)=>h(b<6?1.01:b<12?.528:.343,(b+(b>=12?.5:0))*I/6,.085,b<6?.53:.32,b%3?k.silk:k.frost,p)),u=h(0,0,-.26,4.05,k.blossom,r),v=h(0,0,.25,.85,k.champagne,p),m=h(0,0,.24,1.41,k.amber,r),g=new V(0,2.36,0),y=B.smootherstep;function S(w,b,T){const x=w.elapsed,M=w.clock*w.ambient;if(t.visible=x<F.impact,!t.visible)return;const z=Math.sin(.89*M),P=y(x,0,F.fall),C=X(x,F.fall,F.impact),q=Math.min(.206,b.aspect*.334)*2*b.position.distanceTo(g)/b.projectionMatrix.elements[5],O=1+.023*z+.22*ze(x,.81,.38)-.92*y(x,.95,2.18);t.scale.setScalar(q*O*(1-C**8)),t.position.set(.76*Math.sin(C*Math.PI)*w.ambient,(g.y+.054*z+P*.42)*(1-C**1.54)+.08*C,.11*z),t.lookAt(b.position),e.rotation.set(-.16*T.y+.13*Math.cos(M*.58),.22*T.x+.18*z,.107*Math.sin(.64*M)+w.ambient*(P*.94+C*2.9)),u.material.opacity=.26+.035*z+.29*P,m.material.opacity=.11+.045*z+P*1.44,v.material.opacity=.45+.18*z+P*1.87,f.forEach((Z,A)=>{const L=.5+.5*Math.sin(M*2.3-A*1.32);Z.material.opacity=.082+L**9*1.63})}return{group:t,update:S}}function Mn(t,e,o,s){let n;const a=new Set;function c(i){const r=t.getBoundingClientRect();e.set(2*(i.clientX-r.left)/r.width-1,1-2*(i.clientY-r.top)/r.height)}function l(i){return!!n&&Math.hypot(n.x-i.clientX,n.y-i.clientY)>(i.pointerType==="touch"?11:6)}t.addEventListener("pointerdown",i=>{if(a.add(i.pointerId),a.size>1||!i.isPrimary||i.button!==0){n=void 0;return}if(c(i),!o.playing){s.start();return}if(o.paused){s.pause();return}o.stopped||(n={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1},t.setPointerCapture(i.pointerId),o.finished||s.draw(e.x,e.y,"start"))},!0),t.addEventListener("pointermove",i=>{!i.isPrimary||a.size>1||(c(i),!(!o.playing||o.stopped)&&(n&&n.id===i.pointerId&&(l(i)&&(n.moved=!0),o.finished&&!n.moved&&i.stopImmediatePropagation()),!o.finished&&(n||i.pointerType==="mouse")&&s.draw(e.x,e.y,n?"draw":"hover")))},!0);const d=i=>{a.delete(i.pointerId)&&(n&&n.id===i.pointerId&&(i.type==="pointerup"&&!o.stopped&&(c(i),!n.moved&&!l(i)?s.tap(e.x,e.y):o.finished||s.draw(e.x,e.y,"release")),n=void 0),i.pointerType!=="mouse"&&e.set(0,0))};for(const i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,d,!0);t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerleave",()=>{a.size||e.set(0,0)}),window.addEventListener("blur",()=>{n=void 0,a.clear(),e.set(0,0)}),window.addEventListener("keydown",i=>{i.repeat||i.altKey||i.ctrlKey||i.metaKey||document.querySelector("dialog[open]")||i.target!==document.body&&i.target!==t||i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),o.playing?o.running?s.pause():s.tap(.46,.41):s.start())})}function kn(t){const e=new K,o={value:0},s=p=>({value:new _(p)}),n=new oe(new Me(175,64,40),new ee({side:Je,depthWrite:!1,uniforms:{time:o,aurora:{value:0},clouds:{value:t},night:s(k.night),dusk:s(k.twilight),lilac:s(k.lilac),pink:s(k.sunset),gold:s(k.silk)},vertexShader:`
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
      }`}));n.renderOrder=-12,e.add(n);const a=U(873),c=[],l=[],d=[];for(let p=0;p<13500;p++){const h=a()*I,f=p<9100?a():.32+.12*Math.sin(3*h+.18)+(a()+a()-1)*.11,u=158*Math.sqrt(1-f*f);c.push(Math.sin(h)*u,f*158,-Math.cos(h)*u);const v=new _(a()<.35?k.silk:k.frost);v.lerp(new _(k.lilac),a()*.6),l.push(v.r,v.g,v.b);const m=a()<.032,g=a()**3,y=a()*I,S=m?12+19*g:1.7+4.9*g,w=m?1.5+3.1*a():(.1+1.4*g)*(.55+a());d.push(S,y,w)}const i=new Y;i.setAttribute("position",new G(c,3)),i.setAttribute("tint",new G(l,3)),i.setAttribute("traits",new G(d,3));const r=new pe(i,new ee({uniforms:{time:o,height:{value:1},shine:{value:N(4)}},transparent:!0,depthWrite:!1,blending:ne,vertexShader:`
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
      }`}));return r.renderOrder=-8,r.onBeforeRender=p=>{r.material.uniforms.height.value=p.getRenderTarget()?.height??window.innerHeight},e.add(r),{group:e,update(p,h,f){o.value=p,n.material.uniforms.aurora.value=.036+.964*h+.84*f}}}function Sn(t){const e=new Zt(new It(31,192),{textureWidth:1,textureHeight:1,multisample:0,clipBias:.001,color:k.night,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},seconds:{value:0},strength:{value:1},frost:{value:null},noiseMap:{value:null},gold:{value:new _(k.champagne)},rose:{value:new _(k.blossom)},silver:{value:new _(k.frost)},lilac:{value:new _(k.lilac)}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 mirror;
        varying vec2 ground;
        void main() {
          ground = position.xy;
          mirror = textureMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        uniform sampler2D tDiffuse, frost, noiseMap;
        uniform float time, strength, seconds;
        uniform vec3 color, silver, lilac, gold, rose;
        varying vec4 mirror;
        varying vec2 ground;
        float noise(vec2 p) { return texture2D(noiseMap, p).r; }
        float stroke(vec2 p, vec2 a, vec2 b) {
          vec2 v = b - a;
          return length(p - a - v * clamp(dot(p - a, v) / dot(v, v), 0., 1.));
        }
        // Six-fold caustic projected onto the actual lake, foreshortened
        // by the crane shot. Keep each stroke at least one pixel wide.
        vec3 lace(vec2 p, float r, float t, float grain, float pixel) {
          float angle = atan(p.x, p.y) + .074 * t;
          float sector = abs(mod(angle + .523599, 1.047198) - .523599);
          vec2 q = r * vec2(sin(sector), cos(sector));
          float d = stroke(q, vec2(0.), vec2(0., 3.87));
          d = min(d, stroke(q, vec2(0., 1.64), vec2(1.13, 2.64)));
          d = min(d, stroke(q, vec2(0., 2.43), vec2(.71, 3.21)));
          d = min(d, stroke(q, vec2(0., .93), vec2(.92, 1.61)));
          d = min(d, stroke(q, vec2(0., 1.75), vec2(.92, 1.61)));
          d = min(d, abs(r - (2.82 + .68 * cos(6. * angle))) * .74);
          d = min(d, abs(r - 4.04));
          float wave = abs(r - 4.61 * t);
          float wave2 = abs(r - 3.73 * (t - .53));
          float edge = abs(r - (2.29 * t));
          float thin = max(.017, min(.19, pixel * .88));
          float lines = (.42 * exp(-d * 8.4) + .95 * exp(-d / thin) * min(1., .032 / thin));
          float reveal = smoothstep(-.15, .65, 2.29 * t - r);
          float intensity = reveal * (.36 + 1.42 * exp(-edge * 1.25)) * lines;
          intensity += 1.05 * exp(-wave * 11.) + .27 * exp(-wave * 2.3) + .48 * exp(-wave2 * 10.);
          vec3 tint = mix(gold, rose, .38 + .36 * sin(6. * angle - t));
          return tint * intensity * (.55 + .78 * grain) * (1. - smoothstep(2.94, 6.34, t));
        }
        void main() {
          vec2 p = ground;
          float radius = length(p);
          float pixel = fwidth(radius);
          vec2 uv = mirror.xy / mirror.w;
          float t = .004 * time;
          float grain = noise(p * .23);
          float cloud = noise(p * .058 + .036 * grain);
          float ripple = noise(p * vec2(.14, .83) + vec2(t, .23 * t));
          float rough = texture2D(frost, p / 8.).r;
          float haze = smoothstep(.48, .97, cloud + .17 * grain);
          float farEdge = smoothstep(15., 32., radius);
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
          if (seconds > 2.51 && seconds < 8.85) ice += lace(p, radius, seconds - 2.51, grain, pixel);
          if (seconds > 20.7 && seconds < 23.7) {
            float ring = abs(radius - 6.3 * (seconds - 20.7));
            ice += mix(gold, rose, grain) * .52 * exp(-ring * 6.5) * (1. - smoothstep(4., 16., radius));
          }
          ice = mix(ice, color + lilac * .021, farEdge * .95);
          gl_FragColor = vec4(ice, 1.);
        }`}});e.rotation.x=-Math.PI*.5;const o=e.material;return o.uniforms.noiseMap.value=t,o.uniforms.frost.value=cn(),{lake:e,update(s,n){o.uniforms.time.value=s,o.uniforms.seconds.value=n.elapsed,o.uniforms.strength.value=.86+.14*n.progress+.14*n.flash},resize(s,n,a){const c=Math.min(a,1440/Math.max(s,n));e.getRenderTarget().setSize(Math.round(s*c),Math.round(n*c))}}}function Fe(t,e){const o=document.createElement("canvas");return o.width=t,o.height=e,o.getContext("2d")}function dt(t){const s=Fe(4096,144),n=s.createImageData(4096,144),a=U(t?4715:9041),c=Float32Array.from({length:65536},()=>a()-.5),l=new Float32Array(4096),d=new Float32Array(4096),i=Float32Array.from({length:4096},(u,v)=>{const m=v*I/4096;return .5*Math.sin(12*m+2.6)+.31*Math.cos(25*m)}),r=Float32Array.from({length:4096/128},()=>.48+.5*a());r.set(t?[.67,.98,.57,.38,.65,.92,.62]:[.97,.63,.45,.64,.48,.68,.96],13);const p=t?119:84,h=t?[71,62,103]:[55,45,80];for(let u=0;u<144;u++){for(let m=0;m<4096;m+=128)l[m]=r[m/128]*p-u;for(let m=64;m>=1;m/=2){const g=Math.pow(m,.79)*(t?1.16:.88)*Math.min(1,.38+m/16),y=u/(1.25*m),S=Math.floor(y);for(let w=m;w<4096;w+=m*2){const b=w+S*193,T=B.lerp(c[b],c[b+193],y-S);l[w]=(l[w-m]+l[(w+m)%4096])*.5+g*T}}const v=1.5*Math.sin(u*.18);for(let m=0;m<4096;m++){const g=Math.floor(4096+m+u*i[m]+v)%4096,y=Math.max(0,Math.floor(l[g])),S=u?d[m]:y;if(d[m]=y,S<y)continue;const w=(l[(g+2)%4096]-l[(g+4096-2)%4096])/8+(l[(g+10)%4096]-l[(g+4096-10)%4096])/40,b=.5+.5*w/Math.hypot(.6,w),x=(.09+.91*B.smoothstep(y/p+.25*b,.64,.98))*(.22+.78*b)*(t?51:23),M=(1-B.smoothstep(y/p,.2,.72))*42;for(let z=y;z<=S;z++){const P=((144-z-1)*4096+m)*4;n.data[P]=h[0]+x+M,n.data[P+1]=h[1]+x*.83+M*.66,n.data[P+2]=h[2]+x*.89+M*.79,n.data[P+3]=255}}}s.putImageData(n,0,0);const f=Fe(4096,144);return f.filter="blur(0.85px)",f.drawImage(s.canvas,0,0),f.canvas}function zn(){const o=Fe(8192,224),s=U(51409);for(const[n,a]of["#594a72","#45385f","#2c233f"].entries()){o.fillStyle=a;const c=d=>{const i=d/8192*I;return 224-32*(3-n)+17*Math.cos(9*i+n)+9*Math.sin(21*i-3*n)+5*Math.cos(56*i)};o.beginPath(),o.moveTo(0,224);for(let d=0;d<=8192;d+=2)o.lineTo(d,c(d));o.lineTo(8192,224),o.fill();for(let d=0;d<8192;d+=1+s()*6){const i=c(d)+4,r=9+(19+15*n)*s()**2,p=r*(.095+s()*.1),h=r*.06*(s()-.5),f=3+Math.floor(r/2.4);o.beginPath(),o.moveTo(d+h,i-r);for(let u=1;u<2*f;u++){const v=1-Math.abs(u/f-1),m=u<=f?-1:1,g=m*p*Math.sqrt(v)*(.42+.76*s()),y=i-r*(1-v),S=d+h*(1-v);o.lineTo(S+g,y+s()*1.3),o.lineTo(S+g*.43,y-m*.65)}o.fill()}const l=o.createLinearGradient(0,75+n*39,0,224);l.addColorStop(0,"rgba(154,123,162,0)"),l.addColorStop(.68,"rgba(154,123,162,0.35)"),l.addColorStop(1,"rgba(167,119,155,0.71)"),o.globalCompositeOperation="source-atop",o.fillStyle=l,o.fillRect(0,0,8192,224),o.globalCompositeOperation="source-over"}return o.canvas}function An(){const t=new K;function e(o,s,n,a){const c=I*s*o.height/o.width,l=new xe(o);l.colorSpace=Gt,l.wrapS=Ye;const d=new wt({map:l,color:a,side:Je,transparent:!0,opacity:n,depthWrite:!1,fog:!1}),i=s>32,r=new Te(s,s,c,192,i?2:1,!0);if(i){const{position:h,uv:f}=r.attributes,u=h.count/3;for(let v=u;v<h.count;v++)h.setY(v,-c/2-(v>=2*u?16:0)),f.setY(v,0)}const p=new oe(r,d);p.position.y=c/2-.12,p.renderOrder=t.children.length-6,t.add(p)}return e(dt(!0),78,.83,new _(.31,.31,.43)),e(dt(!1),49,.92,new _(.27,.28,.37)),e(zn(),31,.98,new _(.23,.22,.32)),t}function Tn(t,e){const o=new _t({canvas:t,powerPreference:"high-performance"});o.toneMapping=jt,o.toneMappingExposure=Ie.exposure;const s=new Vt;s.background=new _(k.night),s.fog=new $t(k.mist,Ie.fogDensity);const n=new Qt;n.traverse(A=>{A instanceof oe&&A.material instanceof ye&&A.material.color.set(A.material.side===Je?10918588:4470609)});const a=new qt(o);s.environment=a.fromScene(n,.012).texture,s.environmentIntensity=.68,n.dispose(),a.dispose();const c=new rt(14606335,1.02);c.position.set(-4,7,5);const l=new rt(k.blossom,1.72);l.position.set(3,4,-5),s.add(c,l,new Ht(15130111,3615574,.38));const d=[];for(const[A,L]of[1.2,3.3,5.3,6.96].entries()){const D=new Ft(A%2?k.champagne:k.blush,A===3?.45:1.82,3.8);D.position.set(0,L,0),d.push(D),s.add(D)}const i=new Wt(40.5,1,.08,240);i.position.set(0,2.15,14.65);const r=new Xt(i,t);r.target.set(0,3.48,0),r.enablePan=!1,r.enableDamping=!0,r.dampingFactor=.065,r.rotateSpeed=.43,r.zoomSpeed=.68,r.minPolarAngle=1.246,r.minDistance=13.8,r.maxDistance=30,r.autoRotate=!0,r.autoRotateSpeed=0;let p=!1,h=0;r.addEventListener("start",()=>{p=!0}),r.addEventListener("end",()=>{p=!1,h=0});const f=new Ot(1,1,{type:Ut,samples:4}),u=new Yt(o,f);u.writeBuffer.samples=0,u.writeBuffer.depthBuffer=!1;const{threshold:v,strength:m,radius:g}=Ie.bloom;u.addPass(new Kt(s,i)),u.addPass(new Jt(new he(1,1),m,g,v)),u.addPass(new en({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
      }`})),u.addPass(new tn);function y(A,L){const D=Math.max(1,Math.round(A)),E=Math.max(1,Math.round(L));u.renderTarget2.samples=D*E>(e?1e6:25e5)?0:4,o.setSize(D,E,!1),u.setSize(D,E)}function S(A,L){const D=Math.min(window.devicePixelRatio,e?1.5:2,Math.sqrt((e?18e5:36e5)/(A*L)));return y(A*D,L*D),i.aspect=A/L,i.fov=B.radToDeg(2*Math.atan(Math.max(.369,.243/i.aspect))),i.updateProjectionMatrix(),D}let w=!1;const b=new he,T=new he;function x(A){const{elapsed:L,dt:D,finished:E,reduced:$}=A,H=B.smootherstep;if(!E||!w){r.enabled=!1,r.autoRotate=!1,T.lerp(b,1-Math.exp(-D*3.6));const j=H(L,.15,3.86),W=H(L,4.12,12.65),Q=H(L,6,19.58),re=H(L,17.45,21.68),le=H(L,24.85,F.letter),ke=(1-X(L,24,29))*A.ambient,Se=$?0:-j*.51+Q*1.54-re*.31-le*.14+ke*(.024*Math.sin(A.clock*.33)+.055*T.x),qe=$?2.35+1.05*W-.42*le:2.35-1.48*j+2.65*W+.15*re-.66*le+.115*T.y*ke,it=(1-X(i.aspect,.65,1.22))*j*(1-H(L,6.34,11.65)),at=$?14.85:13.3-2.53*j+3.05*W+2.33*re-1.51*le+it*6.81,Rt=$?2.25:1.74+3.49*j-3.55*W+.83*re-.24*le+it*3.58;if(r.target.set(0,qe,0),i.position.set(Math.sin(Se)*at,Rt,Math.cos(Se)*at),i.lookAt(r.target),i.zoom=1,E){const Dt=i.position.clone();r.enableDamping=!1,r.minDistance=9.25,r.update(),r.enableDamping=!0,i.position.copy(Dt),i.lookAt(r.target),p=!1,h=0}}else{p||(h+=D),r.autoRotate=!$&&!p&&!A.stopped,r.autoRotateSpeed=X(h,2,5)*(.092+Math.sin(A.clock*.17)*.025);const j=r.getDistance(),W=B.lerp(3.01,.18,X(j,16,26));i.position.y+=W-r.target.y,r.target.y=W,r.maxPolarAngle=Math.acos((.65-W)/j),r.dampingFactor=1-Math.exp(-5.3*D),r.update(D)}w=E,r.enabled=E&&!A.stopped,i.zoom=1,i.updateProjectionMatrix(),i.updateMatrixWorld();for(const[j,W]of d.entries()){const Q=X(W.position.y-A.frostLine,-.8,.6);W.intensity=(j===3?.45:1.82)*(.036+.964*Q+.19*A.flash)}s.environmentIntensity=1.07-.39*A.growth,l.intensity=1.72}const M=new V,z=new V,P=matchMedia("(prefers-reduced-motion: reduce)");function C(A,L,D){if(!D){z.set(0,0,0);return}const E=P.matches?1:1-Math.exp(-6.1*A);if(z.x+=(L.right-z.x)*E,z.y+=(L.bottom-z.y)*E,z.z+=(L.top-z.z)*E,z.lengthSq()<.01)return;const $=1-z.x/innerWidth,H=Math.max(.1,1-(z.y+z.z)/innerHeight),j=2*r.getDistance()*Math.tan(B.degToRad(i.fov/2)),W=B.smoothstep(Math.max(1-$,1-H),0,.28),Q=Math.min(i.zoom,H*j/8.7,$*j*i.aspect/7.2);i.zoom=B.lerp(i.zoom,Q,W),i.updateProjectionMatrix(),M.set(0,3.56,0).project(i),i.projectionMatrix.elements[8]+=1-$,i.projectionMatrix.elements[9]+=M.y*W+(z.z-z.y)/innerHeight,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function q(A,L){const{width:D,height:E}=t,H=Math.max(1,Math.min((e?1920:2560)/Math.max(D,E),Math.sqrt((e?185e4:36e5)/(D*E))));try{if(H>1&&y(D*H,E*H),A(),o.getContext().isContextLost())throw new Error("WebGL unavailable");return L()}finally{H>1&&y(D,E)}}const O=A=>u.render(A);function Z(){const A=o.getRenderTarget();try{return o.setRenderTarget(u.readBuffer),o.compileAsync(s,i)}finally{o.setRenderTarget(A)}}return{scene:s,camera:i,aim:b,move:x,render:O,resize:S,frameLetter:C,capture:q,prepare:Z}}function Cn(){const t=U(5460),e=[],o=[],s=[],n=new _(k.silver),a=new _(k.snow),c=new _(k.blossom),l=new _,d=168,i=32;for(let u=0;u<=i;u++){const v=u/i;for(let m=0;m<d;m++){const g=I*m/d,y=v*(1.86+.225*Math.sin(7*g)+.064*Math.sin(16*g)+.047*Math.sin(29*g)),S=Math.cos(g)*y,w=Math.sin(g)*y,b=.033*Math.sin(7*S+w)*Math.sin(8*w-1.3)+.024*Math.cos(4*w-14*S)+.004*t(),T=.25-.185*v-.147*v**12+b*v;e.push(S,T,w),l.copy(n).lerp(a,.08+.76*v**4).lerp(c,.1*v*(1+Math.sin(5*g))).multiplyScalar((.084+.28*v**2)*(.86+.14*Math.cos(9*g+2*v))),o.push(l.r,l.g,l.b);const x=u*d+m,M=u*d+(m+1)%d;u&&s.push(x-d,M-d,x,x,M-d,M)}}const r=new Y;r.setAttribute("position",new G(e,3)),r.setAttribute("color",new G(o,3)),r.setIndex(s),r.computeVertexNormals();const p=new K;p.add(new oe(r,new ye({vertexColors:!0,roughness:1})));const h=new J(new Me(1,8,6),new ye({color:new _(k.frost).multiplyScalar(.46),roughness:.95}),580),f=new ue;for(let u=0;u<h.count;u++){const v=I*t(),m=1.72+.32*t()+1.39*t()**3,g=(.005+.071*t()**5)/(1+2.8*Math.abs(m-1.85));f.makeScale(g,.39*g,g*.87),f.setPosition(Math.cos(v)*m,-.002,Math.sin(v)*m),h.setMatrixAt(u,f)}return p.add(h),p}const bt=7.05;function ge(t){const e=Math.min(1,Math.max(0,(t-.53)/6.19)),o=1-B.smoothstep(e,.085,.5),s=B.smoothstep(e,.44,.86),n=.055+2.08*Math.pow(1-e,1.03)+.065*Math.sin(2.6*t);return Math.max(.04,n*(1+.2*o-.23*s))}function ae(t,e,o){return new V(t*Math.sin(e),o,t*Math.cos(e))}function Pn(){const t=U(243),e=[],o=[],s=[],n=[];function a(d,i,r){return e.push(d.x,d.y,d.z),o.push(i.x,i.y,i.z),s.push(r),s.length-1}function c(d,i,r,p,h,f){const u=new V(Math.cos(p),0,Math.sin(p)),v=new V(-u.z,0,u.x),m=w=>new V(d,.032+f*w*w,i).addScaledVector(u,r*w),g=6,y=r>.7?8:4,S=I*t();for(let w=0;w<=y;w++){const b=w/y,T=m(b),x=h*(.05+Math.sin(Math.PI*b)**.48);T.y+=.022*Math.sin(b*12+S);for(let M=0;M<g;M++){const z=M*I/g,P=v.clone().multiplyScalar(Math.sin(z));P.y=Math.cos(z);const C=T.clone().addScaledVector(P,x*(.78+t()*.36));P.addScaledVector(u,.21*(b-.5)-2*b*f*P.y/r).normalize();const q=a(C,P,.73+.25*t());if(w){const O=M===g-1?q-M:q+1;n.push(q-g,O-g,q,q,O-g,O)}}}for(let w=0;w<r*49;w++){const b=t(),T=w%2?-1:1,x=m(b);x.y-=.06;const M=v.clone().multiplyScalar(T);M.y=t()-.35,M.normalize();const z=M.clone().multiplyScalar(.055+.15*t()).addScaledVector(u,.08+t()*.15);z.y-=t()*.085;const P=new V().crossVectors(z,M).normalize().multiplyScalar(.022),C=t()*.14;n.push(a(x.clone().sub(P),M,C),a(x.clone().add(P),M,C),a(x.add(z),M,t()<.42?.65:.23))}}c(0,0,1,0,.118,.1);for(const d of[-1,1])c(.12,0,.59,d*.62,.093,.043),c(.43,0,.47,d*.52,.084,.082);const l=new Y;return l.setAttribute("position",new G(e,3)),l.setAttribute("normal",new G(o,3)),l.setAttribute("frost",new G(s,1)),l.setIndex(n),l}function Ln(t,e,o,s){let n=1/0,a=1/0,c=e[0],l=e[1];for(const d of e){const i=t.distanceToSquared(d.point);i<n?(a=n,l=c,n=i,c=d):i<a&&(a=i,l=d)}for(const[d,i]of[[c,o],[l,s]])i.push(d.point.x,d.point.y,d.point.z,d.pink?1:0);return Math.sqrt(n)}function Rn(){const t=e=>({value:new _(e)});return new ee({side:Ke,uniforms:{pine:t(k.pine),silver:t(k.silver),snow:t(k.frost),frostLine:{value:7.5},flash:{value:0},gold:t(k.amber),rose:t(k.blush),time:{value:0}},vertexShader:`
      uniform float time, flash, frostLine;
      uniform vec3 pine, silver, snow, gold, rose;
      attribute vec4 lampA, lampB;
      attribute float frost;
      attribute vec2 exposure;
      varying vec3 tint;
      vec3 illuminate(vec4 lamp, vec3 p, vec3 n) {
        vec3 v = lamp.xyz - p;
        float d2 = dot(v, v);
        float diffuse = .28 + .72 * max(dot(n, v * inversesqrt(.0001 + d2)), 0.);
        float lit = smoothstep(-.22, .42, lamp.y - frostLine);
        return mix(gold, rose, lamp.w) * (.005 + lit * (1. + .28 * flash)) * diffuse / (.022 + d2);
      }
      void main() {
        vec3 basePoint = instanceMatrix[3].xyz;
        float bloom = smoothstep(-.14, .64, basePoint.y - frostLine);
        if (bloom < .001) {
          gl_Position = vec4(3., 3., 3., 1.);
          tint = vec3(0.);
          return;
        }
        // Sprays open from the actual twig roots as stardust settles.
        vec4 p = instanceMatrix * vec4(position * bloom, 1.);
        p.y += (1. - bloom) * .21 * position.x;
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
        tint = base * moonlight * occlusion +
          mix(rose, gold, exposure.y) * (1. - bloom) * (.11 + .45 * cover) +
          (base + .06) * lit * .036 * breath * (.52 + .48 * exposure.x);
        tint += max(n.y, 0.) * cover * vec3(.008, .012, .029);
        gl_Position = projectionMatrix * modelViewMatrix * p;
      }`,fragmentShader:`
      varying vec3 tint;
      void main() { gl_FragColor = vec4(tint, 1.); }`})}function Dn(t,e){const o=U(7245),s=[],n=[],a=[],c=[],l=new V(0,1,0);function d(m,g,y,S,w){const b=ae(Math.cos(y),g,Math.sin(y)),T=new V().crossVectors(b,l).normalize(),x=new V().crossVectors(T,b),M=new ue().makeBasis(b,x,T);M.multiply(new ue().makeRotationX((o()-.5)*.66));const z=.54+.84*o(),P=m.clone().addScaledVector(b,S*.62),C=Ln(P,t,a,c),q=B.lerp(.55,1,B.smoothstep(C,.06,.21));M.scale(new V(S,S*z*Math.sqrt(q),S*(.67+.5*o())*q)),s.push(M.setPosition(m)),n.push(w*(.76+.38*o()),o()<.22?.16:.69+o()*.36)}const i=U(8273);let r=0;for(let m=0;m<18;m++){const g=m/17,y=B.smoothstep(g,.51,.97),S=.55+5.93*g+(i()-.5)*.115*Math.sin(Math.PI*g),w=Math.round(17-12*g),b=Math.round(12-9*g);for(let T=0;T<w;T++){const x=r++*me+(i()-.5)*.19,M=.96+.18*Math.sin(3*x+2.1*m)+.18*(i()-.5),z=ge(S)*M,P=(.66+.46*i())*M,C=(.79*(1-g)-.21*y)*P,q=S+(i()-.5)*(.31-.16*g)-(M-.96)*(.27-.16*g)+.092*(1-B.smoothstep(g,0,.13)),O=.036+.088*i(),Z=j=>q+C*(1-.31*j-.69*j*j)+O*Math.sin(j*Math.PI),A=.37*(i()-.5),L=(.48-.26*g)*(.8+.28*i())*(1-.25*y),D=Math.max(0,z-.75*L),E=-.46*P*(1-g)+.92*g**2+.28*(i()-.5),$=.53+.4*i(),H=i()<.5?1:-1;for(let j=0;j<b;j++)for(const W of[-1,1]){const Q=(j+.62+o()*.35)/b;if(W===H&&Math.abs(Q-$)<.115)continue;const re=x+A*Q**1.4,le=ae(D*Q,re,Z(Q)+(o()-.5)*.069),ke=(.39+o()*.8)*(1-.49*Q**3),Se=B.lerp(-.17+.48*g,E,Q)+(o()-.55)*.49,qe=L*(.62+.57*o());d(le,re+W*ke,Se,qe,.09+.82*Q**2)}d(ae(D,x+A,q),x+A,E,L,.89)}}for(let m=0;m<12;m++)d(ae(.02,m*me,6.25+m*.019),m*me,1.04+m*.044,.264,.82);for(const m of e){const g=Math.atan2(m.x,m.z)+(o()-.5)*.84,y=-.46+m.y*.086,S=ae(Math.cos(y),g,Math.sin(y)),w=(.34+o()*.21-m.y*.027)*(1-.28*B.smoothstep(m.y,4.4,6.35)),b=m.clone().addScaledVector(S,-.78*w);d(b,g,y,w,.77),d(b,g+(o()-.5)*1.6,y+.16,.76*w,.64)}const p=Pn();p.setAttribute("lampA",new Ee(new Float32Array(a),4)),p.setAttribute("lampB",new Ee(new Float32Array(c),4)),p.setAttribute("exposure",new Ee(new Float32Array(n),2));const h=Rn(),f=new J(p,h,s.length);s.forEach((m,g)=>f.setMatrixAt(g,m)),f.name="银霜冷杉";const u=new oe(new Te(.048,.175,6.65,12),new ye({color:k.pine,roughness:1}));u.position.y=3.31;const v=new K;return v.add(f,u),{group:v,update(m,g){h.uniforms.time.value=m,h.uniforms.frostLine.value=g.frostLine,h.uniforms.flash.value=g.flash,u.scale.y=B.clamp(1-g.frostLine/6.65,.001,1),u.position.y=3.31+(1-u.scale.y)*3.325}}}function _n(t){const e=U(2457),o=[],s=new ye({color:k.gold,metalness:.82,roughness:.36});for(let n=0;n<2;n++){const a=[];for(let d=0;d<=352;d++){const i=d/352,r=i*16%1,p=(Math.cosh(1.15)-Math.cosh(2.3*(r-.5)))*(.39-.22*i),h=.85+i*5.59-p+n*.085,f=(i*3.24+n*.5)*I-.48,u=ge(h)*(.958+.042*Math.sin(f*3+n))+.026;a.push(ae(u,f,h))}const l=new gt(a);l.arcLengthDivisions=700,t.add(new oe(new vt(l,440,.006,5,!1),s));for(const[d,i]of l.getSpacedPoints(184).entries())o.push({point:i,pink:n===1,phase:d*.23+e()*2,size:(.014+.015*e())*(1.1-i.y*.038)})}for(let n=0;n<230;n++){const a=.72+e()*5.62,c=ae(ge(a)*(.765+e()*.215),me*n,a);o.push({point:c,pink:e()<.35,phase:e()*I,size:.013+e()*.018})}return o}function qn(t,e){const o=new J(new Me(1,8,6),new wt({fog:!1}),t.length);o.setColorAt(0,new _(0));const s=new Y,n=[],a=[],c=new ue;t.forEach((u,v)=>{const{size:m,point:g}=u;o.setMatrixAt(v,c.makeScale(m,m,m).setPosition(g)),n.push(g.x,g.y,g.z),a.push(m,v%13===0?1:0)}),s.setAttribute("position",new G(n,3)),s.setAttribute("traits",new G(a,2));const l=new we(new Float32Array(n.length),3);s.setAttribute("hue",l);const d=new pe(s,new ee({uniforms:{falloff:{value:N()},sparkle:{value:N(4)},height:{value:1}},vertexShader:`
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
      }`,depthWrite:!1,transparent:!0,blending:ne}));d.onBeforeRender=u=>{d.material.uniforms.height.value=u.getRenderTarget()?.height??window.innerHeight},e.add(o,d);const i=new _(k.blossom),r=new _(k.blush),p=new _(k.champagne),h=new _(k.amber),f=new _;return(u,v)=>{const m=v.frostLine,g=v.flash;t.forEach(({phase:y,point:S,pink:w},b)=>{const T=.5+.5*Math.sin(y+u*(1.2+.3*Math.cos(y))),x=X(S.y-m,-.22,.42),M=(1.22+1.4*T**2)*x*(1+g*.22+2*(1-x));w?f.copy(r).lerp(i,T*.72):f.copy(h).lerp(p,T*.64),f.multiplyScalar(M),o.setColorAt(b,f),l.setXYZ(b,f.r*.69,f.g*.4,f.b*.47)}),o.instanceColor.needsUpdate=!0,l.needsUpdate=!0}}function En(t){const e=U(28514),o=[],s=new ce({color:k.gold,metalness:.97,roughness:.09,clearcoat:1,iridescence:.09}),n=new ce({color:k.roseGold,metalness:.82,roughness:.095,clearcoat:1,iridescence:.22}),a=new ce({color:k.pearl,metalness:.31,roughness:.24,clearcoat:.96,iridescence:.34,iridescenceIOR:1.37,sheen:.46,sheenColor:k.blossom}),c=new ce({color:k.pearl,metalness:.38,roughness:.08,iridescence:.38,clearcoat:1,transparent:!0,opacity:.7,flatShading:!0,envMapIntensity:2}),l=new Me(1,28,18),d=[n,s,a].map(f=>new J(l,f,32)),i=new J(new Nt(1),c,36),r=new J(new Te(.86,1,1,12),s,132),p=new J(new Te(1,1,1,5),s,132),h=new ue;for(let f=0;f<132;f++){const u=f>=96,v=u?(f-96)/36:f/96,m=.54+v*5.54+.22*(e()-.5),g=f*me+(e()-.5)*.28+(f===0?.23:0),y=(.085+.082*e())*(1-.46*v-.09*v**4),S=ge(m)*.917+y*(e()-.32),w=ae(S,g,m),b=u?y*1.84:y;u?i.setMatrixAt(f-96,h.makeScale(.42*y,b,.42*y).setPosition(w)):d[f%3].setMatrixAt(Math.floor(f/3),h.makeScale(y,y,y).setPosition(w)),w.y+=b,r.setMatrixAt(f,h.makeScale(y*.24,y*.24,y*.24).setPosition(w));const T=.058+.094*e();w.y+=T*.5,p.setMatrixAt(f,h.makeScale(.0033,T,.0033).setPosition(w)),w.y+=T*.5,o.push(w)}return t.add(...d,r,p,i),o}function Bn(){const t=new K;t.position.y=bt;const e=[],o=[],s=(r,p,h,f,u)=>{const v=new _(f).multiplyScalar(u);for(const m of[r,p,h])e.push(m.x,m.y,m.z),o.push(v.r,v.g,v.b)},n=(r,p,h)=>{const f=I*r/16,u=(r%2?.159:r%4?.34:.48)*p;return new V(Math.sin(f)*u,Math.cos(f)*u*1.22,h)};for(let r=0;r<16;r++){const p=n(r,1,0),h=n(r+1,1,0),f=n(r,.86,.041),u=n(r+1,.86,.041),v=new V(0,0,.138),m=n(r,1.13,.015),g=n(r+1,1.13,.015),y=n(r,1.075,.008),S=n(r+1,1.075,.008);s(m,g,y,k.silk,1.45),s(g,S,y,k.champagne,1.42),s(p,h,f,k.champagne,r%2?1.42:.62),s(h,u,f,k.gold,r%2?.72:1.38),s(f,u,v,r%2?k.roseGold:k.silk,r%2?.28:1.49)}const a=new Y;a.setAttribute("position",new G(e,3)),a.setAttribute("color",new G(o,3)),a.computeVertexNormals();const c=new oe(a,new ce({vertexColors:!0,side:Ke,clearcoat:1,metalness:.63,roughness:.13,iridescence:.16,emissive:k.amber,emissiveIntensity:.22,envMapIntensity:1.34}));t.add(c);function l(r,p,h,f){const u=new ht(new mt({color:p,map:N(h),blending:ne,depthWrite:!1,fog:!1}));return u.position.z=f,u.scale.setScalar(r),t.add(u),u}const d=l(1.69,k.champagne,8,.145),i=l(3.35,k.amber,0,-.03);return{star:t,update(r,p,h){t.lookAt(p.position);const f=Math.sin(r*1.48),u=1+1.13*h.flash,v=Math.sin(r*2.86)*.75;t.visible=h.summit>.001,c.material.emissiveIntensity=.065+.155*u,d.material.opacity=(1.28+.22*f+.21*v)*u,i.material.opacity=(.41+.065*f+.13*v)*u,t.scale.setScalar(h.summit*(1+.038*v+.18*h.flash))}}}function In(){const t=new K,e=_n(t),o=qn(e,t),s=En(t),n=Bn(),a={value:7.5},c=new Set;return t.traverse(l=>{if(!(l instanceof oe)||c.has(l.material))return;const d=l.material;c.add(d),d.onBeforeCompile=i=>{i.uniforms.frostLine=a,i.vertexShader=`varying float altitude;
`+i.vertexShader.replace("#include <project_vertex>",`
        vec4 anchor = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          anchor = instanceMatrix * anchor;
        #endif
        altitude = anchor.y;
        #include <project_vertex>`),i.fragmentShader=`uniform float frostLine; varying float altitude;
`+i.fragmentShader.replace("#include <clipping_planes_fragment>",`
          if (altitude < frostLine) discard;
          #include <clipping_planes_fragment>`)}}),{group:t,star:n.star,lamps:e,hangers:s,update(l,d,i){a.value=i.frostLine,i.blend<1&&o(l,i),n.update(l,d,i)}}}function Gn(t){const e=t?7e3:14e3,o=t?1200:2400,s=U(613027),n=new Float32Array(e*3),a=new Float32Array(e*4);for(let l=0;l<e;l++){const d=l<o,r=1-(1-(d?(l+s())/o:s()))**.55,p=d?I*(5.1*r+.029*Math.sin(11*r))-.36:l*me;let h=.52+r*6.17,f=ge(h);if(d){const g=(l%2?1:-1)*Math.sin(p*1.7),y=.026+.09*s()**3;f=f*.97+.034+y*(s()-.5),h+=.04*g+y*(s()+s()-1)}else{const g=Math.floor(12*r),y=.44+g*.517,S=Math.sqrt(s()),w=.09*Math.sin(5*p+g)+.047*Math.sin(13*p-g),b=y+(1-S)*.74+w+.21*(s()+s()-1);h=B.lerp(h,b,(1-r**5)*s()**.36),f=ge(h)*(S+.06-.33*w+.2*s()**9)}n.set([f*Math.sin(p),h,f*Math.cos(p)],l*3);const v=s()<.007?.19+.22*s():.031+.066*s()**2,m=(.59+.95*s())*(d?1.67:1.05);a.set([s()*I,t?v*1.22:v,t?m*1.2:m,Number(d)],l*4)}const c=new Y;return c.setAttribute("position",new we(n,3)),c.setAttribute("traits",new we(a,4)),c}function jn(t){const e=new K,o={time:{value:0},growth:{value:0},line:{value:8},height:{value:1},amplitude:{value:1},rose:{value:new _("#f79ac0")},champagne:{value:new _(k.champagne)},moon:{value:new _("#fff8fc")},dust:{value:N()},sparkle:{value:N(4)}},s=new ee({uniforms:o,transparent:!0,depthWrite:!1,blending:ne,vertexShader:`
      uniform float time, growth, line, height, amplitude;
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
        // Each star rides the upward whirl before settling into its bough.
        // Later a descending wave of frost releases the stars into the air.
        float age = growth * 1.28 - h - .075 * sin(phase);
        float arrive = smoothstep(-.16, .29, age);
        float melt = smoothstep(-.68, .38, position.y - line);
        float visible = smoothstep(-.17, .13, age) * (1. - melt) * smoothstep(0., .09, growth);
        float sweep = amplitude * ((1. - arrive) * (1.95 + .88 * sway) + melt * .83);
        float yaw = time * mix(.084, .245, trail) + .06 * wave + sweep;
        mat2 spin = mat2(cos(yaw), -sin(yaw), sin(yaw), cos(yaw));
        vec3 p = position;
        p.xz = spin * p.xz * (1. + .023 * wave + sweep * .32);
        p.y = max(.12, p.y - (1. - arrive) * min(1.38, p.y) + (.042 - .031 * trail + .15 * sweep) * sway);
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
        light = tint * energy * pow(size / gl_PointSize, 2.) * visible * (1. + .52 * sweep + 1.7 * melt);
      }`,fragmentShader:`
      uniform sampler2D dust, sparkle;
      varying float flare;
      varying vec3 light;
      void main() {
        float mask = mix(texture2D(dust, gl_PointCoord).a, texture2D(sparkle, gl_PointCoord).a, flare);
        float core = 1. - smoothstep(.025, .14, length(gl_PointCoord - .5));
        mask += core * (.49 + .76 * flare);
        gl_FragColor = vec4(light, mask);
      }`}),n=new pe(Gn(t),s);return n.name="万点粉金星河",n.onBeforeRender=a=>{o.height.value=a.getRenderTarget()?.height??a.domElement.height},e.add(n),e.visible=!1,{group:e,update(a,c){e.visible=c.blend>0&&c.growth>0,o.time.value=a,o.line.value=c.frostLine,o.growth.value=c.growth,o.amplitude.value=c.ambient}}}function Vn(t){const e=o=>o.map((s,n)=>`<stop offset="${n/(o.length-1)}" stop-color="#${s}"/>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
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
  </svg>`}function xt(t){const e=document.createElement("article");e.className="paper",e.setAttribute("aria-labelledby",t+"-title"),e.innerHTML=`
    <div class="seal">${Vn(t)}</div>
    <div class="paper-scroll" tabindex="0">
      <h2 id="${t}-title" lang="en">Merry Christmas</h2>
      <div class="flourish" aria-hidden="true">✦</div>
      <div class="salutation"></div>
      <div class="message"></div>
      <div class="signature"></div>
    </div>`;function o(s){e.querySelector(".salutation").textContent="亲爱的"+s.to+"：",e.querySelector(".signature").textContent=s.from;const n=s.msg.split(/\n+/).map(a=>{const c=document.createElement("p");return c.textContent=a,c});e.querySelector(".message").replaceChildren(...n)}return{paper:e,fill:o}}function $n(t,e,o){const{paper:s,fill:n}=xt("letter");n(o);const a=document.createElement("aside");a.id="greeting",a.hidden=!0,a.setAttribute("aria-label","圣诞祝福信"),a.innerHTML=`<button class="dismiss" aria-label="收起祝福信" type="button">
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
  </button>`,a.append(s),t.append(a),e.setAttribute("aria-controls",a.id);const c=matchMedia("(max-aspect-ratio: 1/1) and (min-height: 440px)"),l={right:0,bottom:0,top:0};let d=!1,i;const r=matchMedia("(prefers-reduced-motion: reduce)");function p(){if(a.hidden||a.inert)return;const f=innerWidth,u=innerHeight;l.right=c.matches?0:f-a.offsetLeft,l.bottom=c.matches?u-a.offsetTop+26:0,l.top=c.matches?Math.max(44,t.querySelector(".audio").getBoundingClientRect().bottom-5):0}new ResizeObserver(p).observe(a),window.addEventListener("resize",p);function h(f){clearTimeout(i),a.inert=!f,a.classList.toggle("folding",!f),f?a.hidden=!1:r.matches?a.hidden=!0:i=window.setTimeout(()=>{a.hidden=!0},360),e.setAttribute("aria-expanded",String(f)),e.querySelector("span").textContent=f?"收起信件":"展开信件",f?(p(),s.querySelector(".paper-scroll").scrollTop=0):(l.right=l.bottom=l.top=0,e.focus({preventScroll:!0}))}return e.onclick=()=>h(a.hidden||a.inert),a.querySelector("button").onclick=()=>h(!1),window.addEventListener("keydown",f=>{f.key==="Escape"&&!a.hidden&&!a.inert&&!document.querySelector("dialog[open]")&&h(!1)}),{space:l,fill:n,get open(){return!a.hidden&&!a.inert},reveal(){d||(d=!0,e.hidden=!1,h(!0))},reset(){clearTimeout(i),d=!1,a.hidden=e.hidden=!0,l.right=l.bottom=l.top=0},sealPosition(){const f=a.getBoundingClientRect();return{x:f.left+f.width/2,y:f.top}}}}const Ae={to:24,from:48,msg:600},nt=["to","from","msg"];function We(t){const e={...Ce};for(const o of nt){const s=String(t.get(o)??"").replace(/\r\n?/g,`
`).trim(),n=o==="msg"?s:s.replace(/\n/g," ");n&&!n.includes("�")&&(e[o]=Array.from(n).slice(0,Ae[o]).join(""))}return e}function Hn(){return We(new URLSearchParams(location.search))}function Fn(t){const e=new URL(location.pathname,location.origin);for(const o of nt)t[o]!==Ce[o]&&e.searchParams.set(o,t[o]);return e.href}function Wn(t,e,o){const s=document.createElement("dialog");s.id="share",s.setAttribute("aria-labelledby","share-title"),s.innerHTML=`
    <button class="dismiss" aria-label="关闭定制面板" type="button">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
    </button>
    <div class="editor">
      <form>
        <h2 id="share-title">定制祝福</h2>
        <div class="names">
          <label>收件人昵称<input name="to" autocomplete="off" maxlength="${Ae.to}"></label>
          <label>落款<input name="from" autocomplete="off" maxlength="${Ae.from}"></label>
        </div>
        <label>祝福语<textarea name="msg" rows="5" maxlength="${Ae.msg}"></textarea></label>
        <p class="notice">留空沿用默认内容。收到链接的人都能看到你填写的文字。</p>
        <button type="submit">复制专属链接</button>
        <p class="local-note" hidden>当前是本地预览。部署后，请在公开网址重新复制链接。</p>
        <label class="manual" hidden>请长按或选中链接复制<input readonly aria-label="专属链接"></label>
      </form>
      <div class="preview"></div>
    </div>`,document.body.append(s);const n=s.querySelector("form"),a=n.querySelector("button"),c=n.querySelector(".manual"),l=c.querySelector("input"),d=xt("preview");s.querySelector(".preview").append(d.paper),["127.0.0.1","localhost","[::1]"].includes(location.hostname)&&(n.querySelector(".local-note").hidden=!1);function i(){c.hidden=!0,d.fill(We(new FormData(n)))}return n.oninput=i,n.onsubmit=async r=>{r.preventDefault();const p=We(new FormData(n)),h=Fn(p);a.disabled=!0;let f=!1;try{await navigator.clipboard.writeText(h),f=!0}catch{c.hidden=!1,l.value=h,l.focus(),l.select();try{f=document.execCommand("copy")}catch{}}finally{a.disabled=!1}s.open&&(e(p),f&&(s.close(),o("专属星河链接已复制")))},s.querySelector("button.dismiss").addEventListener("click",()=>s.close()),s.onclick=r=>{if(r.target!==s)return;const p=s.getBoundingClientRect();(r.clientX<p.left||r.clientX>p.right||r.clientY<p.top||r.clientY>p.bottom)&&s.close()},()=>{for(const r of nt){const p=n.elements.namedItem(r);p.placeholder=r==="msg"?"写下想对朋友说的话，换行即可分段。":Ce[r],p.value=t[r]===Ce[r]?"":t[r]}i(),s.showModal(),s.querySelector(".editor").scrollTop=0}}function On(t,e,o){const s=document.createElement("div");s.className="shutter",document.body.append(s);const n=document.createElement("dialog");n.id="print",n.setAttribute("aria-label","留念照片"),n.innerHTML=`
    <button class="dismiss" aria-label="关闭照片" type="button">✕</button>
    <p>长按照片，可保存到相册</p>
    <img alt="粉金星河圣诞树拍立得">
    <a download="Starlight-Christmas-2026.png">下载照片</a>`,document.body.append(n);const a=n.querySelector("a"),c=n.querySelector("img");n.querySelector("button").onclick=()=>n.close(),n.onclose=()=>{URL.revokeObjectURL(c.src),c.removeAttribute("src"),a.removeAttribute("href")},t.onclick=async()=>{if(!t.disabled){t.disabled=!0,matchMedia("(prefers-reduced-motion: reduce)").matches||s.animate([{opacity:.36},{opacity:0}],{duration:460,easing:"ease-out"});try{const l=URL.createObjectURL(await e()),d=matchMedia("(pointer: coarse)").matches||/MicroMessenger|iPhone|iPad|Android/i.test(navigator.userAgent);a.href=l,"download"in a&&a.click(),d||!("download"in a)?(c.src=l,n.showModal()):(o("星河留念已生成"),window.setTimeout(()=>URL.revokeObjectURL(l),3e4))}catch{o("照片暂未生成，请稍后再试")}finally{t.disabled=!1}}}}const se={custom:'<path d="M4 20 10 14m-4 3c0-8 5-14 15-14-1 3-2 6-4 8l-4 1 2 1c-2 3-6 4-9 4Zm4-3 7-7M10 21h10"/>',photo:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="4"/><path d="M18.5 10h.3"/>',audio:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path class="wave" d="M15.3 8.4a5.3 5.3 0 0 1 0 7.2M18.1 5.6a9.1 9.1 0 0 1 0 12.8"/><path class="muted" d="m16 9 6 6m0-6-6 6"/>',envelope:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',pause:'<path class="bars" d="M8.7 5.5v13m6.6 0v-13"/><path class="play" d="M7 5 19 12 7 19Z"/>',mode:'<path d="M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q10 13 10 3ZM18 2v6m-3-3h6m-1 12v4m-2-2h4"/>',replay:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/><path d="M11 9v6l4-3z"/>'};function ie(t,e,o,s=!1){return'<button type="button" class="'+t+'" title="'+o+'" aria-label="'+o+'"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">'+e+"</svg>"+(s?"":"<span>"+o+"</span>")+"</button>"}const Un=[[2.6,7.5,"画一道光，松手看它绽放"],[8.12,12.12,"这一年，辛苦啦"],[13.49,18.48,"愿你走过的每一步，都有星光"],[20.7,25.4,"轻点夜空，放一朵烟花"],[26.15,30.48,"圣诞快乐，愿你岁岁常欢愉"]];function Nn(t,e,o){const s=new V(0,bt,0).project(e),n=(s.x+1)*innerWidth/2,a=(1-s.y)*innerHeight/2,c=o.x-n,l=o.y-a,d=Math.abs(c)<30?innerWidth*.28:c*.26,i='path("M'+n+" "+a+" q"+d+" "+(l*.36-98)+" "+c+" "+l+'")';for(let r=0;r<30;r++){const p=document.createElement("i");p.className="delivery",p.style.offsetPath=i,t.append(p);const h=(1-r/31)*(r===0?1.8:.73),f=p.animate([{offsetDistance:"0%",opacity:0,transform:"scale(0)"},{offsetDistance:"26%",opacity:1,transform:"scale("+h+")"},{offsetDistance:"93%",opacity:1,transform:"scale("+h+")"},{offsetDistance:"100%",opacity:0,transform:"scale(0)"}],{duration:750,delay:r*7,easing:"cubic-bezier(.36,0,.44,1)",fill:"both"});f.onfinish=()=>p.remove()}}function Zn(t,e){const o=document.createElement("div");o.id="hud",o.innerHTML=`
    <div class="opening">
      <div class="heading">
        <div class="eyebrow" lang="en"><i></i>Christmas 2026<i></i></div>
        <h1>冬夜圆舞曲</h1>
        <div class="dedication"></div>
      </div>
      <button class="start" type="button"><i></i><span>轻触雪花，开启演出</span><i></i></button>
    </div>
    <div class="tools left">
      ${ie("custom",se.custom,"定制祝福")}
      ${ie("skip",se.envelope,"直接读信")}
    </div>
    <div class="tools right">
      ${ie("pause",se.pause,"暂停演出",!0)}
      ${ie("photo",se.photo,"留念拍照")}
      ${ie("audio",se.audio,"静音",!0)}
    </div>
    <p class="verse" role="status" aria-live="polite"></p>
    <div class="toast" role="status" hidden></div>
    <div class="final-actions" hidden>
      ${ie("replay",se.replay,"重看")}
      ${ie("letter-toggle",se.envelope,"展开信件")}
      ${ie("mode",se.mode,"万点星河树")}
    </div>`,document.body.append(o);const s=C=>o.querySelector(C),n=C=>s("."+C),a=s(".toast");let c;function l(C){clearTimeout(c),a.textContent=C,a.hidden=!1,c=window.setTimeout(()=>{a.hidden=!0},2450)}const d=Hn(),i=n("letter-toggle");i.removeAttribute("aria-label"),i.removeAttribute("title");const r=$n(o,i,d);function p(){s(".dedication").textContent=d.to==="你"?"致闪闪发光的你":"致 "+d.to}p(),n("custom").onclick=Wn(d,C=>{Object.assign(d,C),r.fill(d),p()},l),On(n("photo"),()=>e.photo(d.to),l);const h=n("audio"),f=n("pause"),u=n("mode"),v=s(".verse"),m=s(".final-actions"),g=s(".opening"),y=n("skip"),S=n("start"),w=(C,q)=>{C.title=q,C.setAttribute("aria-label",q)};h.setAttribute("aria-pressed","false"),h.onclick=()=>{const C=e.mute();h.setAttribute("aria-pressed",String(C)),w(h,C?"开启声音":"静音")},f.onclick=e.pause,S.onclick=e.start,y.onclick=e.skip,n("replay").onclick=e.replay,u.onclick=()=>{if(!t.finished)return;t.galaxy=!t.galaxy;const C=t.galaxy?"银霜粉金树":"万点星河树";s(".mode span").textContent=C,w(u,C)};let b="",T=!1,x=!1,M=!1;function z(C){const q=t.playing?t.finished?"final":t.paused?"paused":"playing":"opening";q!==b&&(b=q,document.body.dataset.scene=q,g.inert=t.playing,y.hidden=f.hidden=!t.running,n("custom").hidden=t.running,m.hidden=!t.finished,f.setAttribute("aria-pressed",String(t.paused)),w(f,t.paused?"继续演出":"暂停演出")),t.finished&&!T&&(T=!0,r.reveal(),!t.reduced&&!x&&Nn(o,C,r.sealPosition())),t.finished&&!r.open&&!M&&(M=!0,l("轻点放烟花，拖动环视"));const O=t.elapsed;let Z="",A=0;if(t.paused)Z="已暂停，轻触画面继续",A=1;else if(t.running)for(const[L,D,E]of Un)O>=L&&O<D&&(Z=t.reduced&&L===2.6?"一片雪，落进冬夜里":E,A=X(O,L,L+.57)*(1-X(O,D-.56,D)));v.textContent!==Z&&(v.textContent=Z),Z&&(v.style.opacity=String(A),v.style.translate="0 "+(t.reduced?0:(1-A)*5)+"px")}function P(){r.reset(),T=x=M=!1,s(".mode span").textContent="万点星河树",w(u,"万点星河树"),a.hidden=!0,o.querySelectorAll(".delivery").forEach(C=>C.remove())}return{update:z,space:r.space,restart:P,skip(){x=!0}}}const $e='Georgia, "Times New Roman", "Songti SC", STSong, SimSun, "Noto Serif CJK SC", serif';function Qn(t){t.save(),t.translate(0,32),t.fillStyle="#b47b54",t.strokeStyle="#bc8961",t.lineWidth=.9;for(const e of[-1,1])t.save(),t.scale(e,1),t.beginPath(),t.moveTo(22,0),t.bezierCurveTo(42,-9,60,9,85,0),t.lineTo(124,0),t.stroke(),t.beginPath(),t.arc(16,0,1.5,0,Math.PI*2),t.moveTo(131.2,0),t.arc(130,0,1.2,0,Math.PI*2),t.fill(),t.restore();t.beginPath();for(let e=0;e<8;e++)t.lineTo(0,e%2?-8:-13),t.lineTo(1.3,-3.1),t.rotate(Math.PI/4);t.closePath(),t.fill(),t.restore()}function Xn(t,e,o){t.textAlign="center",t.textBaseline="middle",t.fillStyle="#4b3145",t.font=`34px ${$e}`,t.letterSpacing="4px";const s=e.trim()||"你";let n=`愿${s}岁岁常欢愉`;const a=o*.9;if(t.measureText(n).width>a&&(t.font=`28px ${$e}`,t.letterSpacing="2px",t.measureText(n).width>a)){const c=typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(s):s;let l="";for(const d of c){const i=l+(typeof d=="string"?d:d.segment);if(t.measureText(`愿${i}…岁岁常欢愉`).width>a)break;l=i}n=`愿${l}…岁岁常欢愉`}t.fillText(n,0,77,a),t.fillStyle="#8e5a46",t.font=`italic 21px ${$e}`,t.letterSpacing="1.5px",t.fillText("Christmas 2026 · Starlight Edition",0,120,a)}async function Yn(t,e){const{width:o,height:s}=t,n=Math.min(o/720,Math.max(o/1080,s/660)),a=Math.round(34*n),c=document.createElement("canvas");c.width=o+a*2,c.height=s+a+Math.round(160*n);const l=c.getContext("2d");if(!l||!o||!s)throw new Error("无法创建留念相纸");const d=l.createLinearGradient(0,0,c.width,c.height);d.addColorStop(0,"#fffaf0"),d.addColorStop(.56,"#f8ebde"),d.addColorStop(1,"#fff9ee"),l.fillStyle=d,l.fillRect(0,0,c.width,c.height);const i=l.createLinearGradient(0,0,c.width,c.height*.25);i.addColorStop(0,"#b8815d"),i.addColorStop(.38,"#ebc998"),i.addColorStop(.74,"#b57958"),i.addColorStop(1,"#e0bc89");const r=12*n;return l.lineWidth=n,l.strokeStyle=i,l.strokeRect(r,r,c.width-2*r,c.height-2*r),l.translate(a,a),l.strokeRect(-6*n,-6*n,o+12*n,s+12*n),l.fillStyle="#241831",l.fillRect(-2*n,-2*n,o+4*n,s+4*n),l.drawImage(t,0,0),l.translate(o/2,s),l.scale(n,n),Qn(l),Xn(l,e,o/n),new Promise((p,h)=>{c.toBlob(f=>{c.width=c.height=0,f?p(f):h(new Error("无法生成留念照片"))},"image/png")})}const fe=document.querySelector("#night"),Re=matchMedia("(pointer: coarse), (max-width: 680px)").matches,te=new rn,R=new yn,{scene:Kn,camera:de,aim:Mt,move:Jn,resize:eo,render:ut,frameLetter:to,capture:no,prepare:oo}=Tn(fe,Re),kt=ln(),St=kn(kt),ot=Sn(kt),be=In(),zt=Dn(be.lamps,be.hangers),Pe=new K;Pe.add(zt.group,be.group);const At=wn(de),Oe=xn(),Tt=un(Re),Ue=Cn(),Ct=jn(Re),De=hn(Re),st=mn(),ft=new he;Kn.add(St.group,An(),ot.lake,Ue,At.group,Pe,be.star,Oe.group,Ct.group,Tt.group,De.group,st.group);let ve;function Ne(){R.playing&&!R.finished||(R.finished&&(Le.restart(),document.body.animate([{opacity:.15},{opacity:1}],{duration:R.reduced?0:690})),R.begin(performance.now()),De.reset(),te.start(()=>R.elapsed),fe.focus({preventScroll:!0}))}function _e(){R.obstructed=!!document.querySelector("dialog[open]"),te.setPaused(R.stopped)}function Pt(){R.running&&(R.paused=!R.paused,_e())}function so(){R.skip(),Le.skip(),_e(),fe.focus({preventScroll:!0})}const Le=Zn(R,{start:Ne,pause:Pt,skip:so,replay:Ne,mute:()=>te.toggle(),photo:t=>new Promise((e,o)=>{ve={recipient:t,resolve:e,reject:o}})}),io=new MutationObserver(_e);document.querySelectorAll("dialog").forEach(t=>io.observe(t,{attributeFilter:["open"]}));document.addEventListener("visibilitychange",_e);window.addEventListener("pointerdown",()=>te.unlock(),{passive:!0});window.addEventListener("click",()=>te.unlock());Mn(fe,Mt,R,{start:Ne,pause:Pt,draw(t,e,o){st.paint(de,R,t,e,o),o==="start"&&te.brush()},tap(t,e){De.tap(de,R,t,e),R.finished&&te.brush()}});let Ze=1,Qe=!1;function Lt(){Qe=!1;const t=Math.max(1,fe.clientWidth),e=Math.max(1,fe.clientHeight);Ze=eo(t,e),ot.resize(t,e,Ze)}window.addEventListener("resize",Lt);Lt();let pt=!0;function Xe(t){if(R.advance(t,te.seconds),R.stopped&&Qe&&!ve){requestAnimationFrame(Xe);return}Qe=R.stopped;const e=R.elapsed,o=R.clock*R.ambient,s=R.dt;Jn(R),ft.lerp(Mt,1-Math.exp(-s*4.7)),Oe.update(R,de,ft),Tt.update(R,Oe.group,o);const n=B.smootherstep(e,F.rise+.75,9.23);if(Ue.visible=n>.001,Ue.scale.set(n,n**2,n),St.update(o,.27+R.progress*.73,X(e,17.1,22)),ot.update(o,R),be.update(o,de,R),Pe.visible=R.blend<1,Pe.visible&&zt.update(o,R),At.update(o,Ze),Ct.update(o,R),st.update(R.clock),te.update(R.progress),Le.update(de),De.update(de,R),ve){const{recipient:a,resolve:c,reject:l}=ve;ve=void 0;try{c(no(()=>ut(0),()=>Yn(fe,a)))}catch(d){l(d)}}to(s,Le.space,R.finished),ut(s),pt&&(pt=!1,document.querySelector("#prelude")?.remove(),oo().catch(()=>{})),requestAnimationFrame(Xe)}requestAnimationFrame(Xe);

var re="attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }",ie=`precision highp float;
uniform sampler2D uA, uB, uV; uniform vec2 uRes, uPtr; uniform float uMix, uTime, uSide, uDir, uOnA, uOnB, uVOn, uVA, uCalm; uniform vec3 uAcc;
const float IA = 1.7777778; const vec3 NAVY = vec3(0.0667, 0.051, 0.153);
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec3 plate(sampler2D t, vec2 s, float push, float on){
  float sa = uRes.x / uRes.y; vec2 uv; float inside = 1.0;
  if (sa < 1.0) {
    float frac = clamp(sa * 1.22, 0.56, 1.0); float band = (uRes.x / frac) / IA / uRes.y;
    float z = 1.0 + push; uv = vec2(0.5 + (s.x - 0.5) * frac / z - uPtr.x * 0.004, clamp((s.y / band - 0.42) / z + 0.42, 0.0, 0.999));
    inside = smoothstep(1.0, 0.62, s.y / band);
  } else {
    vec2 sc = sa > IA ? vec2(1.0, IA / sa) : vec2(sa / IA, 1.0);
    float side = clamp(uSide, 0.0, 1.0);
    float zoom = mix(1.035, max(1.035, sc.x / 0.76), side) * (1.0 + push);
    sc /= zoom;
    vec2 c = vec2(0.5 - uDir * 0.15 * sc.x * side, mix(0.5, sc.y * 0.5 + 0.012, side)) - uPtr * vec2(0.007, 0.005);
    c = clamp(c, sc * 0.5, 1.0 - sc * 0.5);
    uv = c + (s - 0.5) * sc;
  }
  return mix(NAVY, texture2D(t, uv).rgb, inside * on);
}
void main(){
  vec2 s = vec2(gl_FragCoord.x / uRes.x, 1.0 - gl_FragCoord.y / uRes.y);
  float n = noise(vec2(s.y * 4.0, uTime * 0.06)) * 0.6 + noise(s * 8.0 + 3.0) * 0.4;
  float x = uDir > 0.0 ? s.x : 1.0 - s.x;
  float front = mix(-0.34, 1.34, uMix), d = x + (n - 0.5) * 0.22 - front;
  float m = 1.0 - smoothstep(-0.13, 0.13, d);
  vec3 col = mix(plate(uA, s, uMix * 0.06, uOnA), plate(uB, s, (1.0 - uMix) * 0.06, uOnB), m);
  col += uAcc * exp(-d * d * 70.0) * sin(uMix * 3.14159) * 0.5;
  float l = dot(col, vec3(0.3, 0.6, 0.1));
  col *= 1.0 + 0.045 * sin(uTime * 0.8 + s.x * 5.0 + s.y * 2.0) * smoothstep(0.2, 0.8, l) * (1.0 - uCalm);
  if (uVOn > 0.002) {
    float sa = uRes.x / uRes.y; vec2 k = sa > uVA ? vec2(sa / uVA, 1.0) : vec2(1.0, uVA / sa); vec2 vu = (s - 0.5) * k * 1.06 + 0.5;
    float inb = step(0.0, vu.x) * step(vu.x, 1.0) * step(0.0, vu.y) * step(vu.y, 1.0);
    col = mix(col, mix(col * 0.1, texture2D(uV, vu).rgb, inb), uVOn);
  }
  float vg = smoothstep(1.05, 0.3, length((s - 0.5) * vec2(1.0, 0.85)));
  col *= mix(0.74, 1.0, vg);
  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`,J=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r)),V=r=>(r=(r||"#54E6D4").replace("#",""),[parseInt(r.slice(0,2),16)/255,parseInt(r.slice(2,4),16)/255,parseInt(r.slice(4,6),16)/255]);function oe(r,u){u=u||{};let e=r.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"})||r.getContext("experimental-webgl");if(!e)throw new Error("no webgl");let F=(t,i)=>{let a=e.createShader(t);if(e.shaderSource(a,i),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(a));return a},f=e.createProgram();if(e.attachShader(f,F(e.VERTEX_SHADER,re)),e.attachShader(f,F(e.FRAGMENT_SHADER,ie)),e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(f));e.useProgram(f);let Q=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,Q),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let O=e.getAttribLocation(f,"p");e.enableVertexAttribArray(O),e.vertexAttribPointer(O,2,e.FLOAT,!1,0,0);let o={};["uA","uB","uV","uRes","uPtr","uMix","uTime","uSide","uDir","uOnA","uOnB","uVOn","uVA","uCalm","uAcc"].forEach(t=>{o[t]=e.getUniformLocation(f,t)}),e.uniform1i(o.uA,0),e.uniform1i(o.uB,1),e.uniform1i(o.uV,2);function N(){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGB,1,1,0,e.RGB,e.UNSIGNED_BYTE,new Uint8Array([17,13,39])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}let m=u.plates||[],d=u.sides||[],p=(u.accents||[]).map(V),C=m.length,G={};function A(t){if(!t)return null;let i=G[t];if(i)return i;i=G[t]={t:N(),on:0,ok:!1};let a=new Image;return a.onload=()=>{e.bindTexture(e.TEXTURE_2D,i.t),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,a),i.ok=!0,T||h(0,!0)},a.src=t,i}let k=N(),U=0,R=null,s=0,T=!1,M=0,v=0,W=0,Y=1,z=1,P=0,b=0,H=0,q=0,x=null,I=0,S=d[0]||0,c=null,E=p[0]?p[0].slice():V(),Z=!!u.calm;function h(t,i){let a=i?1:1-Math.exp(-t*3.4),_=Math.min(C-1,Math.max(0,R!==null?R:U));if(!c&&Math.abs(_-s)>1.6){let n=m[Math.round(s)],te=m[Math.round(_)];n!==te&&!i&&(c={from:n,t:0}),s=_}s+=(_-s)*a;let l=Math.min(C-2,Math.max(0,Math.floor(s))),w=J((s-l-.2)/.6),y=m[l],B=m[l+1],j=y===B?0:w;c&&(c.t+=t/1.15,c.t>=1?c=null:(B=m[Math.round(s)],y=c.from,j=J(c.t)));let D=A(y),X=A(B)||D;A(m[l+2]),[D,X].forEach(n=>{n&&n.ok&&(n.on=i?1:Math.min(1,n.on+t*1.6))});let $=(d[l]||0)+((d[l+1]||0)-(d[l]||0))*w;S+=($-S)*a;let L=p[l]||V(),ee=p[l+1]||L;for(let n=0;n<3;n++)E[n]+=(L[n]+(ee[n]-L[n])*w-E[n])*a;if(P+=(H-P)*a,b+=(q-b)*a,I+=((x?1:0)-I)*(i?1:1-Math.exp(-t*4)),x&&x.readyState>=2){e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,k),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);try{e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,x)}catch{}}e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,D.t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,X.t),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,k),e.uniform2f(o.uRes,r.width,r.height),e.uniform2f(o.uPtr,P,b),e.uniform1f(o.uMix,j),e.uniform1f(o.uTime,W),e.uniform1f(o.uSide,S),e.uniform1f(o.uDir,u.rtl?-1:1),e.uniform1f(o.uOnA,D.on),e.uniform1f(o.uOnB,X.on),e.uniform1f(o.uVOn,I),e.uniform1f(o.uVA,16/9),e.uniform1f(o.uCalm,Z?1:0),e.uniform3f(o.uAcc,E[0],E[1],E[2]),e.drawArrays(e.TRIANGLES,0,3)}function K(t){if(M=requestAnimationFrame(K),document.hidden){v=t;return}let i=Math.min(.05,(t-v)/1e3||.016);v=t,W+=i,h(i,!1)}let g={set(t){U=t},peek(t){R=t},playhead(){},pointer(t,i){H=t,q=i},screen(t){x=t||null},resize(){Y=r.clientWidth||innerWidth,z=r.clientHeight||innerHeight;let t=Math.min(window.devicePixelRatio||1,1.5);r.width=Math.round(Y*t),r.height=Math.round(z*t),e.viewport(0,0,r.width,r.height),T||h(0,!0)},start(){T||(T=!0,v=performance.now(),M=requestAnimationFrame(K))},stop(){T=!1,cancelAnimationFrame(M)},snap(t){U=t,R=null,s=t,c=null,h(0,!0),h(0,!0)},lost:!1};return r.addEventListener("webglcontextlost",t=>{t.preventDefault(),g.stop(),g.lost=!0,u.onLost&&u.onLost()}),A(m[0]),g.resize(),g}export{oe as createWorld};

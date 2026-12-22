// Transiciones en WebGL: un solo lienzo para la portada, el viaje por el arco y el cambio de mundo.
// Si el equipo no tiene WebGL, VIAJE queda en null y app.js usa la versión simple.
const VIAJE = (() => {
  const cv = document.createElement('canvas'); cv.className = 'gl'; cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 R,c,cb; uniform float dpr,u,k,t,ha,modo,dir,T,v,zb; uniform vec4 ra,rb; uniform vec3 tint; uniform vec2 P[9]; uniform sampler2D A,B;
vec3 tx(sampler2D s,vec4 r,vec2 p){return texture2D(s,(p-r.xy)/r.zw).rgb;}
float caja(vec4 r,vec2 p){vec2 q=min(p-r.xy,r.xy+r.zw-p);return smoothstep(-.5,.5,min(q.x,q.y));}
float arco(vec2 p){p.x=abs(p.x);float d=1e9,s=1.;vec2 b=P[0];
  for(int i=1;i<9;i++){vec2 a=P[i],e=b-a,w=p-a,q=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(q,q));
    bool x=p.y>=a.y,y=p.y<b.y,z=e.x*w.y>e.y*w.x;if((x&&y&&z)||(!x&&!y&&!z))s=-s;b=a;}
  vec2 o=p-P[8];o.x=max(o.x,0.);d=min(d,dot(o,o));
  return s*sqrt(d);}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x/dpr,R.y-gl_FragCoord.y/dpr); float on=sin(3.14159*t);
  if(modo<.5){
    vec2 q=(p-c)/k; float d=arco(q/u)*u*k; vec2 r=normalize(p-c+.01);
    d+=sin(atan(r.y,r.x)*5.+T*4.)*9.*on;
    vec3 a=vec3(0.); float aa=.7*t;
    if(ha>.5&&d>-2.){float j=h(p);for(int i=0;i<5;i++){a+=tx(A,ra,c+q*(1.-v*.26*(float(i)+j)/5.));}a*=(1.-.45*t)/5.;vec2 z=min(c+q-ra.xy,ra.xy+ra.zw-c-q);float f=1.+160.*t;aa=mix(.75*t,1.,smoothstep(0.,f,min(z.x,z.y)+1.));a*=smoothstep(0.,f,min(z.x,z.y)+1.);}
    float e=exp(-abs(d)/(40.+90.*t)); vec2 pb=cb+(p-cb)/zb-r*e*70.*on+r*sin(d*.035-T*9.)*min(9.,R.x*.01)*e*on; vec2 cr=r*min(7.,R.x*.006)*v*on;
    vec3 b=vec3(0.);
    if(d<2.){b=e*v>.04?vec3(tx(B,rb,pb+cr).r,tx(B,rb,pb).g,tx(B,rb,pb-cr).b):tx(B,rb,pb);
      b=mix(b,tint*.32+vec3(.032,.016,.011),smoothstep(-.16*rb.w,-.02*rb.w,pb.y-rb.y-rb.w));}
    float m=smoothstep(1.,-1.,d),g=(exp(-abs(d)/(3.+10.*t))+.45*exp(-abs(d)/(16.+90.*t)))*on;
    vec3 col=mix(a,b,m); float al=max(aa,m); vec3 luz=mix(vec3(1.,.72,.4),tint+.35,.25)*g;
    gl_FragColor=vec4(min(col*al+luz,1.),min(1.,max(al,g)));
  }else{
    float s=dir>0.?1.-p.x/R.x:p.x/R.x, w=n(p/R.y*2.6+vec2(T*.5,0.))*.65+n(p/R.y*6.-T*.4)*.35;
    float m=smoothstep(0.,.3,mix(0.,1.52,t)-(s*.72+w*.5)); vec2 g=vec2(dir,(w-.5)*1.4)*R.x*.16;
    vec2 o=cb; vec3 a=tx(A,ra,o+(p-o)/(1.+.22*t)+g*m), b=vec3(0.); vec2 pb=o+(p-o)/zb-g*(1.-m), cr=vec2(8.*dir*m*(1.-m)*4.,0.);
    b=vec3(tx(B,rb,pb+cr).r,tx(B,rb,pb).g,tx(B,rb,pb-cr).b);
    float e=m*(1.-m)*4.; vec3 col=mix(a,b,m)+vec3(1.,.66,.36)*e*e*.3*on; float al=caja(rb,p);
    gl_FragColor=vec4(min(col,1.)*al,al);
  }}`;
  const mk = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = {}, loc = x => U[x] ??= gl.getUniformLocation(pr, x);
  gl.uniform1i(loc('A'), 0); gl.uniform1i(loc('B'), 1);
  const subir = (src, t = gl.createTexture()) => { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const lista = {}, cola = {}; let vivo = true, esc = 0, W = 0, H = 0, lento = 0, antes = 0;
  cv.addEventListener('webglcontextlost', () => { vivo = false; cv.remove(); });
  const api = {
    get vivo() { return vivo; },
    lista: u => lista[u],
    cargar: u => cola[u] ??= (async () => { const im = new Image(); im.src = u; await im.decode(); let b = im;
      try { b = await createImageBitmap(im, { resizeWidth: innerWidth > 860 ? 1600 : 1280, resizeHeight: innerWidth > 860 ? 900 : 720, resizeQuality: 'high' }); } catch {}
      if (vivo) lista[u] = subir(b); b.close?.(); })().catch(() => { delete cola[u]; }),
    guardar: (k, c) => lista[k] = subir(c, lista[k]),
    // primera pasada invisible: la tarjeta compila y recibe las imágenes antes de que alguien toque un arco
    calentar: (a, b) => { if (!vivo || cv.isConnected) return; cv.width = cv.height = 4; gl.viewport(0, 0, 4, 4); W = H = 4; antes = 0; for (const modo of [0, 1]) api.pinta(lista[a], lista[b], { modo, t: .5, k: 1, u: 1, v: .5, dir: 1, zb: 1, c: [2, 2], cb: [2, 2], ra: [0, 0, 4, 4], rb: [0, 0, 4, 4], tint: [1, 1, 1], P: new Float32Array(18) }); gl.flush(); },
    montar: (padre, antesDe, w = innerWidth, h = innerHeight) => { gsap.killTweensOf(cv); cv.style.opacity = 1; padre.insertBefore(cv, antesDe || null); W = w; H = h; cv.style.width = w + 'px'; cv.style.height = h + 'px'; esc ||= Math.min(devicePixelRatio || 1, 1.25, Math.sqrt(1.1e6 / (w * h))); lento = antes = 0; api.medir(); },
    medir: () => { cv.width = Math.round(W * esc); cv.height = Math.round(H * esc); gl.viewport(0, 0, cv.width, cv.height); },
    quitar: (d = .3) => gsap.to(cv, { opacity: 0, duration: d, onComplete: () => cv.remove() }),
    velo: o => cv.style.opacity = o,
    pinta: (a, b, o) => { const ya = performance.now(); // si el equipo se queda corto, baja la resolución y no los cuadros
      if (antes) { lento = ya - antes > 26 ? lento + 1 : 0; if (lento > 2 && esc > .5) { esc *= .7; lento = 0; api.medir(); } } antes = ya;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a || b); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b);
      gl.uniform2f(loc('R'), W, H); gl.uniform1f(loc('dpr'), cv.width / W); gl.uniform1f(loc('T'), o.t * 1.6); gl.uniform1f(loc('ha'), a ? 1 : 0);
      for (const [k, v] of Object.entries(o)) typeof v === 'number' ? gl.uniform1f(loc(k), v) : k === 'P' ? gl.uniform2fv(loc('P'), v) : gl[`uniform${v.length}fv`](loc(k), v);
      gl.drawArrays(gl.TRIANGLES, 0, 3); },
  };
  return api;
})();

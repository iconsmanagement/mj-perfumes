// Escena 3D de la portada: seda dorada, aro de chispas, humo, polvo de oro y frasco con luz.
// Todo se dibuja en una sola capa WebGL. Si el equipo no puede, ESCENA queda en null y app.js muestra las fotos.
const ESCENA = (() => {
  const cv = document.createElement('canvas'); cv.className = 'esc'; cv.setAttribute('aria-hidden', 'true');
  const op = { alpha: false, antialias: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }, gl2 = cv.getContext('webgl2', op), gl = gl2 || cv.getContext('webgl', op);
  if (!gl) return null;
  const BASE = `precision highp float; uniform vec2 R; uniform float T,dpr;
vec4 clip(vec2 p){return vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`;
  // orden en que el frasco se vuelve polvo: el mismo en el frasco y en las partículas
  const TAU = `uniform float sg; float tau(vec2 u){float x=sg<0.?u.x:1.-u.x; return .56*x+.24*(.5+.5*sin(u.x*13.+sin(u.y*9.)*2.)*sin(u.y*17.+sin(u.x*7.)*2.))+.2*(.5+.5*sin(u.x*31.+u.y*13.)*sin(u.y*37.-u.x*17.));}
`;
  const BEZ = `uniform vec2 P[4]; uniform float fase;
vec2 bz(float s){float q=1.-s;return P[0]*q*q*q+P[1]*3.*q*q*s+P[2]*3.*q*s*s+P[3]*s*s*s;}
vec2 eje(float s,out vec2 n){vec2 t=normalize(bz(s+.01)-bz(s-.01));n=vec2(-t.y,t.x);return bz(s)+n*(sin(s*5.5-T*.55+fase)*.022+sin(s*11.+T*.4+fase*2.)*.007)*R.y;}
`;
  const PLENO = 'attribute vec2 a; varying vec2 vP; void main(){gl_Position=vec4(a,0.,1.);vP=vec2(a.x*.5+.5,.5-a.y*.5)*R;}';
  const CAMPO = `uniform sampler2D N; uniform float m,dir;
vec3 ns(vec2 u){u=u*256.-.5;vec2 i=floor(u),f=u-i;f=f*f*(3.-2.*f);return texture2D(N,(i+f+.5)/256.).rgb;}
float campo(vec2 p,out float w){w=ns(p/R.y*.33+vec2(T*.014,0.)).r*.6+ns(p/R.y*.45-vec2(T*.02,T*.03)).r*.4;
  float s=dir>0.?1.-p.x/R.x:p.x/R.x;return smoothstep(0.,.42,mix(-.45,1.9,m)-(s*.8+w*.62));}
`;
  const SRC = {
    fondo: [PLENO, CAMPO + `varying vec2 vP; uniform sampler2D A,B; uniform vec4 ra,rb; uniform vec3 la,lb; uniform vec2 par,foco; uniform float luz,movil;
vec3 tx(sampler2D s,vec4 r,vec2 p){return texture2D(s,(p-r.xy)/r.zw).rgb;}
void main(){vec2 p=vP; float w,k=campo(p,w),e=k*(1.-k)*4.; vec2 d=vec2(dir,(w-.5)*1.6)*R.x*.05;
  vec3 a=vec3(0.),b=a; vec2 o=foco;
  if(k<1.)a=tx(A,ra,o+(p-o)/(1.05+.14*m)+par+d*k);
  if(k>0.)b=tx(B,rb,o+(p-o)/(1.05+.16*(1.-m))+par-d*(1.-k));
  vec3 c=mix(a,b,k),l=mix(la,lb,k); c=pow(c,vec3(1.45)); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86)*.74; vec2 u=p/R;
  c*=movil>.5?mix(.3,1.,smoothstep(.06,.5,u.y)):mix(.2,1.,smoothstep(.06,.6,u.x))*mix(1.,.55,smoothstep(.72,1.,u.y));
  vec2 q=(p-o)/R.y; q.y+=.22; float s=dot(q,vec2(.8,-.6)),v=dot(q,vec2(.6,.8));
  v+=(texture2D(N,vec2(s*.3-T*.01,.31)).r-.5)*.4+(texture2D(N,vec2(s*.5-T*.02,v*.3)).r-.5)*.16;
  float an=mix(26.,5.,smoothstep(-.8,.7,s)),haz=exp(-v*v*an);
  float hi=texture2D(N,vec2(s*.13-T*.016,v*.95+.13)).r*.62+texture2D(N,vec2(s*.24-T*.03,v*2.1)).g*.38; hi=smoothstep(.36,.74,hi);
  c+=l*haz*(hi*.6+.09)*luz*(movil>.5?.75:mix(.35,1.,smoothstep(.1,.5,u.x)));
  c+=mix(l,vec3(1.,.93,.82),.45)*e*(.2+w)*.42;
  if(movil>.5)c=mix(c,vec3(.035,.012,.008),smoothstep(.84,1.,u.y));
  gl_FragColor=vec4(c+(hs(p)-.5)*.008,1.);}`],
    // portada con video: a resolución completa, y el mismo humo la descubre y la borra
    cine: [PLENO, CAMPO + `varying vec2 vP; uniform sampler2D V; uniform vec4 rv,reg; uniform vec2 par,foco; uniform vec3 lb,lc,fn; uniform float ent,zoom,brillo,barre,corte,movil;
void main(){vec2 p=vP; float w,k=campo(p,w),a=ent>.5?k:1.-k; if(a<.003)discard; vec2 d=vec2(dir,(w-.5)*1.6)*R.x*.05;
  vec2 q=foco+(p-foco)/zoom+par+(ent>.5?-d*(1.-k):d*k),u=(q-rv.xy)/rv.zw;
  float h0=.165+rv.y/rv.w,h1=.165-u.y; if(h1>0.&&h0>.165)u.y=.165-h1/(1.+(h0/.165-1.)/h0*h1); // el arco se alarga hasta llenar la portada del celular
  vec3 c=texture2D(V,clamp((u-reg.xy)/reg.zw,.001,.999)).rgb;
  float lu=dot(c,vec3(.3,.59,.11)),b=u.x*1.15+u.y*.4-barre; c=c*brillo+(lb*exp(-b*b*42.)+lc*exp(-(b+.2)*(b+.2)*60.)*.5)*(lu*(1.-lu)*1.3+sqrt(lu)*.09);
  vec3 f=fn; c=mix(c,mix(f,c,smoothstep(-.04,.5,p.x/R.x)),corte);
  if(movil>.5){c=mix(f,c,.36+.64*smoothstep(.12,.46,p.y/R.y)); c=mix(c,f,smoothstep(.84,1.,p.y/R.y));}
  gl_FragColor=vec4((c+(hs(p)-.5)*.006)*a,a);}`],
    copia: [PLENO, 'varying vec2 vP; uniform sampler2D A; void main(){vec2 u=vP/R;gl_FragColor=vec4(texture2D(A,vec2(u.x,1.-u.y)).rgb+(hs(vP)-.5)*.012,1.);}'],
    bruma: [PLENO, CAMPO + `varying vec2 vP; uniform vec3 lb; void main(){float w,k=campo(vP,w),e=k*(1.-k)*4.;
  float n=ns(vP/R.y*.3+vec2(dir*T*.05,-T*.04)).r*.6+ns(vP/R.y*.5+vec2(dir*T*.09,.4)).r*.4; float d=e*smoothstep(.28,.72,n+w*.3-.12)*.55; gl_FragColor=vec4(mix(lb,vec3(1.,.9,.74),.55)*d,d*.62);}`],
    cinta: [BEZ + `attribute vec2 a; uniform float ancho,giro,tuerce; varying vec2 vA; varying vec3 vN; varying float vX;
void main(){float s=a.x,v=a.y; vec2 n; vec2 c=eje(s,n);
  float th=giro+tuerce*s+.32*sin(T*.45+s*4.+fase), w=ancho*(.42+.58*pow(abs(s-.52)*2.,1.4))*(1.+.12*sin(s*8.+T*.5+fase));
  float cu=.34*sin(s*6.+fase+T*.3), co=cos(th),si=sin(th),bo=(1.-v*v)*cu;
  float x=v*co-bo*si, z=v*si+bo*co, dx=co+2.*v*cu*si, dz=si-2.*v*cu*co;
  float pl=sin(v*7.+s*10.+fase+T*.35)*.045+sin(v*15.-s*6.)*.02;
  c+=n*w*(x+pl); c+=(c-R*.5)*z*w/R.y*.35;
  vN=normalize(vec3(-dz,dx,.0001)); vA=a; vX=c.x/R.x; gl_Position=clip(c);}`,
      `varying vec2 vA; varying vec3 vN; varying float vX; uniform float cab,cola,op,fase,movil; uniform vec3 s0,s1,s2; uniform sampler2D N;
void main(){float s=vA.x,v=vA.y; float hil=texture2D(N,vec2(s*.34+fase,v*.2)).r,fi=texture2D(N,vec2(s*.16+fase,v*.62+s*.3)).g,ho=texture2D(N,vec2(s*.5+fase,v*1.4)).g;
  float fr=s+(fi-.5)*.12+(ho-.5)*.06; float al=smoothstep(cab,cab-.035,fr)*smoothstep(cola-.001,cola+.05,fr); if(al<.004)discard;
  vec2 n=normalize(vN.xy+vec2((fi-.5)*1.5+sin(v*4.6+s*9.+fase)*.34+(ho-.5)*.22,(hil-.5)*.5));
  float d=abs(dot(n,normalize(vec2(.62,.78)))),d2=abs(dot(n,normalize(vec2(-.8,.6))));
  float bri=pow(d,22.),fa=1.-abs(vN.y);
  vec3 c=mix(s0,s1,smoothstep(.1,.95,d))*(.62+.5*hil)+s2*(bri*.62+pow(d2,40.)*.3);
  float bo=smoothstep(.93,.975,abs(v)); c+=s2*bo*.4; c+=s2*exp(-max(cab-fr,0.)*22.)*(cab<1.05?1.:0.)*.8;
  float o=mix(.5,.93,fa)+bri*.3+bo*.2; al*=clamp(o,0.,1.)*smoothstep(1.,.975,abs(v))*op;
  al*=movil>.5?1.:mix(.16,1.,smoothstep(.1,.5,vX));
  gl_FragColor=vec4(c*al,al*.94);}`],
    frasco: [`attribute vec2 a; uniform vec2 c,tam; uniform float fi,rz,piv; varying vec2 vU;
void main(){vU=a; vec2 l=vec2((a.x-.5)*tam.x,(a.y-piv)*tam.y); float k=cos(rz),s=sin(rz); l=vec2(l.x*k-l.y*s,l.x*s+l.y*k);
  float w=1.+l.x*sin(fi)/(tam.y*1.9); vec2 p=c+vec2(l.x*cos(fi),l.y)/w; vec4 q=clip(p); gl_Position=vec4(q.xy*w,0.,w);}`,
      TAU + `varying vec2 vU; uniform sampler2D S; uniform vec2 tam; uniform float modo,dis,bril,op,osc; uniform vec3 l;
void main(){vec2 u=vU;
  if(modo>.5){vec2 q=(u-.5)*2.;float r=dot(q,q);gl_FragColor=vec4(0.,0.,0.,exp(-r*3.2)*.78*op*smoothstep(1.,.5,r));return;}
  vec4 t=texture2D(S,u,-.6); float lu=dot(t.rgb,vec3(.3,.59,.11)); vec2 px=vec2(5.)/tam;
  float rim=t.a*(1.-texture2D(S,u+vec2(px.x,-px.y*.8)).a), rim2=t.a*(1.-texture2D(S,u-vec2(px.x*.6,0.)).a);
  float b=u.x+u.y*.24-bril, sh=exp(-b*b*70.)+.6*exp(-(b+.13)*(b+.13)*900.);
  vec3 c=t.rgb*osc*mix(1.,.66,smoothstep(.7,1.,u.y))+t.a*l*(sh*(.08+lu*.6)*.6+rim*.3+rim2*.08);
  float v=1.;
  if(dis>0.){float q=tau(u)+(hs(floor(u*tam*.6))-.5)*.05-(dis*1.25-.12); v=smoothstep(0.,.012,q); c+=t.a*vec3(1.,.8,.45)*exp(-max(q,0.)*24.)*1.5*smoothstep(0.,.08,dis);}
  gl_FragColor=vec4(c*v,t.a*v)*op;}`],
    polvo: [TAU + `attribute vec4 a; uniform vec2 c,tam; uniform float dis; varying vec2 vU; varying float vL,vB;
void main(){vU=a.xy; float q=clamp((dis*1.7-.12-tau(a.xy))/.62,0.,1.); vL=q; vec2 p=c+vec2((a.x-.5)*tam.x,(a.y-1.)*tam.y);
  p+=vec2(sg*(.12+a.z*1.15),-.04-.62*a.w*a.w)*pow(q,1.45)*tam.y*.95;
  p+=vec2(sin(a.y*9.+q*5.+a.z*6.),cos(a.x*11.+q*4.+a.w*6.))*q*tam.y*.1;
  vB=.55+.45*sin(T*7.+a.z*40.); gl_Position=q<=0.||q>=1.?vec4(3.,3.,0.,1.):clip(p);
  gl_PointSize=max(1.,mix(tam.x/92.*1.7,(1.+2.6*a.z*a.w)*tam.y/430.,smoothstep(0.,.4,q))*dpr);}`,
      `varying vec2 vU; varying float vL,vB; uniform sampler2D S; uniform vec3 l; void main(){vec4 t=texture2D(S,vU); vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(t.a<.4||r>1.)discard;
  float lu=dot(t.rgb,vec3(.33)),k=smoothstep(0.,.34,vL); vec3 c=mix(t.rgb,mix(l,vec3(1.,.86,.55),.6)*(.75+lu)*(.7+vB*.8),k); float al=pow(1.-vL,.8)*mix(1.,1.-r,k); gl_FragColor=vec4(c*al,al*mix(1.,.15,k));}`],
    chispa: [BEZ + `attribute vec4 a; uniform float modo,av,disp,rad,cab,cola; uniform vec2 c; varying float vA,vS;
void main(){vec2 p; float z=1.,al=1.,tw=.5+.5*sin(T*(2.+a.z*5.)+a.w*40.); vS=0.;
  if(modo<.5){float y=fract(a.y-T*(.012+.035*a.z)); p=vec2(fract(a.x+sin(T*.17+a.w*20.)*.02+T*.006*(a.w-.5)),y)*R; float g=step(.88,a.w); vS=g;
    z=mix(1.6+2.6*a.z*a.z,14.+26.*a.z,g); al=smoothstep(0.,.14,y)*smoothstep(1.,.75,y)*mix(.25+.75*tw,.13,g)*mix(.35,1.,smoothstep(.1,.55,p.x/R.x));}
  else if(modo<1.5){float g=a.x*6.2832,nac=a.x; g=-2.5+g+T*.05; float j=(a.y+a.z-1.),r=rad*(1.+j*abs(j)*.07)+disp*disp*rad*(a.w*.75-.1);
    p=c+vec2(cos(g),sin(g))*r+vec2(sin(T+a.w*30.)*3.,-disp*disp*a.z*rad*.35); float ed=av-nac; al=smoothstep(0.,.01,ed)*(.35+.65*tw)*(1.-disp*.7)*1.25+exp(-abs(ed)*55.)*step(0.,ed)*1.4*step(av,1.05);
    z=2.+7.*a.z*a.z*a.w+exp(-abs(ed)*40.)*3.5;}
  else{vec2 n; float s=a.x; p=eje(s,n)+n*(a.y-.5)*R.y*.16*(.4+a.z); p.y+=sin(T*.8+a.w*30.)*6.; al=smoothstep(cab,cab-.05,s)*smoothstep(cola,cola+.06,s)*tw*tw*mix(.2,1.,smoothstep(.15,.5,p.x/R.x)); z=1.4+4.*a.z*a.w;}
  vA=al; gl_Position=al<.004?vec4(3.,3.,0.,1.):clip(p); gl_PointSize=z*dpr*(vS>.5?1.:2.6);}`,
      `varying float vA,vS; uniform vec3 l; uniform float op; void main(){vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.)discard;
  float f=vS>.5?smoothstep(1.,.82,r)*(.6+.5*r):exp(-r*r*9.)*1.1+exp(-r*r*70.); gl_FragColor=vec4(mix(l,vec3(1.,.95,.82),vS>.5?.1:exp(-r*r*20.)*.85)*f*vA*op,0.);}`],
  };
  const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, BASE + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const PR = {};
  for (const [k, [v, f]] of Object.entries(SRC)) { const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, v)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(k, gl.getProgramInfoLog(p)); return null; } PR[k] = { p, u: {} }; }
  const malla = (n, d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return { b, n, c: d.length / n }; };
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
  const tri = malla(2, [-1, -1, 3, -1, -1, 3]), cuad = malla(2, [0, 0, 1, 0, 0, 1, 1, 1]);
  const NS = 150, NV = 14, tira = []; for (let j = 0; j < NV; j++) for (let i = 0; i <= NS; i++) { const v = k => -1 + 2 * k / NV, s = i / NS; if (!i && j) tira.push(s, v(j)); tira.push(s, v(j), s, v(j + 1)); if (i === NS && j < NV - 1) tira.push(s, v(j + 1)); }
  const seda = malla(2, tira), gr = []; for (let y = 0; y < 128; y++) for (let x = 0; x < 92; x++) gr.push((x + rnd()) / 92, (y + rnd()) / 128, rnd(), rnd());
  const polvo = malla(4, gr), chis = malla(4, Array.from({ length: 900 * 4 }, rnd));
  gl.enableVertexAttribArray(0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const tex = (src, f = gl.RGBA, rep) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f === gl.RGBA);
    if (src.length) gl.texImage2D(gl.TEXTURE_2D, 0, f, 256, 256, 0, f, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, src);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  // Ruido que se repite sin costura: da el humo, los hilos de la seda y la bruma sin calcularlos en cada cuadro
  const ruido = (() => { const d = new Uint8Array(256 * 256 * 3), G = Array.from({ length: 4096 }, rnd), oct = (x, y, n, k) => { const fx = x / 256 * n, fy = y / 256 * n, i = fx | 0, j = fy | 0, s = v => v * v * (3 - 2 * v), u = s(fx - i), w = s(fy - j), g = (a, b) => G[((a % n) * 61 + (b % n) * 17 + k * 631) & 4095];
      return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - w) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * w; };
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const o = (y * 256 + x) * 3; d[o] = 255 * (oct(x, y, 4, 0) * .5 + oct(x, y, 8, 1) * .27 + oct(x, y, 16, 2) * .15 + oct(x, y, 32, 3) * .08); d[o + 1] = 255 * (oct(x, y, 8, 4) * .5 + oct(x, y, 16, 5) * .28 + oct(x, y, 32, 6) * .22); }
    return tex(d, gl.RGB, true); })();
  const fb = gl.createFramebuffer(), ft = gl.createTexture(); let fw = 0, fh = 0;

  const usa = (k, ma, o) => { const { p, u } = PR[k]; gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, ma.b); gl.vertexAttribPointer(0, ma.n, gl.FLOAT, false, 0, 0); let n = 0;
    for (const [c, v] of Object.entries({ R: [W, H], T, dpr: esc, movil: movil ? 1 : 0, ...o })) { const l = u[c] === undefined ? u[c] = gl.getUniformLocation(p, c) : u[c]; if (!l) continue;
      if (typeof v === 'number') gl.uniform1f(l, v); else if (v instanceof WebGLTexture) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, n++); } else gl[c === 'P' ? 'uniform2fv' : `uniform${v.length}fv`](l, v); } };
  const cinta = o => { usa('cinta', seda, { N: ruido, ...o }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, seda.c); };
  const quad = o => { usa('frasco', cuad, { fi: 0, rz: 0, piv: 1, dis: 0, bril: -1, op: 1, osc: 1, modo: 0, sg: 1, ...o }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const chispas = (n, o) => { usa('chispa', chis, { op: 1, ...o }); gl.drawArrays(gl.POINTS, 0, n); };

  let W = 0, H = 0, esc = 1, tope = 1, piso = 1, movil = false, T = 0, sl = [], par = [0, 0], meta = [0, 0], act = 0, ant = -1, vivo = true, corre = false, lentos = 0, cuadros = 0, visible = () => true, frascoVisto = () => true, dibujado = null, linea = null;
  const g = { m: 1, dir: 1, luz: 1 }, nuevo = () => ({ zoom: 1, brillo: 1, barre: -1, c1: 0, k1: 0, c2: 0, k2: 0, aro: 0, disp: 0, dis: 1, ing: 0, giro: 0, bril: -1, sg: 1 });
  cv.addEventListener('webglcontextlost', () => { vivo = false; cv.remove(); api.perdido?.(); });
  const mide = () => { cv.width = Math.round(W * esc); cv.height = Math.round(H * esc); const e = Math.min(.75, Math.sqrt(4.2e5 / (W * H))); fw = Math.round(W * e); fh = Math.round(H * e);
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, ft); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, fw, fh, 0, gl.RGB, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); };

  // pasa el cuadro actual del video a la tarjeta gráfica, solo cuando cambia
  const cuadro = ({ cine: c }) => { const v = c.v; if (!v || v.readyState < 2 || v.currentTime === c.ult) return; c.ult = v.currentTime; c.tv ??= tex(new Uint8Array(256 * 256 * 3), gl.RGB);
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, c.tv); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); c.t = c.tv; c.reg = c.corto ? [c.corte[0], 0, c.corte[1] - c.corte[0], 1] : [0, 0, 1, 1]; };
  // el video se pide cuando su portada ya se ve. Mientras llega, o si el teléfono no deja reproducirlo, queda la foto
  const rueda = v => sl.forEach((s, i) => { const c = s.cine; if (!c || navigator.connection?.saveData) return; const va = v && (i === act || i === ant); if (!va) return c.v?.paused === false && c.v.pause();
    const corto = movil && W < 600 && -s.caja[0] / s.caja[2] > c.corte[0] && (W - s.caja[0]) / s.caja[2] < c.corte[1]; if (!c.v || (c.corto && !corto)) { c.v?.remove(); const n = c.v = document.createElement('video'); c.corto = corto; c.ult = -1; c.t = c.foto; c.reg = [0, 0, 1, 1]; n.className = 'esc-v'; n.muted = n.loop = n.playsInline = true; n.setAttribute('muted', ''); n.setAttribute('aria-hidden', 'true');
      n.innerHTML = [['av1', '; codecs="av01.0.12M.08"'], ['h264', '']].map(([k, t]) => `<source src="video/${s.id}${corto ? '-m' : ''}.${k}.mp4" type='video/mp4${t}'>`).join(''); cv.after(n); }
    if (c.v.paused && !c.pide) { c.pide = true; c.v.play().catch(() => {}).finally(() => setTimeout(() => c.pide = false, 700)); } });

  const dibuja = () => { const n = sl[act], a = ant >= 0 ? sl[ant] : n, vis = ant >= 0 ? [a, n] : [n], P2 = par.map(v => v * 14), fv = frascoVisto();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, fw, fh); gl.disable(gl.BLEND);
    usa('fondo', tri, { A: a.t.fondo, B: n.t.fondo, N: ruido, ra: a.caja, rb: n.caja, la: a.luz, lb: n.luz, m: g.m, dir: g.dir, luz: g.luz, par: P2, foco: [n.bx, n.by] }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); usa('copia', tri, { A: ft }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
    for (const s of vis) if (s.cine) { cuadro(s); usa('cine', tri, { V: s.cine.t, N: ruido, rv: s.caja, reg: s.cine.reg, m: g.m, dir: g.dir, ent: s === n ? 1 : 0, zoom: 1.025 * s.e.zoom, brillo: s.e.brillo, barre: s.e.barre, corte: movil ? 0 : Math.min(1, Math.max(0, -s.caja[0] / W * 5)), lb: s.luz, lc: s.cine.luz2, fn: s.cine.fondo, par: P2, foco: [s.bx, s.by] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    for (const s of vis) { const e = s.e; if (e.aro > 0 && e.disp < 1) chispas(movil ? 430 : 900, { modo: 1, av: e.aro, disp: e.disp, rad: Math.min(s.bh * (movil ? .5 : .57), H * .3), c: [s.bx - P2[0] * .5, s.by - s.bh * .6 - P2[1] * .5], l: s.luz });
      if (e.c1 > 0 && e.k1 < 1.05) cinta({ P: s.r1, fase: s.fase, ancho: H * (movil ? .1 : .135), giro: .5, tuerce: 4.4, cab: e.c1, cola: e.k1, op: 1, s0: s.s0, s1: s.s1, s2: s.s2 }); }
    const ing = (s, frente) => s.t.notas.forEach((t, i) => { const q = s.ing[i], e = Math.max(0, s.e.ing * 1.24 - i * .12), v = Math.min(1, e); if (!v || q.f !== frente) return; const sale = s === a && ant >= 0, z = sale ? 1 + (1 - v) * .8 : .3 + .7 * e;
      const x = s.bx + q.x * (sale ? 1 + (1 - v) * .7 : v), y = s.by - s.bh * .45 + q.y * (sale ? 1 + (1 - v) * .5 : v); const al = q.w / t.ancho * t.alto;
      quad({ S: t.t, c: [x + Math.sin(T * .5 + i * 2) * 7 + P2[0] * q.p, y + Math.cos(T * .62 + i * 3) * 9 + P2[1] * q.p], tam: [q.w * z, al * z], piv: .5, rz: Math.sin(T * .33 + i * 2) * .22 + (1 - v) * 2.4 * (i % 2 ? 1 : -1), fi: Math.sin(T * .4 + i) * .5, op: Math.min(1, v * 1.6), l: s.luz, bril: .5 + Math.sin(T * .7 + i) * .7, osc: frente ? .88 : .72 }); });
    for (const s of vis) ing(s, false);
    if (fv) for (const s of vis) { const e = s.e, c = [s.bx + P2[0] * .3, s.by], tam = [s.bw, s.bh];
      if (!s.cine) quad({ modo: 1, S: s.t.frasco, c: [s.bx, s.by + s.bh * .035], tam: [s.bw * 1.7, s.bh * .13], op: 1 - e.dis, l: s.luz });
      if (e.dis < 1 && !s.cine) quad({ S: s.t.frasco, c, tam, fi: Math.sin(T * .42) * .13 + par[0] * .2 + e.giro, dis: e.dis, sg: e.sg, l: s.luz, bril: e.bril > -1 && e.bril < 1.7 ? e.bril : ((T * .16) % 1) * 3.4 - 1 });
      if (e.dis > 0 && e.dis < 1) { usa('polvo', polvo, { S: s.t.frasco, c, tam, dis: e.dis, sg: e.sg, l: s.luz }); gl.drawArrays(gl.POINTS, 0, polvo.c); } }
    for (const s of vis) ing(s, true);
    for (const s of vis) { const e = s.e; if (e.c2 > 0 && e.k2 < 1.05) { cinta({ P: s.r2, fase: s.fase + 2, ancho: H * (movil ? .062 : .092), giro: 1.1, tuerce: -4.9, cab: e.c2, cola: e.k2, op: .97, s0: s.s0, s1: s.s1, s2: s.s2 });
        chispas(170, { modo: 2, P: s.r2, fase: s.fase + 2, cab: e.c2, cola: e.k2, l: s.luz, c: [0, 0] }); } }
    chispas(n.cine ? 36 : movil ? 70 : 150, { modo: 0, l: n.luz, c: [0, 0], op: n.cine ? .5 : .85 });
    if (g.m > 0 && g.m < 1) { usa('bruma', tri, { N: ruido, m: g.m, dir: g.dir, lb: n.luz }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    dibujado = fv; };

  const paso = (t, dt) => { if (!vivo || !corre) return; const v = visible(); rueda(v); if (!v && dibujado === frascoVisto()) { cuadros = 0; return; }
    T += Math.min(dt, 50) / 1000; for (const i of [0, 1]) par[i] += (meta[i] - par[i]) * Math.min(1, dt / 260);
    // si el equipo se queda corto baja la nitidez, pero nunca tanto como para emborronar el frasco
    if (++cuadros > 12) { lentos += dt > 24 ? 1 : -.5; if (lentos < 0) lentos = 0; if (lentos > 9 && esc > piso) { esc = Math.max(piso, esc * .8); lentos = 0; cuadros = 0; mide(); } } dibuja(); };

  // frascos e ingredientes se ven más pequeños que su foto: con niveles intermedios la etiqueta queda nítida
  const ani = gl2 && gl.getExtension('EXT_texture_filter_anisotropic'), fino = t => { if (gl2) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (ani) gl.texParameterf(gl.TEXTURE_2D, ani.TEXTURE_MAX_ANISOTROPY_EXT, 4); } return t; };
  const carga = async (u, w) => { const im = new Image(); im.src = u; await im.decode(); if (!w) return { t: fino(tex(im)), ancho: im.naturalWidth, alto: im.naturalHeight };
    let b = im; try { b = await createImageBitmap(im, { resizeWidth: w, resizeHeight: Math.round(w * 9 / 16), resizeQuality: 'high' }); } catch {} const t = tex(b, gl.RGB); b.close?.(); return t; };
  const c3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const api = {
    get vivo() { return vivo; }, cv,
    // p: perfumes con {id, seda:[sombra, medio, brillo], luz}
    preparar: async (p, i) => { const s = sl[i] ??= {}; return s.lista ??= (async () => {
      if (p.cine) { const im = new Image(); im.src = `img/portada-${p.id}.webp`; const [fr] = await Promise.all([carga(`img/frasco-${p.id}.webp`), im.decode()]), foto = tex(im, gl.RGB);
        return void Object.assign(s, { id: p.id, cine: { corte: p.cine.corte, luz2: c3(p.cine.luz2), fondo: c3(p.cine.fondo), foto, t: foto, reg: [0, 0, 1, 1] }, t: { fondo: foto, frasco: fr.t, notas: [] }, luz: c3(p.luz), fase: 0, e: nuevo(), ok: true }); }
      const [fondo, fr, ...notas] = await Promise.all([carga(`img/portada-${p.id}.webp`, innerWidth > 860 ? 1280 : 960), carga(`img/frasco-${p.id}.webp`), ...[0, 1, 2].map(j => carga(`img/nota-${p.id}-${j}.webp`))]);
      Object.assign(s, { t: { fondo, frasco: fr.t, notas }, s0: c3(p.seda[0]), s1: c3(p.seda[1]), s2: c3(p.seda[2]), luz: c3(p.luz), fase: i * 2.1, e: nuevo(), ok: true }); })(); },
    lista: i => !!sl[i]?.ok,
    medir: (w, h, m, cajas) => { W = w; H = h; movil = m; const dp = devicePixelRatio || 1; tope = Math.min(dp, m ? 2.5 : 2, Math.sqrt(4.6e6 / (w * h))); piso = Math.min(tope, m ? 1.75 : 1); esc = tope; cv.style.width = w + 'px'; cv.style.height = h + 'px';
      cajas.forEach((c, i) => { const s = sl[i] ??= {}; Object.assign(s, c); const { bx, by, bh } = c, q = (...a) => new Float32Array(a);
        s.r1 = m ? q(-.2 * w, by - bh * .02, .25 * w, by + bh * .02, .62 * w, by - bh * .42, 1.25 * w, by - bh * 1.1) : q(-.06 * w, .8 * h, .3 * w, .97 * h, bx - .03 * w, by - bh * .3, 1.06 * w, -.02 * h);
        s.r2 = m ? q(-.2 * w, by - bh * .8, .05 * w, by + bh * .12, .62 * w, by + bh * .34, 1.22 * w, by - bh * .3) : q(.42 * w, -.12 * h, .38 * w, .84 * h, bx - .01 * w, by + bh * .3, 1.09 * w, by - bh * .16);
        const k = m ? bh * .3 : Math.min(bh * .235, h * .12), an = m ? Math.min(w * .39, bh * .75) : Math.min(bh * .56, w * .17);
        s.ing = [{ x: -an, y: bh * .2, w: k * 1.05, f: true, p: -1.5 }, { x: an * 1.02, y: bh * (m ? .12 : .31), w: k, f: true, p: -1.2 }, { x: an * .86, y: -bh * .5, w: k * 1.05, f: false, p: .7 }]; });
      mide(); if (corre && sl[act]?.ok) dibuja(); },
    puntero: (x, y) => meta = [x, y],
    iniciar: (padre, i, v, fv) => { act = i; ant = -1; visible = v; frascoVisto = fv; g.m = 1; padre.append(cv); corre = true; gsap.ticker.add(paso); dibuja(); return entra(gsap.timeline(), sl[i].e, 1, .1, sl[i]); },
    ir: (i, dir) => { linea?.progress(1).kill(); if (i === act) return; ant = act; act = i; const o = sl[ant].e, n = sl[i].e = nuevo(); g.dir = dir; g.m = 0; o.sg = -dir; const tl = linea = gsap.timeline({ onComplete: () => { ant = -1; linea = null; } });
      if (sl[ant].cine) tl.to(o, { zoom: 1.16, brillo: 1.35, duration: 1.7, ease: 'power2.in' }, 0);
      tl.to(o, { dis: 1, duration: 1.05, ease: 'power1.in' }, 0).to(o, { giro: -.5 * dir, duration: 1, ease: 'power2.in' }, 0).to(o, { k1: 1.1, duration: .95, ease: 'power2.in' }, 0).to(o, { k2: 1.1, duration: .85, ease: 'power2.in' }, .05).to(o, { aro: Math.max(o.aro, 1.1), disp: 1, duration: .8, ease: 'power2.out' }, 0).to(o, { ing: 0, duration: .7, ease: 'power2.in' }, 0)
        .to(g, { m: 1, duration: 1.7, ease: 'power1.inOut' }, .12).fromTo(g, { luz: 1 }, { luz: 1.6, duration: .8, ease: 'power2.in' }, .1).to(g, { luz: 1, duration: 1.6, ease: 'power2.out' }, .9);
      entra(tl, n, dir, .78, sl[i]); return tl; },
  };
  const entra = (tl, e, dir, t, s) => { e.sg = dir; linea = tl;
    // con video no hay seda ni aro: la cámara llega desde lejos, sube la luz y un destello de dos colores recorre la escena
    if (s.cine) { if (s.cine.v) s.cine.v.currentTime = 0; const t0 = Math.max(0, t - .7);
      return tl.fromTo(e, { zoom: 1.3 }, { zoom: 1, duration: 3.4, ease: 'expo.out' }, t0).fromTo(e, { brillo: .12 }, { brillo: 1, duration: 2.1, ease: 'power2.inOut' }, t0).fromTo(e, { barre: .1 }, { barre: 1.9, duration: 2.3, ease: 'power1.inOut' }, t0 + .55).to(e, { dis: 0, duration: 1.35, ease: 'power1.out' }, t); }
    return tl.to(e, { dis: 0, duration: 1.35, ease: 'power1.out' }, t).fromTo(e, { giro: .85 * dir }, { giro: 0, duration: 2, ease: 'power3.out' }, t).fromTo(e, { bril: -.6 }, { bril: 1.7, duration: 1.5, ease: 'power1.inOut' }, t + .9)
      .to(e, { c1: 1.12, duration: 1.45, ease: 'power2.inOut' }, t + .25).to(e, { c2: 1.12, duration: 1.5, ease: 'power2.inOut' }, t + .6).to(e, { aro: 1.1, duration: 1.3, ease: 'power1.inOut' }, t + .55).to(e, { ing: 1, duration: 1.5, ease: 'back.out(1.3)' }, t + .5).to(e, { disp: .6, duration: 3.4, ease: 'sine.inOut' }, t + 2.3); };
  return api;
})();

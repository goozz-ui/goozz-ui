/* Shared light for everything in Understory: one low sun, sky light from a scanned dawn, mist-soft shade. */

/** Vertex helpers: wind and the instance frame (`ia` = place + scale, `ib` = cos, sin, seed, fade). */
export const VERT = /* glsl */ `
precision highp float;
uniform float uTime; uniform vec4 uWind; uniform vec4 uPush,uWake,uLegL,uLegR; uniform float uClipY;
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying vec4 vC; varying vec4 vI;
vec3 spin(vec3 p, vec4 b){ return vec3(p.x*b.x+p.z*b.y, p.y, -p.x*b.y+p.z*b.x); }
vec3 sway(vec3 w, vec3 root, float flex, float phase, float stiff){
  float t=uTime, g=.5+.5*sin(dot(root.xz,uWind.xy)*.11-t*.55); g=g*g*uWind.z+.15*uWind.z;
  float h=w.y-root.y;
  vec2 lean=uWind.xy*(g*h*h*stiff*(.8+.2*sin(t*1.3+root.x)));
  float a=t*2.1+phase*6.283+root.x*.7, f=flex*g;
  return w+vec3(lean.x,0.,lean.y)+vec3(sin(a),sin(a*1.31+1.)*.7,cos(a*.87))*f*.07;
}
/* legs among leaves: each leg runs from its foot to the hips, uWake is where the body was a moment ago. A stem turns about its root: what goes aside comes down, and nothing piles up at a rim. flex 0 = wood, 1 = tip */
vec3 part(vec3 w, vec3 root, float flex){
  float y=w.y-uPush.y; if(flex<.02||y<-.5||y>2.||distance(root.xz,uPush.xz)>3.) return w;
  vec2 o=vec2(0.); for(int i=0;i<3;i++){ vec4 b=i==0?uLegL:i==1?uLegR:uWake; float up=i<2?clamp((w.y-b.y)/.95,0.,1.):0.; vec2 at=mix(b.xz,uPush.xz,up), e=w.xz-at; float s=.24+.16*up, q=dot(e,e)/(s*s); if(q<6.) o+=normalize(e+(root.xz-at)*.3+1e-4)*exp(-q)*b.w*(1.+.3*up)*smoothstep(-.14,.02,w.y-b.y); }
  float h=max(w.y-root.y,0.), m=length(o)*smoothstep(0.,.3,flex); if(m<1e-4) return w; m=min(m,h*.92); w.xz+=normalize(o)*m; w.y-=h-sqrt(h*h-m*m); return w;
}`;

export const FRAG = /* glsl */ `
precision highp float; precision highp sampler2DShadow; precision highp sampler2DArray; precision highp sampler3D;
uniform float uTime; uniform vec4 uWind; uniform vec3 uSun, uSunCol; uniform vec3 uSH[9]; uniform float uSky; uniform sampler2D uShade,uCanopy; uniform sampler2DShadow uShadow; uniform mat4 uShadowM; uniform float uShadowOn; uniform vec3 uEye; uniform float uClipY; uniform sampler2D uSkyMap; uniform vec4 uSkyTone; uniform float uWet; uniform sampler2D uMossy; uniform float uTick; uniform vec4 uZen,uHor,uCloud,uLamp; uniform vec3 uLampC;
uniform vec4 uPush,uLegL,uLegR;
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying vec4 vC; varying vec4 vI;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
/* fade 0..1 keeps that share of the pixels; -f keeps exactly the pixels that f drops, so two levels of detail never leave a hole */
/* leaves between the lens and the hiker thin out, so he is never lost behind a branch */
bool inway(vec3 w){ vec3 a=uPush.xyz+vec3(0.,1.15,0.)-uEye; float L=length(a); if(uPush.w<=0.||L>6.) return false; vec3 q=w-uEye; float t=dot(q,a)/L; if(t<0.||t>L-.35) return false; float r=length(q-a/L*t), k=mix(.10,.62,t/L); return ign(gl_FragCoord.xy+uTick*5.588238)<.88*smoothstep(k,k*.45,r)||t<.45; }
bool faded(float f){ float q=ign(gl_FragCoord.xy+uTick*5.588238); return f<0.?q<=-f:f<1.&&q>f; }
float h21(vec2 p){ uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u); uint n=(q.x^q.y)*1597334673u; n^=n>>15; n*=2246822519u; return float(n>>8)/16777216.; }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float tri(vec3 p,vec3 n){ vec3 b=n*n; b/=b.x+b.y+b.z; return (vnoise(p.zy)*.5+vnoise(p.zy*2.7)*.32+vnoise(p.zy*6.1)*.18)*b.x+(vnoise(p.xz)*.5+vnoise(p.xz*2.7)*.32+vnoise(p.xz*6.1)*.18)*b.y+(vnoise(p.xy)*.5+vnoise(p.xy*2.7)*.32+vnoise(p.xy*6.1)*.18)*b.z; }
float fbm(vec2 p){ return vnoise(p)*.5+vnoise(p*2.03+7.1)*.27+vnoise(p*4.1+3.7)*.15+vnoise(p*8.3)*.08; }
/* one small warm light in the ranger's hand */
vec3 lamplight(vec3 n){ if(uLamp.w<=0.) return vec3(0.); vec3 l=uLamp.xyz-vW; float q=dot(l,l); return uLampC*uLamp.w*(.22+.78*max(dot(n,l*inversesqrt(q)),0.))/(q+.35); }
/* uZen.w turns the scanned dawn into a sky painted for the hour: uZen above, uHor at the rim */
/* how much of the sky is left under the trees; up = metres over the ground */
float leafy=1.; vec2 lean_=vec2(0.); void under_(float up){ vec4 o=any(greaterThan(abs(vW.xz-320.),vec2(320.)))?vec4(.45,.5,.5,1.):texture2D(uCanopy,vW.xz/640.); float k=smoothstep(17.,3.,up); leafy=mix(1.,.20+.80*o.r,k); lean_=(o.gb*2.-1.)*k*(1.-o.r); }
/* the player keeps the sky from the ground he stands on: tight under each foot, wide under the body */
void stood_(){ vec3 e=vW-uPush.xyz; if(dot(e.xz,e.xz)>2.5||abs(e.y)>1.2) return; float k=.34*exp(-dot(e.xz,e.xz)/.30); for(int i=0;i<2;i++){ vec4 f=i==0?uLegL:uLegR; float gap=max(f.y-vW.y,0.); vec2 d=vW.xz-f.xz; k+=step(.01,f.w)*.55*exp(-dot(d,d)/(.017+gap*.15))/(1.+gap*gap*60.); } leafy*=1.-min(k,.82)*smoothstep(.35,.02,vW.y-min(uLegL.y,uLegR.y)); }
vec3 skylight(vec3 n){ vec3 c=uSH[0]*.282095+(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)*.488603+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.y*n.y-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.z*n.z); c=(max(c,vec3(0.))+uSH[0]*.282095*vec3(.2,.19,.15)*(.5-.5*n.y))*uSkyTone.rgb*uSky; if(uZen.w>0.){ float u=n.y*.5+.5; vec3 o=mix(uHor.rgb*vec3(.26,.25,.20),mix(uHor.rgb,uZen.rgb,.45),smoothstep(.05,.95,u))*(1.-.35*uCloud.x*uCloud.y); c=mix(c,o,uZen.w); } /* among trees the light comes from the side that is open */ return c*(1.+.85*dot(n.xz,lean_))+lamplight(n); }
float puff(vec2 p){ return 1.-abs(vnoise(p)*2.-1.); }
float clouds(vec2 p){ vec2 q=p+(vec2(vnoise(p*1.7),vnoise(p*1.7+9.))-.5)*.55; return vnoise(q*.8)*.46+vnoise(q*1.9+3.)*.24+puff(q*4.1)*.14+puff(q*8.7+1.7)*.08+vnoise(q*18.)*.05+vnoise(q*39.)*.03; }
vec3 skypaint(vec3 d,float lod){ float h=max(d.y,0.), m=max(dot(d,uSun),0.); vec3 c=mix(uHor.rgb,uZen.rgb,1.-exp(-h*3.4)); c+=uSunCol*(pow(m,6.)*.012+pow(m,40.)*.03)*(1.-uCloud.x*uCloud.y);
  if(lod>.5) return mix(c,uHor.rgb*mix(1.,.32,uCloud.y),uCloud.x*.6);
  if(uHor.w>0.){ vec3 g=d*190., i=floor(g), f=fract(g)-.5; float r=h21(i.xy+i.z*37.), s=smoothstep(.34,.0,length(f-(vec3(h21(i.yz),h21(i.zx),r)-.5)*.5)); c+=step(.986,r)*s*(.03+.25*pow(h21(i.xz+5.),6.))*vec3(.85,.92,1.)*smoothstep(.02,.25,h)*uHor.w; c+=vec3(1.5,1.46,1.3)*smoothstep(.99986,.99991,m)*(.75+.35*vnoise(d.xy*340.))*uHor.w; }
  vec2 p=d.xz/(h+.16)*1.25+uWind.xy*uTime*.006; float lo=.70-uCloud.x*.40, f=clouds(p)-lo; vec2 st=normalize(uSun.xz+1e-4)*.07; float air_=0.; for(int i=1;i<4;i++) air_+=max(clouds(p+st*float(i))-lo,0.); float through=exp(-air_*5.5-max(f,0.)*2.5*(1.+uCloud.y)); vec3 bright=uHor.rgb*.55+uSunCol*(.085+.16*pow(m,6.)), low=(uHor.rgb*.42+uZen.rgb*.20)*mix(1.,.55,uCloud.y);
  vec3 w=mix(low,bright,through*(1.-.8*uCloud.y)); float k=1.-exp(-max(f,0.)*mix(14.,20.,uCloud.y)); vec2 ip=vec2(dot(p,vec2(.8,.6))*.35,dot(p,vec2(-.6,.8))*1.5); float ice=smoothstep(.45,.95,fbm(ip+vnoise(p*.5)*1.4))*.34*(1.-uCloud.y); c=mix(c,uHor.rgb*.75+uSunCol*(.05+.12*pow(m,8.)),ice*smoothstep(.03,.30,h)); return mix(c,w,k*smoothstep(.0,.14,h)*.95); }
vec3 skycol(vec3 d,float lod){ vec2 uv=vec2(atan(d.z,d.x)/6.2831853+uSkyTone.w,min(acos(clamp(d.y,-1.,1.))/1.5707963*.992,.985)); vec3 c=textureLod(uSkyMap,uv,lod).rgb; c=c*c*8.*uSkyTone.rgb*uSky; return uZen.w>0.?mix(c,skypaint(d,lod),uZen.w):c; }
/* far shade: x = height the sun clears the ground, y = the same over the tree tops */
/* metres past the edge of the map */ float past(vec2 p){ vec2 q=abs(p-320.)-320.; return max(q.x,q.y); }
float farSun(vec3 w,float tops){ vec2 s=texture2D(uShade,w.xz/640.).xy; float rim=dot(w.xz,vec2(-uSun.z,uSun.x)); /* the ridge that throws the shade carries trees: light gets in between them */ float a=smoothstep(-3.4,-.1,w.y-s.x+((vnoise(w.xz*.11)-.5)*2.4+max(vnoise(vec2(rim*.42,3.))-.45,0.)*13.)*step(.6,s.x-w.y+.6)), b=smoothstep(-6.,1.,w.y-s.y); /* the map of the shadows ends with the map: whoever stands beyond it gets the open sun there */ return mix(a*mix(1.,.12+.88*b,tops),1.,smoothstep(0.,40.,past(w.xz))*smoothstep(-20.,40.,past(uEye.xz))); }
/* how much sun is left at p (metres from the trunk) after the crown itself, a = its thickness; near the ranger the shadow map already knows */
float crown(vec2 p,float a){ vec2 s=normalize(uSun.xz+1e-4); float t=dot(p,s)/a, b=dot(p,vec2(-s.y,s.x))/a; vec4 q=uShadowM*vec4(vW,1.); float k=uShadowOn<.5?1.:smoothstep(.80,.98,max(abs(q.x),abs(q.y))); return mix(1.,exp(-2.6*exp(-b*b)*(1.-smoothstep(-1.2,1.3,t))),k); }
float nearSun(vec3 w,vec3 n){ vec4 p=uShadowM*vec4(w+n*.06+uSun*.04,1.); vec3 q=p.xyz*.5+.5; vec2 e=abs(p.xy); float k=smoothstep(.98,.86,max(e.x,e.y)); if(k<=0.||uShadowOn<.5) return -1.;
  float s=0.; vec2 t=vec2(1./2048.); for(int i=0;i<9;i++){ vec2 o=vec2(float(i%3)-1.,float(i/3)-1.); s+=texture(uShadow,vec3(q.xy+o*t*1.1,q.z-.0006)); } return s/9.*k+(1.-k)*2.; }
float sunlight(vec3 w,vec3 n,float tops){ float f=farSun(w,0.); if(f<=0.) return 0.; float s=nearSun(w,n); float far=farSun(w,tops); if(s<0.) return far; vec4 p=uShadowM*vec4(w,1.); float k=smoothstep(.98,.86,max(abs(p.x),abs(p.y))); return mix(far,f*min(s,1.),k); }
vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 m){ vec3 a=dFdx(P),b=dFdy(P); vec2 c=dFdx(uv),d=dFdy(uv); vec3 q=cross(b,N),r=cross(N,a); vec3 T=q*c.x+r*d.x,B=q*c.y+r*d.y; float k=inversesqrt(max(dot(T,T),dot(B,B))+1e-20); return normalize(T*k*m.x-B*k*m.y+N*m.z); }
float ggx(vec3 n,vec3 v,vec3 l,float r){ vec3 h=normalize(v+l); float a=r*r,a2=a*a,nh=max(dot(n,h),0.),d=nh*nh*(a2-1.)+1.; float lh=max(dot(l,h),.05); return a2/(12.56*d*d*lh*lh*(r+.5)); }
vec3 lit(vec3 alb,vec3 n,float rough,float ao,float sun,float f0){
  vec3 v=normalize(uEye-vW); float nv=clamp(dot(n,v),0.,1.), nl=max(dot(n,uSun),0.);
  vec3 c=alb*(skylight(n)*mix(vec3(.86,1.,.70),vec3(1.),leafy)*ao*leafy+uSunCol*nl*sun);
  float f=f0+(1.-f0)*pow(1.-nv,5.)*(1.-rough)*(1.-rough*.5); vec3 r=reflect(-v,n);
  c+=mix(skylight(r)*.8,skycol(vec3(r.x,abs(r.y)+.02,r.z),rough*7.),(1.-rough))*f*ao*ao*leafy*mix(.12,1.,smoothstep(-.4,.2,r.y));
  c+=uSunCol*sun*nl*ggx(n,v,uSun,max(rough,.12))*f0*4.; return c; }
/* by moonlight the eye sees no colour, only near the lamp */
vec4 pack(vec3 c,float a){ if(uHor.w>0.){ vec3 l=uLamp.xyz-vW; float w=uLamp.w>0.?smoothstep(.006,.06,uLamp.w*.6/(dot(l,l)+.35)):0.; float g=dot(c,vec3(.14,.56,.30)); /* and a candle has hardly any green or blue to give */ c=mix(mix(g*vec3(.68,.87,1.2),c,.10),mix(g*vec3(1.55,.92,.42),c,.4),w); } c=min(c,vec3(60.)); return vec4(c/(1.+max(c.r,max(c.g,c.b))),a); }
float cushion(vec2 p){ return texture2D(uMossy,p*2.1).r*.6+texture2D(uMossy,p*5.3+.6).r*.4; }
/* soft moss that grows where water stays */
vec3 mossy(vec3 alb,float m,vec2 p,float fine){ if(m<.01) return alb; vec2 k=texture2D(uMossy,p*2.1).rg, k2=texture2D(uMossy,p.yx*.77+.3).rg, k3=texture2D(uMossy,p*5.3+.6,-.6).rg; float h=k.r*.5+k2.r*.2+k3.r*.3, big=vnoise(p*2.3); m*=smoothstep(.0,.30,m*1.15-.30+h*.45+(big-.5)*.35); vec3 g=mix(vec3(.007,.012,.004),vec3(.062,.084,.019),clamp(h*1.25*(.55+fine*.6),0.,1.)); g=mix(g,g*vec3(1.25,.92,.7),k.g*.55); g*=(.62+.62*big)*(.45+1.1*k3.r); g=mix(g,vec3(.082,.074,.021),smoothstep(.55,.9,vnoise(p*.9+9.))*.45); return mix(alb,g,m); }
`;

export const CLIP = /* glsl */ `if(vW.y<uClipY) discard;`;
/** Coverage that stays crisp and keeps its size when a sheet shrinks with distance. */
export const COVER = /* glsl */ `
/* the pictures are read one step finer than their size asks for (the frames laid over each other pay for it), and what the smaller copies washed out is put back */
#define FINE -.8
vec3 keen(sampler2D t,vec2 uv,vec3 c,float k){ const vec3 L=vec3(.3,.6,.1); return c*clamp(pow((dot(c,L)+.003)/(dot(texture2D(t,uv,2.2).rgb,L)+.003),k),.4,2.3); }
/* under leaves the light has come through leaves */
vec3 shade(vec3 n,float open_){ return skylight(n)*mix(vec3(.88,.98,.62),vec3(1.,1.,.86),open_)*leafy; }
float cover(sampler2D t,vec2 uv,float a){ vec2 s=vec2(textureSize(t,0)); vec2 dx=dFdx(uv*s),dy=dFdy(uv*s); float l=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))-.8); float hard=clamp((a*(1.+min(l,3.)*.16)-.5)/max(fwidth(a),.0001)+.5,0.,1.); /* far off, needles are a veil and not a blade: keep the gaps as part cover */ return mix(hard,clamp((a-.22)*2.1,0.,1.),smoothstep(.8,2.4,l)*.85); }`;

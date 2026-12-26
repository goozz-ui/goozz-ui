import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,ar as n,cr as r}from"./index-BCpKjAjZ.js";import{i,n as a,r as o,t as s}from"./dist-NjlDE0Sy.js";import{r as c}from"./XRGazeInput-DEMg9GkW.js";import{n as l}from"./three.module-Dj0L8GJ3.js";import{Wr as u,ar as d,ea as f,jt as p,kr as m,or as h,qi as g,qt as _,ro as v}from"./three.core-DbXhRA8X.js";import{n as y}from"./dist-Dic4g0LD.js";var b=t(),x={textWhite:`#EDEDED`,textGrey:`#9C9C9C`,textTertiary:`#6B6B6E`,dangerRed:`rgba(243, 151, 143, 1)`,dangerRedPressed:`rgba(240, 97, 84,1)`,accent:`#2D7FF9`,accentInk:`#FFFFFF`,accentGlow:`rgba(45, 127, 249, 0.35)`,panelBackground:`rgba(38, 38, 38, 0.72)`,panelBorder:`rgba(61, 61, 63, 0.7)`,buttonBackground:`rgba(61, 61, 63, 0.6)`,buttonHovered:`rgba(61, 61, 63, 0.8)`,buttonPressed:`rgba(61, 61, 63, 1)`,gradientGrey:`linear-gradient(to bottom, #343434, #393939)`,gradientGreyTranslucent:`linear-gradient(to bottom, rgba(52, 52, 52, 0.75), rgba(57, 57, 57, 0.75))`,gradientLightGreyTranslucent:`linear-gradient(to bottom, rgba(75, 75, 75, 0.75), rgba(80, 80, 80, 0.75))`},S={height:`30px`,minWidth:`30px`,fontSize:`14px`,radiusMiddle:`3px`,radiusSolo:`10px`,radiusFirst:`10px 3px 3px 10px`,radiusLast:`3px 10px 10px 3px`,widthLong:`70px`,widthShort:`30px`,gap:`3px`},C=o.button`
  background: ${x.gradientGreyTranslucent};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${x.textWhite};
  border: 1px solid transparent;
  border-radius: ${S.radiusMiddle};
  font-size: ${S.fontSize};
  height: ${S.height};
  min-width: ${S.minWidth};
  transition: all 0.2s ease-in-out;
  text-transform: none;
  box-shadow: none;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;

  &:first-child {
    border-radius: ${({$reverse:e})=>e?S.radiusLast:S.radiusFirst};
  }

  &:last-child {
    border-radius: ${({$reverse:e})=>e?S.radiusFirst:S.radiusLast};
  }

  &:first-child:last-child {
    border-radius: ${S.radiusSolo};
  }
`,ee=o.div`
  padding: 4px;
  display: flex;
  gap: 2px;
  background-color: ${x.panelBackground};
  border: 1px solid ${x.panelBorder};
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  box-shadow:
    0 5px 10px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  justify-content: center;
  pointer-events: all;
  border-radius: 14px;
  align-items: center;
`,w=o.button`
  background-color: ${({$active:e,$open:t})=>e?`rgba(45, 127, 249, 0.18)`:t?`rgba(255, 255, 255, 0.1)`:`transparent`};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({$active:e})=>e?x.accent:x.textWhite};
  border-radius: 8px;
  height: 28px;
  min-width: 28px;
  padding: 0 6px;
  transition: all 0.15s ease-in-out;
  text-transform: none;
  box-shadow: none;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;

  &:hover:not(:disabled) {
    background-color: ${({$active:e,$open:t})=>e?`rgba(45, 127, 249, 0.24)`:t?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.06)`};
  }

  &:active:not(:disabled) {
    background-color: ${({$active:e,$open:t})=>e?`rgba(45, 127, 249, 0.32)`:t?`rgba(255, 255, 255, 0.18)`:`rgba(255, 255, 255, 0.1)`};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${x.accent};
    outline-offset: 1px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  &:disabled:hover,
  &:disabled:active {
    background-color: transparent;
  }
`,T=o.div`
  background-color: ${({$pressed:e})=>e?x.buttonPressed:x.buttonBackground};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${x.textWhite};
  border-radius: 8px;
  font-size: 14px;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  height: 30px;
  width: 30px;
  transition: all 0.2s ease-in-out;
`,E=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 3px;
  margin-bottom: 3px;

  &:last-child {
    margin-bottom: 0;
  }
`,D=o.div`
  flex: none;
  box-sizing: border-box;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid ${x.panelBorder};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 9px;
  font-weight: 600;
  color: ${x.textGrey};
`;o.div`
  display: flex;
  align-items: center;
  height: 30px;
  margin-bottom: 3px;
  justify-content: flex-start;
  flex-direction: ${({$reverse:e})=>e?`row-reverse`:`row`};

  &:last-child {
    margin-bottom: 0;
  }
`,o.div`
  display: flex;
  flex-direction: ${({$reverse:e})=>e?`row-reverse`:`row`};
  height: 100%;
  justify-content: space-between;
  align-items: center;
  margin: ${({$reverse:e})=>e?`0 5px 0 0`:`0 0 0 5px`};
  gap: 3px;
`,o.button`
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  pointer-events: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  position: relative;
  margin: 0 5px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`,o.div`
  position: absolute;
  background-color: ${x.accent};
  box-shadow: 0 0 8px ${x.accentGlow};
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  pointer-events: auto;
`,o.input.attrs({type:`range`})`
  -webkit-appearance: none;
  appearance: none;
  background: ${x.gradientGreyTranslucent};
  border: none;
  height: 100%;
  width: ${S.widthLong};
  cursor: pointer;
  margin: 0;
  transition: all 0.2s ease-in-out;
  border-radius: ${({$reverse:e})=>e?S.radiusFirst:S.radiusLast};

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 8px;
    height: 30px;
    background-color: ${x.accent};
    border-radius: ${S.radiusMiddle};
  }

  &::-moz-range-thumb {
    width: 10px;
    height: 30px;
    background-color: ${x.accent};
    border-radius: ${S.radiusMiddle};
  }

  &::-ms-thumb {
    width: 8px;
    height: 24px;
    background-color: ${x.accent};
    border-radius: ${S.radiusMiddle};
  }
`,o.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$reverse:e})=>e?`flex-start`:`flex-end`};
  justify-content: center;
  margin: ${({$reverse:e})=>e?`2px -26px 0 0`:`2px 0 0 -26px`};
`,o.div`
  display: flex;
  flex-direction: ${({$reverse:e})=>e?`row-reverse`:`row`};
  align-items: center;
  justify-content: center;
`;var O={labelW:`40px`,fieldW:`52px`,gap:`4px`,rowH:`26px`,cellRadius:`8px`,inset:`rgba(0, 0, 0, 0.25)`,accentSoft:`rgba(45, 127, 249, 0.45)`,accentTint:`rgba(45, 127, 249, 0.18)`},k=o.span`
  flex: none;
  width: ${O.labelW};
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  color: ${x.textGrey};
`,te=o.div`
  position: fixed;
  padding: 5px;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  color: ${x.textWhite};
  pointer-events: all;
  background-color: ${x.panelBackground};
  border: 1px solid ${x.panelBorder};
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  border-radius: 12px;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,A=o.hr`
  width: ${({$horizontal:e=!0})=>e?`unset`:`1px`};
  height: ${({$horizontal:e=!0})=>e?`1px`:`unset`};
  background-color: ${x.panelBorder};
  margin: 5px 3px;
  border: none;
`,j=o.button`
  background-color: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({$isRed:e})=>e?x.dangerRed:x.textWhite};
  font-size: 12px;
  padding: 3px;
  text-transform: none;
  box-shadow: none;

  &:hover {
    color: ${({$isRed:e})=>e?x.dangerRedPressed:`#ffffff`};
  }

  &:active {
    color: ${({$isRed:e})=>e?x.dangerRedPressed:`#ffffff`};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${x.accent};
    outline-offset: 1px;
  }
`,ne=o.div`
  display: flex;
  flex-direction: row;
  gap: ${O.gap};
  height: ${O.rowH};
`,M=o.input.attrs({type:`text`})`
  width: ${O.fieldW};
  outline: none;
  background: ${O.inset};
  border: 1px solid ${x.panelBorder};
  border-radius: ${O.cellRadius};
  height: ${O.rowH};
  color: ${x.textWhite};
  padding: 0 10px 0 5px;
  box-sizing: border-box;
  font-size: 10px;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;

  &:focus-visible {
    outline: 2px solid ${x.accent};
    outline-offset: 1px;
  }

  &:read-only {
    background: ${O.inset};
    cursor: default;
  }

  &:invalid {
    background-color: ${x.dangerRed};
  }
`,N=o.span`
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: ${x.textGrey};
  font-size: 10px;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
`,P=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function F(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:P(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var I=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},L=e=>{let t=I(e);return t.charAt(0).toUpperCase()+t.slice(1)},R=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},z={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function B(e){return e!=null}function V(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??z.width,a=e.size??e.height??z.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?R(...c):R(`lucide`,...s,...c),u=t.strokeWidth??z[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??z.width)/Number(t.size??t.width??z.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(z).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&B(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&B(t.width)&&{[r(`width`)]:t.width},...`height`in t&&B(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function H(e,t={}){return V(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var re=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},U=e(r(),1),ie=U.createContext({}),ae=()=>U.useContext(ie),oe=U.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:v=``}=ae()??{},y=re(d),[b,x,S=[]]=H(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:R(v,s),hasA11yProp:y,attributes:d});return U.createElement(b,{ref:f,...x},[...S.map(([e,t])=>U.createElement(e,t)),...Array.isArray(c)?c:[c]])});function W(e,t=[],n=[]){let r=typeof e==`string`?F(e,t,n):e,i=U.forwardRef(({className:e,...t},n)=>U.createElement(oe,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=L(r.name)),i}var se={name:`armchair`,size:24,node:[[`path`,{d:`M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3`,key:`irtipd`}],[`path`,{d:`M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z`,key:`1qyhux`}],[`path`,{d:`M5 18v2`,key:`ppbyun`}],[`path`,{d:`M19 18v2`,key:`gy7782`}]]};se.node;var ce=W(se),le={name:`arrow-big-up`,size:24,node:[[`path`,{d:`M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z`,key:`106j91`}]]};le.node;var ue=W(le),G={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]};G.node;var de=W(G),et={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};et.node;var tt=W(et),K={name:`arrow-right-to-line`,size:24,node:[[`path`,{d:`M17 12H3`,key:`8awo09`}],[`path`,{d:`m11 18 6-6-6-6`,key:`8c2y43`}],[`path`,{d:`M21 5v14`,key:`nzette`}]]};K.node;var nt=W(K),rt={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};rt.node;var it=W(rt),at={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]};at.node;var ot=W(at),st={name:`atom`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`path`,{d:`M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5`,key:`csjd9w`}],[`path`,{d:`M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5`,key:`48s74k`}]]};st.node;var ct=W(st),lt={name:`ban`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M4.929 4.929 19.07 19.071`,key:`196cmz`}]]};lt.node;var ut=W(lt),dt={name:`box`,size:24,node:[[`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`,key:`hh9hay`}],[`path`,{d:`m3.3 7 8.7 5 8.7-5`,key:`g66t2b`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}]]};dt.node;var en=W(dt),tn={name:`bug`,size:24,node:[[`path`,{d:`M12 20v-9`,key:`1qisl0`}],[`path`,{d:`M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z`,key:`uouzyp`}],[`path`,{d:`M14.12 3.88 16 2`,key:`qol33r`}],[`path`,{d:`M21 21a4 4 0 0 0-3.81-4`,key:`1b0z45`}],[`path`,{d:`M21 5a4 4 0 0 1-3.55 3.97`,key:`5cxbf6`}],[`path`,{d:`M22 13h-4`,key:`1jl80f`}],[`path`,{d:`M3 21a4 4 0 0 1 3.81-4`,key:`1fjd4g`}],[`path`,{d:`M3 5a4 4 0 0 0 3.55 3.97`,key:`1d7oge`}],[`path`,{d:`M6 13H2`,key:`82j7cp`}],[`path`,{d:`m8 2 1.88 1.88`,key:`fmnt4t`}],[`path`,{d:`M9 7.13V6a3 3 0 1 1 6 0v1.13`,key:`1vgav8`}]]};tn.node;var nn=W(tn),rn={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};rn.node;var an=W(rn),on={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};on.node;var sn=W(on),cn={name:`circle-dot`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]};cn.node;var ln=W(cn),un={name:`circle-play`,size:24,node:[[`path`,{d:`M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z`,key:`kmsa83`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`play-circle`]};un.node;var dn=W(un),er={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]};er.node;var tr=W(er),nr={name:`corner-down-left`,size:24,node:[[`path`,{d:`M20 4v7a4 4 0 0 1-4 4H4`,key:`6o5b7l`}],[`path`,{d:`m9 10-5 5 5 5`,key:`1kshq7`}]]};nr.node;var rr=W(nr),ir={name:`delete`,size:24,node:[[`path`,{d:`M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z`,key:`1yo7s0`}],[`path`,{d:`m12 9 6 6`,key:`anjzzh`}],[`path`,{d:`m18 9-6 6`,key:`1fp51s`}]]};ir.node;var ar=W(ir),or={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};or.node;var sr=W(or),cr={name:`gamepad-2`,size:24,node:[[`line`,{x1:`6`,x2:`10`,y1:`11`,y2:`11`,key:`1gktln`}],[`line`,{x1:`8`,x2:`8`,y1:`9`,y2:`13`,key:`qnk9ow`}],[`line`,{x1:`15`,x2:`15.01`,y1:`12`,y2:`12`,key:`krot7o`}],[`line`,{x1:`18`,x2:`18.01`,y1:`10`,y2:`10`,key:`1lcuu1`}],[`path`,{d:`M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5`,key:`lku51s`}]]};cr.node;var lr=W(cr),ur={name:`glasses`,size:24,node:[[`circle`,{cx:`6`,cy:`15`,r:`4`,key:`vux9w4`}],[`circle`,{cx:`18`,cy:`15`,r:`4`,key:`18o8ve`}],[`path`,{d:`M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2`,key:`1ag4bs`}],[`path`,{d:`M2.5 13 5 7c.7-1.3 1.4-2 3-2`,key:`1hm1gs`}],[`path`,{d:`M21.5 13 19 7c-.7-1.3-1.5-2-3-2`,key:`1r31ai`}]]};ur.node;var dr=W(ur),ei={name:`hand`,size:24,node:[[`path`,{d:`M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2`,key:`9oxfbm`}],[`path`,{d:`M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2`,key:`xd57qx`}],[`path`,{d:`M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8`,key:`1ej2ej`}],[`path`,{d:`M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`,key:`1s1gnw`}]]};ei.node;var ti=W(ei),ni={name:`keyboard`,size:24,node:[[`path`,{d:`M10 8h.01`,key:`1r9ogq`}],[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M14 8h.01`,key:`1primd`}],[`path`,{d:`M16 12h.01`,key:`1l6xoz`}],[`path`,{d:`M18 8h.01`,key:`emo2bl`}],[`path`,{d:`M6 8h.01`,key:`x9i8wu`}],[`path`,{d:`M7 16h10`,key:`wp8him`}],[`path`,{d:`M8 12h.01`,key:`czm47f`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`,key:`18n3k1`}]]};ni.node;var ri=W(ni),ii={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};ii.node;var ai=W(ii),oi={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]};oi.node;var si=W(oi),ci={name:`mouse-left`,size:24,node:[[`path`,{d:`M12 7.318V10`,key:`17s7lh`}],[`path`,{d:`M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7`,key:`imk5ea`}],[`circle`,{cx:`7`,cy:`4`,r:`2`,key:`ra7k3`}]]};ci.node;var li=W(ci),ui={name:`mouse-right`,size:24,node:[[`path`,{d:`M12 7.318V10`,key:`17s7lh`}],[`path`,{d:`M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7`,key:`2es5nn`}],[`circle`,{cx:`17`,cy:`4`,r:`2`,key:`y5j2s2`}]]};ui.node;var di=W(ui),ea={name:`mouse`,size:24,node:[[`rect`,{x:`5`,y:`2`,width:`14`,height:`20`,rx:`7`,key:`11ol66`}],[`path`,{d:`M12 6v4`,key:`16clxf`}]]};ea.node;var ta=W(ea),na={name:`pin`,size:24,node:[[`path`,{d:`M12 17v5`,key:`bb1du9`}],[`path`,{d:`M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z`,key:`1nkz8b`}]]};na.node;var ra=W(na),ia={name:`plug`,size:24,node:[[`path`,{d:`M12 22v-5`,key:`1ega77`}],[`path`,{d:`M15 8V2`,key:`18g5xt`}],[`path`,{d:`M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z`,key:`1xoxul`}],[`path`,{d:`M9 8V2`,key:`14iosj`}]]};ia.node;var aa=W(ia),oa={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};oa.node;var sa=W(oa),ca={name:`save`,size:24,node:[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]]};ca.node;var la=W(ca),ua={name:`scan-eye`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`path`,{d:`M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0`,key:`11ak4c`}]]};ua.node;var da=W(ua),eo={name:`scan`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}]]};eo.node;var to=W(eo),no={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};no.node;var ro=W(no),io={name:`shapes`,size:24,node:[[`path`,{d:`M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z`,key:`1bo67w`}],[`rect`,{x:`3`,y:`14`,width:`7`,height:`7`,rx:`1`,key:`1bkyp8`}],[`circle`,{cx:`17.5`,cy:`17.5`,r:`3.5`,key:`w3z12y`}]]};io.node;var ao=W(io),oo={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`,key:`ftymec`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`,key:`158x01`}]]};oo.node;var so=W(oo),co={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};co.node;var lo={"rotate-ccw":sa,"circle-play":dn,"gamepad-2":lr,hand:ti,eye:sr,keyboard:ri,armchair:ce,layers:ai,box:en,shapes:ao,save:la,scan:to,"scan-eye":da,"log-out":si,atom:ct,bug:nn,x:W(co),settings:ro,"circle-x":tr,plug:aa,glasses:dr,video:so,pin:ra,"circle-dot":ln,"chevron-left":an,"chevron-right":sn,ban:ut,mouse:ta,"mouse-left":li,"mouse-right":di,"corner-down-left":rr,"arrow-big-up":ue,"arrow-up":ot,"arrow-down":de,"arrow-left":tt,"arrow-right":it,"arrow-right-to-line":nt,delete:ar},uo=({size:e,color:t,style:n})=>b.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:e,height:e,viewBox:`0 0 14 14`,fill:`none`,style:n,children:[b.jsx(`path`,{fill:t,d:`M10.5 8.367a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z`}),b.jsx(`path`,{fill:t,fillRule:`evenodd`,d:`M0 5.8A2.8 2.8 0 0 1 2.8 3h8.4A2.8 2.8 0 0 1 14 5.8v2.8a2.8 2.8 0 0 1-2.8 2.8H9.526c-.619 0-1.184-.35-1.46-.903l-.108-.214a.933.933 0 0 0-.835-.516h-.246c-.354 0-.677.2-.835.516l-.107.214a1.633 1.633 0 0 1-1.461.903H2.8A2.8 2.8 0 0 1 0 8.6V5.8Zm4.9 1.167a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Zm8.367-.768a.268.268 0 0 0 .076-.292 2.942 2.942 0 0 0-.187-.407l-.055-.096a3.012 3.012 0 0 0-.262-.37.27.27 0 0 0-.29-.08l-.66.21a2.279 2.279 0 0 0-.522-.302l-.148-.676a.268.268 0 0 0-.215-.211 3.062 3.062 0 0 0-1.008.001.268.268 0 0 0-.215.21l-.148.677a2.28 2.28 0 0 0-.522.301l-.66-.21a.268.268 0 0 0-.29.081c-.096.116-.184.24-.262.37l-.056.096c-.072.13-.135.265-.187.406a.268.268 0 0 0 .076.292l.513.467a2.293 2.293 0 0 0 0 .603l-.513.467a.268.268 0 0 0-.076.291c.052.141.115.276.187.407l.056.096c.078.13.166.253.262.37a.27.27 0 0 0 .29.08l.66-.211c.158.122.333.224.52.3l.149.677a.268.268 0 0 0 .215.211 3.06 3.06 0 0 0 1.007 0 .268.268 0 0 0 .216-.21l.148-.677a2.28 2.28 0 0 0 .521-.301l.66.21c.105.033.22.004.29-.08.097-.117.184-.24.263-.37l.055-.097c.073-.13.135-.265.188-.406a.268.268 0 0 0-.076-.292l-.513-.466a2.299 2.299 0 0 0 0-.602l.513-.467Z`})]}),q=({name:e,size:t=16,color:n=`currentColor`,strokeWidth:r=2,style:i})=>{if(e===`iwer`)return b.jsx(uo,{size:t,color:n,style:i});let a=lo[e];return a?b.jsx(a,{size:t,color:n,strokeWidth:r,style:i}):null},J={KeyA:`A`,KeyB:`B`,KeyC:`C`,KeyD:`D`,KeyE:`E`,KeyF:`F`,KeyG:`G`,KeyH:`H`,KeyI:`I`,KeyJ:`J`,KeyK:`K`,KeyL:`L`,KeyM:`M`,KeyN:`N`,KeyO:`O`,KeyP:`P`,KeyQ:`Q`,KeyR:`R`,KeyS:`S`,KeyT:`T`,KeyU:`U`,KeyV:`V`,KeyW:`W`,KeyX:`X`,KeyY:`Y`,KeyZ:`Z`,Digit0:`0`,Digit1:`1`,Digit2:`2`,Digit3:`3`,Digit4:`4`,Digit5:`5`,Digit6:`6`,Digit7:`7`,Digit8:`8`,Digit9:`9`,Tab:b.jsx(q,{name:`arrow-right-to-line`,size:15}),Backspace:b.jsx(q,{name:`delete`,size:15}),Enter:b.jsx(q,{name:`corner-down-left`,size:15}),ShiftLeft:b.jsx(q,{name:`arrow-big-up`,size:15}),ShiftRight:b.jsx(q,{name:`arrow-big-up`,size:15}),Space:` `,ArrowUp:b.jsx(q,{name:`arrow-up`,size:15}),ArrowDown:b.jsx(q,{name:`arrow-down`,size:15}),ArrowLeft:b.jsx(q,{name:`arrow-left`,size:15}),ArrowRight:b.jsx(q,{name:`arrow-right`,size:15}),Semicolon:`;`,Equal:`=`,Comma:`,`,Minus:`-`,Period:`.`,Slash:`/`,Backquote:"`",BracketLeft:`[`,Backslash:`\\`,BracketRight:`]`,Quote:`'`,MouseLeft:b.jsx(q,{name:`mouse-left`,size:15}),MouseRight:b.jsx(q,{name:`mouse-right`,size:15})},es=`iwer-prefs`;function Y(e){if(typeof window>`u`||!e)return;let t=window.location.origin===`null`?`*`:window.location.origin;window.postMessage({channel:es,scope:`origin`,patch:e},t)}var ts=null,ns={thumbstick:`Press`,trigger:`Trig`,squeeze:`Grip`,"x-button":`X`,"y-button":`Y`,"a-button":`A`,"b-button":`B`,thumbrest:`Rest`,pose:`Pose`,pinch:`Pinch`},rs=e=>ns[e]??e,is={"thumbstick-up":`arrow-up`,"thumbstick-down":`arrow-down`,"thumbstick-left":`arrow-left`,"thumbstick-right":`arrow-right`},as=[`thumbstick-up`,`thumbstick-down`,`thumbstick-left`,`thumbstick-right`,`thumbstick`],os=[`trigger`,`squeeze`,`a-button`,`b-button`,`x-button`,`y-button`,`thumbrest`,`pose`,`pinch`],ss={left:{"thumbstick-up":`KeyW`,"thumbstick-down":`KeyS`,"thumbstick-left":`KeyA`,"thumbstick-right":`KeyD`,thumbstick:`KeyR`,"x-button":`KeyX`,"y-button":`KeyZ`,trigger:`KeyQ`,squeeze:`KeyE`,pinch:`MouseLeft`,pose:`KeyF`},right:{"thumbstick-up":`ArrowUp`,"thumbstick-down":`ArrowDown`,"thumbstick-left":`ArrowLeft`,"thumbstick-right":`ArrowRight`,thumbstick:`Slash`,"a-button":`Enter`,"b-button":`ShiftRight`,trigger:`MouseLeft`,squeeze:`MouseRight`,pinch:`MouseRight`,pose:`Backslash`}},cs=a(e=>({keyMap:ss,bindKey:(t,n,r=`Unmapped`)=>{Y({keymap:{[t]:{[n]:r}}}),e(e=>({keyMap:{...e.keyMap,[t]:{...e.keyMap[t],[n]:r}}}))},resetKeyMap:t=>{let n={...ss[t]};Y({keymap:{[t]:n}}),e(e=>({keyMap:{...e.keyMap,[t]:n}}))}})),ls=o.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  background-color: ${O.inset};
  border-radius: ${O.cellRadius};
  margin-bottom: ${O.gap};
  color: ${x.textTertiary};
  font-size: 10px;
  line-height: 1.3;
`,us=o.div`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${x.textTertiary};
  margin: 4px 0 1px;
`,ds=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${O.gap};
  height: ${O.rowH};
  margin-bottom: ${O.gap};
`,ec=o.div`
  flex: none;
  width: ${O.labelW};
  height: ${O.rowH};
  display: flex;
  align-items: center;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  color: ${x.textGrey};
`,tc=o.button`
  flex: 1 1 auto;
  height: ${O.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: ${O.cellRadius};
  border: 1px solid
    ${({$listening:e})=>e?x.accent:x.panelBorder};
  background-color: ${({$listening:e})=>e?O.accentTint:x.buttonBackground};
  color: ${({$listening:e})=>e?x.accent:x.textWhite};
  cursor: pointer;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  transition: all 0.12s ease;

  &:hover {
    background-color: ${({$listening:e})=>e?O.accentTint:x.buttonPressed};
  }
  &:focus {
    outline: none;
  }
`,nc=o.button`
  flex: none;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  background-color: transparent;
  color: ${x.textGrey};
  cursor: pointer;
  transition: all 0.12s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
    color: ${x.textWhite};
  }
  &:focus {
    outline: none;
  }
`,rc=o.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: ${O.rowH};
  border: none;
  border-radius: ${O.cellRadius};
  background-color: transparent;
  color: ${x.textGrey};
  cursor: pointer;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  font-size: 12px;
  transition: all 0.12s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
    color: ${x.textWhite};
  }
  &:focus {
    outline: none;
  }
`,ic=({handedness:e,actions:t})=>{let{keyMap:n,bindKey:r,resetKeyMap:i}=cs(),[a,o]=U.useState(null);U.useEffect(()=>{if(!a)return;let t=t=>{J[t.code]&&(r(e,a,t.code),o(null))},n=t=>{let n=t.button===0?`MouseLeft`:t.button===2?`MouseRight`:null;n&&J[n]&&(r(e,a,n),o(null))},i=e=>e.preventDefault();return window.addEventListener(`keydown`,t),window.addEventListener(`mousedown`,n),window.addEventListener(`contextmenu`,i),()=>{window.removeEventListener(`keydown`,t),window.removeEventListener(`mousedown`,n),window.removeEventListener(`contextmenu`,i)}},[a,e,r]);let s=n[e]??{},c=Object.keys(s).filter(e=>t.includes(e)),l=as.filter(e=>c.includes(e)),u=c.filter(e=>!e.startsWith(`thumbstick`)).sort((e,t)=>os.indexOf(e)-os.indexOf(t)),d=t=>{let n=J[s[t]];return b.jsxs(ds,{children:[b.jsx(ec,{children:is[t]?b.jsx(q,{name:is[t],size:14}):rs(t)}),b.jsx(tc,{type:`button`,$listening:a===t,onClick:()=>o(a===t?null:t),onContextMenu:e=>e.preventDefault(),title:`Click, then press a key or mouse button`,children:a===t?`press a key…`:n??`—`}),b.jsx(nc,{type:`button`,onClick:()=>r(e,t),onContextMenu:e=>e.preventDefault(),title:`Clear binding`,children:b.jsx(q,{name:`ban`,size:12})})]},t)};return b.jsxs(b.Fragment,{children:[b.jsx(A,{}),b.jsxs(ls,{children:[b.jsx(q,{name:`keyboard`,size:12}),`Click a binding, then press a key or mouse button`]}),l.length>0&&b.jsx(us,{children:`Thumbstick`}),l.map(d),u.length>0&&l.length>0&&b.jsx(us,{children:`Buttons`}),u.map(d),b.jsx(A,{}),b.jsxs(rc,{type:`button`,onClick:()=>i(e),children:[b.jsx(q,{name:`rotate-ccw`,size:12}),`Reset to defaults`]})]})},X=16,ac=o.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 0;
  margin-bottom: ${O.gap};
`,oc=o.div`
  position: relative;
  flex: none;
  width: ${O.fieldW};
  height: ${O.fieldW};
  border-radius: 50%;
  background-color: ${O.inset};
  box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
`,sc=o.div`
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: ${x.accent};
  box-shadow: 0 0 8px ${x.accentGlow};
  cursor: grab;
  pointer-events: auto;
`,cc=o.div`
  display: flex;
  flex-direction: column;
  gap: ${O.gap};
  flex: 1 1 auto;
  /* Joystick occupies column 1 (= label-width's first field). Offset the X/Y
     stack by one grid gap so the fields land exactly in columns 2 and 3,
     lining up with the Position/Rotation fields above. */
  margin-left: ${O.gap};
`,lc=o.div`
  display: flex;
  gap: ${O.gap};
  align-items: center;
`,uc=o.div`
  position: relative;
  display: inline-block;
  height: ${O.rowH};
`,dc=o.div`
  flex: 1 1 auto;
  height: ${O.rowH};
  border-radius: ${O.cellRadius};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  font-size: 11px;
  color: ${x.textWhite};
  background-color: ${({$active:e})=>e?O.accentTint:O.inset};
  transition: background-color 0.12s ease;
`,el=o.button`
  flex: none;
  width: 22px;
  height: ${O.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${({$active:e})=>e?O.accentTint:`transparent`};
  color: ${({$active:e})=>e?x.accent:x.textGrey};

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
  }
  &:focus {
    outline: none;
  }
`,tl=o.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: ${O.gap};
  margin-left: ${O.gap};
`,nl=({xrController:e,pointerLocked:t,buttonId:n,mappedKeyUp:r,mappedKeyDown:i,mappedKeyLeft:a,mappedKeyRight:o,mappedKeyPressed:s})=>{let c=U.useRef(null),l=U.useRef({x:0,y:0}),u=U.useRef(!1),[d,f]=U.useState({x:0,y:0}),[p,m]=U.useState(!1),[h,g]=U.useState(!1),_=U.useRef(!1);_.current=h;let[v,y]=U.useState(!1),[x,S]=U.useState({up:!1,down:!1,left:!1,right:!1,pressed:!1}),C=U.useRef(x);return C.current=x,U.useEffect(()=>{let t=t=>{if(!u.current||!c.current)return;let r=t.clientX-l.current.x,i=t.clientY-l.current.y,a=Math.sqrt(r*r+i*i),o=r,s=i;if(a>X){let e=Math.atan2(i,r);o=Math.cos(e)*X,s=Math.sin(e)*X}c.current.style.transform=`translate(${o}px, ${s}px)`;let d=o/X,p=s/X;e.updateAxes(n,d,p),f({x:d,y:p})},r=()=>{u.current&&(u.current=!1,c.current&&(c.current.style.transform=`translate(0, 0)`),e.updateAxes(n,0,0),f({x:0,y:0}))};return document.addEventListener(`mousemove`,t),document.addEventListener(`mouseup`,r),()=>{document.removeEventListener(`mousemove`,t),document.removeEventListener(`mouseup`,r)}},[n,e]),U.useEffect(()=>{let t=()=>{p&&!_.current&&(m(!1),e.updateButtonValue(n,0))};return window.addEventListener(`mouseup`,t),()=>window.removeEventListener(`mouseup`,t)},[p,n,e]),U.useEffect(()=>{if(!t)return;let c=t=>{let r=+!!t.right-!!t.left,i=+!!t.down-!!t.up,a=Math.sqrt(r*r+i*i);a===0?e.updateAxes(n,0,0):e.updateAxes(n,r/a,i/a)},l=(t,l)=>{if(!t)return;let u={...C.current},d=!1;t===r&&(u.up=l,d=!0),t===i&&(u.down=l,d=!0),t===a&&(u.left=l,d=!0),t===o&&(u.right=l,d=!0),t===s&&(u.pressed=l,d=!0,e.updateButtonValue(n,+!!l)),d&&(S(u),c(u))},u=e=>e.button===0?`MouseLeft`:e.button===2?`MouseRight`:null,d=e=>l(e.code,!0),f=e=>l(e.code,!1),p=e=>l(u(e),!0),m=e=>l(u(e),!1);return window.addEventListener(`keydown`,d),window.addEventListener(`keyup`,f),window.addEventListener(`mousedown`,p),window.addEventListener(`mouseup`,m),()=>{window.removeEventListener(`keydown`,d),window.removeEventListener(`keyup`,f),window.removeEventListener(`mousedown`,p),window.removeEventListener(`mouseup`,m)}},[t,r,i,a,o,s,n,e]),t?b.jsxs(b.Fragment,{children:[b.jsxs(E,{children:[b.jsx(D,{children:`Stick`}),b.jsx(T,{$pressed:x.up,children:J[r]}),b.jsx(T,{$pressed:x.pressed,children:J[s]})]}),b.jsxs(E,{children:[b.jsx(T,{$pressed:x.left,children:J[a]}),b.jsx(T,{$pressed:x.down,children:J[i]}),b.jsx(T,{$pressed:x.right,children:J[o]})]})]}):b.jsxs(ac,{children:[b.jsx(k,{children:`Stick`}),b.jsx(oc,{children:b.jsx(sc,{ref:c,onMouseDown:e=>{let t=c.current;if(!t)return;let n=t.getBoundingClientRect();l.current={x:n.left+n.width/2,y:n.top+n.height/2},u.current=!0,e.preventDefault()}})}),b.jsxs(cc,{children:[b.jsxs(lc,{children:[b.jsxs(uc,{children:[b.jsx(M,{readOnly:!0,value:d.x.toFixed(2)}),b.jsx(N,{children:`X`})]}),b.jsxs(uc,{children:[b.jsx(M,{readOnly:!0,value:d.y.toFixed(2)}),b.jsx(N,{children:`Y`})]})]}),b.jsxs(lc,{style:{gap:0},children:[b.jsx(dc,{$active:p||h,onMouseDown:()=>{h||(m(!0),e.updateButtonValue(n,1))},children:`click`}),b.jsxs(tl,{children:[b.jsx(el,{$active:h,onClick:()=>{let t=!h;g(t),m(t),e.updateButtonValue(n,+!!t)},type:`button`,title:`Hold (latch)`,children:b.jsx(q,{name:`pin`,size:12})}),b.jsx(el,{$active:v,onClick:()=>{let t=!v;y(t),e.updateButtonTouch(n,t)},type:`button`,title:`Toggle touch state`,children:b.jsx(q,{name:`circle-dot`,size:12})})]})]})]})]})},rl=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  height: ${O.rowH};
  margin-bottom: ${O.gap};

  &:last-child {
    margin-bottom: 0;
  }
`,il=o.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: ${O.gap};
  margin-left: ${O.gap};
`,al=o.div`
  position: relative;
  flex: 1 1 auto;
  height: ${O.rowH};
  border-radius: ${O.cellRadius};
  cursor: pointer;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  user-select: none;
  background-color: ${({$active:e})=>e?O.accentTint:O.inset};
  transition: background-color 0.12s ease;
`,ol=o.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: ${O.accentSoft};
  pointer-events: none;
`,sl=o.span`
  position: relative;
  z-index: 1;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 11px;
  color: ${x.textWhite};
  pointer-events: none;
`,cl=o.button`
  flex: none;
  width: 22px;
  height: ${O.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${({$active:e})=>e?O.accentTint:`transparent`};
  color: ${({$active:e})=>e?x.accent:x.textGrey};
  transition: all 0.12s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
  }
  &:focus {
    outline: none;
  }
`,ll=({label:e,analog:t,supportsTouch:n,mappedKey:r,pointerLocked:i,onValue:a,onTouch:o})=>{let[s,c]=U.useState(0),[l,u]=U.useState(!1),[d,f]=U.useState(!1),[p,m]=U.useState(!1),h=U.useRef(null),g=U.useRef(!1),_=U.useRef(!1);_.current=l;let v=e=>{let t=Math.min(1,Math.max(0,e));c(t),a(t)};U.useEffect(()=>{if(!i)return;let e=e=>{a(+!!e),m(e)},t=e=>r===`MouseLeft`&&e.button===0||r===`MouseRight`&&e.button===2,n=t=>{t.code===r&&e(!0)},o=t=>{t.code===r&&e(!1)},s=n=>{t(n)&&e(!0)},c=n=>{t(n)&&e(!1)};return window.addEventListener(`keydown`,n),window.addEventListener(`keyup`,o),window.addEventListener(`mousedown`,s),window.addEventListener(`mouseup`,c),()=>{window.removeEventListener(`keydown`,n),window.removeEventListener(`keyup`,o),window.removeEventListener(`mousedown`,s),window.removeEventListener(`mouseup`,c)}},[r,i,a]),U.useEffect(()=>{let e=e=>{if(!g.current||!t||!h.current)return;let n=h.current.getBoundingClientRect();v((e.clientX-n.left)/n.width)},n=()=>{g.current&&(g.current=!1,_.current||v(0))};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,n),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,n)}},[t]);let y=()=>{l||(g.current=!0,v(1))},x=()=>{let e=!l;u(e),v(e?s>0?s:1:0)},S=()=>{let e=!d;f(e),o?.(e)};if(i)return b.jsxs(E,{children:[b.jsx(D,{children:e}),b.jsx(T,{$pressed:p,children:J[r]})]});let C=t?s.toFixed(2):l?`hold`:`press`;return b.jsxs(rl,{children:[b.jsx(k,{children:e}),b.jsxs(al,{ref:h,$active:!t&&s>0,onMouseDown:y,title:`Click to press; drag to set value`,children:[t&&b.jsx(ol,{style:{width:`${s*100}%`}}),b.jsx(sl,{children:C})]}),b.jsxs(il,{children:[b.jsx(cl,{$active:l,onClick:x,title:`Hold (latch)`,type:`button`,children:b.jsx(q,{name:`pin`,size:12})}),n&&b.jsx(cl,{$active:d,onClick:S,title:`Toggle touch state`,type:`button`,children:b.jsx(q,{name:`circle-dot`,size:12})})]})]})};function Z(e,t){let n=10**t;return Math.round(e*n)/n}var ul=o.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: ${({$mb:e})=>e??`0`};
`,dl=o.div`
  position: relative;
  display: inline-block;
  height: 26px;
`,eu=({vector:e,label:t=``,multiplier:n=1,precision:r=2,onValidInput:i=()=>{},marginBottom:a=`0`})=>{let[o,s]=U.useState({x:(e.x/n).toFixed(r),y:(e.y/n).toFixed(r),z:(e.z/n).toFixed(r)}),c=U.useRef({x:Z(e.x/n,r),y:Z(e.y/n,r),z:Z(e.z/n,r)}),l=U.useRef(null),u=U.useRef({x:0,y:0,z:0}),d=()=>{let t=u.current;t.x=Z(e.x/n,r),t.y=Z(e.y/n,r),t.z=Z(e.z/n,r);let{x:i,y:a,z:o}=c.current;(t.x!==i||t.y!==a||t.z!==o)&&(c.current={x:t.x,y:t.y,z:t.z},s({x:t.x.toFixed(r),y:t.y.toFixed(r),z:t.z.toFixed(r)})),l.current=requestAnimationFrame(d)};U.useEffect(()=>(l.current=requestAnimationFrame(d),()=>{l.current&&cancelAnimationFrame(l.current)}),[e,n,r]);let f=t=>r=>{let a=r.target.value,o=parseFloat(a);s(e=>({...e,[t]:a})),isNaN(o)||(c.current[t]=o,e[t]=o*n,i())};return b.jsxs(ul,{$mb:a,children:[b.jsx(k,{children:t}),b.jsx(ne,{children:[`x`,`y`,`z`].map(e=>b.jsxs(dl,{children:[b.jsx(M,{value:o[e],onChange:f(e),className:parseFloat(o[e])===c.current[e]?void 0:`invalid`}),b.jsx(N,{children:e.toUpperCase()})]},`${t}-${e}`))})]})},tu={thumbstick:`Stick`,trigger:`Trig`,squeeze:`Grip`,"a-button":`A`,"b-button":`B`,"x-button":`X`,"y-button":`Y`,thumbrest:`Rest`,menu:`Menu`};function nu(e){let t=new Set;for(let n of e.axes)n&&n.id&&t.add(n.id);let n=e.buttons.filter(e=>e!==null).map(e=>({id:e.id,type:e.type,hasAxes:t.has(e.id)}));return n.sort((e,t)=>e.hasAxes&&!t.hasAxes?-1:!e.hasAxes&&t.hasAxes?1:0),n}var ru=({controller:e,handle:t,handedness:n,pointerLocked:r})=>{let{keyMap:i}=cs(),[a,o]=U.useState(e.connected),[s,c]=U.useState(!1),l=nu(e.gamepadConfig),u=l.flatMap(e=>e.hasAxes?[`${e.id}-left`,`${e.id}-right`,`${e.id}-up`,`${e.id}-down`,e.id]:e.id);return U.useEffect(()=>{r&&c(!1)},[r]),b.jsxs(te,{style:n===`left`?{left:`8px`,bottom:`8px`}:{right:`8px`,bottom:`8px`},children:[!r&&b.jsxs(`div`,{style:{display:`flex`,flexDirection:`row`,justifyContent:`space-between`,alignItems:`center`},children:[b.jsxs(`div`,{style:{fontSize:`14px`,fontWeight:600,display:`flex`,flexDirection:`row`,alignItems:`center`,gap:`6px`},children:[b.jsx(q,{name:`gamepad-2`,size:15}),`Controller [`,n===`left`?`L`:`R`,`]`]}),b.jsx(`div`,{style:{display:`flex`,flexDirection:`row`,gap:`1px`},children:a?b.jsxs(b.Fragment,{children:[b.jsx(j,{title:`Click to ${s?`close`:`change`} key bindings`,onClick:()=>c(!s),children:b.jsx(q,{name:`settings`,size:14})}),b.jsx(j,{title:`Click to disconnect ${n} controller`,$isRed:!0,onClick:()=>{e.connected=!1,o(!1)},children:b.jsx(q,{name:`circle-x`,size:14})})]}):b.jsx(j,{title:`Click to reconnect ${n} controller`,onClick:()=>{e.connected=!0,o(!0)},style:{marginLeft:`5px`},children:b.jsx(q,{name:`plug`,size:14})})})]}),a&&!r&&b.jsxs(b.Fragment,{children:[!s&&b.jsxs(b.Fragment,{children:[b.jsx(A,{}),b.jsx(eu,{vector:t.position,label:`Pos`,marginBottom:O.gap}),b.jsx(eu,{vector:t.rotation,label:`Rot`})]}),b.jsx(A,{})]}),a&&(s?b.jsx(ic,{handedness:n,actions:u}):l.map(t=>{var a;let o=i[n];return t.hasAxes?b.jsx(nl,{xrController:e,pointerLocked:r,buttonId:t.id,mappedKeyUp:o[`${t.id}-up`],mappedKeyDown:o[`${t.id}-down`],mappedKeyLeft:o[`${t.id}-left`],mappedKeyRight:o[`${t.id}-right`],mappedKeyPressed:o[t.id]},t.id):b.jsx(ll,{label:(a=t.id,tu[a]?tu[a]:a.charAt(0).toUpperCase()+a.slice(1).replace(/-button$/,``)),analog:t.type===`analog`,supportsTouch:!0,mappedKey:o[t.id],pointerLocked:r,onValue:n=>e.updateButtonValue(t.id,n),onTouch:n=>e.updateButtonTouch(t.id,n)},t.id)}))]},n)},iu=[`default`,`point`,`fist`,`open`,`thumbs-up`];function au(e,t,n){let r=function(e){let t=iu.filter(t=>e.includes(t));return t.length>0?t:[...e]}(t),i=r.indexOf(e);return i===-1?n>0?r[0]:r[r.length-1]:r[(i+r.length+n)%r.length]}var ou=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  height: ${O.rowH};
  margin-bottom: ${O.gap};
`,su=o.div`
  flex: 1 1 auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${O.gap};
  height: ${O.rowH};
`,cu=o.button`
  flex: none;
  width: 22px;
  height: ${O.rowH};
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${O.inset};
  color: ${x.textGrey};

  &:hover {
    color: ${x.textWhite};
  }
  &:focus {
    outline: none;
  }
`,lu=o.div`
  flex: 1 1 auto;
  height: ${O.rowH};
  border-radius: ${O.cellRadius};
  background-color: ${O.inset};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: ${x.textWhite};
`,uu=({xrDevice:e,hand:t,pointerLocked:n,mappedKey:r})=>{let i=()=>function(e,t){return Object.keys(t).length>0?`${e}*`:e}(t.poseId,t.fingerPoses),[a,o]=U.useState(i),[s,c]=U.useState(!1);U.useEffect(()=>{let t=()=>o(i());return t(),e.onStateChange(t)},[e,t]);let l=t.inputSource.handedness,u=e=>{let n=au(t.poseId,t.poseIds,e);t.poseId=n,o(i()),Y({handPoses:{[l]:n}})};return U.useEffect(()=>{let e=e=>r===`MouseLeft`&&e.button===0||r===`MouseRight`&&e.button===2,t=e=>{e.repeat||e.code===r&&(u(1),c(!0))},i=e=>{e.code===r&&c(!1)},a=t=>{e(t)&&(u(1),c(!0))},o=t=>{e(t)&&c(!1)};return n&&(window.addEventListener(`keydown`,t),window.addEventListener(`keyup`,i),window.addEventListener(`mousedown`,a),window.addEventListener(`mouseup`,o)),()=>{window.removeEventListener(`keydown`,t),window.removeEventListener(`keyup`,i),window.removeEventListener(`mousedown`,a),window.removeEventListener(`mouseup`,o)}},[r,n,t]),n?b.jsxs(E,{children:[b.jsx(D,{children:`Pose`}),b.jsx(T,{$pressed:s,children:J[r]})]}):b.jsxs(ou,{children:[b.jsx(k,{children:`Pose`}),b.jsxs(su,{children:[b.jsx(cu,{type:`button`,onClick:()=>u(-1),title:`Previous pose`,children:b.jsx(q,{name:`chevron-left`,size:14})}),b.jsx(lu,{children:a}),b.jsx(cu,{type:`button`,onClick:()=>u(1),title:`Next pose`,children:b.jsx(q,{name:`chevron-right`,size:14})})]})]})},du=({xrDevice:e,hand:t,handle:n,handedness:r,pointerLocked:i})=>{let{keyMap:a}=cs(),[o,s]=U.useState(t.connected),[c,l]=U.useState(!1);return U.useEffect(()=>{i&&l(!1)},[i]),b.jsxs(te,{style:r===`left`?{left:`8px`,bottom:`8px`}:{right:`8px`,bottom:`8px`},children:[!i&&b.jsxs(`div`,{style:{display:`flex`,flexDirection:`row`,justifyContent:`space-between`,alignItems:`center`},children:[b.jsxs(`div`,{style:{fontSize:`14px`,fontWeight:600,display:`flex`,flexDirection:`row`,alignItems:`center`,gap:`6px`},children:[b.jsx(q,{name:`hand`,size:15}),`Hand [`,r===`left`?`L`:`R`,`]`]}),b.jsx(`div`,{style:{display:`flex`,flexDirection:`row`,gap:`1px`},children:o?b.jsxs(b.Fragment,{children:[b.jsx(j,{title:`Click to ${c?`close`:`change`} key bindings`,onClick:()=>l(!c),children:b.jsx(q,{name:`settings`,size:14})}),b.jsx(j,{title:`Click to disconnect ${r} hand`,$isRed:!0,onClick:()=>{t.connected=!1,s(!1)},children:b.jsx(q,{name:`circle-x`,size:14})})]}):b.jsx(j,{title:`Click to reconnect ${r} hand`,onClick:()=>{t.connected=!0,s(!0)},style:{marginLeft:`5px`},children:b.jsx(q,{name:`plug`,size:14})})})]}),o&&!i&&b.jsxs(b.Fragment,{children:[!c&&b.jsxs(b.Fragment,{children:[b.jsx(A,{}),b.jsx(eu,{vector:n.position,label:`Pos`,marginBottom:O.gap}),b.jsx(eu,{vector:n.rotation,label:`Rot`})]}),b.jsx(A,{})]}),o&&(c?b.jsx(ic,{handedness:r,actions:[`pose`,`pinch`]}):b.jsxs(b.Fragment,{children:[b.jsx(uu,{xrDevice:e,hand:t,pointerLocked:i,mappedKey:a[r].pose}),b.jsx(ll,{label:`Pinch`,analog:!0,supportsTouch:!1,mappedKey:a[r].pinch,pointerLocked:i,onValue:e=>t.updatePinchValue(e)})]}))]},r)},ed=a(e=>({inputMode:`controller`,setInputMode:t=>e(()=>({inputMode:t}))})),td=({xrDevice:e,inputLayer:t,pointerLocked:n})=>{let r=ed(e=>e.inputMode);return b.jsx(b.Fragment,{children:r===`controller`?Object.entries(e.controllers).map(([e,r])=>b.jsx(ru,{controller:r,handle:t.transformHandles.get(e),handedness:e,pointerLocked:n},`controller-${e}`)):Object.entries(e.hands).map(([r,i])=>b.jsx(du,{xrDevice:e,hand:i,handle:t.transformHandles.get(r),handedness:r,pointerLocked:n},`hand-${r}`))})},Q=a(e=>({mode:`off`,commitHand:`right`,setMode:t=>e({mode:t}),setCommitHand:t=>e({commitHand:t})}));function nd(e,t,n,r,i){if(n.width<=0||n.height<=0)return[0,0,-1];let a=r?n.width/2:n.width,o=e-n.left,s=(r&&o>=a?o-a:o)/a*2-1,c=1-(t-n.top)/n.height*2,l=Math.tan(i/2),u=s*(a/n.height)*l,d=c*l,f=Math.hypot(u,d,-1);return[u/f,d/f,-1/f]}var rd=o.td`
  text-align: right;
  color: ${x.textWhite};
  padding: 0 8px 0 0;
  font-weight: bold;
`,id=o.td`
  text-align: left;
  color: ${x.textGrey};
  padding: 0;
`,ad=248,od=o(te)`
  position: absolute;
  top: calc(100% + 8px);
  left: ${({$left:e})=>`${e}px`};
  width: ${ad}px;
  box-sizing: border-box;
  gap: ${S.gap};
  padding: 8px;
  overflow: visible;
  z-index: 10;
`,sd=o.div`
  min-height: 26px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px 4px;

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${x.accent};
    outline-offset: 1px;
    border-radius: ${O.cellRadius};
  }
`,cd=o.strong`
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
`,ld=o.button`
  width: 100%;
  min-height: 42px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) 16px;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: 1px solid
    ${({$selected:e})=>e?O.accentSoft:`rgba(255, 255, 255, 0.04)`};
  border-radius: ${O.cellRadius};
  background: ${({$selected:e})=>e?O.accentTint:`transparent`};
  color: ${({$selected:e,$unavailable:t})=>t?x.textGrey:e?x.accent:x.textWhite};
  cursor: ${({$unavailable:e})=>e?`default`:`pointer`};
  text-align: left;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  &:hover {
    background: ${({$selected:e,$unavailable:t})=>t?e?O.accentTint:`transparent`:e?`rgba(45, 127, 249, 0.24)`:`rgba(255, 255, 255, 0.07)`};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${x.accent};
    outline-offset: 1px;
  }
`,ud=o.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
`,dd=o.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 15px;
`,$=o.span`
  color: ${x.textGrey};
  font-size: 10px;
  font-weight: 400;
  line-height: 13px;
`,ef=o.div`
  padding: 5px 2px 3px;
  color: ${x.textGrey};
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,tf=o.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 2px;
  padding: 2px;
  border-radius: ${O.cellRadius};
  background: ${({$unavailable:e})=>e?`rgba(20, 20, 22, 0.42)`:O.inset};
`,nf=o.button`
  height: ${O.rowH};
  min-width: 0;
  padding: 0 6px;
  overflow: hidden;
  border: 1px solid
    ${({$selected:e,$unavailable:t})=>e?t?`rgba(255, 255, 255, 0.08)`:O.accentSoft:`transparent`};
  border-radius: 6px;
  background: ${({$selected:e,$unavailable:t})=>e?t?`rgba(255, 255, 255, 0.04)`:O.accentTint:`transparent`};
  color: ${({$selected:e,$unavailable:t})=>t?x.textGrey:e?x.accent:x.textGrey};
  cursor: ${({$unavailable:e})=>e?`not-allowed`:`pointer`};
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;

  &:hover {
    color: ${({$unavailable:e})=>e?x.textGrey:x.textWhite};
    background: ${({$selected:e,$unavailable:t})=>t?e?`rgba(255, 255, 255, 0.04)`:`transparent`:e?`rgba(45, 127, 249, 0.24)`:`rgba(255, 255, 255, 0.06)`};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${x.accent};
    outline-offset: 1px;
  }
`,rf=o.div`
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr);
  align-items: start;
  gap: 7px;
  padding: 7px 8px;
  border-radius: ${O.cellRadius};
  background: ${O.inset};
  color: ${x.textGrey};
  font-size: 10px;
  line-height: 14px;
`,af=o.span`
  width: 6px;
  height: 6px;
  margin-top: 4px;
  border-radius: 50%;
  background: ${({$tone:e})=>e===`active`?x.accent:e===`error`?x.dangerRed:x.textGrey};
  box-shadow: ${({$tone:e})=>e===`active`?`0 0 6px ${x.accentGlow}`:`none`};
`,of=o.div`
  display: grid;
  gap: 4px;
  padding: 2px;
`,sf=o.div`
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  align-items: center;
  gap: 7px;
  color: ${x.textGrey};
  font-size: 10px;
  line-height: 13px;

  > :first-child {
    justify-self: center;
  }
`,cf=o.span`
  min-width: 20px;
  box-sizing: border-box;
  padding: 2px 4px;
  border: 1px solid ${x.panelBorder};
  border-radius: 5px;
  color: ${x.textWhite};
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 10px;
  text-align: center;
`;function lf(e){let t=e.activeSession;return{supported:c(e.supportedFeatures),sessionActive:t!=null,negotiated:!!t?.enabledFeatures.some(e=>e===`gaze-tracking`||e===`eye-tracking`),connected:!!e.gaze?.connected}}function uf(e){let[t,n]=U.useState(()=>lf(e));return U.useEffect(()=>{let t=()=>{let t=lf(e);n(e=>e.supported===t.supported&&e.sessionActive===t.sessionActive&&e.negotiated===t.negotiated&&e.connected===t.connected?e:t)};t();let r=window.setInterval(t,500);return()=>window.clearInterval(r)},[e]),t}function df(e,t){let[n,r]=U.useState(0);return U.useLayoutEffect(()=>{if(!e)return;let n=()=>{let e=t.current,n=e?.offsetParent;if(!e||!n)return;let i=e.getBoundingClientRect(),a=n.getBoundingClientRect(),o=Math.max(8,Math.min(i.left+i.width/2-ad/2,window.innerWidth-ad-8));r(o-a.left)};return n(),window.addEventListener(`resize`,n),()=>window.removeEventListener(`resize`,n)},[e,t]),n}function ep(e,t){U.useEffect(()=>{if(!e)return;let n=window.requestAnimationFrame(()=>{var e;let n=t.current,r=n?.querySelector(`[data-autofocus="true"]`),i=n?.querySelector(`button:not([disabled]), input:not([disabled])`);(e=r??i)==null||e.focus()});return()=>window.cancelAnimationFrame(n)},[e,t])}var tp=[`meeting_room`,`living_room`,`music_room`,`office_large`,`office_small`],np=o.div`
  color: ${x.textGrey};
  font-size: 10px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 8px 10px 2px;
`,rp=a(e=>({infoPanelOpen:!1,envDropDownOpen:!1,headsetOpen:!1,inputMenuOpen:!1,gazePanelOpen:!1,setInfoPanelOpen:t=>e(()=>({infoPanelOpen:t})),setEnvDropDownOpen:t=>e(()=>({envDropDownOpen:t})),setHeadsetOpen:t=>e(()=>({headsetOpen:t})),setInputMenuOpen:t=>e(()=>({inputMenuOpen:t})),setGazePanelOpen:t=>e(()=>({gazePanelOpen:t}))})),ip=[{value:`off`,label:`Off`},{value:`cursor`,label:`Cursor`},{value:`head-locked`,label:`Head`}],ap=[{value:`left`,label:`Left`},{value:`right`,label:`Right`}],op=({xrDevice:e,inputLayer:t})=>{let[n,r]=U.useState(!!e.sem?.planesVisible),[i,a]=U.useState(!!e.sem?.boundingBoxesVisible),[o,s]=U.useState(!!e.sem?.meshesVisible),c=e.visibilityMask!==void 0,[l,u]=U.useState(e.visibilityMaskEnabled),{inputMode:d,setInputMode:f}=ed(),p=Q(e=>e.mode),m=Q(e=>e.setMode),h=Q(e=>e.commitHand),g=Q(e=>e.setCommitHand),_=uf(e),v=U.useRef(null),y=U.useRef(null),T=U.useRef(null),E=U.useRef(null),D=U.useRef(null),O=U.useRef(null),k=U.useRef(null),ne=U.useRef(null),M=U.useRef(null),{infoPanelOpen:N,setInfoPanelOpen:P,envDropDownOpen:F,setEnvDropDownOpen:I,headsetOpen:L,setHeadsetOpen:R,inputMenuOpen:z,setInputMenuOpen:B,gazePanelOpen:V,setGazePanelOpen:H}=rp(),re=df(z,y),ie=df(V,T),ae=df(L,E),oe=df(F,D);ep(z,O),ep(V,k),ep(L,ne),ep(F,M),U.useEffect(()=>{if(!(z||V||L||F))return;let e=()=>{B(!1),H(!1),R(!1),I(!1)},t=t=>{let n=v.current;n&&t.composedPath().includes(n)||e()},n=t=>{if(t.key!==`Escape`)return;let n=!!(v.current&&t.composedPath().includes(v.current)),r=z?y.current:V?T.current:L?E.current:D.current;e(),n&&r?.focus()};return document.addEventListener(`pointerdown`,t,!0),document.addEventListener(`keydown`,n),()=>{document.removeEventListener(`pointerdown`,t,!0),document.removeEventListener(`keydown`,n)}},[F,V,L,z,I,H,R,B]);let W=p===`off`?d:d===`hand`&&p===`cursor`?`gaze-hands`:null,se=p!==`off`&&_.sessionActive&&_.negotiated&&_.connected?`active`:p!==`off`&&_.sessionActive&&_.negotiated&&!_.connected?`error`:`idle`,ce=_.supported?p===`off`?`Off · the app receives no gaze input`:_.sessionActive?_.negotiated?_.connected?`Streaming to the XR session`:`Source disconnected · far rays are active`:`Session didn't request gaze-tracking`:`Ready · enter XR to publish gaze`:`No eye tracking on this profile · choose a gaze-capable device`,le=e=>{t.setGazeMode(e),m(t.currentGazeMode),Y({gazeMode:e})},ue=e=>{t.setGazeCommitHand(e),g(e),Y({gazeCommitHand:e})},G=(n,r)=>{let i=n===`controller`?`controller`:`hand`,a=n===`gaze-hands`?`cursor`:`off`;f(i),e.primaryInputMode=i,t.setGazeMode(a),m(t.currentGazeMode),Y({inputMode:i,gazeMode:a}),B(!1),r&&window.requestAnimationFrame(()=>y.current?.focus())},de=e=>{_.supported&&le(e)},et=(e,t)=>{var n;if(!_.supported)return;let r=e.key===`ArrowRight`?1:e.key===`ArrowLeft`?-1:0;if(r===0)return;e.preventDefault();let i=ip[(ip.findIndex(e=>e.value===t)+r+ip.length)%ip.length];de(i.value),(n=e.currentTarget.parentElement?.querySelectorAll(`[role="radio"]`)?.[i.value===`off`?0:i.value===`cursor`?1:2])==null||n.focus()},tt=(e,t)=>{var n;if(p===`off`||!_.supported)return;let r=e.key===`ArrowRight`?1:e.key===`ArrowLeft`?-1:0;if(r===0)return;e.preventDefault();let i=ap[(ap.findIndex(e=>e.value===t)+r+ap.length)%ap.length];ue(i.value),(n=e.currentTarget.parentElement?.querySelectorAll(`[role="radio"]`)?.[i.value===`left`?0:1])==null||n.focus()},K=e=>e?x.accent:x.textGrey,nt=t=>b.jsx(w,{style:{fontSize:`12px`,width:`100%`,justifyContent:`start`,borderRadius:`8px`,padding:`6px 10px`},onClick:n=>{var r;let i=ts;i?i(t):t===`none`?e.sem.deleteAll():(r=e.sem.loadDefaultEnvironment(t))==null||r.catch(e=>console.error(`Could not load environment ${t}`,e)),Y({environment:t}),I(!1),n.detail===0&&window.requestAnimationFrame(()=>D.current?.focus())},children:t.split(`_`).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)},t);return b.jsxs(`div`,{style:{display:`flex`,justifyContent:`center`,flexDirection:`row`,alignItems:`center`,gap:`6px`,padding:`8px`},children:[b.jsxs(`div`,{ref:v,style:{position:`relative`},children:[b.jsxs(ee,{children:[b.jsx(w,{title:`Reset device transforms`,onClick:()=>t.resetDeviceTransforms(),children:b.jsx(q,{name:`rotate-ccw`,size:16})}),b.jsx(w,{title:p===`cursor`?`Pointer lock is unavailable while cursor gaze is active`:`Play mode (lock pointer)`,disabled:p===`cursor`,onClick:()=>{t.lockPointer(),I(!1),P(!1)},children:b.jsx(q,{name:`circle-play`,size:16})}),b.jsx(w,{ref:y,title:`Select input mode`,"aria-expanded":z,"aria-controls":z?`iwer-input-mode-menu`:void 0,$open:z,onClick:()=>{B(!z),R(!1),H(!1),I(!1),P(!1)},children:b.jsx(q,{name:d===`hand`&&p===`cursor`?`eye`:d===`controller`?`gamepad-2`:`hand`,size:16})}),b.jsx(w,{ref:T,title:`Configure gaze emulation`,"aria-expanded":V,"aria-controls":V?`iwer-gaze-settings`:void 0,$active:p!==`off`,$open:V,onClick:()=>{H(!V),R(!1),B(!1),I(!1),P(!1)},children:b.jsx(q,{name:`scan-eye`,size:16,color:se===`error`?x.dangerRed:void 0})}),b.jsx(w,{ref:E,title:`Headset position`,"aria-expanded":L,"aria-controls":L?`iwer-headset-settings`:void 0,$open:L,onClick:()=>{R(!L),B(!1),H(!1),I(!1),P(!1)},children:b.jsx(q,{name:`glasses`,size:16})}),b.jsx(w,{"aria-label":`Field-of-view mask`,"aria-pressed":l,disabled:!c,title:c?(l?`Disable`:`Enable`)+` field-of-view mask`:`Field-of-view mask unavailable for this device profile`,onClick:()=>{e.visibilityMaskEnabled=!e.visibilityMaskEnabled,u(e.visibilityMaskEnabled),Y({visibilityMaskEnabled:e.visibilityMaskEnabled})},children:b.jsx(q,{name:`scan`,size:16,color:c?l?x.accent:x.textGrey:x.textTertiary})}),e.sem&&b.jsxs(b.Fragment,{children:[b.jsx(A,{$horizontal:!1}),b.jsx(w,{ref:D,title:`Select emulated environment`,"aria-expanded":F,"aria-controls":F?`iwer-environment-menu`:void 0,$open:F,onClick:()=>{I(!F),B(!1),H(!1),R(!1),P(!1)},children:b.jsx(q,{name:`armchair`,size:16})}),b.jsx(w,{title:`Toggle plane visibility`,onClick:()=>{e.sem.planesVisible=!n,r(!n)},children:b.jsx(q,{name:`layers`,size:16,color:K(n)})}),b.jsx(w,{title:`Toggle bounding-box visibility`,onClick:()=>{e.sem.boundingBoxesVisible=!i,a(!i)},children:b.jsx(q,{name:`box`,size:16,color:K(i)})}),b.jsx(w,{title:`Toggle mesh visibility`,onClick:()=>{e.sem.meshesVisible=!o,s(!o)},children:b.jsx(q,{name:`shapes`,size:16,color:K(o)})})]}),b.jsx(A,{$horizontal:!1}),b.jsx(w,{title:`Save current device pose as the default for this site`,onClick:()=>{let e=t.captureDefaultPose();t.applyDefaultPose(e),Y({defaultPose:e})},children:b.jsx(q,{name:`save`,size:16})}),b.jsx(A,{$horizontal:!1}),b.jsx(w,{title:`Exit XR session`,onClick:()=>e.activeSession?.end(),children:b.jsx(q,{name:`log-out`,size:16})})]}),z&&b.jsxs(od,{ref:O,id:`iwer-input-mode-menu`,role:`group`,"aria-label":`Input mode`,$left:re,children:[b.jsxs(sd,{children:[b.jsx(q,{name:`gamepad-2`,size:15}),b.jsx(cd,{children:`Input setup`})]}),b.jsxs(ld,{type:`button`,"aria-pressed":W===`controller`,"data-autofocus":W===`controller`,$selected:W===`controller`,onClick:e=>G(`controller`,e.detail===0),children:[b.jsx(q,{name:`gamepad-2`,size:15}),b.jsxs(ud,{children:[b.jsx(dd,{children:`Controllers`}),b.jsx($,{children:`Ray + trigger`})]}),W===`controller`?b.jsx(q,{name:`circle-dot`,size:14,color:x.accent}):b.jsx(`span`,{"aria-hidden":`true`})]}),b.jsxs(ld,{type:`button`,"aria-pressed":W===`hand`,"data-autofocus":W===`hand`,$selected:W===`hand`,onClick:e=>G(`hand`,e.detail===0),children:[b.jsx(q,{name:`hand`,size:15}),b.jsxs(ud,{children:[b.jsx(dd,{children:`Hands`}),b.jsx($,{children:`Ray, poke + grab`})]}),W===`hand`?b.jsx(q,{name:`circle-dot`,size:14,color:x.accent}):b.jsx(`span`,{"aria-hidden":`true`})]}),b.jsxs(ld,{type:`button`,"aria-pressed":W===`gaze-hands`,"data-autofocus":W===`gaze-hands`,"aria-disabled":!_.supported,"aria-describedby":_.supported?void 0:`iwer-gaze-preset-hint`,$selected:W===`gaze-hands`,$unavailable:!_.supported,title:_.supported?`Use cursor gaze with hand pinch`:`Select a gaze-capable device profile first`,onClick:e=>{_.supported&&G(`gaze-hands`,e.detail===0)},children:[b.jsx(q,{name:`eye`,size:15}),b.jsxs(ud,{children:[b.jsx(dd,{children:`Gaze + Hands`}),b.jsx($,{children:`Look, then pinch`})]}),W===`gaze-hands`?b.jsx(q,{name:`circle-dot`,size:14,color:x.accent}):b.jsx(`span`,{"aria-hidden":`true`})]}),!_.supported&&b.jsx($,{id:`iwer-gaze-preset-hint`,style:{padding:`4px`},children:`Needs an eye-tracking profile, such as Meta Quest Pro.`}),W==null&&b.jsxs($,{style:{padding:`5px 4px 2px`},children:[`Custom · `,d===`controller`?`Controllers`:`Hands`,` + `,p===`head-locked`?`head gaze`:`cursor gaze`]})]}),V&&b.jsxs(od,{ref:k,id:`iwer-gaze-settings`,role:`group`,"aria-label":`Gaze emulation settings`,$left:ie,children:[b.jsxs(sd,{children:[b.jsx(q,{name:`eye`,size:15}),b.jsx(cd,{children:`Gaze emulation`}),b.jsx(j,{title:`Close gaze settings`,onClick:e=>{var t;H(!1),e.detail===0&&((t=T.current)==null||t.focus())},children:b.jsx(q,{name:`circle-x`,size:14})})]}),b.jsxs(rf,{"aria-live":`polite`,children:[b.jsx(af,{$tone:se}),b.jsx(`span`,{children:ce})]}),b.jsx(ef,{id:`iwer-gaze-mode-label`,children:`Gaze mode`}),b.jsx(tf,{role:`radiogroup`,"aria-label":`Gaze mode`,"aria-labelledby":`iwer-gaze-mode-label`,"aria-disabled":!_.supported,$unavailable:!_.supported,children:ip.map(({value:e,label:t})=>b.jsx(nf,{type:`button`,role:`radio`,"aria-checked":p===e,"aria-disabled":!_.supported,tabIndex:p===e?0:-1,"data-autofocus":p===e,$selected:p===e,$unavailable:!_.supported,onClick:()=>de(e),onKeyDown:t=>et(t,e),children:t},e))}),b.jsx(ef,{id:`iwer-gaze-hand-label`,children:`Commit hand`}),b.jsx(tf,{role:`radiogroup`,"aria-label":`Gaze commit hand`,"aria-labelledby":`iwer-gaze-hand-label`,"aria-disabled":p===`off`||!_.supported,$unavailable:p===`off`||!_.supported,children:ap.map(({value:e,label:t})=>b.jsx(nf,{type:`button`,role:`radio`,"aria-checked":h===e,"aria-disabled":p===`off`||!_.supported,tabIndex:h===e?0:-1,$selected:h===e,$unavailable:p===`off`||!_.supported,onClick:()=>{p!==`off`&&_.supported&&ue(e)},onKeyDown:t=>tt(t,e),children:t},e))}),b.jsxs($,{style:{padding:`3px 2px 1px`},children:[d===`hand`?`Pinch`:`Trigger`,` confirms the gaze target.`]}),p===`cursor`&&_.sessionActive&&_.connected&&b.jsxs(b.Fragment,{children:[b.jsx(A,{}),b.jsx(ef,{children:`Cursor controls`}),b.jsxs(of,{children:[b.jsxs(sf,{children:[b.jsx(q,{name:`mouse-left`,size:14}),b.jsxs(`span`,{children:[`Aim + commit · drag to move`,` `,d===`hand`?`hand`:`controller`]})]}),b.jsxs(sf,{children:[b.jsx(q,{name:`mouse-right`,size:14}),b.jsx(`span`,{children:`Drag to look around`})]}),b.jsxs(sf,{children:[b.jsx(q,{name:`mouse`,size:14}),b.jsx(`span`,{children:`While held, wheel to adjust depth`})]}),b.jsxs(sf,{children:[b.jsx(cf,{children:`Space`}),b.jsx(`span`,{children:`Reset commit-hand pose`})]})]}),b.jsx($,{style:{padding:`3px 2px 1px`},children:`Play mode is unavailable while cursor gaze is on.`})]})]}),L&&b.jsxs(od,{ref:ne,id:`iwer-headset-settings`,role:`group`,"aria-label":`Headset position`,$left:ae,children:[b.jsxs(sd,{tabIndex:-1,"data-autofocus":`true`,style:{fontSize:`13px`,fontWeight:600},children:[b.jsx(q,{name:`glasses`,size:15}),e.name]}),b.jsx(A,{}),b.jsx(eu,{vector:t.combinedCameraPosition,label:`Pos`})]}),F&&b.jsxs(od,{ref:M,id:`iwer-environment-menu`,role:`group`,"aria-label":`Emulated environment`,$left:oe,children:[function(e){let t=e.sem,n=t?.environments??tp,r=n.filter(e=>(t?.environmentInfo)?.call(t,e)?.kind===`legacy-scan`),i=n.filter(e=>!r.includes(e));return!i.length||!r.length?[{label:void 0,ids:n}]:[{label:void 0,ids:i},{label:`Legacy scans`,ids:r}]}(e).map(({label:e,ids:t})=>{let n=t.map(nt);if(!e)return b.jsx(U.Fragment,{children:n},`current`);let r=`iwer-environment-group-`+e.replace(/\W+/g,`-`);return b.jsxs(`div`,{role:`group`,"aria-labelledby":r,children:[b.jsx(np,{id:r,children:e}),n]},e)}),nt(`none`)]})]}),b.jsxs(ee,{children:[b.jsx(w,{title:`About IWER`,onClick:()=>{P(!N),B(!1),H(!1),R(!1),I(!1)},children:b.jsx(q,{name:`iwer`,size:16})}),b.jsx(w,{title:`Report issues`,onClick:()=>window.open(`https://github.com/meta-quest/immersive-web-emulation-runtime/issues`,`_blank`),children:b.jsx(q,{name:`bug`,size:16})})]}),N&&b.jsxs(te,{style:{top:`50vh`,left:`50vw`,transform:`translate(-50%, -50%)`,maxWidth:`240px`,gap:`4px`,padding:`16px`},children:[b.jsx(`div`,{style:{display:`flex`,justifyContent:`end`},children:b.jsx(j,{$isRed:!0,onClick:()=>P(!1),children:b.jsx(q,{name:`circle-x`,size:14})})}),b.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:b.jsx(q,{name:`iwer`,size:72})}),b.jsxs(`p`,{style:{textAlign:`center`,padding:`0 5px`,margin:`0`},children:[b.jsx(`b`,{children:`Immersive Web Emulation Runtime`}),` (IWER) is a free, open-source WebXR developer tool created by Meta Platforms, Inc.`]}),b.jsx(`table`,{style:{width:`100%`,borderCollapse:`collapse`,display:`flex`,justifyContent:`center`,fontSize:`12px`,padding:`8px`},children:b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(rd,{children:`IWER`}),b.jsxs(id,{children:[`v`,e.version]})]}),b.jsxs(`tr`,{children:[b.jsx(rd,{children:`DevUI`}),b.jsxs(id,{children:[`v`,e.devui.version]})]}),e.sem&&b.jsxs(`tr`,{children:[b.jsx(rd,{children:`SEM`}),b.jsxs(id,{children:[`v`,e.sem.version]})]})]})}),b.jsx(C,{style:{borderRadius:S.radiusSolo},onClick:()=>window.open(`https://github.com/meta-quest/immersive-web-emulation-runtime/blob/main/LICENSE`,`_blank`),children:`MIT License`}),b.jsx(C,{style:{borderRadius:S.radiusSolo},onClick:()=>window.open(`https://github.com/meta-quest/immersive-web-emulation-runtime`,`_blank`),children:`View Source on GitHub`})]})]})},sp=2,cp=class{constructor(e){this.xrDevice=e,this.combinedCameraPosition=new v,this.isPointerLocked=!1,this.vec3=new v,this.quat=new u,this.quatB=new u,this.quatInv=new u,this.quatMouse=new u,this.euler=new p,this.keyState={ShiftLeft:!1,KeyW:!1,KeyA:!1,KeyS:!1,KeyD:!1,ArrowUp:!1,ArrowDown:!1},this.lastTime=0,this.preferredConnectedGazeMode=`head-locked`,this.gazeCommitHand=`right`,this.gazePointerId=null,this.gazeHeadsetDragActive=!1,this.gazeLastPointer={x:0,y:0},this.gazeForward=new v(0,0,-1),this.gazeDirection=new v,this.gazeQuaternion=new u,this.isInProgrammaticMode=!1,this.interactionsEnabled=!0,this.scene=new f,this.gazeMode=e.gaze?.connected?`head-locked`:`off`,this.camera=new m(50,window.innerWidth/window.innerHeight,.1,40),this.playerRig=new _,this.cameraRig=new _,this.scene.add(this.playerRig),this.playerRig.add(this.cameraRig),this.cameraRig.position.fromArray(e.position.vec3),this.cameraRig.quaternion.fromArray(e.quaternion.quat),this.cameraRig.add(this.camera),this.camera.position.x-=e.ipd/2;let t=new d(new g(.25,.27,32),new h({color:0xffffff,side:0}));t.rotateX(-Math.PI/2),this.scene.add(t),this.renderer=new l({alpha:!0}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.renderer.domElement.style.position=`fixed`,this.renderer.domElement.style.top=`50vh`,this.renderer.domElement.style.left=`50vw`,this.renderer.domElement.style.transform=`translate(-50%, -50%)`,this.transformHandles=new Map,[`left`,`right`].forEach(t=>{let n=new s;n.scale.setScalar(.1),n.position.fromArray(e.controllers[t].position.vec3),n.quaternion.fromArray(e.controllers[t].quaternion.quat),this.cameraRig.attach(n),n.userData={defaultPosition:n.position.toArray(),defaultQuaternion:n.quaternion.toArray()},n.userData.setMode=e=>{var t,r;(r=(t=n.userData).modeCleanup)==null||r.call(t),n.userData.modeCleanup=n.bind(e),n.userData.mode=e},n.userData.setMode(`translate`),n.space=`local`,this.transformHandles.set(t,n),n.addEventListener(`click`,()=>{n.userData.mode===`translate`?n.userData.setMode(`rotate`):n.userData.setMode(`translate`)})}),window.transformHandles=this.transformHandles,this.mouseMoveHandler=t=>{if(!this.isPointerLocked||this.isInProgrammaticMode)return;let n=t.movementX||t.mozMovementX||t.webkitMovementX||0,r=t.movementY||t.mozMovementY||t.webkitMovementY||0;this.playerRig.rotation.y-=n*.002,this.cameraRig.rotation.x-=r*.002,e.quaternion.copy(this.cameraRig.getWorldQuaternion(this.quatMouse))},this.cameraRig.getWorldPosition(this.combinedCameraPosition),this.headsetDefaultPosition=this.cameraRig.position.clone(),this.headsetDefaultQuaternion=this.cameraRig.quaternion.clone(),this.forwardHtmlEvents=y(this.renderer.domElement,()=>this.camera,this.scene).update,this.pointerLockChangeHandlerBound=this.pointerLockChangeHandler.bind(this),this.gazePointerDownHandlerBound=this.gazePointerDownHandler.bind(this),this.gazePointerMoveHandlerBound=this.gazePointerMoveHandler.bind(this),this.gazePointerUpHandlerBound=this.gazePointerUpHandler.bind(this),this.gazeWheelHandlerBound=this.gazeWheelHandler.bind(this),this.gazeContextMenuHandlerBound=this.gazeContextMenuHandler.bind(this),this.windowBlurHandlerBound=()=>{this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1},this.documentVisibilityHandlerBound=()=>{document.visibilityState!==`visible`&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1)},this.keyDownHandlerBound=this.keyDownHandler.bind(this),this.keyUpHandlerBound=this.keyUpHandler.bind(this),document.addEventListener(`pointerlockchange`,this.pointerLockChangeHandlerBound,!1),document.addEventListener(`mozpointerlockchange`,this.pointerLockChangeHandlerBound,!1),document.addEventListener(`webkitpointerlockchange`,this.pointerLockChangeHandlerBound,!1),document.addEventListener(`keydown`,this.keyDownHandlerBound,!1),document.addEventListener(`keyup`,this.keyUpHandlerBound,!1),this.renderer.domElement.addEventListener(`pointerdown`,this.gazePointerDownHandlerBound),this.renderer.domElement.addEventListener(`pointermove`,this.gazePointerMoveHandlerBound),this.renderer.domElement.addEventListener(`pointerup`,this.gazePointerUpHandlerBound),this.renderer.domElement.addEventListener(`pointercancel`,this.gazePointerUpHandlerBound),this.renderer.domElement.addEventListener(`wheel`,this.gazeWheelHandlerBound,{passive:!1}),this.renderer.domElement.addEventListener(`contextmenu`,this.gazeContextMenuHandlerBound),window.addEventListener(`blur`,this.windowBlurHandlerBound),document.addEventListener(`visibilitychange`,this.documentVisibilityHandlerBound)}lockPointer(){!this.isInProgrammaticMode&&this.interactionsEnabled&&this.gazeMode!==`cursor`&&(this.renderer.domElement.requestPointerLock=this.renderer.domElement.requestPointerLock||this.renderer.domElement.mozRequestPointerLock||this.renderer.domElement.webkitRequestPointerLock,this.renderer.domElement.requestPointerLock())}pointerLockChangeHandler(){this.isPointerLocked=document.pointerLockElement===this.renderer.domElement||document.mozPointerLockElement===this.renderer.domElement||document.webkitPointerLockElement===this.renderer.domElement,this.isPointerLocked?document.addEventListener(`mousemove`,this.mouseMoveHandler,!1):document.removeEventListener(`mousemove`,this.mouseMoveHandler,!1)}get currentGazeMode(){return this.gazeMode}get currentGazeCommitHand(){return this.gazeCommitHand}applyGazeModePresentation(e){var t;this.gazeMode=e,e===`cursor`&&this.isPointerLocked&&((t=document.exitPointerLock)==null||t.call(document));let n=e===`cursor`;this.renderer.domElement.style.cursor=n?`crosshair`:``,this.renderer.domElement.style.touchAction=n?`none`:``,this.setTransformHandleRoutingSuppressed(n)}setGazeMode(e){this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1;let t=this.xrDevice.gaze;t?(e!==`off`&&(this.preferredConnectedGazeMode=e),t.connected=e!==`off`,e===`head-locked`&&t.quaternion.set(0,0,0,1),this.applyGazeModePresentation(e)):this.applyGazeModePresentation(`off`)}setProgrammaticMode(e){let t=this.isInProgrammaticMode;if(this.isInProgrammaticMode=e,!t||e)return;this.syncFromDevice();let n=this.xrDevice.gaze?.connected?this.preferredConnectedGazeMode:`off`;n!==this.gazeMode&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1,this.applyGazeModePresentation(n))}setGazeCommitHand(e){e!==this.gazeCommitHand&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1,this.gazeCommitHand=e)}onSessionEnd(){this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1}setTransformHandleRoutingSuppressed(e){this.transformHandles.forEach(t=>{var n,r;e&&!t.userData.gazeSuppressed?((r=(n=t.userData).modeCleanup)==null||r.call(n),t.userData.modeCleanup=void 0,t.userData.gazeSuppressed=!0):!e&&t.userData.gazeSuppressed&&(t.userData.gazeSuppressed=!1,t.userData.setMode(t.userData.mode))})}gazeInteractionEnabled(){return this.gazeMode===`cursor`&&!!this.xrDevice.gaze?.connected&&this.xrDevice.visibilityState===`visible`&&this.interactionsEnabled&&!this.isInProgrammaticMode&&!!this.xrDevice.activeSession}updateGazeFromPointer(e,t){if(!this.gazeInteractionEnabled()||this.gazeCommitActive)return;let n=nd(e,t,this.renderer.domElement.getBoundingClientRect(),this.xrDevice.stereoEnabled,this.xrDevice.fovy);this.gazeDirection.fromArray(n),this.gazeQuaternion.setFromUnitVectors(this.gazeForward,this.gazeDirection),this.xrDevice.gaze.quaternion.copy(this.gazeQuaternion)}beginGazeCommit(){if(this.gazeCommitActive||this.gazeCommitPendingRelease)return;let e=this.xrDevice.primaryInputMode,t=this.gazeCommitHand;(e===`hand`?this.xrDevice.hands[t]:this.xrDevice.controllers[t])?.connected&&(this.writeGazeCommitValue({mode:e,handedness:t},1,!1),this.gazeCommitActive={mode:e,handedness:t})}writeGazeCommitValue(e,t,n){if(e.mode===`hand`){let r=this.xrDevice.hands[e.handedness];n?r?.setPinchValueImmediate(t):r?.updatePinchValue(t)}else{let r=this.xrDevice.controllers[e.handedness];n?r?.setButtonValueImmediate(`trigger`,t):r?.updateButtonValue(`trigger`,t)}}releaseGazeCommit(e){var t,n,r;let i=this.gazeCommitActive,a=this.gazeCommitPendingRelease?.source,o=this.gazePointerId;if(this.gazePointerId=null,o!==null&&(t=this.renderer.domElement).hasPointerCapture?.call(t,o)&&((r=(n=this.renderer.domElement).releasePointerCapture)==null||r.call(n,o)),e){let e=this.gazeCommitPendingRelease?.queuedForFrame;this.gazeCommitPendingRelease=void 0,a&&!e&&this.writeGazeCommitValue(a,0,!1),i&&i!==a&&this.writeGazeCommitValue(i,0,!0),this.gazeCommitActive=void 0}else i&&(this.gazeCommitPendingRelease={source:i,queuedForFrame:!1},this.gazeCommitActive=void 0)}schedulePendingGazeRelease(){let e=this.gazeCommitPendingRelease;e&&queueMicrotask(()=>{this.gazeCommitPendingRelease===e&&(e.queuedForFrame?this.gazeCommitPendingRelease=void 0:(this.writeGazeCommitValue(e.source,0,!1),e.queuedForFrame=!0))})}gazeCommitSourceIsActive(){let e=this.gazeCommitActive;return!e||this.xrDevice.primaryInputMode!==e.mode?!1:!!(e.mode===`hand`?this.xrDevice.hands[e.handedness]:this.xrDevice.controllers[e.handedness])?.connected}moveCommitInput(e,t){let n=this.gazeCommitActive;if(!n)return;let r=this.transformHandles.get(n.handedness);if(!r)return;let i=this.renderer.domElement.getBoundingClientRect(),a=Math.max(.25,Math.abs(r.position.z)),o=2*Math.tan(this.xrDevice.fovy/2)*a/Math.max(i.height,1);r.position.x+=e*o,r.position.y-=t*o,this.syncDeviceTransforms()}moveCommitInputDepth(e){let t=this.gazeCommitActive;if(!t)return;let n=this.transformHandles.get(t.handedness);if(!n)return;let r=this.renderer.domElement.getBoundingClientRect(),i=Math.max(.25,Math.abs(n.position.z)),a=2*Math.tan(this.xrDevice.fovy/2)*i/Math.max(r.height,1);n.position.z-=e*a*.5,this.syncDeviceTransforms()}gazePointerDownHandler(e){var t,n;this.gazePointerId===null&&this.gazeInteractionEnabled()&&(e.button===0||e.button===2)&&(e.preventDefault(),e.stopPropagation(),this.gazePointerId=e.pointerId,this.gazeLastPointer={x:e.clientX,y:e.clientY},(n=(t=this.renderer.domElement).setPointerCapture)==null||n.call(t,e.pointerId),e.button===0?(this.updateGazeFromPointer(e.clientX,e.clientY),this.beginGazeCommit()):this.gazeHeadsetDragActive=!0)}gazePointerMoveHandler(e){if(this.gazePointerId!==null&&this.gazePointerId!==e.pointerId)return;let t=e.clientX-this.gazeLastPointer.x,n=e.clientY-this.gazeLastPointer.y;this.gazeLastPointer={x:e.clientX,y:e.clientY},this.gazeInteractionEnabled()&&(this.gazeCommitActive?(e.preventDefault(),this.moveCommitInput(t,n)):this.gazeHeadsetDragActive?(e.preventDefault(),this.playerRig.rotation.y-=t*.002,this.cameraRig.rotation.x-=n*.002,this.xrDevice.quaternion.copy(this.cameraRig.getWorldQuaternion(this.quatMouse))):this.updateGazeFromPointer(e.clientX,e.clientY))}gazePointerUpHandler(e){var t,n,r;this.gazePointerId===e.pointerId&&(this.gazeCommitActive&&this.releaseGazeCommit(!1),this.gazeHeadsetDragActive=!1,this.gazePointerId=null,(t=this.renderer.domElement).hasPointerCapture?.call(t,e.pointerId)&&((r=(n=this.renderer.domElement).releasePointerCapture)==null||r.call(n,e.pointerId)))}gazeWheelHandler(e){this.gazeInteractionEnabled()&&this.gazeCommitActive&&(e.preventDefault(),e.stopPropagation(),this.moveCommitInputDepth(e.deltaY))}gazeContextMenuHandler(e){this.gazeMode===`cursor`&&e.preventDefault()}resetInputTransform(e){let t=this.transformHandles.get(e);t&&(t.position.fromArray(t.userData.defaultPosition),t.quaternion.fromArray(t.userData.defaultQuaternion),this.syncDeviceTransforms())}keyDownHandler(e){let{keyState:t}=this;if(e.code in t&&(t[e.code]=!0),!this.isInProgrammaticMode){if(this.gazeMode===`cursor`&&e.code===`Space`){if(e.composedPath().some(e=>{if(typeof e!=`object`||!e)return!1;let t=e;return t.isContentEditable===!0||typeof t.tagName==`string`&&[`A`,`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`].includes(t.tagName)}))return;e.preventDefault(),this.resetInputTransform(this.gazeCommitHand)}else t.ShiftLeft&&t.ArrowUp&&(this.cameraRig.position.y+=.05),t.ShiftLeft&&t.ArrowDown&&(this.cameraRig.position.y-=.05)}}keyUpHandler(e){let{keyState:t}=this;e.code in t&&(t[e.code]=!1)}movePlayerRig(e){let{playerRig:t,keyState:n,vec3:r}=this;r.set(+!!n.KeyD-!!n.KeyA,0,+!!n.KeyS-!!n.KeyW),r.lengthSq()>0&&n.ShiftLeft&&(r.normalize().multiplyScalar(sp*e).applyQuaternion(t.quaternion),t.position.add(r))}resetDeviceTransforms(){let{playerRig:e,cameraRig:t,transformHandles:n}=this;t.position.copy(this.headsetDefaultPosition),t.quaternion.copy(this.headsetDefaultQuaternion),e.position.set(0,0,0),e.quaternion.set(0,0,0,1),n.forEach(e=>{e.position.fromArray(e.userData.defaultPosition),e.quaternion.fromArray(e.userData.defaultQuaternion)})}captureDefaultPose(){let e=this.cameraRig.getWorldPosition(this.vec3).toArray(),t=this.cameraRig.getWorldQuaternion(this.quat).toArray(),n={},r={};return this.transformHandles.forEach((e,t)=>{let i=e.getWorldPosition(this.vec3).toArray(),a=e.getWorldQuaternion(this.quat).toArray();n[t]={position:i,quaternion:a},r[t]={position:[...i],quaternion:[...a]}}),{headset:{position:e,quaternion:t},controllers:n,hands:r}}applyDefaultPose(e){let{headset:t,controllers:n,hands:r}=e;this.headsetDefaultPosition.fromArray(t.position),this.headsetDefaultQuaternion.fromArray(t.quaternion),this.quatInv.copy(this.headsetDefaultQuaternion).invert(),this.transformHandles.forEach((e,t)=>{let i=n?.[t]??r?.[t];i&&(this.vec3.fromArray(i.position).sub(this.headsetDefaultPosition).applyQuaternion(this.quatInv),this.quat.fromArray(i.quaternion).premultiply(this.quatInv),e.userData.defaultPosition=this.vec3.toArray(),e.userData.defaultQuaternion=this.quat.toArray())}),this.resetDeviceTransforms(),this.combinedCameraPosition.copy(this.headsetDefaultPosition)}syncDeviceTransforms(){let{xrDevice:e,cameraRig:t,transformHandles:n}=this;e.position.copy(t.getWorldPosition(this.vec3)),e.quaternion.copy(t.getWorldQuaternion(this.quat)),n.forEach((t,n)=>{let r=e.primaryInputMode===`controller`?e.controllers[n]:e.hands[n];r.position.copy(t.getWorldPosition(this.vec3)),r.quaternion.copy(t.getWorldQuaternion(this.quat))})}syncFromDevice(){let{xrDevice:e,playerRig:t,cameraRig:n,transformHandles:r}=this;this.syncGazeModeFromDevice();let i=e.position,a=e.quaternion;this.combinedCameraPosition.set(i.x,i.y,i.z),this.quatB.set(a.x,a.y,a.z,a.w),this.euler.setFromQuaternion(this.quatB,`YXZ`),t.position.set(i.x,0,i.z),t.rotation.set(0,this.euler.y,0),n.position.set(0,i.y,0),this.quat.setFromEuler(this.euler.set(0,this.euler.y,0,`YXZ`)),n.quaternion.multiplyQuaternions(this.quat.invert(),this.quatB),t.updateMatrixWorld(!0),n.getWorldQuaternion(this.quatInv).invert(),r.forEach((t,r)=>{let i=e.primaryInputMode===`controller`?e.controllers[r]:e.hands[r],a=this.vec3.set(i.position.x,i.position.y,i.position.z);n.worldToLocal(a),t.position.copy(a),this.quatB.set(i.quaternion.x,i.quaternion.y,i.quaternion.z,i.quaternion.w),this.quatB.premultiply(this.quatInv),t.quaternion.copy(this.quatB)})}syncGazeModeFromDevice(){let e=this.xrDevice.gaze?.connected?`head-locked`:`off`;e!==this.gazeMode&&(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1,this.applyGazeModePresentation(e))}setInteractionsEnabled(e){this.interactionsEnabled=e,e||(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1),!e&&this.isPointerLocked&&document.exitPointerLock()}renderScene(e){!this.gazeCommitActive||this.gazeInteractionEnabled()&&this.gazeCommitSourceIsActive()||(this.releaseGazeCommit(!0),this.gazeHeadsetDragActive=!1),this.schedulePendingGazeRelease();let t=this.xrDevice.fovy/Math.PI*180,n=!1;this.camera.fov!==t&&(this.camera.fov=t,n=!0);let r=this.xrDevice.canvasDimensions;if(r){let e=this.renderer.domElement;(e.width!==r.width||e.height!==r.height)&&(this.camera.aspect=r.width/r.height,this.renderer.setSize(r.width,r.height),n=!0)}n&&this.camera.updateProjectionMatrix(),this.isInProgrammaticMode||(this.isPointerLocked?this.cameraRig.getWorldPosition(this.combinedCameraPosition):(this.cameraRig.position.y=this.combinedCameraPosition.y,this.playerRig.position.x=this.combinedCameraPosition.x,this.playerRig.position.z=this.combinedCameraPosition.z)),this.gazeMode!==`cursor`&&this.forwardHtmlEvents(),this.transformHandles.forEach((t,n)=>{let r=!!(this.xrDevice.primaryInputMode===`controller`?this.xrDevice.controllers[n]:this.xrDevice.hands[n])?.connected;t.visible=r&&!this.isPointerLocked&&!this.isInProgrammaticMode&&this.gazeMode!==`cursor`,r&&t.update(e,this.camera)});let i=Math.min((e-this.lastTime)/1e3,.1);this.isInProgrammaticMode||(this.movePlayerRig(i),this.syncDeviceTransforms()),this.renderer.render(this.scene,this.camera),this.lastTime=e}get domElement(){return this.renderer.domElement}dispose(){this.releaseGazeCommit(!0),this.setTransformHandleRoutingSuppressed(!1),this.renderer.dispose(),document.removeEventListener(`pointerlockchange`,this.pointerLockChangeHandlerBound,!1),document.removeEventListener(`mozpointerlockchange`,this.pointerLockChangeHandlerBound,!1),document.removeEventListener(`webkitpointerlockchange`,this.pointerLockChangeHandlerBound,!1),document.removeEventListener(`mousemove`,this.mouseMoveHandler,!1),document.removeEventListener(`keydown`,this.keyDownHandlerBound,!1),document.removeEventListener(`keyup`,this.keyUpHandlerBound,!1),this.renderer.domElement.removeEventListener(`pointerdown`,this.gazePointerDownHandlerBound),this.renderer.domElement.removeEventListener(`pointermove`,this.gazePointerMoveHandlerBound),this.renderer.domElement.removeEventListener(`pointerup`,this.gazePointerUpHandlerBound),this.renderer.domElement.removeEventListener(`pointercancel`,this.gazePointerUpHandlerBound),this.renderer.domElement.removeEventListener(`wheel`,this.gazeWheelHandlerBound),this.renderer.domElement.removeEventListener(`contextmenu`,this.gazeContextMenuHandlerBound),window.removeEventListener(`blur`,this.windowBlurHandlerBound),document.removeEventListener(`visibilitychange`,this.documentVisibilityHandlerBound)}},lp=`2.9.2`,up=n(),dp=class{constructor(e){this.version=lp,e.ipd=0,ed.getState().setInputMode(e.primaryInputMode),this.devUIContainer=document.createElement(`div`),this.devUIContainer.style.position=`fixed`,this.devUIContainer.style.width=`100vw`,this.devUIContainer.style.height=`100vh`,this.devUIContainer.style.top=`50vh`,this.devUIContainer.style.left=`50vw`,this.devUIContainer.style.transform=`translate(-50%, -50%)`,this.devUIContainer.style.pointerEvents=`none`;let t=this.devUIContainer.attachShadow({mode:`open`});this.inputLayer=new cp(e),Q.setState({mode:this.inputLayer.currentGazeMode,commitHand:this.inputLayer.currentGazeCommitHand}),this.unsubscribeControlMode=e.onControlModeChange(t=>{t===`programmatic`?(this.inputLayer.setProgrammaticMode(!0),this.inputLayer.syncFromDevice(),ed.getState().setInputMode(e.primaryInputMode),Q.getState().setMode(this.inputLayer.currentGazeMode),this.inputLayer.setInteractionsEnabled(!1)):(this.inputLayer.setProgrammaticMode(!1),this.inputLayer.setInteractionsEnabled(!0),Q.getState().setMode(this.inputLayer.currentGazeMode))}),this.unsubscribeStateChange=e.onStateChange(()=>{this.inputLayer.isInProgrammaticMode&&(this.inputLayer.syncFromDevice(),ed.getState().setInputMode(e.primaryInputMode),Q.getState().setMode(this.inputLayer.currentGazeMode))}),up.createRoot(t).render(b.jsx(em,{xrDevice:e,inputLayer:this.inputLayer,shadowRoot:t}));let n=()=>{let t=document.createElement(`div`);document.body.appendChild(t);let n=t.attachShadow({mode:`open`});up.createRoot(n).render(b.jsx(tm,{xrDevice:e,shadowRoot:n}))};document.body?n():window.onload=n}render(e){this.inputLayer.renderScene(e)}applyDefaultPose(e){this.inputLayer.applyDefaultPose(e)}setGazeMode(e){this.inputLayer.setGazeMode(e),Q.getState().setMode(this.inputLayer.currentGazeMode)}setGazeCommitHand(e){this.inputLayer.setGazeCommitHand(e),Q.getState().setCommitHand(e)}onSessionEnd(){this.inputLayer.onSessionEnd()}dispose(){this.unsubscribeControlMode(),this.unsubscribeStateChange(),this.inputLayer.dispose()}get devUICanvas(){return this.inputLayer.domElement}},em=({xrDevice:e,inputLayer:t,shadowRoot:n})=>{let[r,a]=U.useState(!1),[o,s]=U.useState(e.controlMode);return U.useEffect(()=>{let t=()=>{let e=document.pointerLockElement||document.mozPointerLockElement||document.webkitPointerLockElement;a(!!e)};document.addEventListener(`pointerlockchange`,t,!1),document.addEventListener(`mozpointerlockchange`,t,!1),document.addEventListener(`webkitpointerlockchange`,t,!1);let n=e.onControlModeChange(e=>{s(e)});return()=>{document.removeEventListener(`pointerlockchange`,t,!1),document.removeEventListener(`mozpointerlockchange`,t,!1),document.removeEventListener(`webkitpointerlockchange`,t,!1),n()}},[e]),b.jsx(i,{target:n,disableCSSOMInjection:!0,children:b.jsxs(`div`,{style:{width:`100vw`,height:`100vh`,display:`flex`,flexDirection:`column`,justifyContent:`space-between`,pointerEvents:`none`},children:[o===`programmatic`&&b.jsxs(b.Fragment,{children:[b.jsx(`div`,{style:{position:`absolute`,top:0,left:0,right:0,bottom:0,pointerEvents:`none`,zIndex:999,boxShadow:`inset 0 0 20px 5px rgba(59, 130, 246, 0.5)`}}),b.jsxs(`div`,{style:{position:`absolute`,bottom:`8px`,left:`50%`,transform:`translateX(-50%)`,backgroundColor:`rgba(59, 130, 246, 0.9)`,color:`white`,padding:`6px 16px`,borderRadius:`16px`,fontSize:`12px`,fontFamily:`system-ui, sans-serif`,fontWeight:500,zIndex:1e3,display:`flex`,alignItems:`center`,gap:`6px`,boxShadow:`0 2px 8px rgba(0,0,0,0.3)`},children:[b.jsx(`span`,{style:{fontSize:`14px`},children:`●`}),`Remote Control Active`]})]}),o!==`programmatic`&&b.jsxs(b.Fragment,{children:[b.jsx(op,{xrDevice:e,inputLayer:t}),b.jsx(td,{xrDevice:e,inputLayer:t,pointerLocked:r})]})]})})},tm=({xrDevice:e,shadowRoot:t})=>{let[n,r]=U.useState(e.sessionOffered&&!e.activeSession);return U.useEffect(()=>{let t=setInterval(()=>{r(e.sessionOffered&&!e.activeSession)},1e3);return()=>{clearInterval(t)}},[]),b.jsx(i,{target:t,disableCSSOMInjection:!0,children:b.jsxs(ee,{style:{zIndex:899,position:`fixed`,top:`8px`,display:`flex`,flexDirection:`row`,alignItems:`center`,justifyItems:`space-between`,left:`50vw`,transform:n?`translateX(-50%)`:`translateX(-50%) translateY(calc(-100% - 12px))`,transition:`transform 0.2s ease-in-out`,paddingLeft:`5px`,gap:`3px`},children:[b.jsx(q,{name:`iwer`,size:24}),b.jsx(w,{onClick:()=>{e.grantOfferedSession()},style:{fontSize:`16px`},children:`Enter XR`})]})})};export{dp as DevUI};
/* Mapa do Mundo da Bola — construção do mapa (v2: corrige as faixas no antimeridiano).
   Substitui window.carregaMapa de mundo.js. */
window.carregaMapa=async function(){
  const W=1000,H=500;
  let topo=null,erro;
  for(const u of CDN.mapa){try{const r=await fetch(u);if(r.ok){topo=await r.json();break;}}catch(e){erro=e;}}
  if(!topo)throw erro||new Error('mapa');
  // projeção Natural Earth
  const ne=(l,f)=>{const p2=f*f,p4=p2*p2;return [l*(0.8707-0.131979*p2+p4*(-0.013791+p4*(0.003971*p2-0.001529*p4))),f*(1.007226+p2*(0.015085+p4*(-0.044475+0.028874*p2-0.005916*p4)))];};
  const R=Math.PI/180,xm=ne(Math.PI,0)[0],ym=ne(0,Math.PI/2)[1];
  const k=Math.min((W-10)/(2*xm),(H-10)/(2*ym));
  const proj=(lon,lat)=>{const [x,y]=ne(lon*R,lat*R);return [W/2+x*k,H/2-y*k];};
  const r1=v=>Math.round(v*10)/10;
  const linha=pts=>'M'+pts.map(p=>r1(p[0])+','+r1(p[1])).join('L');
  const esf=[];for(let la=-90;la<=90;la+=2)esf.push(proj(180,la));for(let la=90;la>=-90;la-=2)esf.push(proj(-180,la));
  const esfera=linha(esf)+'Z';
  let grelha='';for(let lo=-180;lo<=180;lo+=30){const a=[];for(let la=-90;la<=90;la+=5)a.push(proj(lo,la));grelha+=linha(a);}
  for(let la=-60;la<=60;la+=30){const a=[];for(let lo=-180;lo<=180;lo+=5)a.push(proj(lo,la));grelha+=linha(a);}
  // descodificar TopoJSON (arcos quantizados) e simplificar um pouco
  // arcos em lon/lat; cada anel é "desenrolado" no antimeridiano antes de projetar (evita faixas a atravessar o mapa)
  const T=topo.transform,arcs=topo.arcs.map(arc=>{let x=0,y=0;const out=[];for(const d of arc){x+=d[0];y+=d[1];out.push([x*T.scale[0]+T.translate[0],y*T.scale[1]+T.translate[1]]);}return out;});
  const simpl=out=>{const s=[out[0]];for(let i=1;i<out.length-1;i++){const l=s[s.length-1];if(Math.abs(out[i][0]-l[0])+Math.abs(out[i][1]-l[1])>.35)s.push(out[i]);}if(out.length>1)s.push(out[out.length-1]);return s;};
  const anel=ids=>{const ll=[];ids.forEach((i,j)=>{let a=i<0?arcs[~i].slice().reverse():arcs[i];ll.push(...(j?a.slice(1):a));});
    let off=0,prev=null;const un=ll.map(p=>{let lo=p[0]+off;if(prev!==null){while(lo-prev>180){off-=360;lo-=360;}while(lo-prev<-180){off+=360;lo+=360;}}prev=lo;return [lo,p[1]];});
    let mn=1e9,mx=-1e9;un.forEach(p=>{mn=Math.min(mn,p[0]);mx=Math.max(mx,p[0]);});
    const sh=mx>180?-360*Math.round((mn+mx)/2/360):mn<-180?360*Math.round(-(mn+mx)/2/360):0;
    return simpl(un.map(p=>proj(Math.max(-180,Math.min(180,p[0]+sh)),p[1])));};
  const area=p=>{let s=0;for(let i=0,n=p.length;i<n;i++){const a=p[i],b=p[(i+1)%n];s+=a[0]*b[1]-b[0]*a[1];}return s/2;};
  const centro=p=>{let a=0,cx=0,cy=0;for(let i=0,n=p.length;i<n;i++){const u=p[i],v=p[(i+1)%n],f=u[0]*v[1]-v[0]*u[1];a+=f;cx+=(u[0]+v[0])*f;cy+=(u[1]+v[1])*f;}return a?[cx/(3*a),cy/(3*a)]:p[0];};
  const num={};PAISES_RAW.forEach(p=>num[p[1]]=p[0]);
  const AJ={'gb-eng':[-1.5,52.5],us:[-98,39],ca:[-100,56],fr:[2.5,46.6],no:[9,61],nz:[173,-41],pt:[-8.1,39.6],es:[-3.7,40.2]};
  let terra='';const paises={},areaP={};
  for(const g of topo.objects.countries.geometries){if(g.id==='010'||!g.arcs)continue;
    const polys=g.type==='Polygon'?[g.arcs]:g.type==='MultiPolygon'?g.arcs:[];
    let d='',maior=null,am=-1,tot=0;
    for(const poly of polys){poly.forEach((ring,ri)=>{const pts=anel(ring);if(pts.length<2)return;d+=linha(pts)+'Z';if(ri===0){const a=Math.abs(area(pts));tot+=a;if(a>am){am=a;maior=pts;}}});}
    if(!d)continue;const c=num[g.id];
    if(c&&!(areaP[c]>tot)){
      if(paises[c])terra+=paises[c].d;
      let ce=centro(maior);if(AJ[c])ce=proj(...AJ[c]);
      let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;maior.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);});
      paises[c]={d,c:[r1(ce[0]),r1(ce[1])],b:[[x0,y0],[x1,y1]]};areaP[c]=tot;
    } else terra+=d;
  }
  const CB={EU:[[-25,34],[45,71]],AF:[[-26,-36],[55,38]],SA:[[-90,-56],[-32,14]],NA:[[-170,6],[-50,72]],AS:[[30,-10],[150,56]],OC:[[105,-50],[180,0]]};
  const continentes={};for(const n in CB){const [a,b]=CB[n];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const p=proj(a[0]+(b[0]-a[0])*i/10,a[1]+(b[1]-a[1])*j/10);x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);}continentes[n]=[x0,y0,x1-x0,y1-y0];}
  window.MAPA={W,H,esfera,grelha,terra,paises,continentes};
  return window.MAPA;
};
/* modo Línguas do Mundo */
(function(){var s=document.createElement("script");s.src="linguas.js?v=14";document.body.appendChild(s)})();

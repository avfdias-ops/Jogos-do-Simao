// Gráficos v11: sombras dos 4 holofotes, feixes de luz, equipamentos com mais detalhe,
// relva a saltar nos remates e carrinhos, onda de choque nos remates fortes e lua no céu.
// Liga-se ao render3d.js sem o alterar.
(function(){
var T=window.THREE;if(!T||!window.R3)return;
var D=R3.dims||{CX:500,CY:320},CX=D.CX,CY=D.CY,TW=[[-1,-1],[1,-1],[-1,1],[1,1]].map(function(q){return[q[0]*(CX+330)*.985,535,q[1]*(CY+330)*.985]});
var V={scene:null,renderer:null,built:false,lastChild:null,kitMats:[]};
function X(x){return x-CX}function Z(y){return y-CY}
function tex(w,h,draw){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
function low(){if(!V.sun)V.scene.traverse(function(o){if(!V.sun&&o.isDirectionalLight)V.sun=o});return !!V.sun&&!V.sun.castShadow}

// apanhar a cena na primeira vez que o render3d desenha
// (o render3d chama scene.updateMatrixWorld() em cada desenho)
var SP=T.Scene.prototype,oUMW=SP.updateMatrixWorld;
SP.updateMatrixWorld=function(f){if(!V.built){V.scene=this;V.built=true;try{build()}catch(e){console.warn(e)}SP.updateMatrixWorld=oUMW}return oUMW.call(this,f)};

var sh=[],beams=[],dust=null,rings=[],prev=[],ballPrev=null,sprintT=0;
function moreShadows(n){while(sh.length<n){var m=new T.Mesh(V.shGeo,V.shMat);m.visible=false;m.renderOrder=1;V.scene.add(m);sh.push(m)}V.lastChild=V.scene.children[V.scene.children.length-1]}
function build(){
  var S=V.scene;
  // 1) sombras suaves dos quatro holofotes (como nos estádios à noite)
  var st=tex(32,128,function(c,w,h){var g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.35,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;
    c.beginPath();c.moveTo(w*.18,h);c.lineTo(w*.82,h);c.lineTo(w,0);c.lineTo(0,0);c.closePath();c.fill()});
  var sg=new T.PlaneGeometry(9,1);sg.translate(0,.5,0);sg.rotateX(-Math.PI/2);
  var sm=new T.MeshBasicMaterial({map:st,color:0x000000,transparent:true,opacity:.1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  V.shGeo=sg;V.shMat=sm;moreShadows(88);
  // 2) feixes de luz dos holofotes
  TW.forEach(function(tw,k){var tgt=new T.Vector3(tw[0]*.22,0,tw[2]*.22),apex=new T.Vector3(tw[0],tw[1],tw[2]),dir=tgt.clone().sub(apex),len=dir.length();dir.normalize();
    var geo=new T.ConeGeometry(300,len,32,1,true);geo.translate(0,-len/2,0);
    var mat=new T.ShaderMaterial({uniforms:{uK:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,
      vertexShader:'varying vec2 vU;varying vec3 vN;varying vec3 vV;void main(){vU=uv;vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*mv;}',
      fragmentShader:'uniform float uK;varying vec2 vU;varying vec3 vN;varying vec3 vV;void main(){float e=abs(dot(vN,vV));float a=uK*pow(vU.y,1.25)*pow(e,1.2)*(0.85+0.15*sin(vU.x*62.0));gl_FragColor=vec4(vec3(1.0,0.95,0.82)*a,1.0);}'});
    var m=new T.Mesh(geo,mat);m.position.copy(apex);m.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),dir);m.renderOrder=5;m.frustumCulled=false;S.add(m);beams.push({m:m,near:tw[2]>0})});
  // 3) relva e terra a saltar
  var N=420,pos=new Float32Array(N*3),col=new Float32Array(N*3);for(var j=0;j<N;j++)pos[j*3+1]=-999;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
  var dt=tex(32,32,function(c){c.fillStyle='#fff';c.beginPath();c.ellipse(16,16,14,9,.6,0,7);c.fill()});
  var pts=new T.Points(g,new T.PointsMaterial({size:4.2,map:dt,alphaTest:.5,vertexColors:true,sizeAttenuation:true}));pts.frustumCulled=false;S.add(pts);
  dust={p:pts,pos:pos,col:col,vel:new Float32Array(N*3),life:new Float32Array(N),n:N,next:0};
  // 4) onda de choque nos remates fortes
  var rt=tex(128,128,function(c){var g=c.createRadialGradient(64,64,30,64,64,62);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,.0)');g.addColorStop(.86,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
  for(var r=0;r<3;r++){var rm=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshBasicMaterial({map:rt,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:0}));rm.rotation.x=-Math.PI/2;rm.position.y=1;rm.visible=false;S.add(rm);rings.push({m:rm,t:1})}
  // 5) lua e nuvens leves no céu
  var mt=tex(256,256,function(c){var g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(220,230,255,.35)');g.addColorStop(.3,'rgba(160,180,255,.12)');g.addColorStop(1,'rgba(120,140,255,0)');c.fillStyle=g;c.fillRect(0,0,256,256);
    var d=c.createRadialGradient(118,118,4,128,128,34);d.addColorStop(0,'#fffdf2');d.addColorStop(1,'#d9dcea');c.fillStyle=d;c.beginPath();c.arc(128,128,34,0,7);c.fill();
    c.fillStyle='rgba(150,155,175,.35)';[[116,120,7],[140,134,5],[126,146,4],[138,112,3]].forEach(function(a){c.beginPath();c.arc(a[0],a[1],a[2],0,7);c.fill()})});
  var moon=new T.Sprite(new T.SpriteMaterial({map:mt,fog:false,depthWrite:false,transparent:true,toneMapped:false}));moon.scale.set(1300,1300,1);moon.position.set(-2300,2700,-4000);moon.renderOrder=-9;S.add(moon);
  var ct=tex(256,128,function(c){for(var i=0;i<26;i++){var x=30+Math.random()*196,y=40+Math.random()*48,r=18+Math.random()*30,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(120,130,190,.16)');g.addColorStop(1,'rgba(120,130,190,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}});
  [[-3400,2300,-3600],[1200,2900,-4500],[3600,2100,-2600],[-1200,2500,4200]].forEach(function(p){var s=new T.Sprite(new T.SpriteMaterial({map:ct,fog:false,depthWrite:false,transparent:true}));s.scale.set(2600,1300,1);s.position.set(p[0],p[1],p[2]);s.renderOrder=-9;S.add(s)});
  V.lastChild=S.children[S.children.length-1];
}

// equipamentos com mais detalhe: meias com faixa, calções com risca e bainha, painéis laterais,
// emblema ao peito e tecido com pregas
var KIT=['float fold=0.95+0.05*sin(P.y*95.0+sin(P.x*38.0+P.z*20.0)*2.2);',
'if(P.y>=0.085&&P.y<0.46){ if(P.y>0.405) col=uTrim; else if(P.y>0.385) col=uSocks*0.8; col*=0.97+0.03*sin(P.y*300.0); }',
'else if(P.y>=0.60&&P.y<1.03){ if(P.y<0.63) col=uTrim; else if(ax>0.150&&ax<0.172) col=uTrim; col*=fold; }',
'else if(P.y>=1.03&&(P.y<1.47||ax>0.115)&&ax<=0.36){',
'  if(P.y<1.06&&ax<0.2) col=uShirt*0.82;',
'  if(P.y<1.36&&ax>0.125&&ax<0.2) col=mix(col,uTrim,0.75);',
'  vec2 cr=vec2(P.x-0.075,P.y-1.355); float cd=length(cr);',
'  if(P.z>0.04&&cd<0.024){ col=cd>0.018?uTrim:mix(uShirt,uTrim,0.35+0.3*step(0.0,cr.y)); }',
'  col*=fold; }',
''].join('\n');
function patchKits(){var S=V.scene,seen=[];S.traverse(function(o){if(!o.isMesh||!o.material||o.material.userData.v11)return;var m=o.material;
  if(!m.customProgramCacheKey||m.customProgramCacheKey()!=='kit2'||!m.onBeforeCompile)return;
  m.userData.v11=1;var ob=m.onBeforeCompile;
  m.onBeforeCompile=function(s){ob(s);s.fragmentShader=s.fragmentShader.replace('vec4 diffuseColor = vec4( col, opacity );',KIT+'vec4 diffuseColor = vec4( col, opacity );')};
  m.customProgramCacheKey=function(){return 'kit3'};m.needsUpdate=true})}

function emit(x,y,z,vx,vy,vz,c){var d=dust,i=d.next;d.next=(i+1)%d.n;var k=i*3;d.pos[k]=x;d.pos[k+1]=y;d.pos[k+2]=z;d.vel[k]=vx;d.vel[k+1]=vy;d.vel[k+2]=vz;d.life[i]=.7+Math.random()*.5;
  var G=[[.30,.70,.20],[.42,.82,.28],[.22,.55,.15],[.50,.38,.20],[.40,.30,.16]][c!=null?c:(Math.random()*5)|0];d.col[k]=G[0];d.col[k+1]=G[1];d.col[k+2]=G[2]}
function turf(x,z,fx,fz,n,up){for(var i=0;i<n;i++){var a=(Math.random()-.5)*1.6,sp=30+Math.random()*70;var cs=Math.cos(a),sn=Math.sin(a);
  emit(x+(Math.random()-.5)*4,1,z+(Math.random()-.5)*4,(fx*cs-fz*sn)*sp,up*(.5+Math.random()),(fx*sn+fz*cs)*sp,(Math.random()*(i%3?3:5))|0)}}
function dustUpdate(dt){var d=dust;if(!d)return;var p=d.pos,v=d.vel,any=false;
  for(var i=0;i<d.n;i++){if(d.life[i]<=0)continue;any=true;d.life[i]-=dt;var k=i*3;v[k+1]-=300*dt;p[k]+=v[k]*dt;p[k+1]+=v[k+1]*dt;p[k+2]+=v[k+2]*dt;
    if(p[k+1]<.6){p[k+1]=.6;v[k]*=.5;v[k+2]*=.5;v[k+1]=0}if(d.life[i]<=0)p[k+1]=-999}
  d.p.visible=any;if(any)d.p.geometry.attributes.position.needsUpdate=true,d.p.geometry.attributes.color.needsUpdate=true}
function ring(x,z){var r=rings.filter(function(r){return r.t>=1})[0]||rings[0];r.t=0;r.m.position.set(x,1,z);r.m.visible=true}
function ringUpdate(dt){rings.forEach(function(r){if(r.t>=1){r.m.visible=false;return}r.t=Math.min(1,r.t+dt/.45);var e=1-Math.pow(1-r.t,3);r.m.scale.setScalar(1+e*5);r.m.material.opacity=.85*(1-r.t)})}

function update(s,mode,dt,o){
  if(!V.built)return;var S=V.scene;
  if(S.children[S.children.length-1]!==V.lastChild){V.lastChild=S.children[S.children.length-1];patchKits()}
  var ps=s&&s.p||[];if(ps.length*4>sh.length)moreShadows(ps.length*4);var lq=low(),play=mode==='play'||mode==='goal'||mode==='replay'||mode==='kick';
  // sombras dos holofotes
  for(var i=0;i<sh.length;i++){var p=ps[i>>2],m=sh[i];if(!p||o&&o.intro>0&&false){m.visible=false;continue}
    var tw=TW[i&3],px=X(p.x),pz=Z(p.y),dx=px-tw[0],dz=pz-tw[2],dist=Math.sqrt(dx*dx+dz*dz)||1;
    var L=Math.min(95,Math.max(40,46*dist/535*.75)),air=p.dv||p.tk?.45:1;
    m.visible=true;m.position.set(px,.55,pz);m.rotation.set(0,Math.atan2(-dx,-dz),0);m.scale.set(1,1,L*air)}
  // feixes de luz: no jogo só os do lado de lá, para não taparem a visão
  var bk=lq?0:(play?.12:.2);beams.forEach(function(b){b.m.material.uniforms.uK.value=(play&&b.near)?0:bk;b.m.visible=bk>0&&!(play&&b.near)});
  // remates, carrinhos e sprints levantam relva
  for(i=0;i<ps.length;i++){p=ps[i];var q=prev[i]||{k:0,tk:0};var fl=Math.sqrt(p.fx*p.fx+p.fy*p.fy)||1,fx=p.fx/fl,fz=p.fy/fl,x=X(p.x)+fx*5,z=Z(p.y)+fz*5;
    if(p.k>0&&(q.k<=0||p.k>q.k+.05))turf(x,z,fx,fz,lq?6:12,70);
    if(p.tk&&!q.tk)turf(x,z,fx,fz,lq?10:24,55);
    prev[i]={k:p.k||0,tk:p.tk||0}}
  sprintT+=dt;if(!lq&&sprintT>.09){sprintT=0;for(i=0;i<ps.length;i++){p=ps[i];if(p.v>135&&Math.random()<.55){fl=Math.sqrt(p.fx*p.fx+p.fy*p.fy)||1;emit(X(p.x)-p.fx/fl*3,1,Z(p.y)-p.fy/fl*3,-p.fx/fl*25+(Math.random()-.5)*20,30+Math.random()*30,-p.fy/fl*25+(Math.random()-.5)*20)}}}
  // remate forte: onda de choque no chão
  if(s&&s.b){var bx=X(s.b.x),bz=Z(s.b.y);if(ballPrev&&dt>0){var sp=Math.sqrt(Math.pow(bx-ballPrev[0],2)+Math.pow(bz-ballPrev[1],2))/dt;
      if(sp>480&&ballPrev[2]<300&&(s.b.h||0)<20&&sp<4000)ring(ballPrev[3],ballPrev[4]);ballPrev=[bx,bz,sp,bx,bz]}else ballPrev=[bx,bz,0,bx,bz]}
  dustUpdate(dt);ringUpdate(dt);
}
var oR=R3.render;R3.render=function(s,mode,dt,o){try{update(s,mode,dt||0,o||{})}catch(e){}return oR.apply(this,arguments)};
var oS=R3.showcase;R3.showcase=function(dt,t){try{if(V.built){sh.forEach(function(m){m.visible=false});var bk=low()?0:.2;beams.forEach(function(b){b.m.material.uniforms.uK.value=bk;b.m.visible=bk>0});dustUpdate(dt);ringUpdate(dt);ballPrev=null}}catch(e){}return oS.apply(this,arguments)};
window.__v11=V;
})();

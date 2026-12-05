// Motor gráfico 3D (three.js) do Simão Dias 19 · Futebol 27
var R3=(function(){
'use strict';
var T=THREE, FW=1000, FH=640, CX=500, CY=320, GH=72, GD=34, BAR=48;
var renderer, scene, camera, W=1, H=1, portrait=false;
var pl=[], shadows=[], ballM, ballSh, ring, arrow, crowdTex=[], lastBall=null;
var camPos=new T.Vector3(0,400,860), camLook=new T.Vector3(0,0,0), tv=new T.Vector3();
var G={}; // geometrias partilhadas
function X(x){return x-CX} function Z(y){return y-CY}
function tex(w,h,draw){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);if(renderer)t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
function lam(c){return new T.MeshLambertMaterial({color:c})}
function lin(c){return new T.Color(c).convertSRGBToLinear()}
function linearize(root){root.traverse(function(o){if(!o.material||o.userData.lin)return;o.userData.lin=1;(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){if(m.userData.lin)return;m.userData.lin=1;if(m.color)m.color.convertSRGBToLinear();if(m.map){m.map.encoding=T.sRGBEncoding;m.map.needsUpdate=true}m.needsUpdate=true})})}

function init(canvas){
  renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=0.92;renderer.physicallyCorrectLights=false;
  scene=new T.Scene();scene.background=new T.Color(0x0a1424);scene.fog=new T.Fog(0x0a1424,1700,3400);
  camera=new T.PerspectiveCamera(32,1,5,5000);
  scene.add(new T.HemisphereLight(0xdfe9ff,0x2f4a2a,0.5));
  var d=new T.DirectionalLight(0xfff4e0,0.85);d.position.set(-380,820,420);d.castShadow=true;
  d.shadow.mapSize.set(2048,2048);var sc=d.shadow.camera;sc.left=-640;sc.right=640;sc.top=460;sc.bottom=-460;sc.near=200;sc.far=2200;d.shadow.bias=-0.0006;d.shadow.normalBias=1.2;
  scene.add(d);scene.add(d.target);
  var d2=new T.DirectionalLight(0xcfe0ff,0.28);d2.position.set(420,600,-380);scene.add(d2);
  G.cyl=function(r1,r2,h){var k=r1+'_'+r2+'_'+h;return G[k]||(G[k]=new T.CylinderGeometry(r1,r2,h,8))};
  G.box=function(a,b,c){var k='b'+a+'_'+b+'_'+c;return G[k]||(G[k]=new T.BoxGeometry(a,b,c))};
  G.head=new T.SphereGeometry(4.6,14,10);G.hair=new T.SphereGeometry(4.95,14,8,0,Math.PI*2,0,Math.PI*0.52);
  G.hand=new T.SphereGeometry(1.7,8,6);G.shadow=new T.CircleGeometry(10,20);
  G.shMat=new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28,depthWrite:false});
  buildPitch();buildGoals();buildStadium();buildBall();
  ring=new T.Mesh(new T.RingGeometry(13,16.5,32),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.9,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.7;scene.add(ring);
  arrow=new T.Mesh(new T.ConeGeometry(4.5,9,4),new T.MeshBasicMaterial({color:0xffd23f}));arrow.rotation.x=Math.PI;scene.add(arrow);
  linearize(scene);scene.background.convertSRGBToLinear();scene.fog.color.convertSRGBToLinear();
}

function buildPitch(){
  var s=2,m=40;
  var t=tex((FW+2*m)*s,(FH+2*m)*s,function(c,w,h){
    c.fillStyle='#2d7431';c.fillRect(0,0,w,h);
    for(var i=-1;i<17;i++){c.fillStyle=i%2?'#3b8d3d':'#317d35';c.fillRect((m+i*FW/16)*s,0,FW/16*s+1,h)}
    for(var j=0;j<10;j++){c.fillStyle=j%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.035)';c.fillRect(0,(m+j*FH/10)*s,w,FH/10*s+1)}
    // grão da relva
    var n=document.createElement('canvas');n.width=n.height=256;var nc=n.getContext('2d'),id=nc.createImageData(256,256);
    for(var q=0;q<id.data.length;q+=4){var v=Math.random();id.data[q]=v>.5?255:0;id.data[q+1]=v>.5?255:0;id.data[q+2]=0;id.data[q+3]=Math.random()*26}
    nc.putImageData(id,0,0);c.fillStyle=c.createPattern(n,'repeat');c.fillRect(0,0,w,h);
    for(var k=0;k<2500;k++){c.fillStyle='rgba(20,50,15,'+(Math.random()*.12).toFixed(3)+')';var r=2+Math.random()*7;c.beginPath();c.arc(Math.random()*w,Math.random()*h,r,0,7);c.fill()}
    // zonas mais gastas nas áreas
    [m*s+60*s,w-m*s-60*s].forEach(function(x){var gr=c.createRadialGradient(x,h/2,10,x,h/2,140*s);gr.addColorStop(0,'rgba(120,110,60,.22)');gr.addColorStop(1,'rgba(120,110,60,0)');c.fillStyle=gr;c.fillRect(x-140*s,h/2-140*s,280*s,280*s)});
    c.translate(m*s,m*s);c.scale(s,s);c.strokeStyle='rgba(245,248,240,.9)';c.fillStyle='rgba(245,248,240,.95)';c.lineWidth=2.4;
    c.strokeRect(0,0,FW,FH);c.beginPath();c.moveTo(CX,0);c.lineTo(CX,FH);c.stroke();
    c.beginPath();c.arc(CX,CY,80,0,7);c.stroke();c.beginPath();c.arc(CX,CY,3.5,0,7);c.fill();
    [0,1].forEach(function(sd){var x0=sd?FW:0,d=sd?-1:1;
      c.strokeRect(Math.min(x0,x0+d*150),CY-170,150,340);c.strokeRect(Math.min(x0,x0+d*55),CY-95,55,190);
      c.beginPath();c.arc(x0+d*110,CY,3,0,7);c.fill();
      c.save();c.beginPath();c.rect(sd?x0-300:x0+150,0,150,FH);c.clip();c.beginPath();c.arc(x0+d*110,CY,70,0,7);c.stroke();c.restore();
      [0,FH].forEach(function(y){c.beginPath();c.arc(x0,y,10,0,7);c.stroke()});
    });
  });
  var mesh=new T.Mesh(new T.PlaneGeometry(FW+2*m,FH+2*m),new T.MeshLambertMaterial({map:t}));mesh.rotation.x=-Math.PI/2;mesh.receiveShadow=true;scene.add(mesh);
  var outer=new T.Mesh(new T.PlaneGeometry(1700,1300),lam(0x2c6a31));outer.rotation.x=-Math.PI/2;outer.position.y=-.4;scene.add(outer);
}

function buildGoals(){
  var white=lam(0xffffff), netM=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.5});
  [0,1].forEach(function(sd){
    var gx=sd?CX:-CX,dir=sd?1:-1,bx=gx+dir*GD,grp=new T.Group();
    function post(x,z,r){var m=new T.Mesh(G.cyl(r,r,BAR),white);m.position.set(x,BAR/2,z);grp.add(m)}
    post(gx,-GH,1.9);post(gx,GH,1.9);post(bx,-GH,.8);post(bx,GH,.8);
    var bar=new T.Mesh(G.cyl(1.9,1.9,GH*2+3.8),white);bar.rotation.x=Math.PI/2;bar.position.set(gx,BAR,0);grp.add(bar);
    var bar2=new T.Mesh(G.cyl(.8,.8,GH*2),white);bar2.rotation.x=Math.PI/2;bar2.position.set(bx,BAR,0);grp.add(bar2);
    [-GH,GH].forEach(function(z){var r=new T.Mesh(G.cyl(.8,.8,GD),white);r.rotation.z=Math.PI/2;r.position.set(gx+dir*GD/2,BAR,z);grp.add(r)});
    var p=[],st=6,z,y,x;
    for(z=-GH;z<=GH;z+=st){p.push(new T.Vector3(bx,0,z),new T.Vector3(bx,BAR,z));p.push(new T.Vector3(gx,BAR,z),new T.Vector3(bx,BAR,z))}
    for(y=0;y<=BAR;y+=st){p.push(new T.Vector3(bx,y,-GH),new T.Vector3(bx,y,GH));[-GH,GH].forEach(function(zz){p.push(new T.Vector3(gx,y,zz),new T.Vector3(bx,y,zz))})}
    for(x=0;x<=GD;x+=st){[-GH,GH].forEach(function(zz){p.push(new T.Vector3(gx+dir*x,0,zz),new T.Vector3(gx+dir*x,BAR,zz))});p.push(new T.Vector3(gx+dir*x,BAR,-GH),new T.Vector3(gx+dir*x,BAR,GH))}
    grp.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(p),netM));
    scene.add(grp);
  });
}

function buildStadium(){
  var ad=tex(1024,64,function(c,w,h){var bg=['#0b3d1f','#1b2a6b','#151515','#4b1d78'],fg=['#ffd23f','#ffffff','#ff4d5a','#7CFC00'],tx=['SIMÃO DIAS 19','FUTEBOL 27','GOLO!','⚽ CRAQUE ⚽'];
    for(var i=0;i<4;i++){c.fillStyle=bg[i];c.fillRect(i*256,0,256,h);c.fillStyle=fg[i];c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(tx[i],i*256+128,h/2+2)}});
  ad.wrapS=T.RepeatWrapping;
  function board(len,x,z,ry){var t=ad.clone();t.needsUpdate=true;t.repeat.set(len/420,1);var m=new T.Mesh(new T.PlaneGeometry(len,15),new T.MeshBasicMaterial({map:t}));m.position.set(x,7.5,z);m.rotation.y=ry;scene.add(m)}
  board(1120,0,-CY-48,0);board(1120,0,CY+48,Math.PI);board(780,-CX-62,0,Math.PI/2);board(780,CX+62,0,-Math.PI/2);
  var cols=['#e63946','#f1faee','#ffd23f','#3aa0ff','#ff7a00','#9b5de5','#2ec4b6','#ffffff','#d81e2c','#0b7a3b'];
  var base=tex(1024,512,function(c,w,h){c.fillStyle='#1a1f2b';c.fillRect(0,0,w,h);
    for(var r=0;r<26;r++){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(0,r*20+16,w,3);
      for(var i=0;i<120;i++){var x=i*8.5+(r%2)*4+Math.random()*2,y=r*20+4+Math.random()*2;c.fillStyle=cols[(Math.random()*cols.length)|0];c.fillRect(x,y+4,6,8);c.fillStyle=['#f1c27d','#c68642','#8d5524','#e0ac69'][(Math.random()*4)|0];c.fillRect(x+1,y,4,4)}}});
  function stand(len,depth,x,z,ry){var t=base.clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(len/520,depth/300);crowdTex.push(t);
    var g=new T.Group(),a=0.6,m=new T.Mesh(new T.PlaneGeometry(len,depth),new T.MeshLambertMaterial({map:t}));
    m.rotation.x=-a;m.position.set(0,Math.sin(a)*depth/2+16,-Math.cos(a)*depth/2);g.add(m);
    var wall=new T.Mesh(new T.PlaneGeometry(len,16),lam(0x12161f));wall.position.set(0,8,0);g.add(wall);
    var roof=new T.Mesh(new T.PlaneGeometry(len,120),lam(0x2a303c));roof.rotation.x=Math.PI/2+0.15;roof.position.set(0,Math.sin(a)*depth+80,-Math.cos(a)*depth+30);g.add(roof);
    g.position.set(x,0,z);g.rotation.y=ry;scene.add(g)}
  stand(1300,330,0,-CY-70,0);stand(1300,330,0,CY+70,Math.PI);stand(900,300,-CX-90,0,Math.PI/2);stand(900,300,CX+90,0,-Math.PI/2);
  // torres de iluminação
  var pole=lam(0x9aa3ad),lampM=new T.MeshBasicMaterial({color:0xfff6d8});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){var x=q[0]*(CX+260),z=q[1]*(CY+260);var p=new T.Mesh(G.cyl(4,6,420),pole);p.position.set(x,210,z);scene.add(p);var l=new T.Mesh(G.box(60,30,6),lampM);l.position.set(x,425,z);l.lookAt(0,0,0);scene.add(l)});
}

function buildBall(){
  var t=tex(256,128,function(c,w,h){c.fillStyle='#fafafa';c.fillRect(0,0,w,h);c.fillStyle='#151515';
    var pts=[[20,20],[80,64],[140,22],[200,64],[250,20],[50,108],[110,108],[170,108],[230,108]];
    pts.forEach(function(p){c.beginPath();for(var i=0;i<5;i++){var a=i*1.2566-1.57;c.lineTo(p[0]+Math.cos(a)*13,p[1]+Math.sin(a)*13)}c.closePath();c.fill()})});
  ballM=new T.Mesh(new T.SphereGeometry(3.6,18,14),new T.MeshStandardMaterial({map:t,roughness:.45}));ballM.castShadow=true;scene.add(ballM);
  ballSh=new T.Mesh(new T.CircleGeometry(4.5,16),G.shMat);ballSh.rotation.x=-Math.PI/2;ballSh.position.y=.5;scene.add(ballSh);
}

function numTex(n,bg,fg){return tex(64,64,function(c){c.fillStyle=bg;c.fillRect(0,0,64,64);c.fillStyle=fg;c.font='bold 44px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),32,36)})}
function lum(hex){var v=parseInt(hex.slice(1),16);return((v>>16&255)*.299+(v>>8&255)*.587+(v&255)*.114)}
// ---------- Jogadores humanos (modelo com esqueleto e animações de captura de movimento) ----------
var HUM=null, HUMS=26, lastTeams=null;
function loadHumans(urls){
  if(!T.GLTFLoader||!T.SkeletonUtils||!urls||!urls.length)return;
  var i=0,ld=new T.GLTFLoader();
  (function next(){if(i>=urls.length)return;ld.load(urls[i++],function(g){
    var clips={};g.animations.forEach(function(c){clips[c.name]=c});
    if(!clips.run||!clips.idle)return next();
    HUM={scene:g.scene,clips:clips};if(lastTeams)setTeams.apply(null,lastTeams);
  },undefined,function(){next()})})();
}
function kitTex(num,name,fg){return tex(256,256,function(c){c.clearRect(0,0,256,256);c.fillStyle=fg;c.textAlign='center';
  if(name){c.font='900 40px Arial,sans-serif';c.fillText(name,128,44)}
  c.font='900 '+(name?170:190)+'px Arial,sans-serif';c.textBaseline='alphabetic';c.fillText(String(num),128,name?226:220)})}
function kitMat(o){
  var m=new T.MeshStandardMaterial({color:0xffffff,roughness:.72,metalness:0,skinning:true});
  m.userData.lin=1;
  var u={uShirt:{value:lin(o.shirt)},uTrim:{value:lin(o.trim)},uShorts:{value:lin(o.shorts)},uSocks:{value:lin(o.socks)},
    uSkin:{value:lin(o.skin)},uHair:{value:lin(o.hair)},uBoot:{value:lin(o.boot)},uGlove:{value:lin(o.gk?0xf2f2f2:o.skin)},
    uHairStyle:{value:o.hairStyle},uBeard:{value:o.beard?1:0},uNum:{value:kitTex(o.num,o.name,'#fff')},uNumCol:{value:lin(lum(typeof o.shirt==='string'?o.shirt:'#'+new T.Color(o.shirt).getHexString())>150?0x141a24:0xffffff)}};
  m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,u);
    sh.vertexShader='varying vec3 vBind;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBind=position;');
    sh.fragmentShader='varying vec3 vBind;\nuniform vec3 uNumCol,uShirt,uTrim,uShorts,uSocks,uSkin,uHair,uBoot,uGlove;uniform float uHairStyle,uBeard;uniform sampler2D uNum;\n'+
    sh.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );',[
    'vec3 P=vBind;float ax=abs(P.x);vec3 col=uShirt;',
    'if(P.y<0.085) col=uBoot;',
    'else if(P.y<0.46) col=uSocks;',
    'else if(P.y<0.60) col=uSkin;',
    'else if(P.y<1.03) col=uShorts;',
    'else if(P.y<1.47||ax>0.115){ col=uShirt; if(ax>0.62) col=uGlove; else if(ax>0.40) col=uSkin; else if(ax>0.36) col=uTrim;',
    '  if(P.z<-0.03&&ax<0.15&&P.y>1.17&&P.y<1.47){vec4 n=texture2D(uNum,vec2(1.0-(P.x+0.15)/0.30,(P.y-1.17)/0.30));col=mix(col,uNumCol,n.a);} }',
    'else { col=uSkin; if(P.y<1.50&&ax<0.13) col=uTrim;',
    '  float hz=P.y-1.53;',
    '  if(uHairStyle>0.5&&(P.y>1.705-uHairStyle*0.02||(uHairStyle>1.5&&P.z<0.0&&P.y>1.58))) col=uHair;',
    '  if(uBeard>0.5&&P.y>1.52&&P.y<1.60&&P.z>0.035) col=mix(col,uHair,0.85);',
    '  vec2 e=vec2(ax-0.033,P.y-1.638); if(P.z>0.06&&dot(e,e)<0.000064) col=vec3(0.05);',
    '  if(P.z>0.06&&P.y>1.652&&P.y<1.658&&ax>0.02&&ax<0.048) col=mix(col,uHair*0.7,0.8);',
    '  if(P.z>0.07&&P.y>1.575&&P.y<1.582&&ax<0.018) col=col*0.7; }',
    'vec4 diffuseColor = vec4( col, opacity );'].join('\n'));
  };
  m.customProgramCacheKey=function(){return 'kit1'};
  return m;
}
function makeHuman(o){
  var root=T.SkeletonUtils.clone(HUM.scene),mat=kitMat(o),bones={};
  root.traverse(function(n){if(n.isMesh){n.material=mat;n.castShadow=true;n.frustumCulled=false}if(n.isBone)bones[n.name.replace('mixamorig','')]=n});
  root.scale.setScalar(HUMS);
  var wrap=new T.Group();wrap.add(root);
  var mx=new T.AnimationMixer(root),A={};
  ['idle','walk','run'].forEach(function(k){if(HUM.clips[k]){A[k]=mx.clipAction(HUM.clips[k]);A[k].play();A[k].setEffectiveWeight(0)}});
  wrap.userData={hum:true,root:root,mx:mx,A:A,B:bones,ry:0,q:new T.Quaternion(),e:new T.Euler()};
  return wrap;
}
function rot(b,x,y,z){if(!b)return;b.rotateX(x);if(y)b.rotateY(y);if(z)b.rotateZ(z)}
function animHuman(m,p,dt,t){
  var u=m.userData,A=u.A,B=u.B,root=u.root,v=p.v;
  m.position.set(X(p.x),0,Z(p.y));
  var target=Math.atan2(p.fx,p.fy),dA=target-u.ry;while(dA>Math.PI)dA-=Math.PI*2;while(dA<-Math.PI)dA+=Math.PI*2;
  u.ry=lerpA(u.ry,target,1-Math.exp(-14*dt));m.rotation.set(0,u.ry,0);
  root.position.set(0,0,0);root.rotation.set(0,0,0);
  // inclinar o corpo nas curvas e rodar na finta
  u.lean=(u.lean||0)+(Math.max(-.28,Math.min(.28,-dA*.4*Math.min(1,v/110)))-(u.lean||0))*Math.min(1,dt*10);root.rotation.z=u.lean;
  if(p.sk>0)root.rotation.y=(1-p.sk/.45)*Math.PI*2;
  var wi=v<12?1:Math.max(0,1-(v-12)/40),wr=Math.min(1,Math.max(0,(v-60)/70)),ww=Math.max(0,1-wi-wr);
  if(p.c||p.tk||p.dv){wi=1;ww=0;wr=0}
  var cyc=((p.ph/(Math.PI*2))%1+1)%1;
  if(A.idle){A.idle.setEffectiveWeight(wi);A.idle.time=(t*1.0+p.x*.01)%A.idle.getClip().duration}
  if(A.walk){A.walk.setEffectiveWeight(ww);A.walk.time=cyc*A.walk.getClip().duration}
  if(A.run){A.run.setEffectiveWeight(wr);A.run.time=cyc*A.run.getClip().duration}
  u.mx.update(0);
  // gestos por cima da animação
  if(p.k>0){var q=1-p.k/.28,sw=q<.35?q/.35:1-((q-.35)/.65);var fw=q<.35?.7*sw:-1.5*Math.sin((q-.35)/.65*Math.PI);
    rot(B.RightUpLeg,fw,0,0);rot(B.RightLeg,q<.5?1.0*sw:.2,0,0);rot(B.Spine,-.15,0,0);rot(B.LeftArm,0,0,.6);rot(B.RightArm,0,0,-.4)}
  if(p.tk){root.rotation.x=-1.15;root.position.set(0,6,-10);rot(B.RightUpLeg,-1.2,0,0);rot(B.LeftUpLeg,-.4,0,0);rot(B.LeftLeg,1.2,0,0);rot(B.LeftArm,0,0,1.0);rot(B.RightArm,0,0,-1.0)}
  if(p.dv){var e=Math.min(1,(.6-p.dt)/.18);root.rotation.z=p.dv*1.3*e;root.position.y=12*Math.sin(Math.min(1,(.6-p.dt)/.5)*Math.PI)*e;rot(B.LeftArm,0,0,2.6*e);rot(B.RightArm,0,0,-2.6*e)}
  if(p.st){root.rotation.z=Math.sin(t*12)*.12}
  if(p.c===1){var j=Math.abs(Math.sin(t*6+p.x));root.position.y=j*8;var w=Math.sin(t*12)*.25;rot(B.LeftArm,0,0,2.5+w);rot(B.RightArm,0,0,-2.5-w);rot(B.LeftForeArm,0,0,.3);rot(B.RightForeArm,0,0,-.3)}
  else if(p.c===2){rot(B.LeftArm,0,0,1.25);rot(B.RightArm,0,0,-1.25);root.rotation.z=Math.sin(t*3)*.3;rot(B.Spine,.25,0,0)}
  else if(p.c===3){rot(B.Spine,.35,0,0);rot(B.Neck,.5,0,0);rot(B.Head,.3,0,0);rot(B.LeftArm,0,0,.15);rot(B.RightArm,0,0,-.15)}
  else if(p.c===4){root.position.y=-9;rot(B.Spine,-.45,0,0);rot(B.Neck,-.4,0,0);rot(B.LeftLeg,1.7,0,0);rot(B.RightLeg,1.7,0,0);rot(B.LeftUpLeg,-.1,0,0);rot(B.RightUpLeg,-.1,0,0);rot(B.LeftArm,0,0,2.3);rot(B.RightArm,0,0,-2.3)}
}
function makePlayer(o){
  var root=new T.Group(),body=new T.Group();root.add(body);
  var mShirt=lam(o.shirt),mTrim=lam(o.trim),mSkin=lam(o.skin),mShorts=lam(o.shorts),mSocks=lam(o.socks),mBoot=lam(0x151515),mHair=lam(o.hair),mHand=o.gk?lam(0xf0f0f0):mSkin;
  var mNum=new T.MeshLambertMaterial({map:numTex(o.num,o.shirt,lum(o.shirt)>150?'#111111':'#ffffff')});
  function leg(sd){var g=new T.Group();g.position.set(sd*3,17,0);
    var th=new T.Mesh(G.cyl(2.3,2,8),mSkin);th.position.y=-4;g.add(th);
    var sh=new T.Mesh(G.cyl(2,1.7,9),mSocks);sh.position.y=-12;g.add(sh);
    var bt=new T.Mesh(G.box(3.4,2.4,6),mBoot);bt.position.set(0,-16.6,1.3);g.add(bt);body.add(g);return g}
  var legL=leg(-1),legR=leg(1);
  var shorts=new T.Mesh(G.box(10.6,6.4,6.6),mShorts);shorts.position.y=19.6;body.add(shorts);
  var torso=new T.Mesh(G.box(11,12,6.6),[mShirt,mShirt,mShirt,mShirt,mShirt,mNum]);torso.position.y=28.6;body.add(torso);
  var collar=new T.Mesh(G.box(6,1.2,6.8),mTrim);collar.position.y=34.6;body.add(collar);
  function arm(sd){var g=new T.Group();g.position.set(sd*7.1,33.6,0);
    var sl=new T.Mesh(G.cyl(2.1,1.9,5),mShirt);sl.position.y=-2.4;g.add(sl);
    var fa=new T.Mesh(G.cyl(1.7,1.4,8.5),mSkin);fa.position.y=-9;g.add(fa);
    var hd=new T.Mesh(G.hand,mHand);hd.position.y=-13.8;g.add(hd);body.add(g);return g}
  var armL=arm(-1),armR=arm(1);
  var neck=new T.Mesh(G.cyl(1.7,1.7,2.4),mSkin);neck.position.y=35.8;body.add(neck);
  var head=new T.Group();head.position.y=40;body.add(head);
  head.add(new T.Mesh(G.head,mSkin));var hair=new T.Mesh(G.hair,mHair);hair.position.set(0,.5,-.5);hair.rotation.x=-.35;head.add(hair);
  root.userData={body:body,legL:legL,legR:legR,armL:armL,armR:armR,head:head,ry:0};
  return root;
}
function setTeams(shirts,gk,o){
  lastTeams=[shirts,gk,o];o=o||{};
  pl.forEach(function(m){scene.remove(m)});shadows.forEach(function(m){scene.remove(m)});pl=[];shadows=[];
  var skins=[0xf1c27d,0xc68642,0x8d5524,0xe0ac69,0xffdbac,0x6b4226],hairs=[0x3b2412,0x111111,0x5a3a1a,0xd9a441,0x222222,0x7a4a20];
  var boots=[0xff3b6b,0x22d3ee,0xffd23f,0x111111,0xffffff,0x7CFC00,0xff7a00,0x9b5de5];
  var nums=o.nums||[1,4,7,8,9];
  for(var t=0;t<2;t++)for(var i=0;i<5;i++){
    var s=shirts[t],isGK=i===0,shirt=isGK?(s.gk||gk[t]):s.c1,k=t*5+i;
    var hs=o.heroes?o.heroes[t]:(o.hero&&t===0?{num:19,name:o.heroName||'SIMÃO',simao:1}:null),hero=!!hs&&i===4,sim=hero&&!!hs.simao;
    var spec={shirt:shirt,trim:isGK?'#222222':s.c2,shorts:isGK?'#222222':(s.shorts||(s.c2==='#ffffff'&&lum(s.c1)>200?'#1d2733':s.c2)),socks:isGK?'#222222':s.c1,
      skin:sim?0xe5b48a:skins[(i*3+t*2)%6],hair:sim?0x24170d:hairs[(i*2+t*3)%6],num:hero?hs.num:nums[i],name:hero?hs.name:'',gk:isGK,
      boot:sim?0xff3b6b:boots[(k*3)%8],hairStyle:sim?2:(k*7)%3,beard:!sim&&((k*5)%4===1),numCol:'#fff'};
    var m=HUM?makeHuman(spec):makePlayer(spec);
    linearize(m);scene.add(m);pl.push(m);
    var sh=new T.Mesh(G.shadow,G.shMat);sh.rotation.x=-Math.PI/2;sh.position.y=.5;sh.visible=!HUM||lowQ;scene.add(sh);shadows.push(sh);
  }
  lastBall=null;
}
function lerpA(a,b,k){var d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return a+d*k}
function animate(m,p,dt,t){
  var u=m.userData,b=u.body,v=p.v,amp=Math.min(1,v/150)*0.95,s=Math.sin(p.ph);
  m.position.set(X(p.x),0,Z(p.y));
  var target=Math.atan2(p.fx,p.fy);u.ry=lerpA(u.ry,target,1-Math.exp(-14*dt));m.rotation.y=u.ry;
  b.rotation.set(.1*amp,0,0);b.position.set(0,Math.abs(Math.cos(p.ph))*1.6*amp,0);
  u.legL.rotation.set(s*amp,0,0);u.legR.rotation.set(-s*amp,0,0);
  u.armL.rotation.set(-s*amp*.85,0,-.12);u.armR.rotation.set(s*amp*.85,0,.12);u.head.rotation.set(0,0,0);
  if(p.k>0){var q=1-p.k/.28;u.legR.rotation.x=q<.35?.9*q/.35:.9-2.6*Math.sin((q-.35)/.65*Math.PI);u.armL.rotation.x=-.8;u.armR.rotation.z=.9;b.rotation.x=-.12}
  if(p.tk){b.rotation.x=-1.05;b.position.y=-7;u.legR.rotation.x=-1.4;u.legL.rotation.x=-.5;u.armL.rotation.z=-1.2;u.armR.rotation.z=1.2}
  if(p.dv){var e=Math.min(1,(.6-p.dt)/.18);b.rotation.set(0,0,-p.dv*1.25*e);b.position.y=10*Math.sin(Math.min(1,(.6-p.dt)/.5)*Math.PI)*e;u.armL.rotation.set(0,0,-2.9);u.armR.rotation.set(0,0,2.9)}
  if(p.st){b.rotation.z=Math.sin(t*12)*.15}
  if(p.c===1){var j=Math.abs(Math.sin(t*7+p.x));b.position.y=j*9;u.armL.rotation.set(0,0,-2.8+Math.sin(t*14)*.2);u.armR.rotation.set(0,0,2.8-Math.sin(t*14)*.2);u.legL.rotation.x=-.3*j;u.legR.rotation.x=-.3*j}
  else if(p.c===2){u.armL.rotation.set(0,0,-1.5);u.armR.rotation.set(0,0,1.5);b.rotation.z=Math.sin(t*3)*.35}
  else if(p.c===3){b.rotation.x=.3;u.head.rotation.x=.5;u.armL.rotation.set(-2.6,0,-.5);u.armR.rotation.set(-2.6,0,.5)}
  else if(p.c===4){b.position.y=-8;b.rotation.x=-.5;u.legL.rotation.x=-1.5;u.legR.rotation.x=-1.5;u.armL.rotation.set(0,0,-2.6);u.armR.rotation.set(0,0,2.6)}
}
function render(s,mode,dt,o){
  var t=o.t||0;
  for(var i=0;i<pl.length&&i<s.p.length;i++){(pl[i].userData.hum?animHuman:animate)(pl[i],s.p[i],dt,t);shadows[i].position.set(X(s.p[i].x)+3,.5,Z(s.p[i].y)+2)}
  var b=s.b,bx=X(b.x),bz=Z(b.y);
  if(lastBall){var dx=bx-lastBall[0],dz=bz-lastBall[1];if(Math.abs(dx)+Math.abs(dz)<60){ballM.rotation.x+=dz/3.6;ballM.rotation.z-=dx/3.6}}
  lastBall=[bx,bz];
  ballM.position.set(bx,3.6+b.h,bz);ballSh.position.set(bx+b.h*.25,.5,bz+b.h*.15);var sc=Math.max(.4,1-b.h/90);ballSh.scale.set(sc,sc,sc);
  var c=o.ctrl>=0&&!(o.intro>0)?s.p[o.ctrl]:null;ring.visible=arrow.visible=!!c&&mode==='play';
  if(c){ring.position.set(X(c.x),.7,Z(c.y));ring.scale.setScalar(1+Math.sin(t*8)*.06);arrow.position.set(X(c.x),58+Math.sin(t*6)*2,Z(c.y));arrow.rotation.y=t*2}
  crowdTex.forEach(function(tx,k){tx.offset.y=o.hype?Math.abs(Math.sin(t*9+k))*.012:0});
  // câmara
  var k=1-Math.exp(-(o.camK||4)*dt),pos,look;
  if(mode==='goal'&&o.focus>=0){var f=s.p[o.focus],fx=X(f.x),fz=Z(f.y);
    pos=portrait?tv.set(fx-210,95,fz*0.8):tv.set(fx,95,fz+230);look=[fx,22,fz];k=1-Math.exp(-2.5*dt)}
  else if(mode==='replay'){var gx=o.goalX;pos=tv.set(gx>0?CX+30:-CX-30,70,gx>0?-260:260);if(portrait)pos.set(gx>0?CX+140:-CX-140,80,b.y>CY?-140:140);look=[bx,6+b.h*.5,bz];k=o.snap?1:1-Math.exp(-5*dt)}
  else if(portrait){var nz1=Math.max(0,(bx-200)/300),tx=Math.max(-300,Math.min(420,bx));pos=tv.set(tx-560+nz1*110,430-nz1*90,bz*.5);look=[tx+80,0,bz*.85]}
  else{var nz=Math.max(0,(Math.abs(bx)-220)/280),tx2=Math.max(-330,Math.min(330,bx));pos=tv.set(tx2*.95,410-nz*90,850-nz*170);look=[tx2+(bx>0?1:-1)*nz*40,0,bz*.45+30]}
  if(o.intro>0){var a=o.intro,ang=a*1.9-0.2,rr=700+a*420;pos=tv.set(Math.sin(ang)*rr,130+a*520,Math.cos(ang)*rr);look=[0,12,0];k=1}
  if(dbgCam){pos=tv.set(dbgCam[0],dbgCam[1],dbgCam[2]);look=dbgCam.slice(3);k=1}
  if(snapNext){k=1;snapNext=false}
  camPos.lerp(pos,k);camLook.x+=(look[0]-camLook.x)*k;camLook.y+=(look[1]-camLook.y)*k;camLook.z+=(look[2]-camLook.z)*k;
  camera.position.copy(camPos);camera.lookAt(camLook);
  renderer.render(scene,camera);
}
var snapNext=false,dbgCam=null,lowQ=false;
function setLow(){if(lowQ)return;lowQ=true;renderer.shadowMap.enabled=false;renderer.setPixelRatio(1);renderer.setSize(W,H,false);
  scene.traverse(function(o){if(o.isLight)o.castShadow=false;if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){m.needsUpdate=true})}});
  shadows.forEach(function(sh){sh.visible=true})}function snapCam(){camPos.set(0,410,850);camLook.set(0,0,30);snapNext=true}
function resize(w,h,port){W=w;H=h;portrait=port;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=port?50:27;camera.updateProjectionMatrix()}
function project(x,y,h){tv.set(X(x),h,Z(y)).project(camera);return[(tv.x+1)/2*W,(1-tv.y)/2*H]}
return{setLow:setLow,debugCam:function(a){dbgCam=a},loadHumans:loadHumans,hasHumans:function(){return !!HUM},init:init,setTeams:setTeams,render:render,resize:resize,project:project,snapCam:snapCam};
})();

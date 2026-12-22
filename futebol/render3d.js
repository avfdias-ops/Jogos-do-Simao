// Motor gráfico 3D (three.js) do Simão Dias 19 · Futebol 27
var R3=(function(){
'use strict';
var T=THREE, FW=1600, FH=1040, CX=FW/2, CY=FH/2, GH=72, GD=34, BAR=48, KS=FW/1000;
var renderer, scene, camera, W=1, H=1, portrait=false;
var pl=[], shadows=[], ballM, ballSh, ring, arrow, crowdSets=[], lastBall=null;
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
  scene=new T.Scene();scene.background=new T.Color(0x070b1c);scene.fog=new T.Fog(0x0b1230,2600,5600);
  camera=new T.PerspectiveCamera(32,1,5,9000);
  scene.add(new T.HemisphereLight(0xe4ecff,0x2a4a26,0.55));
  var d=new T.DirectionalLight(0xfff6e6,0.9);d.position.set(-480,980,520);d.castShadow=true;
  d.shadow.mapSize.set(2048,2048);var sc=d.shadow.camera;sc.left=-CX-140;sc.right=CX+140;sc.top=CY+140;sc.bottom=-CY-140;sc.near=200;sc.far=2600;d.shadow.bias=-0.0006;d.shadow.normalBias=1.2;
  scene.add(d);scene.add(d.target);
  var d2=new T.DirectionalLight(0xcfe0ff,0.3);d2.position.set(420,600,-380);scene.add(d2);
  var d3=new T.DirectionalLight(0xbfd4ff,0.22);d3.position.set(0,380,-900);scene.add(d3);
  G.cyl=function(r1,r2,h){var k=r1+'_'+r2+'_'+h;return G[k]||(G[k]=new T.CylinderGeometry(r1,r2,h,8))};
  G.box=function(a,b,c){var k='b'+a+'_'+b+'_'+c;return G[k]||(G[k]=new T.BoxGeometry(a,b,c))};
  G.head=new T.SphereGeometry(4.6,14,10);G.hair=new T.SphereGeometry(4.95,14,8,0,Math.PI*2,0,Math.PI*0.52);
  G.hand=new T.SphereGeometry(1.7,8,6);G.shadow=new T.CircleGeometry(10,20);
  var blob=tex(64,64,function(c){var g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.5,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  G.shMat=new T.MeshBasicMaterial({map:blob,transparent:true,opacity:.5,depthWrite:false});G.shMat2=new T.MeshBasicMaterial({map:blob,transparent:true,opacity:.32,depthWrite:false});
  buildSky();buildPitch();buildGoals();buildStadium();buildExtras();buildBall();buildFx();
  var rt=tex(128,128,function(c,w,h){var g=c.createRadialGradient(64,64,30,64,64,63);g.addColorStop(0,'rgba(255,210,63,0)');g.addColorStop(.55,'rgba(255,210,63,.25)');g.addColorStop(.72,'rgba(255,232,120,1)');g.addColorStop(.82,'rgba(255,190,40,.9)');g.addColorStop(1,'rgba(255,170,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(255,255,255,.95)';for(var i=0;i<3;i++){c.save();c.translate(64,64);c.rotate(i*2.094);c.beginPath();c.moveTo(0,-62);c.lineTo(-7,-50);c.lineTo(7,-50);c.closePath();c.fill();c.restore()}});
  ring=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshBasicMaterial({map:rt,transparent:true,depthWrite:false,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.8;ring.renderOrder=2;scene.add(ring);
  arrow=new T.Group();var am=new T.MeshStandardMaterial({color:0xffd23f,emissive:0x8a5a00,roughness:.35,metalness:.1});
  var ac=new T.Mesh(new T.ConeGeometry(5.2,10,4),am);ac.rotation.x=Math.PI;arrow.add(ac);var ab=new T.Mesh(new T.CylinderGeometry(2.2,2.2,6,4),am);ab.position.y=7.5;arrow.add(ab);scene.add(arrow);
  linearize(scene);scene.background.convertSRGBToLinear();scene.fog.color.convertSRGBToLinear();
}

function glowTex(r,g,b){return tex(128,128,function(c){var gr=c.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.18,'rgba('+r+','+g+','+b+',.85)');gr.addColorStop(.45,'rgba('+r+','+g+','+b+',.22)');gr.addColorStop(1,'rgba('+r+','+g+','+b+',0)');c.fillStyle=gr;c.fillRect(0,0,128,128)})}
function buildSky(){
  var t=tex(16,512,function(c,w,h){var g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#050b20');g.addColorStop(.22,'#0b1942');g.addColorStop(.40,'#1a2c68');g.addColorStop(.48,'#36468e');g.addColorStop(.50,'#5b5a9e');g.addColorStop(.53,'#141c3e');g.addColorStop(1,'#04060e');c.fillStyle=g;c.fillRect(0,0,w,h)});
  var sky=new T.Mesh(new T.SphereGeometry(6000,32,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-10;scene.add(sky);
  var n=700,pos=new Float32Array(n*3);for(var i=0;i<n;i++){var th=Math.random()*Math.PI*2,ph=Math.acos(1-Math.random()*0.85),r=5600;pos[i*3]=Math.sin(ph)*Math.cos(th)*r;pos[i*3+1]=Math.cos(ph)*r;pos[i*3+2]=Math.sin(ph)*Math.sin(th)*r}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));
  scene.add(new T.Points(g,new T.PointsMaterial({color:0xcfd8ff,size:2,sizeAttenuation:false,fog:false,transparent:true,opacity:.8,depthWrite:false})));
}
function buildPitch(){
  var s=1.25,m=60;
  var t=tex((FW+2*m)*s,(FH+2*m)*s,function(c,w,h){
    c.fillStyle='#2a6b2e';c.fillRect(0,0,w,h);
    // faixas de corte (18) com bordas suaves + xadrez leve
    var N=24,sw=FW/N;
    for(var i=-3;i<N+3;i++){var x0=(m+i*sw)*s,gr=c.createLinearGradient(x0,0,x0+sw*s,0);
      if(i%2){gr.addColorStop(0,'#3f9a40');gr.addColorStop(.5,'#45a346');gr.addColorStop(1,'#3f9a40')}else{gr.addColorStop(0,'#2f8433');gr.addColorStop(.5,'#2c7e31');gr.addColorStop(1,'#2f8433')}
      c.fillStyle=gr;c.fillRect(x0,0,sw*s+1,h)}
    for(var j=-2;j<16;j++){c.fillStyle=j%2?'rgba(255,255,255,.016)':'rgba(0,0,0,.018)';c.fillRect(0,(m+j*FH/14)*s,w,FH/14*s+1)}
    // grão da relva
    var n=document.createElement('canvas');n.width=n.height=256;var nc=n.getContext('2d'),id=nc.createImageData(256,256);
    for(var q=0;q<id.data.length;q+=4){var v=Math.random();id.data[q]=v>.5?220:10;id.data[q+1]=v>.5?255:40;id.data[q+2]=v>.5?160:0;id.data[q+3]=Math.random()*30}
    nc.putImageData(id,0,0);c.fillStyle=c.createPattern(n,'repeat');c.fillRect(0,0,w,h);
    for(var k=0;k<5200;k++){c.fillStyle='rgba(18,48,14,'+(Math.random()*.10).toFixed(3)+')';var r=2+Math.random()*8;c.beginPath();c.arc(Math.random()*w,Math.random()*h,r,0,7);c.fill()}
    for(k=0;k<2400;k++){c.fillStyle='rgba(190,255,150,'+(Math.random()*.06).toFixed(3)+')';r=1+Math.random()*4;c.beginPath();c.arc(Math.random()*w,Math.random()*h,r,0,7);c.fill()}
    // zonas gastas (pequena área, marca de penálti, centro)
    function wear(x,y,rad,a){var gr=c.createRadialGradient(x,y,4,x,y,rad);gr.addColorStop(0,'rgba(126,112,62,'+a+')');gr.addColorStop(1,'rgba(126,112,62,0)');c.fillStyle=gr;c.fillRect(x-rad,y-rad,rad*2,rad*2)}
    wear((m+34)*s,h/2,100*s,.30);wear(w-(m+34)*s,h/2,100*s,.30);wear((m+140)*s,h/2,45*s,.22);wear(w-(m+140)*s,h/2,45*s,.22);wear(w/2,h/2,70*s,.12);
    // luz dos holofotes: centro mais claro, cantos mais escuros
    var lg=c.createRadialGradient(w/2,h/2,h*.15,w/2,h/2,w*.62);lg.addColorStop(0,'rgba(255,255,220,.07)');lg.addColorStop(.6,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,10,0,.28)');c.fillStyle=lg;c.fillRect(0,0,w,h);
    // linhas (com leve brilho de tinta)
    c.translate(m*s,m*s);c.scale(s,s);c.strokeStyle='rgba(250,252,246,.94)';c.fillStyle='rgba(250,252,246,.96)';c.lineWidth=3;c.shadowColor='rgba(255,255,255,.45)';c.shadowBlur=3;
    c.strokeRect(0,0,FW,FH);c.beginPath();c.moveTo(CX,0);c.lineTo(CX,FH);c.stroke();
    c.beginPath();c.arc(CX,CY,110,0,7);c.stroke();c.beginPath();c.arc(CX,CY,3.5,0,7);c.fill();
    [0,1].forEach(function(sd){var x0=sd?FW:0,d=sd?-1:1;
      c.strokeRect(Math.min(x0,x0+d*200),CY-250,200,500);c.strokeRect(Math.min(x0,x0+d*70),CY-125,70,250);
      c.beginPath();c.arc(x0+d*140,CY,3.5,0,7);c.fill();
      c.save();c.beginPath();c.rect(sd?x0-400:x0+200,0,200,FH);c.clip();c.beginPath();c.arc(x0+d*140,CY,90,0,7);c.stroke();c.restore();
      [0,FH].forEach(function(y){c.beginPath();c.arc(x0,y,12,sd?(y?Math.PI:Math.PI/2):(y?-Math.PI/2:0),sd?(y?Math.PI*1.5:Math.PI):(y?0:Math.PI/2));c.stroke()});
    });
  });
  var pm=new T.MeshPhongMaterial({map:t,shininess:7,specular:0x1c2a18});grassDetail(pm,(FW+2*m)/9,(FH+2*m)/9);var mesh=new T.Mesh(new T.PlaneGeometry(FW+2*m,FH+2*m),pm);mesh.rotation.x=-Math.PI/2;mesh.receiveShadow=true;scene.add(mesh);
  // relvado exterior com faixas e pista escura junto às bancadas
  var ot=tex(512,512,function(c,w,h){c.fillStyle='#24602a';c.fillRect(0,0,w,h);for(var i=0;i<16;i++){c.fillStyle=i%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.05)';c.fillRect(i*32,0,32,h)}});
  ot.wrapS=ot.wrapT=T.RepeatWrapping;ot.repeat.set(10*KS,7*KS);
  var outer=new T.Mesh(new T.PlaneGeometry(FW+1400,FH+1160),new T.MeshLambertMaterial({map:ot}));outer.rotation.x=-Math.PI/2;outer.position.y=-.4;outer.receiveShadow=true;scene.add(outer);
  var track=new T.Mesh(new T.PlaneGeometry(FW+1600,FH+1360),lam(0x1c2433));track.rotation.x=-Math.PI/2;track.position.y=-.8;scene.add(track);
}

function netTex(){var t=tex(64,64,function(c,w,h){c.clearRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(w,h);c.moveTo(w,0);c.lineTo(0,h);c.stroke()});t.wrapS=t.wrapT=T.RepeatWrapping;return t}
var nets=[];
function buildGoals(){
  var white=new T.MeshStandardMaterial({color:0xffffff,roughness:.28,metalness:.15}),nt=netTex();
  [0,1].forEach(function(sd){
    var gx=sd?CX:-CX,dir=sd?1:-1,bx=gx+dir*GD,grp=new T.Group();
    function post(x,z,r){var m=new T.Mesh(G.cyl(r,r,BAR),white);m.position.set(x,BAR/2,z);m.castShadow=true;grp.add(m)}
    post(gx,-GH,2);post(gx,GH,2);post(bx,-GH,.8);post(bx,GH,.8);
    var bar=new T.Mesh(G.cyl(2,2,GH*2+4),white);bar.rotation.x=Math.PI/2;bar.position.set(gx,BAR,0);bar.castShadow=true;grp.add(bar);
    var bar2=new T.Mesh(G.cyl(.8,.8,GH*2),white);bar2.rotation.x=Math.PI/2;bar2.position.set(bx,BAR,0);grp.add(bar2);
    [-GH,GH].forEach(function(z){var r=new T.Mesh(G.cyl(.8,.8,GD),white);r.rotation.z=Math.PI/2;r.position.set(gx+dir*GD/2,BAR,z);grp.add(r)});
    function netMat(rx,ry){var t=nt.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return new T.MeshLambertMaterial({map:t,transparent:true,alphaTest:.25,side:T.DoubleSide,depthWrite:false,opacity:.8})}
    var back=new T.Mesh(new T.PlaneGeometry(GH*2,BAR,16,6),netMat(GH*2/5,BAR/5));back.rotation.y=Math.PI/2;back.position.set(bx,BAR/2,0);grp.add(back);
    var top=new T.Mesh(new T.PlaneGeometry(GD,GH*2),netMat(GD/5,GH*2/5));top.rotation.x=-Math.PI/2;top.position.set(gx+dir*GD/2,BAR,0);grp.add(top);
    [-GH,GH].forEach(function(z){var sdn=new T.Mesh(new T.PlaneGeometry(GD,BAR),netMat(GD/5,BAR/5));sdn.position.set(gx+dir*GD/2,BAR/2,z);grp.add(sdn)});
    var base=back.geometry.attributes.position.array.slice();
    nets.push({mesh:back,base:base,dir:dir,t:0,z:0,y:0});
    scene.add(grp);
  });
}
function rippleNets(bx,by,bz,dt){
  nets.forEach(function(n,i){
    var inside=(n.dir>0?bx>CX+4:bx<-CX-4)&&Math.abs(bz)<GH+2&&by<BAR;
    if(inside&&n.t<=0.2&&Math.abs(bx)>CX+GD*.55){n.t=1;n.z=bz;n.y=by}
    if(n.t<=0&&!n.dirty)return;
    n.t=Math.max(0,n.t-dt*1.1);var a=n.mesh.geometry.attributes.position,arr=a.array,amp=n.t>0?16*n.t*Math.cos((1-n.t)*14):0;
    for(var k=0;k<arr.length;k+=3){var lx=n.base[k],ly=n.base[k+1];// plano local: x→ -z mundo (rodado), y→altura
      var dz=(-lx)-n.z,dy=(ly+BAR/2)-n.y,f=Math.exp(-(dz*dz+dy*dy)/(2*26*26));arr[k+2]=n.base[k+2]+amp*f}
    a.needsUpdate=true;n.dirty=n.t>0;
  });
}


// ---------- v9: detalhe da relva, adeptos animados, bandeiras, flashes, ecrã gigante ----------
function grassDetail(mat,rx,ry){
  var dt=tex(256,256,function(c,w,h){var id=c.createImageData(w,h),d=id.data;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var o=(y*w+x)*4,v=128+(Math.random()-.5)*90+Math.sin(x*.9+Math.sin(y*.21)*3)*14;d[o]=d[o+1]=d[o+2]=v;d[o+3]=255}c.putImageData(id,0,0);
    for(var k=0;k<900;k++){c.strokeStyle='rgba('+(Math.random()<.5?'255,255,255':'0,0,0')+','+(.08+Math.random()*.12).toFixed(2)+')';c.lineWidth=1;var x0=Math.random()*w,y0=Math.random()*h;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+(Math.random()-.5)*3,y0-3-Math.random()*5);c.stroke()}});
  dt.wrapS=dt.wrapT=T.RepeatWrapping;
  mat.onBeforeCompile=function(sh){sh.uniforms.uDet={value:dt};sh.uniforms.uRep={value:new T.Vector2(rx,ry)};
    sh.fragmentShader='uniform sampler2D uDet;uniform vec2 uRep;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat dd=texture2D(uDet,vUv*uRep).r;float dd2=texture2D(uDet,vUv*uRep*0.23+0.37).r;diffuseColor.rgb*=mix(0.80,1.16,dd)*mix(0.92,1.06,dd2);')};
  mat.customProgramCacheKey=function(){return 'grass9'};
}
var crowdSets=[],crowdUp=false,crowdT=0;
function crowdAnim(t,hype){var want=hype?(Math.sin(t*14)>0):false;if(want!==crowdUp){crowdUp=want;crowdSets.forEach(function(cs){cs.mats.forEach(function(m){m.map=crowdUp?cs.u:cs.n})})}}
function recolorCrowd(cs,bias){if(cs.bias.join()===bias.join())return;cs.bias=bias;[[cs.n,false],[cs.u,true]].forEach(function(a){var cv=a[0].image,c=cv.getContext('2d');drawCrowd2(c,cv.width,cv.height,bias,a[1],cs.seed);a[0].needsUpdate=true})}
var drawCrowd2=null,flagsW=[],flashes=null,jumbo=[],jumboKey='',jumboT=0,camZoom=1;
function flagTex(c1,c2){return tex(128,80,function(c,w,h){c.fillStyle=c1;c.fillRect(0,0,w,h);c.fillStyle=c2;c.fillRect(0,h*.36,w,h*.28);c.fillRect(w*.3,0,w*.14,h)})}
function buildExtras(){
  // bandeirolas de canto
  var poleM=new T.MeshStandardMaterial({color:0xf2f2f2,roughness:.4});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){var x=q[0]*CX,z=q[1]*CY;var p=new T.Mesh(G.cyl(.5,.5,26),poleM);p.position.set(x,13,z);p.castShadow=true;scene.add(p);
    var g=new T.PlaneGeometry(10,7,6,2);g.translate(5,0,0);var f=new T.Mesh(g,new T.MeshLambertMaterial({color:0xffd23f,side:T.DoubleSide}));f.position.set(x,22.5,z);scene.add(f);flagsW.push({m:f,base:g.attributes.position.array.slice(),amp:1.2,sp:7,ph:x*.01+z*.02})});
  // bancos de suplentes do lado de lá
  var benchM=new T.MeshStandardMaterial({color:0x1b2233,roughness:.6}),glass=new T.MeshStandardMaterial({color:0x9fd3ff,transparent:true,opacity:.28,roughness:.1,metalness:.2,side:T.DoubleSide});
  [-1,1].forEach(function(sd){var g=new T.Group();var back=new T.Mesh(G.box(80,20,2),benchM);back.position.set(0,10,-8);g.add(back);
    var roof=new T.Mesh(new T.PlaneGeometry(80,18),glass);roof.rotation.x=-Math.PI/2+.25;roof.position.set(0,21,-1);g.add(roof);
    [-40,40].forEach(function(x){var w=new T.Mesh(new T.PlaneGeometry(18,20),glass);w.rotation.y=Math.PI/2;w.position.set(x,10,-1);g.add(w)});
    var seatM=new T.MeshStandardMaterial({color:sd<0?0xe63946:0x3aa0ff,roughness:.5});for(var i=0;i<7;i++){var st=new T.Mesh(G.box(8,3,6),seatM);st.position.set(-33+i*11,6,-4);g.add(st);var sb=new T.Mesh(G.box(8,8,1.5),seatM);sb.position.set(-33+i*11,10,-6.8);g.add(sb)}
    g.position.set(sd*220,0,-CY-30);scene.add(g)});
  // bandeiras grandes a abanar nos topos
  [[-1,0xe63946,0xffffff],[1,0x3aa0ff,0xffffff]].forEach(function(a,k){for(var i=0;i<3;i++){var g=new T.PlaneGeometry(46,28,10,3);g.translate(23,0,0);
    var m=new T.Mesh(g,new T.MeshLambertMaterial({map:flagTex('#'+a[1].toString(16).padStart(6,'0'),'#'+a[2].toString(16).padStart(6,'0')),side:T.DoubleSide}));
    var z=(i-1)*320;m.position.set(a[0]*(CX+230),150,z);m.rotation.y=a[0]>0?Math.PI:0;scene.add(m);var pole=new T.Mesh(G.cyl(.7,.7,60),poleM);pole.position.set(m.position.x,128,z);scene.add(pole);
    flagsW.push({m:m,base:g.attributes.position.array.slice(),amp:3.2,sp:4.5,ph:i*1.7+k,side:a[0],team:k,map:m.material.map})}});
  // flashes de máquinas fotográficas nas bancadas
  var n=160,pos=new Float32Array(n*3),col=new Float32Array(n*3);
  for(var i=0;i<n;i++){var r=Math.random(),x,y,z;
    if(r<.45){x=(Math.random()-.5)*(FW+200);z=-CY-90-Math.random()*240;y=25+(-z-CY-70)*.62}
    else if(r<.75){var sd=Math.random()<.5?-1:1;x=sd*(CX+110+Math.random()*230);z=(Math.random()-.5)*(FH+180);y=25+(Math.abs(x)-CX-90)*.62}
    else{x=(Math.random()-.5)*(FW+200);z=CY+90+Math.random()*240;y=25+(z-CY-70)*.62}
    pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
  var pm=new T.Points(g,new T.PointsMaterial({size:26,map:glowTex(255,255,255),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));pm.frustumCulled=false;scene.add(pm);
  flashes={p:pm,col:col,n:n,life:new Float32Array(n)};
  // ecrãs gigantes nos cantos do lado de lá
  [-1,1].forEach(function(sd){var cv=document.createElement('canvas');cv.width=512;cv.height=256;var t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;
    var g=new T.Group(),frame=new T.Mesh(G.box(150,80,6),new T.MeshStandardMaterial({color:0x151a26,roughness:.5,metalness:.3}));g.add(frame);
    var sc=new T.Mesh(new T.PlaneGeometry(140,70),new T.MeshBasicMaterial({map:t,toneMapped:false}));sc.position.z=3.2;g.add(sc);
    var leg=new T.Mesh(G.cyl(3,3,150),new T.MeshStandardMaterial({color:0x596273,roughness:.5}));leg.position.y=-110;g.add(leg);
    g.position.set(sd*(CX+250),330,-CY-250);g.lookAt(0,120,120);scene.add(g);jumbo.push({cv:cv,t:t,sd:sd})});
  drawJumbo('','',0,0,'');
}
function drawJumbo(a,b,sa,sb,clock,goal){jumbo.forEach(function(J){var c=J.cv.getContext('2d'),w=512,h=256;var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1640');g.addColorStop(1,'#050915');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.textAlign='center';c.textBaseline='middle';
  if(goal){c.fillStyle='#ffd23f';c.font='900 110px Arial';c.fillText('GOLO!',w/2,h/2+6)}
  else if(!a){c.fillStyle='#ffd23f';c.font='900 70px Arial';c.fillText('SIMÃO DIAS 19',w/2,92);c.fillStyle='#fff';c.font='900 60px Arial';c.fillText('FUTEBOL 27',w/2,176)}
  else{c.fillStyle='#fff';c.font='900 46px Arial';c.fillText(a,110,70);c.fillText(b,402,70);c.font='900 110px Arial';c.fillText(sa+' - '+sb,w/2,150);c.fillStyle='#ffd23f';c.font='900 38px Arial';c.fillText(clock,w/2,224)}
  c.fillStyle='rgba(0,0,0,.28)';for(var y=0;y<h;y+=3)c.fillRect(0,y,w,1);J.t.needsUpdate=true})}
function $t(id){var e=document.getElementById(id);return e?e.textContent.trim():''}
function extrasUpdate(dt,t,hype,s,mode){
  flagsW.forEach(function(F){var a=F.m.geometry.attributes.position,arr=a.array,b=F.base;for(var k=0;k<arr.length;k+=3){var x=b[k],f=x/(F.amp>2?46:10);arr[k+2]=b[k+2]+Math.sin(t*F.sp+x*.25+F.ph)*F.amp*f;arr[k+1]=b[k+1]+Math.sin(t*F.sp*.7+x*.18+F.ph)*F.amp*.25*f}a.needsUpdate=true});
  if(flashes){var bx=s&&s.b?Math.abs(X(s.b.x)):0,rate=hype?60:(bx>300?6:1.2);for(var i=0;i<flashes.n;i++){var L=flashes.life[i];if(L>0){L-=dt;flashes.life[i]=L}else if(Math.random()<rate*dt/flashes.n*8){L=flashes.life[i]=.09}var v=L>0?1:0;flashes.col[i*3]=flashes.col[i*3+1]=flashes.col[i*3+2]=v}flashes.p.geometry.attributes.color.needsUpdate=true}
  jumboT-=dt;if(jumboT<=0&&jumbo.length){jumboT=.4;var goal=mode==='goal'&&Math.sin(t*6)>-.2;var key=[$t('hn'),$t('an'),$t('hs'),$t('as'),$t('clock'),goal].join('|');if(key!==jumboKey){jumboKey=key;drawJumbo($t('hn'),$t('an'),$t('hs'),$t('as'),$t('clock'),goal)}}
}
function setCrowdTeams(shirts){if(!shirts||!shirts[0]||!drawCrowd2)return;var A=[shirts[0].c1,shirts[0].c2||'#ffffff'],B=[shirts[1].c1,shirts[1].c2||'#ffffff'];
  recolorCrowd(crowdSets[0],[A[0],A[1],A[0]]);recolorCrowd(crowdSets[1],[B[0],B[1],B[0]]);recolorCrowd(crowdSets[2],[A[0],B[0],A[1],B[1]]);
  flagsW.forEach(function(F){if(F.map){var C=F.team?B:A;var cv=F.map.image,c=cv.getContext('2d');c.fillStyle=C[0];c.fillRect(0,0,cv.width,cv.height);c.fillStyle=C[1];c.fillRect(0,cv.height*.36,cv.width,cv.height*.28);c.fillRect(cv.width*.3,0,cv.width*.14,cv.height);F.map.needsUpdate=true}})}

var boards=[],ledBands=[],glows=[];
function buildStadium(){
  // painéis LED à volta do relvado
  var ad=tex(2048,64,function(c,w,h){var segs=[['#0b3d1f','#16a34a','#ffd23f','SIMÃO DIAS 19'],['#101c4d','#2453d6','#ffffff','FUTEBOL 27'],['#3b0a0f','#e63946','#ffffff','GOLO!'],['#2a0b4d','#7b2ff7','#7CFC00','⚽ CRAQUE ⚽'],['#06323a','#0fb5c9','#ffffff','MAPA DO MUNDO'],['#3b2a00','#f2a900','#111111','AFS ⭐ 19'],['#101c4d','#e63946','#ffffff','FAIR PLAY'],['#0b3d1f','#ffd23f','#0b3d1f','JOGOS DO SIMÃO']];
    var sw=w/segs.length;segs.forEach(function(sg,i){var g=c.createLinearGradient(i*sw,0,i*sw+sw,0);g.addColorStop(0,sg[0]);g.addColorStop(.5,sg[1]);g.addColorStop(1,sg[0]);c.fillStyle=g;c.fillRect(i*sw,0,sw,h);
      c.fillStyle='rgba(255,255,255,.12)';c.fillRect(i*sw,0,sw,h*.42);c.fillStyle=sg[2];c.font='900 32px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(sg[3],i*sw+sw/2,h/2+2)});
    c.fillStyle='rgba(0,0,0,.22)';for(var y=0;y<h;y+=3)c.fillRect(0,y,w,1);for(var x=0;x<w;x+=3)c.fillRect(x,0,1,h)});
  ad.wrapS=T.RepeatWrapping;
  function board(len,x,z,ry){var t=ad.clone();t.needsUpdate=true;t.wrapS=T.RepeatWrapping;t.repeat.set(len/900,1);boards.push(t);var g=new T.Group();
    var m=new T.Mesh(new T.PlaneGeometry(len,16),new T.MeshBasicMaterial({map:t,toneMapped:false}));m.position.y=8;g.add(m);
    g.position.set(x,0,z);g.rotation.y=ry;scene.add(g)}
  board(FW+120,0,-CY-48,0);board(FW+120,0,CY+48,Math.PI);board(FH+140,-CX-62,0,Math.PI/2);board(FH+140,CX+62,0,-Math.PI/2);
  // bancadas com adeptos
  var cols=['#e63946','#f1faee','#ffd23f','#3aa0ff','#ff7a00','#9b5de5','#2ec4b6','#ffffff','#d81e2c','#0b7a3b','#1d3557','#ff4d8d'];
  var skins=['#f1c27d','#c68642','#8d5524','#e0ac69','#ffdbac','#6b4226'];
  // adeptos: pessoas com cabeça, ombros, cachecóis e bandeirinhas; variante "festa" com braços no ar
  function drawCrowd(c,w,h,bias,up,seed){var rnd=(function(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})(seed);
    c.fillStyle='#10131d';c.fillRect(0,0,w,h);var rh=32,sw=16;
    for(var r=0;r<h/rh;r++){var y0=r*rh;
      var sg=c.createLinearGradient(0,y0,0,y0+rh);sg.addColorStop(0,'#2a3044');sg.addColorStop(.7,'#1c2131');sg.addColorStop(.72,'#0b0d14');sg.addColorStop(1,'#151925');c.fillStyle=sg;c.fillRect(0,y0,w,rh);
      for(var i=0;i<w/sw;i++){var x=i*sw+(r%2)*sw/2+rnd()*2.5;if(rnd()<.06){c.fillStyle='rgba(255,255,255,.06)';c.fillRect(x+1,y0+14,sw-3,10);continue}
        var col=rnd()<.78?bias[(rnd()*bias.length)|0]:cols[(rnd()*cols.length)|0],sk=skins[(rnd()*skins.length)|0],hair=['#1b120b','#3b2412','#0d0d0d','#6b4a2a','#c99a4a'][(rnd()*5)|0];
        var jump=up?(rnd()*5|0):0,y=y0+9-jump,arms=up?rnd()<.75:rnd()<.07;
        c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x+2,y+12,sw-3,rh-14);
        c.fillStyle=col;c.beginPath();c.moveTo(x+1,y+rh-6);c.lineTo(x+1.5,y+12);c.quadraticCurveTo(x+sw/2,y+7,x+sw-1.5,y+12);c.lineTo(x+sw-1,y+rh-6);c.fill();
        c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+3,y+12,sw-6,2);
        if(arms){c.strokeStyle=col;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x+2,y+13);c.lineTo(x-1+rnd()*2,y-3);c.moveTo(x+sw-2,y+13);c.lineTo(x+sw+1-rnd()*2,y-3);c.stroke();c.fillStyle=sk;c.beginPath();c.arc(x-.5,y-4,1.8,0,7);c.arc(x+sw+.5,y-4,1.8,0,7);c.fill();
          if(up&&rnd()<.35){c.fillStyle=bias[0];c.fillRect(x-2,y-9,sw+4,4);c.fillStyle=bias[1%bias.length];c.fillRect(x+2,y-9,3,4);c.fillRect(x+sw-5,y-9,3,4)}}
        else if(rnd()<.12){c.fillStyle=bias[0];c.fillRect(x,y+13,sw,3);c.fillStyle=bias[1%bias.length];c.fillRect(x+3,y+13,2,3);c.fillRect(x+sw-5,y+13,2,3)}
        c.fillStyle=sk;c.beginPath();c.arc(x+sw/2,y+5.5,4.2,0,7);c.fill();
        c.fillStyle=hair;c.beginPath();c.arc(x+sw/2,y+4.4,4.3,Math.PI*1.05,Math.PI*1.95);c.fill();
        if(rnd()<.1){c.fillStyle=bias[(rnd()*bias.length)|0];c.beginPath();c.arc(x+sw/2,y+3.6,4.6,Math.PI,0);c.fill()}}
      if(rnd()<.35&&!up){var fx=rnd()*w,fw=60+rnd()*80;c.fillStyle=bias[0];c.fillRect(fx,y0+rh-12,fw,8);c.fillStyle=bias[1%bias.length];c.font='900 7px Arial';c.fillText('★ ★ ★',fx+6,y0+rh-5)}}
    var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(255,255,255,.03)');c.fillStyle=g;c.fillRect(0,0,w,h)}
  function crowdSet(bias,seed){var n=tex(1024,512,function(c,w,h){drawCrowd(c,w,h,bias,false,seed)}),u=tex(1024,512,function(c,w,h){drawCrowd(c,w,h,bias,true,seed)});
    [n,u].forEach(function(t){t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding});var cs={n:n,u:u,bias:bias,seed:seed,mats:[]};crowdSets.push(cs);return cs}
  drawCrowd2=drawCrowd;
  var tA=crowdSet(['#e63946','#ffffff','#d81e2c'],11),tB=crowdSet(['#3aa0ff','#ffffff','#1d3557'],22),tC=crowdSet(['#e63946','#3aa0ff','#ffffff','#ffd23f'],33);
  var led=tex(1024,32,function(c,w,h){c.fillStyle='#050812';c.fillRect(0,0,w,h);var tx=['SIMÃO DIAS 19','⚽','FUTEBOL 27','⚽','VAMOS!','⚽'];c.font='900 22px Arial,sans-serif';c.textBaseline='middle';var x=10;
    for(var i=0;x<w;i++){var s=tx[i%tx.length];c.fillStyle=['#ffd23f','#ffffff','#3aa0ff','#ffffff','#ff4d5a','#ffffff'][i%6];c.fillText(s,x,h/2+1);x+=c.measureText(s).width+26}
    c.fillStyle='rgba(0,0,0,.3)';for(var y=0;y<h;y+=2)c.fillRect(0,y,w,1)});led.wrapS=T.RepeatWrapping;
  var roofM=new T.MeshLambertMaterial({color:0x2b3242,side:T.DoubleSide}),wallM=lam(0x10141e),stripM=new T.MeshBasicMaterial({color:0xfff3d1,toneMapped:false}),trussM=lam(0x596273);
  function stand(len,depth,x,z,ry,ct,noRoof){
    var g=new T.Group(),a1=0.5,d1=depth*.52,a2=0.68,d2=depth*.5;
    function tier(cs,ln,dp,ang,y0,z0){var geo=new T.PlaneGeometry(ln,dp),uv=geo.attributes.uv;for(var q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*ln/560,uv.getY(q)*dp/190);
      var mt=new T.MeshLambertMaterial({map:cs.n});mt.userData.lin=1;cs.mats.push(mt);var m=new T.Mesh(geo,mt);m.rotation.x=-ang;m.position.set(0,y0+Math.sin(ang)*dp/2,z0-Math.cos(ang)*dp/2);g.add(m);
      return [y0+Math.sin(ang)*dp,z0-Math.cos(ang)*dp]}
    var wall=new T.Mesh(new T.PlaneGeometry(len,16),wallM);wall.position.set(0,8,0);g.add(wall);
    var e1=tier(ct,len,d1,a1,16,0);
    // faixa LED entre os dois anéis
    var lt=led.clone();lt.needsUpdate=true;lt.wrapS=T.RepeatWrapping;lt.repeat.set(len/700,1);ledBands.push(lt);
    var band=new T.Mesh(new T.PlaneGeometry(len,16),new T.MeshBasicMaterial({map:lt,toneMapped:false}));band.position.set(0,e1[0]+8,e1[1]-2);g.add(band);
    var face=new T.Mesh(new T.PlaneGeometry(len,22),wallM);face.position.set(0,e1[0]+11,e1[1]-3);face.position.z-=.5;g.add(face);
    var e2=tier(ct,len,d2,a2,e1[0]+22,e1[1]-14);
    var back=new T.Mesh(new T.PlaneGeometry(len,e2[0]+60),wallM);back.position.set(0,(e2[0]+60)/2,e2[1]-2);g.add(back);
    // cobertura com luzes na borda
    var ry0=e2[0]+70,rz0=e2[1]-10,rd=d2*1.15;
    if(!noRoof){var roof=new T.Mesh(new T.PlaneGeometry(len,rd),roofM);roof.rotation.x=Math.PI/2+0.12;roof.position.set(0,ry0-Math.sin(.12)*rd/2,rz0+rd/2);g.add(roof);
    var strip=new T.Mesh(G.box(len,2.4,2.4),stripM);strip.position.set(0,ry0-Math.sin(.12)*rd-1.5,rz0+rd*Math.cos(.12));g.add(strip);
    for(var i=-len/2+40;i<len/2;i+=120){var tr=new T.Mesh(G.box(3,3,rd),trussM);tr.position.set(i,ry0-Math.sin(.12)*rd/2-3,rz0+rd/2);tr.rotation.x=.12;g.add(tr)}}
    g.position.set(x,0,z);g.rotation.y=ry;scene.add(g)}
  stand(FW+300,340,0,-CY-70,0,tA);stand(FW+300,340,0,CY+70,Math.PI,tC,true);stand(FH+260,320,-CX-90,0,Math.PI/2,tA);stand(FH+260,320,CX+90,0,-Math.PI/2,tB);
  // cantos
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){var ox=q[0],oz=q[1];stand(330,320,ox*(CX+140),oz*(CY+120),Math.atan2(-ox,-oz),q[0]>0?tB:tA,oz>0)});
  // torres de iluminação com brilho
  var pole=new T.MeshStandardMaterial({color:0x9aa3ad,roughness:.5,metalness:.6});
  var lampT=tex(128,64,function(c,w,h){c.fillStyle='#1d222c';c.fillRect(0,0,w,h);for(var y=0;y<4;y++)for(var x=0;x<8;x++){var gr=c.createRadialGradient(8+x*16,8+y*16,0,8+x*16,8+y*16,8);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,'#fff2c4');gr.addColorStop(1,'#806a3a');c.fillStyle=gr;c.beginPath();c.arc(8+x*16,8+y*16,6.5,0,7);c.fill()}});
  var lampM=new T.MeshBasicMaterial({map:lampT,toneMapped:false}),gt=glowTex(255,240,200);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){var x=q[0]*(CX+330),z=q[1]*(CY+330);var p=new T.Mesh(G.cyl(4,7,520),pole);p.position.set(x,260,z);scene.add(p);
    var l=new T.Mesh(G.box(96,48,6),lampM);l.position.set(x,535,z);l.lookAt(0,0,0);scene.add(l);
    var sp=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xfff1d0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.9}));sp.scale.set(360,360,1);sp.position.set(x*.985,535,z*.985);scene.add(sp);glows.push(sp);
    var sp2=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xaecbff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.35}));sp2.scale.set(900,900,1);sp2.position.copy(sp.position);scene.add(sp2);glows.push(sp2)});
}

function ballTex(){
  // bola clássica: 12 pentágonos pretos (vértices do icosaedro) + 20 hexágonos brancos, com costuras
  var P=[],phi=(1+Math.sqrt(5))/2,V=[[-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]];
  V.forEach(function(v){var l=Math.hypot(v[0],v[1],v[2]);P.push([v[0]/l,v[1]/l,v[2]/l,1])});
  for(var i=0;i<12;i++)for(var j=i+1;j<12;j++)for(var k=j+1;k<12;k++){var a=P[i],b=P[j],c=P[k];var dab=a[0]*b[0]+a[1]*b[1]+a[2]*b[2],dbc=b[0]*c[0]+b[1]*c[1]+b[2]*c[2],dac=a[0]*c[0]+a[1]*c[1]+a[2]*c[2];
    if(dab>.4&&dbc>.4&&dac>.4){var x=a[0]+b[0]+c[0],y=a[1]+b[1]+c[1],z=a[2]+b[2]+c[2],l=Math.hypot(x,y,z);P.push([x/l,y/l,z/l,0])}}
  var W=512,H=256,cv=document.createElement('canvas');cv.width=W;cv.height=H;var cx=cv.getContext('2d'),im=cx.createImageData(W,H),d=im.data;
  for(var py=0;py<H;py++){var th=(py+.5)/H*Math.PI,st=Math.sin(th),ct=Math.cos(th);for(var px=0;px<W;px++){var ph=(px+.5)/W*Math.PI*2,X=-Math.cos(ph)*st,Y=ct,Z=Math.sin(ph)*st;
    var b1=-2,b2=-2,bi=0;for(var q=0;q<P.length;q++){var p=P[q],dd=(p[0]*X+p[1]*Y+p[2]*Z)*(p[3]?1.035:1);if(dd>b1){b2=b1;b1=dd;bi=q}else if(dd>b2)b2=dd}
    var pent=P[bi][3],seam=b1-b2<.012,o=(py*W+px)*4,v;
    if(seam)v=pent?40:150;else if(pent)v=24;else v=246-(1-b1)*60;
    d[o]=v;d[o+1]=v;d[o+2]=pent&&!seam?v+6:v;d[o+3]=255}}
  cx.putImageData(im,0,0);var t=new T.CanvasTexture(cv);return t;
}
var trail=[],trailPts=[];
function buildBall(){
  ballM=new T.Mesh(new T.SphereGeometry(3.6,24,16),new T.MeshStandardMaterial({map:ballTex(),roughness:.38,metalness:0}));ballM.castShadow=true;scene.add(ballM);
  ballSh=new T.Mesh(new T.CircleGeometry(4.5,16),G.shMat);ballSh.rotation.x=-Math.PI/2;ballSh.position.y=.5;scene.add(ballSh);
  var gt=glowTex(255,255,255);
  for(var i=0;i<12;i++){var s=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xfff6c8,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));s.scale.set(9,9,1);scene.add(s);trail.push(s)}
}
// confetes e fogo de artifício nos golos
var FX=null;
function buildFx(){
  var n=900,g=new T.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*3);
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
  var dot=tex(32,32,function(c){c.fillStyle='#fff';c.beginPath();c.arc(16,16,14,0,7);c.fill()});
  var pts=new T.Points(g,new T.PointsMaterial({size:13,map:dot,vertexColors:true,transparent:true,alphaTest:.3,depthWrite:false,toneMapped:false}));pts.frustumCulled=false;pts.visible=false;scene.add(pts);
  FX={pts:pts,pos:pos,col:col,v:new Float32Array(n*3),life:new Float32Array(n),n:n,next:0,active:0,lastMode:'',boomT:0};
}
var FXC=[[1,.82,.25],[1,1,1],[.9,.22,.27],[.23,.63,1],[.18,.77,.71],[.61,.36,.9],[1,.48,0]];
function fxEmit(x,y,z,vx,vy,vz,spread,c){var i=FX.next;FX.next=(FX.next+1)%FX.n;var k=i*3;FX.pos[k]=x;FX.pos[k+1]=y;FX.pos[k+2]=z;
  FX.v[k]=vx+(Math.random()-.5)*spread;FX.v[k+1]=vy+(Math.random()-.5)*spread;FX.v[k+2]=vz+(Math.random()-.5)*spread;FX.life[i]=2.2+Math.random()*1.5;
  c=c||FXC[(Math.random()*FXC.length)|0];FX.col[k]=c[0];FX.col[k+1]=c[1];FX.col[k+2]=c[2];FX.active=4}
function fxGoal(side){for(var i=0;i<380;i++)fxEmit(side*(CX-40)+(Math.random()-.5)*160,140+Math.random()*120,(Math.random()-.5)*360,0,-20,0,60);FX.boomT=0;FX.booms=6}
function fxBoom(x,y,z){var c=FXC[(Math.random()*FXC.length)|0];for(var i=0;i<70;i++){var a=Math.random()*Math.PI*2,b=Math.acos(Math.random()*2-1),sp=120+Math.random()*40;fxEmit(x,y,z,Math.sin(b)*Math.cos(a)*sp,Math.cos(b)*sp,Math.sin(b)*Math.sin(a)*sp,10,c)}}
function fxUpdate(dt,side){if(!FX||FX.active<=0){if(FX)FX.pts.visible=false;return}FX.active-=dt;FX.pts.visible=true;
  if(FX.booms>0){FX.boomT-=dt;if(FX.boomT<=0){FX.boomT=.35;FX.booms--;fxBoom(side*(CX+120+Math.random()*200),420+Math.random()*200,(Math.random()-.5)*700)}}
  for(var i=0;i<FX.n;i++){if(FX.life[i]<=0)continue;var k=i*3;FX.life[i]-=dt;
    if(FX.life[i]<=0){FX.pos[k+1]=-999;continue}
    FX.v[k+1]-=60*dt;FX.v[k]*=.985;FX.v[k+2]*=.985;FX.v[k+1]=Math.max(FX.v[k+1],-55);
    FX.pos[k]+=FX.v[k]*dt+Math.sin(FX.life[i]*7+i)*.4;FX.pos[k+1]+=FX.v[k+1]*dt;FX.pos[k+2]+=FX.v[k+2]*dt;if(FX.pos[k+1]<1){FX.pos[k+1]=1;FX.v[k]=FX.v[k+1]=FX.v[k+2]=0}}
  FX.pts.geometry.attributes.position.needsUpdate=true;FX.pts.geometry.attributes.color.needsUpdate=true}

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
  var m=new T.MeshStandardMaterial({color:0xffffff,roughness:.62,metalness:0,skinning:true});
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
    'vec4 diffuseColor = vec4( col, opacity );'].join('\n')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat rimF=1.0-max(dot(normal,normalize(vViewPosition)),0.0);totalEmissiveRadiance+=diffuseColor.rgb*pow(rimF,2.6)*0.55+vec3(0.02,0.025,0.035);');
  };
  m.customProgramCacheKey=function(){return 'kit2'};
  return m;
}
function makeHuman(o){
  var root=T.SkeletonUtils.clone(HUM.scene),mat=kitMat(o),bones={};
  root.traverse(function(n){if(n.isMesh){n.material=mat;n.castShadow=true;var gm=n.geometry;if(!gm.userData.bs){gm.computeBoundingSphere();gm.boundingSphere.radius*=1.7;gm.userData.bs=1}n.frustumCulled=true}if(n.isBone)bones[n.name.replace('mixamorig','')]=n});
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
  lastTeams=[shirts,gk,o];o=o||{};try{setCrowdTeams(shirts)}catch(e){}
  pl.forEach(function(m){scene.remove(m)});shadows.forEach(function(m){scene.remove(m)});pl=[];shadows=[];
  var skins=[0xf1c27d,0xc68642,0x8d5524,0xe0ac69,0xffdbac,0x6b4226],hairs=[0x3b2412,0x111111,0x5a3a1a,0xd9a441,0x222222,0x7a4a20];
  var boots=[0xff3b6b,0x22d3ee,0xffd23f,0x111111,0xffffff,0x7CFC00,0xff7a00,0x9b5de5];
  var nums=o.nums||[1,4,7,8,9],NP=nums.length,HI=o.heroIdx!=null?o.heroIdx:NP-1;
  for(var t=0;t<2;t++)for(var i=0;i<NP;i++){
    var s=shirts[t],isGK=i===0,shirt=isGK?(s.gk||gk[t]):s.c1,k=t*NP+i;
    var hs=o.heroes?o.heroes[t]:(o.hero&&t===0?{num:19,name:o.heroName||'SIMÃO',simao:1}:null),hero=!!hs&&i===HI,sim=hero&&!!hs.simao;
    var spec={shirt:shirt,trim:isGK?'#222222':s.c2,shorts:isGK?'#222222':(s.shorts||(s.c2==='#ffffff'&&lum(s.c1)>200?'#1d2733':s.c2)),socks:isGK?'#222222':s.c1,
      skin:sim?0xe5b48a:skins[(i*3+t*2)%6],hair:sim?0x24170d:hairs[(i*2+t*3)%6],num:hero?hs.num:nums[i],name:hero?hs.name:'',gk:isGK,
      boot:sim?0xff3b6b:boots[(k*3)%8],hairStyle:sim?2:(k*7)%3,beard:!sim&&((k*5)%4===1),numCol:'#fff'};
    var m=HUM?makeHuman(spec):makePlayer(spec);
    linearize(m);scene.add(m);pl.push(m);
    var sh=new T.Mesh(G.shadow,HUM&&!lowQ?G.shMat2:G.shMat);sh.rotation.x=-Math.PI/2;sh.position.y=.5;if(HUM&&!lowQ)sh.scale.setScalar(.75);scene.add(sh);shadows.push(sh);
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
  if(showing||camera.fov!==(portrait?50:27)){camera.fov=portrait?50:27;camera.updateProjectionMatrix()}
  showing=false;
  for(var i=0;i<pl.length&&i<s.p.length;i++){pl[i].visible=shadows[i].visible=true;(pl[i].userData.hum?animHuman:animate)(pl[i],s.p[i],dt,t);var hu=pl[i].userData.hum&&!lowQ;shadows[i].position.set(X(s.p[i].x)+(hu?0:3),.5,Z(s.p[i].y)+(hu?0:2))}
  var b=s.b,bx=X(b.x),bz=Z(b.y);
  if(lastBall){var dx=bx-lastBall[0],dz=bz-lastBall[1];if(Math.abs(dx)+Math.abs(dz)<60){ballM.rotation.x+=dz/3.6;ballM.rotation.z-=dx/3.6}}
  lastBall=[bx,bz];
  ballM.position.set(bx,3.6+b.h,bz);ballSh.position.set(bx+b.h*.25,.5,bz+b.h*.15);var sc=Math.max(.4,1-b.h/90);ballSh.scale.set(sc,sc,sc);
  // rasto da bola nos remates fortes
  var bp=new T.Vector3(bx,3.6+b.h,bz),spd=trailPts.length?bp.distanceTo(trailPts[0])/Math.max(dt,1e-3):0;trailPts.unshift(bp);if(trailPts.length>trail.length)trailPts.pop();
  var tOn=mode!=='replay'||true;trailHot=spd>420&&tOn?Math.min(1,trailHot+dt*8):Math.max(0,trailHot-dt*4);
  for(var q=0;q<trail.length;q++){var tp=trailPts[Math.min(q,trailPts.length-1)];trail[q].position.copy(tp);trail[q].material.opacity=trailHot*(1-q/trail.length)*.55;var ts=9*(1-q/trail.length*.6);trail[q].scale.set(ts,ts,1)}
  rippleNets(bx,3.6+b.h,bz,dt);
  if(mode==='goal'&&FX.lastMode!=='goal'&&o.hype)fxGoal(bx>0?1:-1);FX.lastMode=mode;if(mode==='goal')FX.side=bx>0?1:-1;fxUpdate(dt,FX.side||1);
  boards.forEach(function(tx){tx.offset.x=(tx.offset.x+dt*.05)%1});ledBands.forEach(function(tx){tx.offset.x=(tx.offset.x-dt*.03)%1});
  glows.forEach(function(g,k){g.material.opacity=(k%2?.33:.88)+Math.sin(t*3+k)*.02});
  var c=o.ctrl>=0&&!(o.intro>0)?s.p[o.ctrl]:null;ring.visible=arrow.visible=!!c&&mode==='play';
  if(c){ring.position.set(X(c.x),.8,Z(c.y));ring.scale.setScalar(1+Math.sin(t*8)*.06);ring.rotation.z=t*1.5;arrow.position.set(X(c.x),60+Math.sin(t*6)*2.5,Z(c.y));arrow.rotation.y=t*2}
  crowdAnim(t,o.hype);extrasUpdate(dt,t,o.hype,s,mode);
  // câmara
  var k=1-Math.exp(-(o.camK||4)*dt),pos,look;
  if(mode==='goal'&&o.focus>=0){var f=s.p[o.focus],fx=X(f.x),fz=Z(f.y);
    pos=portrait?tv.set(fx-210,95,fz*0.8):tv.set(fx,95,fz+230);look=[fx,22,fz];k=1-Math.exp(-2.5*dt)}
  else if(mode==='replay'){var gx=o.goalX;pos=tv.set(gx>0?CX+30:-CX-30,70,gx>0?-260:260);if(portrait)pos.set(gx>0?CX+140:-CX-140,80,b.y>CY?-140:140);look=[bx,6+b.h*.5,bz];k=o.snap?1:1-Math.exp(-5*dt)}
  else if(portrait){var nz1=Math.max(0,(bx-(CX-300))/300),tx=Math.max(-CX+200,Math.min(CX-80,bx));pos=tv.set(tx-560+nz1*110,430-nz1*90,bz*.5);look=[tx+80,0,bz*.85]}
  else{var nz=Math.max(0,(Math.abs(bx)-(CX-280))/280),tx2=Math.max(-CX+110,Math.min(CX-110,bx)),zf=Math.max(-CY+260,Math.min(CY-110,bz))*.66;pos=tv.set(tx2*.97,410-nz*90,zf+850-nz*170);look=[tx2+(bx>0?1:-1)*nz*40,0,zf+bz*.12+30]}
  if(mode==='play'){pos.set(look[0]+(pos.x-look[0])*camZoom,look[1]+(pos.y-look[1])*camZoom,look[2]+(pos.z-look[2])*camZoom)}
  if(o.intro>0){var a=o.intro,ang=a*1.9-0.2,rr=(700+a*420)*KS;pos=tv.set(Math.sin(ang)*rr,130+a*520,Math.cos(ang)*rr);look=[0,12,0];k=1}
  if(dbgCam){pos=tv.set(dbgCam[0],dbgCam[1],dbgCam[2]);look=dbgCam.slice(3);k=1}
  if(snapNext){k=1;snapNext=false}
  camPos.lerp(pos,k);camLook.x+=(look[0]-camLook.x)*k;camLook.y+=(look[1]-camLook.y)*k;camLook.z+=(look[2]-camLook.z)*k;
  camera.position.copy(camPos);camera.lookAt(camLook);
  renderer.render(scene,camera);
}
var snapNext=false,dbgCam=null,lowQ=false,showing=false,trailHot=0;
// montra do menu: estádio vazio, câmara a rodar devagar à volta do relvado
function showcase(dt,t){
  if(!showing){showing=true;pl.forEach(function(m){m.visible=false});shadows.forEach(function(m){m.visible=false});ring.visible=arrow.visible=false;trail.forEach(function(s){s.material.opacity=0})}
  ballM.position.set(0,3.6,0);ballM.rotation.y=t*.4;ballSh.position.set(0,.5,0);ballSh.scale.set(1,1,1);
  boards.forEach(function(tx){tx.offset.x=(tx.offset.x+dt*.05)%1});ledBands.forEach(function(tx){tx.offset.x=(tx.offset.x-dt*.03)%1});
  fxUpdate(dt,FX.side||1);crowdAnim(t,false);extrasUpdate(dt,t,false,null,'menu');
  if(camera.fov!==52){camera.fov=52;camera.updateProjectionMatrix()}
  var a=t*.06,r=(470+Math.sin(t*.13)*50)*KS;camera.position.set(Math.sin(a)*r*1.25,150+Math.sin(t*.11)*30,Math.cos(a)*r*.85);camera.lookAt(0,35,0);camPos.copy(camera.position);
  renderer.render(scene,camera);
}
function setLow(){if(lowQ)return;lowQ=true;renderer.shadowMap.enabled=false;renderer.setPixelRatio(1);renderer.setSize(W,H,false);
  scene.traverse(function(o){if(o.isLight)o.castShadow=false;if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){m.needsUpdate=true})}});
  shadows.forEach(function(sh){sh.material=G.shMat;sh.scale.setScalar(1)})}function snapCam(){camPos.set(0,410,850);camLook.set(0,0,30);snapNext=true}
function resize(w,h,port){W=w;H=h;portrait=port;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=port?50:27;camera.updateProjectionMatrix()}
function project(x,y,h){tv.set(X(x),h,Z(y)).project(camera);return[(tv.x+1)/2*W,(1-tv.y)/2*H]}
return{dims:{FW:FW,FH:FH,CX:CX,CY:CY},setZoom:function(z){camZoom=Math.max(.6,Math.min(1.3,+z||1))},showcase:showcase,fx:function(){fxGoal(1)},setLow:setLow,debugCam:function(a){dbgCam=a},loadHumans:loadHumans,hasHumans:function(){return !!HUM},init:init,setTeams:setTeams,render:render,resize:resize,project:project,snapCam:snapCam};
})();

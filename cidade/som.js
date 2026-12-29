// Sons e rádio, tudo gerado no momento (sem ficheiros)
var Som=(function(){
'use strict';
var ac=null,mst,mot,motG,motF,ruido,ligado=true,est=0,prox=0,passo=0,rg;
var EST=[null,
 {n:'Rádio Golo',bpm:124,b:[0,0,5,5,7,7,5,7],m:[12,16,19,16,17,21,24,21,19,23,26,23,24,19,16,-1],t:'square'},
 {n:'Rádio Praia',bpm:96,b:[0,0,9,9,5,5,7,7],m:[16,-1,19,24,-1,21,19,-1,17,-1,21,24,-1,23,19,-1],t:'triangle'},
 {n:'Rádio Noite',bpm:84,b:[-3,-3,2,2,-5,-5,0,0],m:[21,24,28,-1,26,24,21,-1,19,23,26,-1,24,19,16,-1],t:'sine'}];
function ini(){if(ac){if(ac.state!=='running')ac.resume();return}
  var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();mst=ac.createGain();mst.gain.value=ligado?.5:0;mst.connect(ac.destination);
  mot=ac.createOscillator();mot.type='sawtooth';motF=ac.createBiquadFilter();motF.type='lowpass';motF.frequency.value=300;motG=ac.createGain();motG.gain.value=0;mot.connect(motF);motF.connect(motG);motG.connect(mst);mot.start();
  rg=ac.createGain();rg.gain.value=.16;rg.connect(mst);
  var b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;ruido=b}
function nota(f,dur,tipo,vol,quando,dest,desliza){if(!ac)return;var t=quando||ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=tipo||'sine';o.frequency.setValueAtTime(f,t);if(desliza)o.frequency.exponentialRampToValueAtTime(desliza,t+dur);
  g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest||mst);o.start(t);o.stop(t+dur+.02)}
function chiu(dur,freq,vol,quando,dest){if(!ac)return;var t=quando||ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruido;f.type='bandpass';f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(dest||mst);s.start(t);s.stop(t+dur)}
function hz(n){return 130.8*Math.pow(2,n/12)}
function radio(){var e=EST[est];if(!ac||!e||ac.state!=='running')return;var d=60/e.bpm/2;if(prox<ac.currentTime)prox=ac.currentTime+.05;
  while(prox<ac.currentTime+.3){var c=Math.floor(passo/8)%e.b.length,q=passo%8,bx=e.b[c];
    if(q%4===0)nota(110,.14,'sine',.9,prox,rg,45);if(q%4===2)chiu(.1,1800,.5,prox,rg);chiu(.03,7000,.22,prox,rg);
    if(q%2===0)nota(hz(bx-12),d*1.7,'triangle',.7,prox,rg);
    var m=e.m[passo%e.m.length];if(m>=0)nota(hz(m+(passo%64>=32?12:0)-(e.t==='square'?0:0)),d*1.5,e.t,e.t==='square'?.16:.4,prox,rg);
    prox+=d;passo++}}
return{ini:ini,
 liga:function(v){ligado=v;if(mst)mst.gain.value=v?.5:0},
 motor:function(on,k){if(!ac)return;var t=ac.currentTime;motG.gain.setTargetAtTime(on?.05+.06*k:0,t,.08);mot.frequency.setTargetAtTime(45+k*130,t,.06);motF.frequency.setTargetAtTime(220+k*900,t,.08)},
 radio:radio,muda:function(on){est=on===0?0:(est+1)%EST.length;passo=0;prox=0;return EST[est]?EST[est].n:'Rádio desligado'},
 moeda:function(){nota(988,.08,'square',.1);if(ac)nota(1319,.25,'square',.1,ac.currentTime+.07)},
 ok:function(){if(ac)[0,4,7,12].forEach(function(n,i){nota(hz(24+n),.25,'triangle',.3,ac.currentTime+i*.09)})},
 festa:function(){if(ac)[0,4,7,12,7,12,16].forEach(function(n,i){nota(hz(24+n),.35,'triangle',.35,ac.currentTime+i*.12)})},
 nao:function(){nota(300,.2,'triangle',.25,0,0,220)},
 bate:function(v){chiu(.22,350,Math.min(1,v/18));nota(90,.15,'sine',.4,0,0,45)},
 chuta:function(){nota(190,.12,'sine',.7,0,0,60);chiu(.05,900,.3)},
 buzina:function(){nota(392,.35,'square',.12);nota(494,.35,'square',.12)},
 porta:function(){chiu(.08,500,.5);nota(120,.08,'sine',.4)},salto:function(){nota(260,.16,'sine',.2,0,0,520)},agua:function(){chiu(.2,2500,.25)},
 latido:function(){nota(420,.1,'sawtooth',.15,0,0,240)},coracao:function(){nota(70,.12,'sine',.8,0,0,45)},
 golo:function(){chiu(1.6,900,.7);this.festa()}}
})();

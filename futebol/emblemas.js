// Emblemas originais (desenhados de raiz): evocam cada clube pelas cores e por um símbolo, sem copiar os emblemas oficiais.
var EMB_N=0;
var EMB_SHIELD='M8 6 H92 V58 Q92 98 50 116 Q8 98 8 58 Z';
var EMB_SYM={
 crown:(c)=>`<path d="M27 52 L31 28 L41 42 L50 22 L59 42 L69 28 L73 52 Z" fill="${c}"/><rect x="27" y="53" width="46" height="7" rx="2" fill="${c}"/><circle cx="31" cy="27" r="3.4" fill="${c}"/><circle cx="50" cy="20" r="3.8" fill="${c}"/><circle cx="69" cy="27" r="3.4" fill="${c}"/>`,
 eagle:(c)=>`<path d="M50 40 L46 34 L50 26 L55 30 L60 31 L55 35 Z" fill="${c}"/><path d="M50 42 L36 30 L14 22 L22 34 L12 38 L26 44 L18 50 L36 52 L44 56 L42 72 L50 66 L58 72 L56 56 L64 52 L82 50 L74 44 L88 38 L78 34 L86 22 L64 30 Z" fill="${c}"/>`,
 lion:(c,d)=>`<g><path d="M50 22 L56 28 L64 25 L65 33 L73 35 L69 42 L75 48 L68 52 L71 60 L63 61 L61 69 L54 66 L50 72 L46 66 L39 69 L37 61 L29 60 L32 52 L25 48 L31 42 L27 35 L35 33 L36 25 L44 28 Z" fill="${c}"/><circle cx="50" cy="47" r="13" fill="${d}"/><circle cx="45" cy="44" r="2" fill="${c}"/><circle cx="55" cy="44" r="2" fill="${c}"/><path d="M46 51 L54 51 L50 55 Z" fill="${c}"/><path d="M45 57 Q50 60 55 57" stroke="${c}" stroke-width="2" fill="none"/></g>`,
 dragon:(c)=>`<path d="M44 30 Q50 22 58 26 L66 22 L63 30 Q66 36 60 40 L54 40 L58 48 L80 30 L76 44 L86 42 L74 56 L62 58 L60 70 L66 78 L54 74 L50 64 L44 74 L32 78 L40 68 L38 58 L26 56 L14 42 L24 44 L20 30 L42 48 Q40 38 44 30 Z" fill="${c}"/><circle cx="56" cy="30" r="2" fill="#fff"/>`,
 bird:(c)=>`<path d="M24 66 Q26 48 44 42 Q48 30 60 30 L72 26 L64 36 Q70 50 60 60 L68 72 L54 66 Q40 72 24 66 Z" fill="${c}"/><path d="M44 46 L30 30 L50 40 Z" fill="${c}"/><circle cx="60" cy="35" r="1.8" fill="#fff"/>`,
 cannon:(c)=>`<g transform="rotate(-18 50 46)"><rect x="18" y="38" width="58" height="13" rx="6" fill="${c}"/><rect x="74" y="35" width="8" height="19" rx="3" fill="${c}"/><circle cx="20" cy="44.5" r="7" fill="${c}"/></g><circle cx="40" cy="60" r="8" fill="none" stroke="${c}" stroke-width="4"/>`,
 tower:(c)=>`<path d="M50 18 L54 34 L58 56 L66 74 L58 74 L53 62 L47 62 L42 74 L34 74 L42 56 L46 34 Z" fill="${c}"/><rect x="40" y="44" width="20" height="4" fill="${c}"/><rect x="36" y="58" width="28" height="4" fill="${c}"/>`,
 diamonds:(c,d)=>{let s='';for(let r=0;r<4;r++)for(let k=0;k<4;k++){const x=32+k*12+(r%2)*6,y=30+r*9;s+=`<path d="M${x} ${y-5} L${x+6} ${y} L${x} ${y+5} L${x-6} ${y} Z" fill="${(r+k)%2?c:d}"/>`}return s},
 ship:(c)=>`<path d="M26 56 L74 56 L66 66 L34 66 Z" fill="${c}"/><rect x="48" y="24" width="3" height="32" fill="${c}"/><path d="M52 26 L70 50 L52 50 Z" fill="${c}"/><path d="M47 30 L32 50 L47 50 Z" fill="${c}"/>`,
 snake:(c)=>`<path d="M60 24 Q72 30 62 40 Q48 50 60 60 Q70 70 54 76 Q42 80 38 72" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="58" cy="24" r="6" fill="${c}"/>`,
 ball:(c)=>`<circle cx="50" cy="46" r="18" fill="#fff" stroke="${c}" stroke-width="3"/><path d="M50 37 L58 43 L55 53 L45 53 L42 43 Z" fill="${c}"/>`,
 wing:(c)=>`<path d="M58 96 Q60 74 80 58 Q76 70 84 66 Q78 78 86 76 Q78 88 84 88 Q72 96 58 96 Z" fill="${c}"/>`,
 rings:(c,d)=>`<circle cx="50" cy="60" r="30" fill="none" stroke="${c}" stroke-width="5"/><circle cx="50" cy="60" r="22" fill="none" stroke="#fff" stroke-width="1.5"/>`,
 cross:(c)=>`<rect x="12" y="16" width="34" height="30" fill="#fff"/><rect x="26" y="16" width="6" height="30" fill="#d6001c"/><rect x="12" y="28" width="34" height="6" fill="#d6001c"/><rect x="54" y="16" width="34" height="30" fill="#ffcc00"/>`+[0,1,2,3].map(i=>`<rect x="${57+i*8}" y="16" width="4" height="30" fill="#d6001c"/>`).join(''),
 star:(c)=>`<path d="M50 22 L56 39 L74 39 L60 50 L65 68 L50 57 L35 68 L40 50 L26 39 L44 39 Z" fill="${c}"/>`,
};
// Desenho de cada clube: fundo, faixas, símbolo e letras
var EMB_DEF={
 RMA:{bg:'#ffffff',rim:'#c9a227',round:1,crownTop:1,band:'#5b2a86',sym:'none',txt:'RM',tc:'#c9a227',ty:70,fs:30},
 BAR:{bg:'#004d98',rim:'#ffcc00',stripes:['#a50044','#004d98'],sym:'cross',sc:'#a50044',ball:1,txt:'FCB',tc:'#111',bandY:48,ty:60},
 MCI:{bg:'#6cabdd',rim:'#1c2c5b',round:1,ring:'MANCHESTER CITY',sym:'ship',sc:'#1c2c5b',txt:'',tc:'#fff'},
 LIV:{bg:'#c8102e',rim:'#f6c343',sym:'bird',sc:'#f6c343',txt:'LFC',tc:'#fff'},
 BAY:{bg:'#ffffff',rim:'#dc052d',round:1,ring:'FC BAYERN',ringBg:'#dc052d',sym:'diamonds',sc:'#0066b2',sd:'#ffffff',txt:'',tc:'#fff'},
 PSG:{bg:'#004170',rim:'#ffffff',round:1,ring:'PARIS SG',ringBg:'#004170',sym:'tower',sc:'#da291c',txt:'',tc:'#fff'},
 INT:{bg:'#111111',rim:'#d4af37',round:1,sym:'rings',sc:'#0068a8',txt:'IM',tc:'#d4af37',ty:70,fs:28},
 ARS:{bg:'#ef0107',rim:'#d4af37',sym:'cannon',sc:'#d4af37',txt:'AFC',tc:'#fff'},
 FCP:{bg:'#ffffff',rim:'#0050a0',quarters:'#0050a0',sym:'dragon',sc:'#f2c200',symUp:1,txt:'FCP',tc:'#fff',ts:'#0050a0'},
 SLB:{bg:'#ffffff',rim:'#c9a227',lowerHalf:'#e30613',sym:'eagle',sc:'#b8860b',symUp:1,txt:'SLB',tc:'#fff',ts:'#a0000c'},
 SCP:{bg:'#ffffff',rim:'#008057',hstripes:['#008057','#ffffff'],sym:'lion',sc:'#f2c200',sd:'#008057',txt:'SCP',tc:'#008057',ts:'#ffffff'},
 AFS:{bg:'#ffffff',rim:'#d6001c',inner:'#e8a33a',sym:'wing',sc:'#e8a33a',txt:'AFS',tc:'#d6001c',ty:64,fs:34},
 ADO:{bg:'#c8102e',rim:'#ffffff',vstripe:'#ffffff',sym:'star',sc:'#ffd23f',txt:'ADO',tc:'#fff',ts:'#7a0010'},
};
EMB_SYM.none=()=>'';
function emblemSVG(t,size){
 size=size||54;const d=EMB_DEF[t.short]||{bg:t.c1,rim:t.c2,sym:'ball',sc:t.c2,txt:t.short,tc:t.c2};
 const id='em'+(EMB_N++);const shape=d.round?'<circle cx="50" cy="60" r="46"/>':`<path d="${EMB_SHIELD}"/>`;
 let fill=`<rect width="100" height="120" fill="${d.bg}"/>`;
 if(d.stripes){for(let i=0;i<6;i++)fill+=`<rect x="${8+i*14}" y="0" width="14" height="120" fill="${d.stripes[i%2]}"/>`;fill+=`<rect x="8" y="6" width="84" height="20" fill="#ffcc00"/>`}
 if(d.hstripes){for(let i=0;i<7;i++)fill+=`<rect x="0" y="${76+i*7}" width="100" height="7" fill="${d.hstripes[i%2]}"/>`}
 if(d.half)fill+=`<rect x="50" y="0" width="50" height="120" fill="${d.half}"/>`;
 if(d.vstripe)fill+=`<rect x="42" y="0" width="16" height="120" fill="${d.vstripe}"/>`;
 if(d.quarters)fill+=`<rect x="50" y="0" width="50" height="60" fill="${d.quarters}"/><rect x="0" y="60" width="50" height="60" fill="${d.quarters}"/>`;
 if(d.lowerHalf)fill+=`<rect x="0" y="62" width="100" height="60" fill="${d.lowerHalf}"/>`;
 if(d.band)fill+=`<rect x="0" y="${d.round?78:66}" width="100" height="${d.round?8:10}" fill="${d.band}" transform="rotate(-20 50 80)"/>`;
 let sym='';
 if(d.half)sym+=`<circle cx="50" cy="48" r="26" fill="#fff" stroke="${d.sc}" stroke-width="3"/>`;
 if(d.vstripe)sym+=`<circle cx="50" cy="46" r="24" fill="${d.bg}" stroke="#fff" stroke-width="3"/>`;
 if(d.ring)sym+=`<circle cx="50" cy="60" r="46" fill="${d.ringBg||d.rim}"/><circle cx="50" cy="60" r="31" fill="${d.bg}"/><path id="${id}r" d="M 13 60 A 37 37 0 1 1 87 60" fill="none"/><text font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="10" fill="#fff" letter-spacing="1"><textPath href="#${id}r" startOffset="50%" text-anchor="middle">${d.ring}</textPath></text>`;
 const symS=d.ring?`<g transform="translate(50 60) scale(.85) translate(-50 -48)">${EMB_SYM[d.sym](d.sc,d.sd||d.bg)}</g>`:d.symUp?`<g transform="translate(50 33) scale(.8) translate(-50 -48)">${EMB_SYM[d.sym](d.sc,d.sd||d.bg)}</g>`:EMB_SYM[d.sym](d.sc,d.sd||d.bg);
 sym+=symS;
 if(d.bandY)sym+=`<rect x="0" y="${d.bandY}" width="100" height="16" fill="#ffcc00"/>`;
 if(d.ball)sym+=`<circle cx="50" cy="88" r="10" fill="#e8a33a" stroke="#7a4a10" stroke-width="1.5"/>`;
 if(d.crownTop)sym+=`<g transform="translate(50 26) scale(.6) translate(-50 -40)">${EMB_SYM.crown('#c9a227')}</g>`;
 const ty=d.ty||(d.round?95:(d.hstripes?99:(d.symUp?84:92)));
 const fs=d.fs||(d.txt.length>2?19:22);
 const txt=d.txt?`<text x="50" y="${ty}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${fs}" fill="${d.tc}" ${d.ts?`stroke="${d.ts}" stroke-width="4" paint-order="stroke"`:''}>${d.txt}</text>`:'';
 const inner=d.inner?(d.round?'':`<path d="${EMB_SHIELD}" transform="translate(50 60) scale(.86) translate(-50 -60)" fill="none" stroke="${d.inner}" stroke-width="2.5"/>`):'';
 const w=size,h=Math.round(size*1.2);
 return `<svg class="emb" width="${w}" height="${h}" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}">${shape}</clipPath></defs><g clip-path="url(#${id})">${fill}${sym}${txt}${inner}</g>${shape.replace('/>',` fill="none" stroke="${d.rim}" stroke-width="6"/>`)}</svg>`;
}

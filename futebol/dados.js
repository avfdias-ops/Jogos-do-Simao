// Equipas e dificuldades
var NATIONS=[
 {name:'Portugal', short:'POR', c1:'#d81e2c', c2:'#0b7a3b', icon:'🇵🇹', vel:5, rem:5},
 {name:'Brasil', short:'BRA', c1:'#ffd400', c2:'#0a8f3c', icon:'🇧🇷', vel:5, rem:5},
 {name:'Argentina', short:'ARG', c1:'#74b9ea', c2:'#ffffff', icon:'🇦🇷', vel:5, rem:5},
 {name:'França', short:'FRA', c1:'#1d3c8f', c2:'#ffffff', icon:'🇫🇷', vel:5, rem:4},
 {name:'Espanha', short:'ESP', c1:'#c8102e', c2:'#ffc400', icon:'🇪🇸', vel:4, rem:4},
 {name:'Inglaterra', short:'ING', c1:'#f4f6f8', c2:'#cf142b', icon:'🏴󠁧󠁢󠁥󠁮󠁧󠁿', vel:4, rem:5},
 {name:'Alemanha', short:'ALE', c1:'#f4f6f8', c2:'#111111', icon:'🇩🇪', vel:4, rem:5},
 {name:'Itália', short:'ITA', c1:'#1f63c6', c2:'#ffffff', icon:'🇮🇹', vel:4, rem:4},
 {name:'Países Baixos', short:'HOL', c1:'#ff7f00', c2:'#ffffff', icon:'🇳🇱', vel:4, rem:4},
 {name:'Bélgica', short:'BEL', c1:'#d0021b', c2:'#111111', icon:'🇧🇪', vel:4, rem:4},
 {name:'Croácia', short:'CRO', c1:'#ffffff', c2:'#e1251b', icon:'🇭🇷', vel:3, rem:4},
 {name:'Marrocos', short:'MAR', c1:'#c1272d', c2:'#006233', icon:'🇲🇦', vel:4, rem:3},
];
var CLUBS=[
 {name:'Real Madrid', short:'RMA', c1:'#ffffff', c2:'#c9a227', vel:5, rem:5},
 {name:'Barcelona', short:'BAR', c1:'#a50044', c2:'#004d98', vel:5, rem:5},
 {name:'Manchester City', short:'MCI', c1:'#6cabdd', c2:'#ffffff', vel:5, rem:5},
 {name:'Liverpool', short:'LIV', c1:'#c8102e', c2:'#ffffff', vel:5, rem:4},
 {name:'Bayern Munique', short:'BAY', c1:'#dc052d', c2:'#ffffff', vel:4, rem:5},
 {name:'Paris SG', short:'PSG', c1:'#004170', c2:'#da291c', vel:5, rem:4},
 {name:'Inter de Milão', short:'INT', c1:'#0068a8', c2:'#111111', vel:4, rem:4},
 {name:'Arsenal', short:'ARS', c1:'#ef0107', c2:'#ffffff', vel:4, rem:4},
 {name:'FC Porto', short:'FCP', c1:'#0050a0', c2:'#ffffff', vel:4, rem:4},
 {name:'Benfica', short:'SLB', c1:'#e30613', c2:'#ffffff', vel:4, rem:4},
 {name:'Sporting', short:'SCP', c1:'#008057', c2:'#ffffff', vel:5, rem:4},
 {name:'AFS', short:'AFS', c1:'#c8102e', c2:'#ffffff', shorts:'#c8102e', gk:'#ffd400', vel:4, rem:3},
 {name:'Oliveirense', short:'ADO', c1:'#c8102e', c2:'#ffffff', vel:3, rem:3},
];
var DIFF={
 facil:{name:'Fácil', spd:.80, gk:100, react:.5, tackle:.2, err:.10, hTackle:.95, think:.55},
 normal:{name:'Normal', spd:.93, gk:132, react:.36, tackle:.36, err:.06, hTackle:.85, think:.4},
 dificil:{name:'Difícil', spd:1.03, gk:160, react:.24, tackle:.5, err:.03, hTackle:.72, think:.28},
};
var ROUNDS=['Quartos de final','Meias-finais','Final'];

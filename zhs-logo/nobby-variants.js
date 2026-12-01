/* Five alternative Nobby designs, hand-drawn ink style. Each function returns SVG markup in a 200×260 box (feet at y≈240). */
const NV={INK:"#2A1D14",WOOD:"#C99B6D",WOODHI:"#DDB88F",CAP:"#5A3E2B",HATCH:"#7A5A44",GREEN:"#1F8A70",GOLD:"#C9A44C",PAPER:"#FBF6EC"};
const nvHatch=(clip,x0,x1,y0,y1)=>{if(NV.clean)return "";let s="";for(let x=x0-80;x<x1;x+=13){s+=`<path d="M${x} ${y1} L${x+60} ${y0}"/><path d="M${x+60} ${y1} L${x} ${y0}"/>`}return `<g clip-path="url(#${clip})" stroke="${NV.HATCH}" stroke-width="2.4">${s}</g>`};
const nvShape=(d,fill,{w=4.5,dx=4,dy=3,extra=""}={})=>NV.clean?`<path d="${d}" fill="${fill}" stroke="${NV.INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`:`<path d="${d}" fill="${fill}" transform="translate(${dx} ${dy})"/>${extra}<path d="${d}" fill="none" stroke="${NV.INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const nvLine=(d,w=4.5,c=NV.INK)=>(NV.clean&&(w<3||c===NV.WOODHI))?"":`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* 1. Gentleman — tall, slim, half-lidded eyes, monocle, cane, narrow green tie */
function nvGentleman(pose=0,id="g"){
  const body="M100 228 C78 220 68 186 68 150 C68 122 82 106 100 106 C118 106 132 122 132 150 C132 186 122 220 100 228Z";
  const cap="M62 116 Q64 76 100 74 Q136 76 138 116 Q100 126 62 116Z";
  const tip=pose===1;
  return `<defs><clipPath id="${id}c"><path d="${cap}"/></clipPath></defs>
  ${nvLine("M92 226 L88 248 M108 226 L114 248",4)}${nvShape("M76 248 h18 q4 0 4 5 h-24z M108 248 h18 q4 0 4 5 h-24z",NV.INK,{dx:0,dy:0})}
  ${nvLine("M138 148 Q150 176 150 200",4)}${nvShape("M150 192 V252",NV.CAP,{w:5})}${nvLine("M150 192 q0 -14 12 -12",5)}
  ${nvShape(body,NV.WOOD)}
  ${nvLine("M80 170 C76 150 80 128 92 118",6,NV.WOODHI)}
  ${tip?"":nvLine("M64 150 Q58 170 76 186",4)}
  <g fill="${NV.INK}"><path d="M83 150 h14" stroke="${NV.INK}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="90" cy="155" rx="4" ry="3.4"/>
  <path d="M105 150 h14" stroke="${NV.INK}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="112" cy="155" rx="4" ry="3.4"/></g>
  ${nvLine("M82 142 l14 -3 M106 139 l14 3",3)}
  <circle cx="112" cy="153" r="11" fill="none" stroke="${NV.GOLD}" stroke-width="3"/>${nvLine("M122 158 q10 18 4 36",1.6,NV.GOLD)}
  ${nvLine("M94 172 q8 3 14 -2",3.5)}
  ${nvShape("M100 186 l-6 6 l6 28 l6 -28z",NV.GREEN,{dx:2,dy:2,w:3})}${nvShape("M94 184 h12 l-6 6z",NV.GREEN,{dx:1,dy:1,w:3})}
  <g transform="${tip?"translate(-34 -34) rotate(16 100 100)":""}">
  ${nvShape(cap,NV.CAP,{dx:3,dy:2,extra:nvHatch(id+"c",60,140,70,120)})}
  ${nvLine("M100 75 q2 -10 6 -16",5)}</g>
  ${tip?nvLine("M66 146 Q34 116 62 66",4):""}`;
}

/* 2. Guardian — squat and solid, cap worn as a helmet with a visor slit, wooden shield with the rings */
function nvGuardian(pose=0,id="k"){
  const body="M100 230 C64 224 50 196 50 160 C50 130 70 114 100 114 C130 114 150 130 150 160 C150 196 136 224 100 230Z";
  const helm="M46 150 Q42 82 100 78 Q158 82 154 150 Q100 160 46 150Z";
  const up=pose===1;
  return `<defs><clipPath id="${id}c"><path d="${helm}"/></clipPath></defs>
  ${nvLine("M86 226 L82 246 M114 226 L118 246",6)}${nvShape("M68 246 h24 q4 0 4 6 h-30z M108 246 h24 q4 0 4 6 h-30z",NV.INK,{dx:0,dy:0})}
  ${nvShape(body,NV.WOOD)}
  ${nvLine("M66 196 C60 176 62 156 72 144",6,NV.WOODHI)}
  ${nvShape("M76 176 h48 v10 h-48z",NV.CAP,{w:3.5,dx:2,dy:2})}${nvShape("M96 174 h8 v14 h-8z",NV.GOLD,{w:3,dx:1,dy:1})}
  ${up?nvShape("M150 150 L176 80 l8 4 l-20 70z",NV.CAP,{w:3.5})+nvShape("M170 76 q8 -16 22 -12 q-6 16 -22 12z",NV.GREEN,{w:3})+nvLine("M146 156 Q160 140 168 120",5):nvShape("M156 128 L164 210 l8 -1 l-6 -82z",NV.CAP,{w:3.5})+nvLine("M148 168 Q160 168 166 176",5)}
  ${nvShape(helm,NV.CAP,{dx:3,dy:2,extra:nvHatch(id+"c",40,160,74,160)})}
  ${nvShape("M58 124 Q100 116 142 124 L140 140 Q100 132 60 140Z",NV.INK,{dx:0,dy:0,w:3})}
  <rect x="78" y="126" width="12" height="5" rx="2" fill="#F2E6C8"/><rect x="110" y="126" width="12" height="5" rx="2" fill="#F2E6C8"/>
  ${nvLine("M100 80 q2 -10 6 -14",6)}${nvShape("M104 70 q10 -20 30 -18 q-6 18 -30 18z",NV.GREEN,{w:3})}
  <g transform="translate(46 176)">${nvShape("M-26 -30 h52 v28 q0 26 -26 36 q-26 -10 -26 -36z",NV.PAPER,{w:4})}
  <g fill="none" stroke="${NV.CAP}" stroke-width="3"><ellipse cx="0" cy="-2" rx="8" ry="7.5"/><ellipse cx="-.5" cy="-1.5" rx="14" ry="13"/></g><circle cx="1" cy="-3" r="3.4" fill="${NV.GREEN}"/></g>`;
}

/* 3. Mono — geometric, no outline wobble needed, a face reduced to two marks */
function nvMono(pose=0,id="m"){
  const tilt=pose===1?-10:0;
  return `<g transform="rotate(${tilt} 100 240)">
  <ellipse cx="100" cy="246" rx="34" ry="5" fill="${NV.INK}" opacity=".15"/>
  <path d="M100 238 C70 238 56 206 56 170 C56 138 74 120 100 120 C126 120 144 138 144 170 C144 206 130 238 100 238Z" fill="${NV.WOOD}"/>
  <path d="M48 128 A52 52 0 0 1 152 128Z" fill="${NV.CAP}"/>
  <rect x="97" y="58" width="6" height="22" fill="${NV.CAP}"/>
  ${pose===1?`<rect x="82" y="160" width="12" height="4" fill="${NV.INK}"/><rect x="106" y="160" width="12" height="4" fill="${NV.INK}"/>`:`<rect x="86" y="154" width="5" height="16" fill="${NV.INK}"/><rect x="109" y="154" width="5" height="16" fill="${NV.INK}"/>`}
  <rect x="92" y="196" width="16" height="6" fill="${NV.GREEN}"/></g>`;
}

/* 4. Cool — cap pulled low over the eyes, hands in pockets, long green scarf, slight slouch */
function nvCool(pose=0,id="c"){
  const body="M100 230 C72 222 60 192 60 156 C60 128 78 112 100 112 C122 112 140 128 140 156 C140 192 128 222 100 230Z";
  const cap="M50 142 Q46 84 102 80 Q154 84 150 140 Q100 152 50 142Z";
  const peek=pose===1;
  return `<defs><clipPath id="${id}c"><path d="${cap}"/></clipPath></defs><g transform="rotate(-6 100 240)">
  ${nvLine("M90 226 L86 248 M110 226 L116 248",5)}${nvShape("M72 248 h22 q4 0 4 6 h-28z M106 248 h22 q4 0 4 6 h-28z",NV.INK,{dx:0,dy:0})}
  ${nvShape(body,NV.WOOD)}
  ${nvLine("M74 190 C68 170 70 150 80 138",6,NV.WOODHI)}
  ${nvLine("M70 190 q12 6 22 0 M108 190 q12 6 22 0",3.5)}
  ${nvShape("M70 166 Q100 180 130 166 L132 178 Q100 194 68 178Z",NV.GREEN,{w:4})}
  ${nvShape("M118 176 L150 212 L136 220 L110 184z",NV.GREEN,{w:4})}${nvLine("M138 206 l8 -6 M132 214 l8 -6",2.5)}
  ${nvLine("M92 160 q8 -3 16 1",3.5)}
  ${peek?`<ellipse cx="116" cy="148" rx="4" ry="5" fill="${NV.INK}"/>`:""}
  <g transform="rotate(${peek?-8:0} 100 140)">
  ${nvShape(cap,NV.CAP,{dx:3,dy:2,extra:nvHatch(id+"c",44,156,76,152)})}
  ${nvShape("M48 140 Q100 154 152 138 L158 150 Q100 166 44 152Z",NV.CAP,{w:4,dx:2,dy:2})}
  ${nvLine("M102 81 q2 -10 6 -14",5.5)}${nvShape("M106 70 q2 -20 22 -24 q0 18 -22 24z",NV.GREEN,{w:3})}</g></g>`;
}

/* 5. Elder — the old oak's grandfather: worn cap, small round glasses, moss beard, branch staff */
function nvElder(pose=0,id="e"){
  const body="M100 230 C70 224 58 194 58 158 C58 128 76 110 100 110 C124 110 142 128 142 158 C142 194 130 224 100 230Z";
  const cap="M52 124 Q50 78 100 74 Q150 78 148 124 Q100 134 52 124Z";
  const raise=pose===1;
  return `<defs><clipPath id="${id}c"><path d="${cap}"/></clipPath></defs>
  ${nvLine("M90 226 L88 246 M110 226 L112 246",5)}${nvShape("M74 246 h22 q4 0 4 6 h-28z M104 246 h22 q4 0 4 6 h-28z",NV.INK,{dx:0,dy:0})}
  ${nvShape(body,"#B88A5E")}
  ${nvLine("M72 200 q6 -10 2 -20 M128 196 q-6 -8 -2 -18 M70 154 q6 4 12 2",2.5)}
  ${nvShape(`M${raise?"152 40":"156 92"} L${raise?"162 252":"160 252"}`,NV.CAP,{w:6,dx:2,dy:2})}${nvShape(`M${raise?"148 40 q10 -24 30 -20 q-6 20 -30 20z":"152 92 q10 -24 30 -20 q-6 20 -30 20z"}`,NV.GREEN,{w:3})}
  ${nvLine(raise?"M138 150 Q152 120 154 90":"M138 156 Q150 150 158 160",5)}
  ${nvLine("M62 156 Q54 176 70 190",5)}
  <g fill="none" stroke="${NV.INK}" stroke-width="3"><circle cx="88" cy="146" r="9"/><circle cx="114" cy="146" r="9"/><path d="M97 146 h8"/></g>
  <circle cx="88" cy="147" r="2.6" fill="${NV.INK}"/><circle cx="114" cy="147" r="2.6" fill="${NV.INK}"/>
  ${nvLine("M78 134 q8 -4 16 0 M106 134 q8 -4 16 0",3)}
  ${nvLine("M93 164 q7 4 14 0",3.5)}
  ${nvShape("M78 172 Q86 166 94 172 Q100 168 106 172 Q114 166 122 172 Q124 192 112 202 Q106 216 100 220 Q94 216 88 202 Q76 192 78 172Z","#6F9E78",{w:3.5})}
  ${nvLine("M90 184 q3 7 0 12 M100 186 q3 9 0 16 M110 184 q-3 7 0 12",2,"#2F6B4C")}
  ${nvShape(cap,NV.CAP,{dx:3,dy:2,extra:nvHatch(id+"c",48,152,72,132)})}
  ${nvLine("M64 110 l8 -4 M128 104 l6 6",2.5,"#3B2A1E")}
  ${nvLine("M100 75 q-6 -8 -2 -16",5)}`;
}

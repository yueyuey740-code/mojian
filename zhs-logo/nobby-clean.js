/* Nobby, simplified. Same proportions as the current Nobby; level 1–3 removes detail step by step.
   opts: arms ("down" | "up" | "chest"), eyes ("open" | "happy" | "closed"), mouth ("smile" | "open"), leaf (deg), lean (deg) */
function nobbyClean(level=1,o={}){
  const INK="#2A1D14",WOOD="#D6A46B",CAP="#5A3E2B",GREEN="#1F8A70",CHEEK="#EBA58E";
  const lw=level===1?4.5:level===2?4:0;
  const stroke=lw?`stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"`:"";
  const body="M100 208 C70 200 54 172 54 140 C54 116 72 102 100 102 C128 102 146 116 146 140 C146 172 130 200 100 208Z";
  const cap=level===3?"M44 114 A56 52 0 0 1 156 114Z":"M42 112 Q42 62 100 60 Q158 62 158 112 Q100 124 42 112Z";
  const hands={down:[[38,182],[162,182]],up:[[28,98],[172,98]],chest:[[38,182],[110,170]]}[o.arms||"down"];
  const handR=level===1?10:level===2?7:0;
  const arm=(sx,sy,h,dir)=>level===3?"":`<path d="M${sx} ${sy} Q${(sx+h[0])/2+dir*14} ${(sy+h[1])/2+10} ${h[0]} ${h[1]}" fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linecap="round"/>`+
    (handR?`<circle cx="${h[0]}" cy="${h[1]}" r="${handR}" fill="${level===1?"#FFFDF6":INK}" ${level===1?stroke:""}/>`:"");
  const ey=level===3?144:140;
  const eyes={
    open: level===1?`<ellipse cx="86" cy="${ey}" rx="7" ry="9" fill="${INK}"/><ellipse cx="114" cy="${ey}" rx="7" ry="9" fill="${INK}"/><circle cx="88.5" cy="${ey-4}" r="2.4" fill="#fff"/><circle cx="116.5" cy="${ey-4}" r="2.4" fill="#fff"/>`
          : level===2?`<ellipse cx="86" cy="${ey}" rx="5.5" ry="7.5" fill="${INK}"/><ellipse cx="114" cy="${ey}" rx="5.5" ry="7.5" fill="${INK}"/>`
          : `<circle cx="86" cy="${ey}" r="5" fill="${INK}"/><circle cx="114" cy="${ey}" r="5" fill="${INK}"/>`,
    happy:`<path d="M80 ${ey+3} q6 -9 12 0 M108 ${ey+3} q6 -9 12 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    closed:`<path d="M80 ${ey} q6 5 12 0 M108 ${ey} q6 5 12 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`}[o.eyes||"open"];
  const mouth=level===3?"":{smile:`<path d="M94 157 q6 6 12 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
    open:`<path d="M92 154 q8 13 16 0z" fill="${INK}"/>`}[o.mouth||"smile"];
  const cheeks=level===1?`<circle cx="77" cy="153" r="7" fill="${CHEEK}" opacity=".7"/><circle cx="123" cy="153" r="7" fill="${CHEEK}" opacity=".7"/>`:"";
  const tie=level===3?`<rect x="92" y="180" width="16" height="6" rx="1" fill="${GREEN}"/>`
    :`<g transform="translate(100 184)"><path d="M0 0 L-15 -8 L-15 8Z M0 0 L15 -8 L15 8Z" fill="${GREEN}" ${level===1?`stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"`:""}/>${level===1?`<circle r="4.5" fill="${GREEN}" stroke="${INK}" stroke-width="3"/>`:""}</g>`;
  const feet=level===3?"":`<path d="M92 204 L88 212 M108 204 L112 212" stroke="${INK}" stroke-width="${lw}" stroke-linecap="round"/><ellipse cx="84" cy="216" rx="${level===1?12:10}" ry="${level===1?6:5}" fill="${INK}"/><ellipse cx="116" cy="216" rx="${level===1?12:10}" ry="${level===1?6:5}" fill="${INK}"/>`;
  const stem=level===3?`<rect x="97" y="40" width="6" height="22" fill="${CAP}"/>`:`<path d="M100 61 q2 -12 8 -18" fill="none" stroke="${INK}" stroke-width="${lw+1}" stroke-linecap="round"/>`;
  const leaf=level===3?"":`<g transform="rotate(${o.leaf||0} 107 44)"><path d="M107 44 q6 -24 30 -26 q-4 24 -30 26z" fill="${GREEN}" ${level===1?`stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"`:""}/></g>`;
  return `<g transform="translate(100 216) rotate(${o.lean||0}) translate(-100 -216)">
   ${feet}${arm(58,150,hands[0],-1)}
   <path d="${body}" fill="${WOOD}" ${stroke}/>
   ${cheeks}${eyes}${mouth}${tie}
   ${stem}${leaf}<path d="${cap}" fill="${CAP}" ${stroke}/>
   ${arm(142,150,hands[1],1)}</g>`;
}

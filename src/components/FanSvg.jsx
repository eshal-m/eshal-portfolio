// Static artwork for the peacock scene. The feathers, base flowers and
// arch flowers are passed in because they are animated from Hero.jsx.
export default function FanSvg({ svgRef, feathers, flowers, archFlowers }) {
  return (
    <svg ref={svgRef} id="fan" viewBox="0 0 600 700" role="img" aria-label="A peacock fanning its tail inside an arch">
      <defs><clipPath id="archClip"><path d="M60 690V330C60 210 170 150 230 90C260 60 280 30 300 14C320 30 340 60 370 90C430 150 540 210 540 330V690Z"/></clipPath></defs>
      <path d="M48 700V332C48 205 160 140 222 82C256 50 280 22 300 0C320 22 344 50 378 82C440 140 552 205 552 332V700Z" fill="var(--gold)"/>
      <path d="M60 690V330C60 210 170 150 230 90C260 60 280 30 300 14C320 30 340 60 370 90C430 150 540 210 540 330V690Z" fill="var(--cream)"/>
      <g clipPath="url(#archClip)">
        {feathers}
        <g id="peacock">
          <ellipse cx="300" cy="548" rx="50" ry="24" fill="#2f6b4a" stroke="#d4a437" strokeWidth="2"/>
          <path d="M300 618L296 650M332 616L336 650M296 650l-12 4M296 650l12 3M336 650l-12 4M336 650l12 3" stroke="#d4a437" strokeWidth="4" strokeLinecap="round" fill="none"/>
          <path d="M232 585C226 545 262 520 306 524C352 528 380 556 366 590C350 622 262 626 232 585Z" fill="#1f4e8c" stroke="#d4a437" strokeWidth="2"/>
          <path d="M262 560C290 540 340 546 362 574C340 600 290 604 262 560Z" fill="#1b7a7a" stroke="#d4a437" strokeWidth="2"/>
          <path d="M278 566q8 10 16 0M298 562q8 10 16 0M318 566q8 10 16 0M290 580q8 10 16 0M312 582q8 10 16 0M334 580q6 8 14 0" stroke="#d4a437" strokeWidth="1.6" fill="none"/>
          <path d="M250 556C238 532 226 508 220 478" stroke="#1f4e8c" strokeWidth="34" strokeLinecap="round" fill="none"/>
          <path d="M246 552C236 530 226 508 220 478" stroke="#3b8fd0" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".5"/>
          <g transform="translate(6 54)"><ellipse cx="212" cy="410" rx="21" ry="17" fill="#1f4e8c"/>
          <ellipse cx="207" cy="406" rx="10" ry="5.5" fill="#f6ecd9"/>
          <circle cx="204" cy="407" r="2.8" fill="#1a1a1a"/><ellipse className="lid" cx="204" cy="407" rx="5.5" ry="4.5" fill="#1f4e8c"/>
          <path d="M193 410L174 418L194 421Z" fill="#d4a437"/>
          <path d="M214 394L206 364M214 394L216 360M214 394L226 366M214 394L196 370M214 394L232 376" stroke="#1f4e8c" strokeWidth="1.8" fill="none"/>
          <g fill="#d4a437"><circle cx="206" cy="362" r="4"/><circle cx="216" cy="358" r="4"/><circle cx="227" cy="364" r="4"/><circle cx="195" cy="368" r="4"/><circle cx="233" cy="374" r="4"/></g></g>
        </g>
        <path d="M60 648q120-22 240-6t240 6v50H60z" fill="var(--leaf)"/>
        {flowers}
      </g>
      <path d="M60 690V330C60 210 170 150 230 90C260 60 280 30 300 14C320 30 340 60 370 90C430 150 540 210 540 330V690" fill="none" stroke="var(--gold)" strokeWidth="3"/>
    {archFlowers}
    </svg>
  )
}

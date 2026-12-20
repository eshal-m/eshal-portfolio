// Illustration for the Room Designer project. The pieces with the "d" class
// drop into place when the scene scrolls into view (see index.css).
export default function RoomIllustration() {
  return (
    <svg className="room" viewBox="0 0 600 460" role="img" aria-label="Illustration of a south asian style room with arched windows, a rug, a sofa and a hanging lamp">
        <defs><clipPath id="cArch"><path d="M220 330V170Q220 90 300 62Q380 90 380 170V330Z"/></clipPath></defs>
        <path d="M0 460V440L40 330H560L600 440V460Z" fill="#e3c9a3"/>
        <rect x="40" y="30" width="520" height="300" fill="#f6ecd9" stroke="#d4a437" strokeWidth="3"/>
        <rect x="40" y="30" width="520" height="24" fill="#661319"/><g fill="#d4a437"><path d="M58 42l6-6 6 6-6 6z"/><path d="M98 42l6-6 6 6-6 6z"/><path d="M138 42l6-6 6 6-6 6z"/><path d="M178 42l6-6 6 6-6 6z"/><path d="M218 42l6-6 6 6-6 6z"/><path d="M258 42l6-6 6 6-6 6z"/><path d="M298 42l6-6 6 6-6 6z"/><path d="M338 42l6-6 6 6-6 6z"/><path d="M378 42l6-6 6 6-6 6z"/><path d="M418 42l6-6 6 6-6 6z"/><path d="M458 42l6-6 6 6-6 6z"/><path d="M498 42l6-6 6 6-6 6z"/><path d="M538 42l6-6 6 6-6 6z"/></g>
        <rect x="40" y="300" width="520" height="30" fill="#661319"/><path d="M40 300H560" stroke="#d4a437" strokeWidth="2"/>
        <path d="M70 300V180Q70 124 120 100Q170 124 170 180V300Z" fill="#1f4e8c" stroke="#d4a437" strokeWidth="3"/>
        <path d="M430 300V180Q430 124 480 100Q530 124 530 180V300Z" fill="#d9507a" stroke="#d4a437" strokeWidth="3"/>
        <path d="M108 300q-8-22 4-30h16q12 8 4 30z" fill="#d4a437"/><path d="M120 270V222M120 270L100 236M120 270L140 236" stroke="#6f9a62" strokeWidth="2" fill="none"/><g fill="#e8789a"><circle cx="120" cy="218" r="9"/><circle cx="98" cy="232" r="8"/><circle cx="142" cy="232" r="8"/></g>
        <path d="M468 300q-8-22 4-30h16q12 8 4 30z" fill="#1f4e8c"/><path d="M480 270V222M480 270L460 236M480 270L500 236" stroke="#6f9a62" strokeWidth="2" fill="none"/><g fill="#f6ecd9"><circle cx="480" cy="218" r="9"/><circle cx="458" cy="232" r="8"/><circle cx="502" cy="232" r="8"/></g>
        <g clipPath="url(#cArch)"><rect x="220" y="60" width="160" height="270" fill="#bcd3e8"/><circle cx="335" cy="118" r="16" fill="#f6e3a0"/>
          <path d="M300 130q6-8 12 0M318 108q5-7 10 0" stroke="#1f4e8c" fill="none" strokeWidth="2"/>
          <path d="M220 280Q260 250 300 270T380 262V330H220Z" fill="#5f8a55"/><path d="M268 284Q252 214 268 150Q284 214 268 284Z" fill="#2f5a3a"/>
          <path d="M325 272V248Q345 228 365 248V272Z" fill="#f6ecd9"/><ellipse cx="345" cy="234" rx="12" ry="9" fill="#f6ecd9"/><circle cx="345" cy="222" r="2.5" fill="#d4a437"/>
          <g fill="#e8789a"><circle cx="240" cy="300" r="5"/><circle cx="300" cy="296" r="5"/><circle cx="356" cy="298" r="5"/></g></g>
        <path d="M220 330V170Q220 90 300 62Q380 90 380 170V330" fill="none" stroke="#d4a437" strokeWidth="4"/>
        <g className="d" style={{transitionDelay:'.3s'}}><path d="M90 346H510L560 440H40Z" fill="#661319" stroke="#d4a437" strokeWidth="3"/><path d="M112 358H488L532 428H68Z" fill="none" stroke="#f6ecd9" strokeWidth="2"/>
          <ellipse cx="300" cy="394" rx="86" ry="20" fill="#d4a437"/><ellipse cx="300" cy="394" rx="62" ry="13" fill="#d9507a"/><ellipse cx="300" cy="394" rx="30" ry="6" fill="#f6ecd9"/>
          <g fill="#d4a437"><circle cx="150" cy="372" r="4"/><circle cx="450" cy="372" r="4"/><circle cx="110" cy="418" r="4"/><circle cx="490" cy="418" r="4"/></g></g>
        <g className="d" style={{transitionDelay:'.7s'}}><rect x="212" y="276" width="176" height="52" rx="10" fill="#1b7a7a" stroke="#d4a437" strokeWidth="2"/><rect x="204" y="262" width="192" height="26" rx="10" fill="#2a9a9a"/>
          <ellipse cx="236" cy="272" rx="16" ry="10" fill="#e8789a"/><ellipse cx="364" cy="272" rx="16" ry="10" fill="#e0b24a"/><path d="M224 328v10M376 328v10" stroke="#d4a437" strokeWidth="5" strokeLinecap="round"/></g>
        <g className="d" style={{transitionDelay:'1.1s'}}><path d="M300 54V118" stroke="#d4a437" strokeWidth="2"/><path d="M276 150Q276 120 300 116Q324 120 324 150Z" fill="#d4a437" stroke="#a07a1c"/><ellipse cx="300" cy="150" rx="24" ry="5" fill="#f6e3a0"/><circle className="glow" cx="300" cy="163" r="9" fill="#f6e3a0"/></g>
        <g className="d" style={{transitionDelay:'1.4s'}}><path d="M18 330h42l-6 36H24z" fill="#d9507a" stroke="#d4a437" strokeWidth="2"/><g fill="#3f5a3a"><ellipse cx="39" cy="296" rx="9" ry="32" transform="rotate(-30 39 328)"/><ellipse cx="39" cy="292" rx="9" ry="34"/><ellipse cx="39" cy="296" rx="9" ry="32" transform="rotate(30 39 328)"/></g></g>
        <g className="d" style={{transitionDelay:'1.7s'}}><ellipse cx="470" cy="352" rx="30" ry="9" fill="#d4a437"/><path d="M470 361V392M452 392h36" stroke="#a07a1c" strokeWidth="4" strokeLinecap="round"/><path d="M458 346h24l-3-10h-18z" fill="#f6ecd9" stroke="#d4a437"/></g>
      </svg>
  )
}

const expertiseIcons = {
  'shield-check': `
    <path d="M12 2Q8 5 3.8 5.5V11Q3.8 18 12 22Q20.2 18 20.2 11V5.5Q16 5 12 2Z M8.5 11.7l2.4 2.4 4.9-5"/>`,
  'neural-network': `
    <path d="M5 4 10 8M5 12 10 8M5 12l5 4M5 20l5-4M14 8l5 4M14 16l5-4"/>
    <circle cx="4" cy="4" r="2"/>
    <circle cx="4" cy="12" r="2"/>
    <circle cx="4" cy="20" r="2"/>
    <circle cx="12" cy="8" r="2"/>
    <circle cx="12" cy="16" r="2"/>
    <circle cx="20" cy="12" r="2"/>`,
  'satellite': `
    <g transform="rotate(-45 12 12)">
      <rect x="8.5" y="7" width="7" height="10" rx="1"/>
      <rect x="0.5" y="8" width="5" height="8" rx="0.7"/>
      <rect x="18.5" y="8" width="5" height="8" rx="0.7"/>
      <path d="M5.5 12h3M15.5 12h3M12 4v3M9 2.5Q12 6 15 2.5M12 17v3M10 20h4M.5 12h5M18.5 12h5"/>
    </g>`,
  'cloud-identity': `
    <path d="M7 19H6a4.5 4.5 0 0 1-.7-8.95A7 7 0 0 1 19 9a5 5 0 0 1 0 10h-2 M8 21a4 4 0 0 1 8 0"/>
    <circle cx="12" cy="12" r="2.4"/>`,
  'iot-sensor': `
    <circle cx="12" cy="10" r="2"/>
    <path d="M7.8 5.8a6 6 0 0 0 0 8.4M16.2 5.8a6 6 0 0 1 0 8.4M5 3a10 10 0 0 0 0 14M19 3a10 10 0 0 1 0 14M12 12v9M8.5 21h7"/>`,
  'git-branch': `
    <circle cx="6" cy="5" r="2.5"/>
    <circle cx="6" cy="19" r="2.5"/>
    <circle cx="18" cy="5" r="2.5"/>
    <path d="M6 7.5v9M18 7.5Q18 13 12 13T6 16.5"/>`
};

export function expertiseIcon(name) {
  return `<span class="icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
      stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      ${expertiseIcons[name]}
    </svg>
  </span>`;
}

export function graphic(kind, id, tx) {
  const gid = 'graphic-grid-' + id;
  let g='';if(kind==='map'){g='<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M0 22L85 72 135 18 215 78 290 24 400 55M0 115L85 72 155 139 215 78 320 147 400 110M85 0V72L50 160M135 18L155 139M290 24L320 147M215 78L240 160"/><path d="M0 85H400M0 135H400M115 0V160M260 0V160" opacity=".2"/></g><g fill="currentColor"><circle cx="85" cy="72" r="4"/><circle cx="215" cy="78" r="4"/><circle cx="155" cy="139" r="4"/><circle cx="320" cy="147" r="4"/></g>'}
  else if(kind==='cube'){g='<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M200 25l80 37v58l-80 32-80-32V62zM120 62l80 36 80-36M200 98v54M160 43l80 37v58M240 43l-80 37v58"/><path d="M120 92l80 36 80-36" opacity=".5"/><ellipse cx="200" cy="137" rx="115" ry="13" opacity=".3"/></g>'}
  else if(kind==='chart'){g='<g fill="none" stroke="currentColor"><path d="M45 25v110h310" opacity=".6"/><path d="M45 100h310M45 65h310M45 30h310" opacity=".15"/><path d="M45 110L85 84 120 90 155 53 200 67 235 44 270 65 310 23 355 37" stroke-width="3"/></g><g fill="currentColor" opacity=".3"><rect x="75" y="95" width="20" height="40"/><rect x="145" y="75" width="20" height="60"/><rect x="215" y="60" width="20" height="75"/><rect x="285" y="43" width="20" height="92"/></g>'}
  else if(kind==='track'){g='<g fill="none" stroke="currentColor"><ellipse cx="200" cy="80" rx="130" ry="49" opacity=".3"/><path d="M75 100Q105 18 165 80T250 65 325 40M75 105Q150 150 215 91T325 95" stroke-width="2" stroke-dasharray="5 5"/><circle cx="165" cy="80" r="8"/><circle cx="250" cy="65" r="8"/></g>'}
  else if(kind==='orbit'){g='<g fill="none" stroke="currentColor"><circle cx="200" cy="80" r="48"/><ellipse cx="200" cy="80" rx="130" ry="38" transform="rotate(-20 200 80)"/><ellipse cx="200" cy="80" rx="130" ry="30" transform="rotate(28 200 80)"/><path d="M152 80h96M200 32v96" opacity=".5"/></g><circle cx="308" cy="42" r="5" fill="currentColor"/>'}
  else {g='<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M45 80h70l70-48 65 48 70-35 45 35M115 80l70 48 65-48 70 40 45-40M185 32v96M250 80H115"/><circle cx="115" cy="80" r="20"/><circle cx="250" cy="80" r="20"/></g><g fill="currentColor"><circle cx="45" cy="80" r="5"/><circle cx="185" cy="32" r="5"/><circle cx="185" cy="128" r="5"/><circle cx="320" cy="45" r="5"/><circle cx="320" cy="120" r="5"/><circle cx="365" cy="80" r="5"/></g>'}
  return `<div class="thumb"><span class="thumblabel">${tx('SCHEMATISCHE ILLUSTRATION','CONCEPTUAL ILLUSTRATION')}</span><svg viewBox="0 0 400 160" aria-hidden="true"><defs><pattern id="${gid}" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" stroke="currentColor" opacity=".07" fill="none"/></pattern></defs><rect width="400" height="160" fill="url(#${gid})"/>${g}</svg></div>`}

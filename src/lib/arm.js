// Outline robotic arm, drawn pointing up from (0,0). Joint groups: .j1 shoulder, .j2 elbow, .j3 wrist, .fl/.fr gripper fingers.
const part = 'fill="url(#metal)" stroke="#8fb8ff" stroke-width="2"';
const line = 'fill="none" stroke="#8fb8ff" stroke-width="1.5"';
const n = (v) => v.toFixed(1);

// Tapered link (capsule with two different end radii) between two joint centres
function link(x1, y1, r1, x2, y2, r2) {
  const th = Math.atan2(y2 - y1, x2 - x1), ph = Math.acos((r1 - r2) / Math.hypot(x2 - x1, y2 - y1));
  const pt = (x, y, r, a) => `${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))}`;
  return `M${pt(x1, y1, r1, th + ph)}L${pt(x2, y2, r2, th + ph)}A${r2} ${r2} 0 0 0 ${pt(x2, y2, r2, th - ph)}L${pt(x1, y1, r1, th - ph)}A${r1} ${r1} 0 1 0 ${pt(x1, y1, r1, th + ph)}Z`;
}
const bolt = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" ${part}/><circle cx="${x}" cy="${y}" r="${n(r * 0.35)}" fill="#8fb8ff"/>`;
const joint = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" ${part}/><circle cx="${x}" cy="${y}" r="${n(r * 0.72)}" ${line}/>` +
  [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${n(x + r * 0.5 * Math.cos((i * Math.PI) / 3))}" cy="${n(y + r * 0.5 * Math.sin((i * Math.PI) / 3))}" r="${n(r * 0.07 + 1)}" fill="#8fb8ff"/>`).join('') +
  `<circle cx="${x}" cy="${y}" r="${n(r * 0.22)}" ${part}/>`;

export const defs = '<defs><linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c2438"/><stop offset="1" stop-color="#070a14"/></linearGradient></defs>';

export const arm = `<g class="arm">
  <path d="M-95 0V-14H95V0Z" ${part}/>${bolt(-76, -7, 4)}${bolt(76, -7, 4)}
  <rect x="-46" y="-80" width="92" height="66" rx="8" ${part}/><path d="M-46 -34H46M-46 -52H46M-46 -66H46" ${line}/>
  <g class="j1">
    <path d="${link(0, -92, 32, 0, -382, 25)}" ${part}/><path d="${link(0, -170, 8, 0, -300, 8)}" ${line}/>
    <rect x="34" y="-290" width="9" height="150" rx="3" ${part}/><rect x="37" y="-340" width="3" height="52" fill="#8fb8ff"/>
    ${joint(0, -92, 34)}
    <g class="j2">
      <path d="${link(0, -382, 22, 0, -632, 15)}" ${part}/><path d="${link(0, -440, 6, 0, -560, 6)}" ${line}/>
      ${joint(0, -382, 27)}
      <g class="j3">
        <rect x="-15" y="-690" width="30" height="46" rx="4" ${part}/><path d="M-15 -664H15M-15 -678H15" ${line}/>
        ${joint(0, -632, 17)}
        <rect x="-26" y="-724" width="52" height="38" rx="7" ${part}/>${bolt(-15, -705, 4)}${bolt(15, -705, 4)}
        <g class="fl"><path d="${link(-16, -724, 7, -22, -786, 4)}" ${part}/><path d="M-26 -784L-10 -792L-16 -776Z" ${part}/>${bolt(-16, -724, 5)}</g>
        <g class="fr"><path d="${link(16, -724, 7, 22, -786, 4)}" ${part}/><path d="M26 -784L10 -792L16 -776Z" ${part}/>${bolt(16, -724, 5)}</g>
      </g>
    </g>
  </g>
</g>`;

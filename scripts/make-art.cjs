'use strict';

const fs = require('node:fs');
const path = require('node:path');

const outDir = path.join(__dirname, '..', 'media', 'characters');
const ropeDir = path.join(__dirname, '..', 'media', 'ropes');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(ropeDir, { recursive: true });

function ropeLayer(style, grip, frame) {
  if (style === 'none' || grip === null) {
    return '';
  }
  const bend = frame === 1 ? -1.4 : frame === 3 ? 1.4 : 0;
  const d = `M24 0 Q${23.4 + bend} ${grip / 2} 24 ${grip}`;
  if (style === 'web') {
    return `<path d="${d}" fill="none" stroke="#c3c9d4" stroke-width="1.3" stroke-dasharray="2.5 1.8" opacity="0.85"/>`;
  }
  if (style === 'golden') {
    return `<path d="${d}" fill="none" stroke="url(#gold)" stroke-width="1.7" stroke-linecap="round"/>`;
  }
  if (style === 'chain') {
    return `<path d="${d}" fill="none" stroke="#9aa4af" stroke-width="1.9" stroke-dasharray="1.4 1.6" stroke-linecap="round"/>`;
  }
  if (style === 'neon') {
    return `<path d="${d}" fill="none" stroke="#39e6f0" stroke-width="2.4" stroke-linecap="round" opacity="0.4"/>
    <path d="${d}" fill="none" stroke="#9ff6ff" stroke-width="1.1" stroke-linecap="round"/>`;
  }
  return '';
}

function svg(inner, angle, rope) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64">
  <defs>
    <linearGradient id="suitR" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7e0f1a"/>
      <stop offset="0.28" stop-color="#c01f2e"/>
      <stop offset="0.5" stop-color="#d93241"/>
      <stop offset="0.75" stop-color="#a51726"/>
      <stop offset="1" stop-color="#6e0b14"/>
    </linearGradient>
    <linearGradient id="suitB" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#101b3a"/>
      <stop offset="0.3" stop-color="#22366e"/>
      <stop offset="0.55" stop-color="#2c4488"/>
      <stop offset="0.8" stop-color="#1a2a56"/>
      <stop offset="1" stop-color="#0c1530"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f0cf7a"/>
      <stop offset="0.5" stop-color="#d9a24a"/>
      <stop offset="1" stop-color="#a5741f"/>
    </linearGradient>
    <radialGradient id="lens" cx="0.4" cy="0.35" r="0.8">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.7" stop-color="#e8ecf2"/>
      <stop offset="1" stop-color="#b9c2ce"/>
    </radialGradient>
  </defs>
  <g transform="rotate(${angle} 24 6)">
${rope}
${inner}
  </g>
</svg>
`;
}

const COCOON = `    <ellipse cx="24" cy="14.2" rx="5.2" ry="2.6" fill="#e8e8ee" stroke="#b0b6c2" stroke-width="0.6"/>
    <path d="M20 13.6 q4 2 8 0 M24 11.8 v4.8" fill="none" stroke="#a7aeb9" stroke-width="0.5"/>`;

function lensEye(x, w) {
  return `<path d="M${x} 24 q${w / 2} -2.6 ${w} 0 q-${w / 2} 3.2 -${w} 0 z" fill="#f4f4f4" stroke="#1c1c22" stroke-width="0.5"/>`;
}

function dotEye(x) {
  return `<circle cx="${x}" cy="24.2" r="1.05" fill="#1a1a1e"/>`;
}

function mouth(x1, x2, y) {
  return `<path d="M${x1} ${y} h${x2 - x1}" stroke="#5a3d33" stroke-width="1" stroke-linecap="round"/>`;
}

function limbs(c, frame, yTop) {
  const s = frame === 1 ? -1.5 : frame === 3 ? 1.5 : 0;
  return `    <path d="M19.8 ${yTop} Q16.6 ${yTop + 4.4} 16.2 ${yTop + 8.6}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.2 ${yTop} Q31.4 ${yTop + 4.4} 31.8 ${yTop + 8.6}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M21.6 ${yTop + 9.4} Q${21 + s} ${yTop + 13.4} ${21 + s} ${yTop + 16.6}" fill="none" stroke="${c}" stroke-width="2.7" stroke-linecap="round"/>
    <path d="M26.4 ${yTop + 9.4} Q${27 - s} ${yTop + 13.4} ${27 - s} ${yTop + 16.6}" fill="none" stroke="${c}" stroke-width="2.7" stroke-linecap="round"/>
    <ellipse cx="${20.4 + s}" cy="${yTop + 17.4}" rx="2.9" ry="1.9" fill="${c}"/>
    <ellipse cx="${27.6 - s}" cy="${yTop + 17.4}" rx="2.9" ry="1.9" fill="${c}"/>`;
}

function torso(x, y, w, h, fill, stroke) {
  return `    <path d="M${x} ${y} h${w} l1.1 ${h} q${-(w + 2.2) / 2} 2 -${w + 2.2} 0 z" fill="${fill}" stroke="${stroke}" stroke-width="0.9"/>`;
}

// ---------------- Marvel ----------------

function spidermanHang(frame) {
  const sway = frame === 1 ? -1.2 : frame === 3 ? 1.2 : 0;
  const legBend = frame === 1 ? -2.4 : frame === 3 ? 2.4 : 0;
  const RED = 'url(#suitR)';
  const BLUE = 'url(#suitB)';
  return `    <circle cx="${24 + sway}" cy="9.2" r="1.1" fill="#d9a24a"/>
    <path d="M${21.2 + sway} 10.4 h5.6 v2.4 a2.8 2.8 0 0 1 -5.6 0 z" fill="url(#lens)" stroke="#0d0d12" stroke-width="0.7" transform="rotate(-14 24 11)"/>
    <path d="M${21.6 + sway} 13.4 Q${23.4 + sway} 12.6 ${26 + sway} 12.9" fill="none" stroke="#14161c" stroke-width="0.5"/>
    <path d="M19.6 13.2 Q17.2 15.4 17.8 19.2 Q18.4 22.6 20.4 24.8" fill="none" stroke="${RED}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M28.4 13.2 Q30.8 15.4 30.2 19.2 Q29.6 22.6 27.6 24.8" fill="none" stroke="${RED}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M19.4 16.4 Q17.9 17.6 17.4 19" fill="none" stroke="#6e0b14" stroke-width="0.55"/>
    <path d="M28.6 16.4 Q30.1 17.6 30.6 19" fill="none" stroke="#6e0b14" stroke-width="0.55"/>
    <ellipse cx="24" cy="17.6" rx="4.6" ry="4.9" fill="${RED}" stroke="#4d0810" stroke-width="0.6"/>
    <path d="M20.6 16.2 a4.2 4.6 0 0 1 6.6 -0.6 q-3.2 5 -6.6 0.6 z" fill="url(#lens)" stroke="#0d0d12" stroke-width="0.65" transform="rotate(-6 24 17.4)"/>
    <path d="M24.4 16.4 a4 4.4 0 0 1 5.9 0.3 q-2.9 4.6 -5.9 -0.3 z" fill="url(#lens)" stroke="#0d0d12" stroke-width="0.65" transform="rotate(6 24 17.4)"/>
    <path d="M20.2 15.2 Q24 12.4 27.8 15.2 M20.6 17.2 Q24 14.9 27.4 17.1 M21 19.2 Q24 17.3 27 19.1 M21.5 21 Q24 19.4 26.5 20.9" fill="none" stroke="#14161c" stroke-width="0.4" opacity="0.55"/>
    <path d="M24 13.4 V21.6 M22 14.4 L20.9 20.6 M26 14.4 L27.1 20.4" fill="none" stroke="#14161c" stroke-width="0.4" opacity="0.55"/>
    <path d="M20.3 22.4 h7.4 l1.6 6.4 q-5.3 2 -10.6 0 z" fill="${RED}" stroke="#4d0810" stroke-width="0.7"/>
    <path d="M19.6 25.2 Q24 23.4 28.4 25.2 M19.9 27.6 Q24 26.1 28.1 27.6" fill="none" stroke="#14161c" stroke-width="0.4" opacity="0.55"/>
    <path d="M24 24.3 l0.55 1.1 1.2 0.15 -0.87 0.85 0.2 1.2 -1.08 -0.57 -1.08 0.57 0.2 -1.2 -0.87 -0.85 1.2 -0.15 z" fill="#14161c" opacity="0.8"/>
    <path d="M20.8 28.6 h6.4 l0.9 4.6 q-4.1 1.7 -8.2 0 z" fill="${RED}" stroke="#4d0810" stroke-width="0.7"/>
    <path d="M22.4 29.6 l0.5 0.9 1 0.1 -0.7 0.7 0.17 1 -0.9 -0.47 -0.9 0.47 0.17 -1 -0.7 -0.7 1 -0.1 z" fill="#14161c" opacity="0.8"/>
    <path d="M20.4 32.6 h7.2 l0.5 3.4 q-4.1 1.7 -8.2 0 z" fill="${BLUE}" stroke="#080d20" stroke-width="0.7"/>
    <path d="M21.8 41.6 Q${20.4 + legBend} 46.4 ${21.6 + legBend} 51.2 Q${22 + legBend * 0.6} 55.6 ${22.4 + legBend * 0.3} 58.6" fill="none" stroke="${BLUE}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M26.2 41.6 Q${27.6 - legBend} 46.4 ${26.8 - legBend} 51.2 Q${26.4 - legBend * 0.6} 55.6 ${26 - legBend * 0.3} 58.6" fill="none" stroke="${BLUE}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M21.8 41.4 Q${20.4 + legBend} 46.2 ${21.6 + legBend} 51" fill="none" stroke="#2c4488" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/>
    <path d="M26.2 41.4 Q${27.6 - legBend} 46.2 ${26.8 - legBend} 51" fill="none" stroke="#2c4488" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/>
    <path d="M${21.5 + legBend * 0.3} 54.4 Q${21.9 + legBend * 0.2} 56.8 ${22.4 + legBend * 0.3} 58.6 L${25 + legBend * 0.3} 58.4 Q${25.4 + legBend * 0.2} 56.2 ${25.1 + legBend * 0.3} 54.2 Z" fill="${RED}" stroke="#4d0810" stroke-width="0.6"/>
    <path d="M${23 - legBend * 0.3} 54.4 Q${23.2 - legBend * 0.2} 56.8 ${22.9 - legBend * 0.3} 58.6 L${25.6 - legBend * 0.3} 58.4 Q${26 - legBend * 0.2} 56.2 ${25.7 - legBend * 0.3} 54.2 Z" fill="${RED}" stroke="#4d0810" stroke-width="0.6"/>
    <path d="M22 54.8 h3 M21.9 56.6 h3.2 M22 58.2 h3.1" stroke="#14161c" stroke-width="0.4" opacity="0.5"/>`;
}

function spideySuitHead(frame) {
  return `    <circle cx="24" cy="24" r="8" fill="#d22c3b" stroke="#7a101a" stroke-width="0.9"/>
    ${lensEye(17.4, 5.4)}
    ${lensEye(25.2, 5.4)}
    <path d="M24 13.6 V8.4 M21.6 14.6 L19.4 9.8 M26.4 14.6 L28.6 9.8" stroke="#141418" stroke-width="0.7"/>`;
}

function spidermanShoot(frame) {
  return `${frame === 2 ? '' : '    <path d="M20 19 Q8 8 2 12" fill="none" stroke="#e8e8ee" stroke-width="1" stroke-dasharray="2.5 1.8"/>'}
${spideySuitHead(frame)}
${torso(18.6, 31.6, 10.8, 8.6, '#d22c3b', '#7a101a')}
    <path d="M24 37.4 l0.8 1.7 1.8 0.25 -1.3 1.2 0.3 1.8 -1.6 -0.85 -1.6 0.85 0.3 -1.8 -1.3 -1.2 1.8 -0.25 z" fill="#141418" opacity="0.65"/>
    <path d="M19.4 33.2 Q${frame === 1 ? 12 : 13.4} ${frame === 1 ? 24 : 27} ${frame === 1 ? 11 : 14} 18" fill="none" stroke="#c11e2b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.6 33.2 Q${frame === 3 ? 36 : 34.6} ${frame === 3 ? 24 : 27} ${frame === 3 ? 37 : 34} 18" fill="none" stroke="#a01722" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${frame === 1 ? 11 : 14}" cy="${frame === 1 ? 18 : 18}" r="1.5" fill="#e8e8ee"/>
    <circle cx="${frame === 3 ? 37 : 34}" cy="18" r="1.5" fill="#e8e8ee"/>
${limbs('#2c3540', frame, 40)}`;
}

function spidermanCrouch(frame) {
  return `${spideySuitHead(frame)}
    <circle cx="24" cy="39.5" r="9.6" fill="#d22c3b" stroke="#7a101a" stroke-width="1"/>
    <path d="M15.6 37.2 Q24 34.4 32.4 37.2 M16.2 41.6 Q24 39.2 31.8 41.6 M17.6 45.4 Q24 43.8 30.4 45.4" fill="none" stroke="#141418" stroke-width="0.7" opacity="0.6"/>
    <path d="M24 35.4 V47.6 M19 36.4 Q19.6 42 18.8 46.4 M29 36.4 Q28.4 42 29.2 46.4" fill="none" stroke="#141418" stroke-width="0.7" opacity="0.6"/>
    <path d="M16.2 32.4 Q11.4 30.4 8.8 33.2 L9.6 35.4 Q13.4 35.8 16.6 34.2 Z" fill="#f4f4f4" stroke="#1c1c22" stroke-width="0.6"/>
    <path d="M31.8 32.4 Q36.6 30.4 39.2 33.2 L38.4 35.4 Q34.6 35.8 31.4 34.2 Z" fill="#f4f4f4" stroke="#1c1c22" stroke-width="0.6"/>
    <path d="M19.8 47.6 q-6 1.4 -8.4 5.2" stroke="#c11e2b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M28.2 47.6 q6 1.4 8.4 5.2" stroke="#a01722" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="10.6" cy="53.6" rx="2.6" ry="1.7" fill="#a01722"/>
    <ellipse cx="37.4" cy="53.6" rx="2.6" ry="1.7" fill="#c11e2b"/>`;
}

function spidermanSwing(frame) {
  const s = frame === 1 ? -2 : frame === 3 ? 2 : 0;
  return `    <path d="M24 0 Q${34 + s} 14 ${36 + s} 30" fill="none" stroke="#e8e8ee" stroke-width="1.1" stroke-dasharray="2.5 1.8"/>
    <g transform="rotate(${frame === 1 ? -10 : frame === 3 ? 10 : 0} 30 26)">
    <path d="M31.8 16.6 Q27.4 22 25.8 28.4" fill="none" stroke="#c11e2b" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M27 26.8 Q23 30 21.6 35" fill="none" stroke="#a01722" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="29" r="7.2" fill="#d22c3b" stroke="#7a101a" stroke-width="0.9"/>
    <path d="M16.6 26.8 q2.6 -1.9 5.4 -0.1 q-2.6 3 -5.4 0.1 z" fill="#f4f4f4" stroke="#1c1c22" stroke-width="0.5"/>
    <path d="M23.6 27.4 q2.8 -1.2 5.2 0.6 q-2.4 2.6 -5.2 -0.6 z" fill="#f4f4f4" stroke="#1c1c22" stroke-width="0.5"/>
    <path d="M15.8 34.6 Q12 39 12.4 43.4" fill="none" stroke="#c11e2b" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M28.2 34 Q31.8 38 31.4 42.4" fill="none" stroke="#a01722" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="12.2" cy="44" r="1.4" fill="#d22c3b"/>
    <circle cx="31.6" cy="43" r="1.4" fill="#d22c3b"/>
    <circle cx="20" cy="43.4" r="8" fill="#d22c3b" stroke="#7a101a" stroke-width="0.9"/>
    <path d="M13.2 41.4 Q20 38.8 26.8 41.4 M13.8 45.4 Q20 43.2 26.2 45.4" fill="none" stroke="#141418" stroke-width="0.65" opacity="0.6"/>
    <path d="M20 36.6 V49.4 M15.6 38 Q16 43.4 15.2 47.4 M24.4 38 Q24 43.4 24.8 47.4" fill="none" stroke="#141418" stroke-width="0.65" opacity="0.6"/>
    <path d="M18.4 41 Q15.2 38.4 13 39.8 L13.6 42 Q16.6 42.6 19 41.2 Z" fill="#f4f4f4" stroke="#1c1c22" stroke-width="0.55"/>
    </g>`;
}

function venom(frame) {
  return `${COCOON}
    <circle cx="24" cy="23.6" r="8.4" fill="#15151b" stroke="#000" stroke-width="0.9"/>
    <path d="M17 21.6 q3 -3 6.4 -1 q-2 4.6 -6.4 1 z" fill="#f4f4f4" stroke="#0a0a0e" stroke-width="0.55"/>
    <path d="M24.6 20.6 q3.4 -2 6.4 1 q-4.4 3.6 -6.4 -1 z" fill="#f4f4f4" stroke="#0a0a0e" stroke-width="0.55"/>
    <path d="M19.4 29.6 q4.6 2.4 9.2 0 l-1 2.4 q-3.6 1.6 -7.2 0 z" fill="#f4f4f4" stroke="#0a0a0e" stroke-width="0.55"/>
    <path d="M20.4 30 v2 M21.6 30.5 v2 M22.8 30.9 v2 M24 31 v2 M25.2 30.9 v2 M26.4 30.5 v2 M27.6 30 v2" stroke="#0a0a0e" stroke-width="0.4"/>
    <path d="M17.2 31.6 h13.6 l1.7 9.4 q-8.5 2.7 -17 0 z" fill="#15151b" stroke="#000" stroke-width="0.8"/>
    <path d="M24 35 l1 2 2.3 0.3 -1.65 1.6 0.4 2.3 -2.05 -1.1 -2.05 1.1 0.4 -2.3 -1.65 -1.6 2.3 -0.3 z" fill="#dfe4ec"/>
    <path d="M19 32.2 Q14.6 36.6 14 40.8" fill="none" stroke="#15151b" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M29 32.2 Q33.4 36.6 34 40.8" fill="none" stroke="#0e0e13" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="14" cy="41.4" r="1.3" fill="#2c2c34"/>
    <circle cx="34" cy="41.4" r="1.3" fill="#2c2c34"/>
${limbs('#1d1d24', frame, 41)}`;
}

function groot(frame) {
  const s = frame === 1 ? -1.4 : frame === 3 ? 1.4 : 0;
  return `    <path d="M19 12.6 q2.4 -4.4 5.6 -1.6 M25.4 11.8 q2 -3.6 5.4 -1" fill="none" stroke="#4b7a3f" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M17.6 14.2 q6.4 -3.6 12.8 0 q-2.4 4.8 -6.4 4.6 q-4 0.2 -6.4 -4.6 z" fill="#5c9a4d" stroke="#3c6b33" stroke-width="0.5"/>
    <circle cx="24" cy="24.4" r="8" fill="#7a5230" stroke="#573920" stroke-width="0.9"/>
    <path d="M17.8 21 Q20 17.4 24 16.6 M30.2 21 Q28 17.4 24 16.6 M19 27 Q21.4 30.4 24 30.8 M29 27 Q26.6 30.4 24 30.8" fill="none" stroke="#5a3d24" stroke-width="0.8"/>
    <circle cx="21.3" cy="23.6" r="1.15" fill="#fff"/>
    <circle cx="26.7" cy="23.6" r="1.15" fill="#fff"/>
    <circle cx="21.3" cy="23.6" r="0.5" fill="#20160c"/>
    <circle cx="26.7" cy="23.6" r="0.5" fill="#20160c"/>
    ${mouth(21.9, 26.1, 27.6)}
    <path d="M18.8 31.6 h10.4 l1.5 9.6 q-6.7 2.6 -13.4 0 z" fill="#7a5230" stroke="#573920" stroke-width="0.8"/>
    <path d="M22 31.8 L23 41 M26 31.8 L25 41" stroke="#5a3d24" stroke-width="0.7"/>
    <path d="M20.4 32.4 Q16.2 36.6 15.6 40.6" fill="none" stroke="#7a5230" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M27.6 32.4 Q31.8 36.6 32.4 40.6" fill="none" stroke="#6a4527" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="15.4" cy="41.2" r="1.2" fill="#8a6a42" stroke="#3a2a18" stroke-width="0.5"/>
    <path d="M${21.6 + s} 41.4 Q${20.8 + s} 46 21 51.6" fill="none" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
    <path d="M${26.4 - s} 41.4 Q${27.2 - s} 46 27 51.6" fill="none" stroke="#6a4527" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="19.6" cy="53" rx="3.2" ry="2.1" fill="#573920"/>
    <ellipse cx="28.4" cy="53" rx="3.2" ry="2.1" fill="#573920"/>`;
}

function babygroot(frame) {
  return `    <path d="M21.4 15.4 q1.8 -3.4 4.4 -1.4 M26.4 15 q1.6 -3 4.2 -1" fill="none" stroke="#4b7a3f" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M20.6 16.4 q3.4 -2.6 6.8 -0.4 q-1.6 3.4 -3.4 3.2 q-1.8 0.2 -3.4 -2.8 z" fill="#5c9a4d" stroke="#3c6b33" stroke-width="0.4"/>
    <circle cx="24" cy="26" r="7" fill="#8a5f38" stroke="#5f4126" stroke-width="0.8"/>
    <path d="M18.6 23.6 Q20.6 20.4 24 19.8 M29.4 23.6 Q27.4 20.4 24 19.8" fill="none" stroke="#6a4a2a" stroke-width="0.7"/>
    <circle cx="21.5" cy="25.4" r="1.25" fill="#fff"/>
    <circle cx="26.5" cy="25.4" r="1.25" fill="#fff"/>
    <circle cx="21.5" cy="25.4" r="0.55" fill="#23180d"/>
    <circle cx="26.5" cy="25.4" r="0.55" fill="#23180d"/>
    <path d="M22.2 29.2 q1.8 1.4 3.6 0" fill="none" stroke="#5a3d24" stroke-width="0.9" stroke-linecap="round"/>
    <path d="M20.4 32.6 h7.2 l1.2 7.6 q-4.8 2.2 -9.6 0 z" fill="#8a5f38" stroke="#5f4126" stroke-width="0.7"/>
    <path d="M22.6 33.6 h5" stroke="#5a3d24" stroke-width="0.7"/>
    <path d="M20.8 33.4 Q17.6 36.8 17.2 40" fill="none" stroke="#8a5f38" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M27.2 33.4 Q30.4 36.8 30.8 40" fill="none" stroke="#7a5230" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M22 40.2 Q21.4 44 21.6 48.4" fill="none" stroke="#8a5f38" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M26 40.2 Q26.6 44 26.4 48.4" fill="none" stroke="#7a5230" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="20.6" cy="49.8" rx="2.8" ry="1.9" fill="#5f4126"/>
    <ellipse cx="27.4" cy="49.8" rx="2.8" ry="1.9" fill="#5f4126"/>`;
}

function ironman(frame) {
  return `${COCOON}
    <circle cx="24" cy="23" r="8" fill="#b31118" stroke="#6d070c" stroke-width="1"/>
    <path d="M16.6 21.8 h14.8 v4.3 q0 4.9 -4.7 5.8 h-5.4 q-4.7 -0.9 -4.7 -5.8 z" fill="#d9a24a" stroke="#8a6d2f" stroke-width="0.7"/>
    <rect x="19.2" y="23.3" width="4" height="1.6" rx="0.8" fill="#9fe8ff" stroke="#2b7f9e" stroke-width="0.4"/>
    <rect x="24.8" y="23.3" width="4" height="1.6" rx="0.8" fill="#9fe8ff" stroke="#2b7f9e" stroke-width="0.4"/>
    <rect x="21.6" y="28.4" width="4.8" height="1.1" rx="0.55" fill="#8a6d2f"/>
    <path d="M19.6 31.8 h8.8 l1.2 8.3 q-5.6 2.4 -11.2 0 z" fill="#b31118" stroke="#6d070c" stroke-width="0.8"/>
    <circle cx="24" cy="35.2" r="2.2" fill="#cdf3ff" stroke="#d9a24a" stroke-width="1"/>
    <path d="M19.8 32.6 Q16.2 37 15.6 41.8" fill="none" stroke="#b31118" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.2 32.6 Q31.8 37 32.4 41.8" fill="none" stroke="#8f0d13" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="15.6" cy="42.3" r="1.3" fill="#d9a24a"/>
    <circle cx="32.4" cy="42.3" r="1.3" fill="#d9a24a"/>
    <path d="M21.6 40.8 Q21 46 21 51" fill="none" stroke="#b31118" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M26.4 40.8 Q27 46 27 51" fill="none" stroke="#8f0d13" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="18.6" y="50.6" width="5.6" height="4.4" rx="1" fill="#d9a24a" stroke="#8a6d2f" stroke-width="0.6"/>
    <rect x="23.8" y="50.6" width="5.6" height="4.4" rx="1" fill="#d9a24a" stroke="#8a6d2f" stroke-width="0.6"/>`;
}

function hulk(frame) {
  return `${COCOON}
    <circle cx="24" cy="23.2" r="8.5" fill="#3f9b4c" stroke="#276030" stroke-width="1"/>
    <path d="M15.9 20.6 A8.5 8.5 0 0 1 32.1 20.6 Q24 14.8 15.9 20.6 Z" fill="#17251a" stroke="#0e1810" stroke-width="0.5"/>
    <path d="M18 22.6 L22.8 24 M30 22.6 L25.2 24" stroke="#123417" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="19.7" cy="25.6" r="1.6" fill="#f4f4f4"/>
    <circle cx="28.3" cy="25.6" r="1.6" fill="#f4f4f4"/>
    <circle cx="19.7" cy="25.6" r="0.7" fill="#101010"/>
    <circle cx="28.3" cy="25.6" r="0.7" fill="#101010"/>
    <path d="M20.8 29.6 q3.2 1.7 6.4 0" fill="none" stroke="#123417" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M17.8 31.8 h12.4 l1.8 8.8 q-8 2.6 -16 0 z" fill="#3f9b4c" stroke="#276030" stroke-width="0.9"/>
    <circle cx="14.4" cy="34.6" r="3.1" fill="#3f9b4c" stroke="#276030" stroke-width="0.7"/>
    <circle cx="33.6" cy="34.6" r="3.1" fill="#3f9b4c" stroke="#276030" stroke-width="0.7"/>
    <circle cx="12.9" cy="41.2" r="2.5" fill="#2c6e36" stroke="#1d4a24" stroke-width="0.6"/>
    <circle cx="35.1" cy="41.2" r="2.5" fill="#2c6e36" stroke="#1d4a24" stroke-width="0.6"/>
    <path d="M18.6 40.6 h10.8 l0.5 4.8 h-11.8 z" fill="#5a3fa8" stroke="#3c2a73" stroke-width="0.8"/>
    <path d="M21 45.6 Q20.6 49.5 20.6 53" fill="none" stroke="#3f9b4c" stroke-width="3" stroke-linecap="round"/>
    <path d="M27 45.6 Q27.4 49.5 27.4 53" fill="none" stroke="#3f9b4c" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="19" cy="54.6" rx="3.1" ry="2" fill="#2c6e36" stroke="#1d4a24" stroke-width="0.5"/>
    <ellipse cx="29" cy="54.6" rx="3.1" ry="2" fill="#2c6e36" stroke="#1d4a24" stroke-width="0.5"/>`;
}

function thor(frame) {
  return `${COCOON}
    <path d="M18.4 32 q-5 9.5 -3.8 19.5 l4.6 -1.8 q-1.5 -9 0.4 -17.7 z" fill="#9e1b25" stroke="#6d070c" stroke-width="0.6"/>
    <path d="M29.6 32 q5 9.5 3.8 19.5 l-4.6 -1.8 q1.5 -9 -0.4 -17.7 z" fill="#9e1b25" stroke="#6d070c" stroke-width="0.6"/>
    <circle cx="24" cy="23.5" r="7.6" fill="#eec39a" stroke="#b58a5e" stroke-width="0.8"/>
    <path d="M17.2 26.8 a7.6 6.6 0 0 0 13.6 0 l-1.6 0 a6 5.2 0 0 1 -10.4 0 z" fill="#d8a03c" stroke="#a5741f" stroke-width="0.6"/>
    <path d="M16.6 22.9 a7.6 7.6 0 0 1 14.8 0 z" fill="#c6cdd6" stroke="#6d7681" stroke-width="0.8"/>
    <path d="M24 15.4 V22.9" stroke="#9aa4af" stroke-width="0.8"/>
    <path d="M16.6 18.6 q-4.2 -1.6 -5 -4.6 q3.2 0.6 5 2.2 z" fill="#f2f2f2" stroke="#c2c7ce" stroke-width="0.5"/>
    <path d="M31.4 18.6 q4.2 -1.6 5 -4.6 q-3.2 0.6 -5 2.2 z" fill="#f2f2f2" stroke="#c2c7ce" stroke-width="0.5"/>
    <circle cx="21.2" cy="23.8" r="0.9" fill="#222222"/>
    <circle cx="26.8" cy="23.8" r="0.9" fill="#222222"/>
    <path d="M21.8 27.4 h4.4" stroke="#7c5a33" stroke-width="1" stroke-linecap="round"/>
    <path d="M18.5 32 h11 l1.3 9 q-6.8 2.6 -13.6 0 z" fill="#3b4652" stroke="#232b33" stroke-width="0.8"/>
    <circle cx="21" cy="35" r="0.9" fill="#c6cdd6"/>
    <circle cx="27" cy="35" r="0.9" fill="#c6cdd6"/>
    <circle cx="24" cy="37.6" r="0.9" fill="#c6cdd6"/>
    <path d="M18.6 33 Q16 37.5 15.6 41.6" fill="none" stroke="#3b4652" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M29.4 33 Q32 37.5 32.4 41.6" fill="none" stroke="#2c3540" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="15.4" cy="42.2" r="1.3" fill="#eec39a"/>
    <circle cx="32.6" cy="42.2" r="1.3" fill="#eec39a"/>
    <rect x="28.4" y="37.6" width="7" height="4.6" rx="0.9" fill="#8d99ae" stroke="#4d5764" stroke-width="0.8"/>
    <path d="M32 42.4 L33.4 39.4" stroke="#6d4a21" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M18.7 40.6 h10.6 v2.4 h-10.6 z" fill="#5d4a1f" stroke="#3d320f" stroke-width="0.5"/>
    <circle cx="24" cy="41.8" r="0.9" fill="#c9b458"/>
    <path d="M21.8 43 Q21.4 48 21.4 52.6" fill="none" stroke="#2c3540" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M26.2 43 Q26.6 48 26.6 52.6" fill="none" stroke="#2c3540" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="18.4" y="52" width="5.8" height="4.2" rx="1" fill="#c6cdd6" stroke="#6d7681" stroke-width="0.6"/>
    <rect x="24" y="52" width="5.8" height="4.2" rx="1" fill="#c6cdd6" stroke="#6d7681" stroke-width="0.6"/>`;
}

function captain(frame) {
  return `${COCOON}
    <circle cx="24" cy="23.5" r="7.8" fill="#eec39a" stroke="#b58a5e" stroke-width="0.8"/>
    <path d="M21.8 43 Q21.2 48.5 21.2 53.6" fill="none" stroke="#2f5fd0" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M26.2 43 Q26.8 48.5 26.8 53.6" fill="none" stroke="#24519f" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="18.8" y="53" width="5.6" height="4.2" rx="1" fill="#b3171f" stroke="#7a070c" stroke-width="0.6"/>
    <rect x="23.8" y="53" width="5.6" height="4.2" rx="1" fill="#b3171f" stroke="#7a070c" stroke-width="0.6"/>
    <path d="M16.4 23.8 a7.8 7.8 0 0 1 15.2 0 l-2.6 0 q-1.2 -3.2 -5 -3.2 t-5 3.2 z" fill="#2f5fd0" stroke="#1c3d91" stroke-width="0.8"/>
    <path d="M23 17.6 L24 14.4 L25 17.6 M23.5 16.6 h1" fill="none" stroke="#f4f6fa" stroke-width="1.1" stroke-linecap="round"/>
    <circle cx="21.2" cy="24.4" r="0.9" fill="#222222"/>
    <circle cx="26.8" cy="24.4" r="0.9" fill="#222222"/>
    <path d="M22 28.4 h4" stroke="#7c5a33" stroke-width="1" stroke-linecap="round"/>
    <path d="M19.6 31.6 h8.8 l1 8 q-5.4 2.2 -10.8 0 z" fill="#2f5fd0" stroke="#1c3d91" stroke-width="0.8"/>
    <path d="M24 32.2 l0.7 1.5 1.6 0.2 -1.2 1.1 0.3 1.6 -1.4 -0.8 -1.4 0.8 0.3 -1.6 -1.2 -1.1 1.6 -0.2 z" fill="#f4f6fa"/>
    <path d="M19.8 32.4 Q17 37 16.6 40.8" fill="none" stroke="#2f5fd0" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.2 32.4 Q31 37 31.4 40.8" fill="none" stroke="#24519f" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="16.6" cy="41.4" r="1.3" fill="#eec39a"/>
    <circle cx="31.4" cy="41.4" r="1.3" fill="#eec39a"/>
    <circle cx="24" cy="45.5" r="10" fill="#b3171f" stroke="#7a070c" stroke-width="0.8"/>
    <circle cx="24" cy="45.5" r="7.4" fill="#eef2f7" stroke="#c9d2de" stroke-width="0.4"/>
    <circle cx="24" cy="45.5" r="4.8" fill="#b3171f" stroke="#7a070c" stroke-width="0.4"/>
    <circle cx="24" cy="45.5" r="2.5" fill="#1f4fa5"/>
    <path d="M24 43.9 l0.5 1.1 1.2 0.2 -0.9 0.8 0.2 1.2 -1 -0.6 -1 0.6 0.2 -1.2 -0.9 -0.8 1.2 -0.2 z" fill="#f4f6fa"/>`;
}

function deadpool(frame) {
  return `    <circle cx="24" cy="23.8" r="8.2" fill="#a01722" stroke="#6d070c" stroke-width="0.9"/>
    <path d="M15.9 18.6 A8.2 8.2 0 0 1 32.1 18.6 L32.1 21.6 L15.9 21.6 Z" fill="#1c1c22"/>
    <path d="M17.2 22.4 q2.8 -2.2 5.8 -0.4 q-2.6 4.4 -5.8 0.4 z" fill="#f4f4f4" stroke="#141418" stroke-width="0.55"/>
    <path d="M25 22 q3 -1.8 5.8 0.4 q-3.2 4 -5.8 -0.4 z" fill="#f4f4f4" stroke="#141418" stroke-width="0.55"/>
    ${torso(18.8, 31.6, 10.4, 8.8, '#a01722', '#6d070c')}
    <path d="M20.4 32.4 h7.2 l0.6 7.4 h-8.4 z" fill="#1c1c22"/>
    <path d="M24 33.4 l0.6 1.3 1.4 0.2 -1 1 0.2 1.4 -1.2 -0.7 -1.2 0.7 0.2 -1.4 -1 -1 1.4 -0.2 z" fill="#d9a24a"/>
    <path d="M19.6 32.2 Q16.4 36.4 15.8 40.4" fill="none" stroke="#a01722" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.4 32.2 Q31.6 36.4 32.2 40.4" fill="none" stroke="#8a121c" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="15.7" cy="41" r="1.25" fill="#1c1c22"/>
    <circle cx="32.3" cy="41" r="1.25" fill="#1c1c22"/>
${limbs('#a01722', frame, 40.6)}
    <path d="M16.6 46 L10.6 34" stroke="#8d99ae" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M31.4 46 L37.4 34" stroke="#8d99ae" stroke-width="1.6" stroke-linecap="round"/>`;
}

function drstrange(frame) {
  const s = frame === 1 ? -1.6 : frame === 3 ? 1.6 : 0;
  return `    <path d="M14.6 27.6 q9.4 -8.6 18.8 0 q1 4 -9.4 5 q-10.4 -1 -9.4 -5 z" fill="#25356d" stroke="#16204a" stroke-width="0.9"/>
    <circle cx="24" cy="24.4" r="7.4" fill="#e8c39a" stroke="#b58a5e" stroke-width="0.8"/>
    <path d="M17.6 21.6 a7.4 7.4 0 0 1 12.8 0 l-1.8 0 a5.6 5.6 0 0 0 -9.2 0 z" fill="#3a3a44" stroke="#23232b" stroke-width="0.6"/>
    <path d="M20.8 24.6 q1.4 -1 2.6 -0.2 M24.6 24.4 q1.4 -0.8 2.6 0.2" fill="none" stroke="#3a2c1e" stroke-width="1"/>
    ${dotEye(21.4)}${dotEye(26.6)}
    <path d="M23 28.2 q1 0.8 2 0 M22.2 29.8 q1.8 1.2 3.6 0" fill="none" stroke="#3a2c1e" stroke-width="0.8" stroke-linecap="round"/>
    ${torso(19, 31.6, 10, 9, '#25356d', '#16204a')}
    <path d="M24 33.4 l0.7 1.5 1.6 0.2 -1.2 1.1 0.3 1.7 -1.4 -0.8 -1.4 0.8 0.3 -1.7 -1.2 -1.1 1.6 -0.2 z" fill="#d9a24a"/>
    <path d="M20.6 32.2 Q16.8 ${36.6 + s} ${15.6 + s} ${41 - s}" fill="none" stroke="#e8c39a" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M27.4 32.2 Q31.2 ${36.6 - s} ${32.4 - s} ${41 + s}" fill="none" stroke="#e8c39a" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="15.4" cy="41.6" r="1.25" fill="#25356d"/>
    <circle cx="32.6" cy="41.6" r="1.25" fill="#25356d"/>
    <path d="M${19.6 + s} ${41.4} h${8.8} l1 8.2 q-5.4 2.2 -10.8 0 z" fill="#25356d" stroke="#16204a" stroke-width="0.8"/>
    <path d="M21.6 49.8 Q21.2 53.8 21.4 58" fill="none" stroke="#25356d" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M26.4 49.8 Q26.8 53.8 26.6 58" fill="none" stroke="#1b2850" stroke-width="2.8" stroke-linecap="round"/>`;
}

// ---------------- DC ----------------

function batman(frame) {
  return `    <path d="M17.4 18.8 L15.4 12.4 L19.6 16 M30.6 18.8 L32.6 12.4 L28.4 16" fill="none" stroke="#23262e" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="24" cy="23.8" r="8" fill="#23262e" stroke="#101218" stroke-width="0.9"/>
    <path d="M17.2 21.6 a8 8 0 0 1 13.6 0 L29.4 24.4 a5.4 5.4 0 0 0 -10.8 0 z" fill="#14161c"/>
    <path d="M17.6 22.8 q2.8 -2 5.6 -0.3 q-2.6 4.2 -5.6 0.3 z" fill="#eef2f7" stroke="#0a0c10" stroke-width="0.5"/>
    <path d="M24.8 22.5 q2.8 -1.7 5.6 0.3 q-3 3.9 -5.6 -0.3 z" fill="#eef2f7" stroke="#0a0c10" stroke-width="0.5"/>
    ${torso(18.8, 31.4, 10.4, 9.4, '#3a4152', '#20242e')}
    <path d="M24 33.6 l1.6 1.6 -1.6 1.6 -1.6 -1.6 z" fill="#14161c"/>
    <path d="M16.8 30 L14 27.2 M31.2 30 L34 27.2" stroke="#14161c" stroke-width="2" stroke-linecap="round"/>
    <path d="M19.6 32.2 Q16.4 36.4 15.8 40.6" fill="none" stroke="#3a4152" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.4 32.2 Q31.6 36.4 32.2 40.6" fill="none" stroke="#2c3242" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="15.7" cy="41.2" r="1.3" fill="#14161c"/>
    <circle cx="32.3" cy="41.2" r="1.3" fill="#14161c"/>
    <path d="M${21.4} ${41} q-5.4 3 -7.4 8.4 L24 50.6 L30.4 49.4 q-2 -5.4 -7.4 -8.4 z" fill="#23262e" stroke="#101218" stroke-width="0.7"/>
    ${limbs('#3a4152', frame, 40.8)}`;
}

function superman(frame) {
  return `    <path d="M13 33 Q9 40 9.6 47 L14 45.4 Q12.8 39 16 34.4 Z" fill="#b3171f" stroke="#7a070c" stroke-width="0.6"/>
    <path d="M35 33 Q39 40 38.4 47 L34 45.4 Q35.2 39 32 34.4 Z" fill="#b3171f" stroke="#7a070c" stroke-width="0.6"/>
    <path d="M16.4 22 a7.6 7.6 0 0 1 15.2 0 l0 3 q-7.6 -2.6 -15.2 0 z" fill="#14161c" stroke="#0a0c10" stroke-width="0.7"/>
    <path d="M16.4 22 Q16.6 17.4 24 16.6 Q31.4 17.4 31.6 22 Q28 19.4 24 19.4 Q20 19.4 16.4 22 Z" fill="#14161c"/>
    <circle cx="24" cy="24.4" r="7.6" fill="#e8c39a" stroke="#b58a5e" stroke-width="0.8"/>
    ${dotEye(21.4)}${dotEye(26.6)}
    ${mouth(22.2, 25.8, 28)}
    ${torso(18.8, 31.4, 10.4, 9, '#1f4fa5', '#143675')}
    <path d="M24 33.4 l1 2.2 2.4 0.3 -1.7 1.7 0.4 2.4 -2.1 -1.1 -2.1 1.1 0.4 -2.4 -1.7 -1.7 2.4 -0.3 z" fill="#e8b521" stroke="#a57f10" stroke-width="0.5"/>
    <path d="M19.8 32.4 Q16.4 36.8 15.8 40.8" fill="none" stroke="#1f4fa5" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M28.2 32.4 Q31.6 36.8 32.2 40.8" fill="none" stroke="#17407f" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="15.7" cy="41.4" r="1.3" fill="#e8c39a"/>
    <circle cx="32.3" cy="41.4" r="1.3" fill="#e8c39a"/>
    <path d="M16 40.4 q-3 6.4 -1.8 12 L24 52 q9.8 1.4 9.8 -1.6 q1.2 -5.6 -1.8 -10 z" fill="#b3171f" stroke="#7a070c" stroke-width="0.8"/>
${limbs('#1f4fa5', frame, 41)}`;
}

function wonderwoman(frame) {
  return `    <path d="M15.8 24 a8.2 8.2 0 0 1 16.4 0 l-2.4 0 a5.8 5.8 0 0 0 -11.6 0 z" fill="#d9a24a" stroke="#a5741f" stroke-width="0.8"/>
    <path d="M23.2 17.4 L24 14.8 L24.8 17.4" fill="none" stroke="#e8b521" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="24" cy="24.4" r="7.8" fill="#eec39a" stroke="#b58a5e" stroke-width="0.8"/>
    ${dotEye(21.4)}${dotEye(26.6)}
    ${mouth(22.2, 25.8, 27.8)}
    <path d="M19.6 31.6 h8.8 l1 8.6 q-5.4 2.2 -10.8 0 z" fill="#b3171f" stroke="#7a070c" stroke-width="0.8"/>
    <path d="M20.6 32.6 h6.8" stroke="#d9a24a" stroke-width="1.4"/>
    <path d="M22.8 33.4 l1.2 2 2.2 0.3 -1.6 1.5 0.4 2.2 -2.2 -1 -2.2 1 0.4 -2.2 -1.6 -1.5 2.2 -0.3 z" fill="#d9a24a" stroke="#a5741f" stroke-width="0.4"/>
    <path d="M19.8 32.4 Q16.6 36.6 16 40.6" fill="none" stroke="#eec39a" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M28.2 32.4 Q31.4 36.6 32 40.6" fill="none" stroke="#eec39a" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="15.9" cy="41.2" r="1.25" fill="#d9a24a"/>
    <circle cx="32.1" cy="41.2" r="1.25" fill="#d9a24a"/>
    <path d="M${21.6} ${40.4} q-3.2 6.6 -1.8 12 L24 52.8 L28.2 52.4 q1.4 -5.4 -1.8 -12 z" fill="#1f4fa5" stroke="#143675" stroke-width="0.8"/>
    <path d="M22.6 41.6 Q22 46 22 51 M25.4 41.6 Q26 46 26 51" stroke="#d9a24a" stroke-width="0.9"/>
${limbs('#b3171f', frame, 40.6)}`;
}

// ---------------- Anime ----------------

function naruto(frame) {
  const s = frame === 1 ? -2 : frame === 3 ? 2 : 0;
  return `    <path d="M15.6 20.6 L12.8 15 M18 18.6 L17 13 M30 18.6 L31 13 M32.4 20.6 L35.2 15 M33 22.4 L36.8 19 M15 22.4 L11.2 19" stroke="#e8b521" stroke-width="2" stroke-linecap="round"/>
    <circle cx="24" cy="23.8" r="7.8" fill="#f0c896" stroke="#c99e6b" stroke-width="0.8"/>
    <path d="M17.2 23.4 q3.2 -2 6.2 -0.6 M24.6 22.8 q3 -1.4 6.2 0.6" fill="none" stroke="#c99e6b" stroke-width="0.8"/>
    ${dotEye(21.3)}${dotEye(26.7)}
    <path d="M22.4 28 q1.6 1.6 3.2 0" fill="none" stroke="#8a5a2a" stroke-width="0.9" stroke-linecap="round"/>
    <path d="M17.8 20.8 q6.2 -3.4 12.4 0 l-1.6 0 a4.9 4.9 0 0 0 -9.2 0 z" fill="#8d99ae" stroke="#5d6673" stroke-width="0.6"/>
    <path d="M17.8 20.8 h12.4 v1.5 h-12.4 z" fill="#8d99ae" stroke="#5d6673" stroke-width="0.5"/>
    <path d="M26.4 21 L27.2 23.6 L25.6 22.6 Z" fill="#b3171f"/>
    ${torso(19, 31.4, 10, 9, '#e07b1f', '#a5580e')}
    <path d="M20.6 32.6 q3.4 1.8 6.8 0 l0.4 3 q-3.8 1.6 -7.6 0 z" fill="#14161c"/>
    <path d="M19.8 32.4 Q16.6 36.6 16 40.6" fill="none" stroke="#e07b1f" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M28.2 32.4 Q31.4 36.6 32 40.6" fill="none" stroke="#c26818" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="15.9" cy="41.2" r="1.25" fill="#14161c"/>
    <circle cx="32.1" cy="41.2" r="1.25" fill="#14161c"/>
    <path d="M${21.6 + s} ${41.2} Q${21 + s} ${46} ${21.2 + s} ${51.4}" fill="none" stroke="#e07b1f" stroke-width="2.7" stroke-linecap="round"/>
    <path d="M${26.4 - s} ${41.2} Q${27 - s} ${46} ${26.8 - s} ${51.4}" fill="none" stroke="#c26818" stroke-width="2.7" stroke-linecap="round"/>
    <ellipse cx="20.6" cy="53" rx="3" ry="2" fill="#14161c"/>
    <ellipse cx="27.4" cy="53" rx="3" ry="2" fill="#14161c"/>`;
}

function pikachu(frame) {
  const s = frame === 1 ? -1.5 : frame === 3 ? 1.5 : 0;
  return `    <path d="M14.6 17.4 L11.6 8.4 L18.6 12.6 Z" fill="#f2d024" stroke="#b59a10" stroke-width="0.7"/>
    <path d="M33.4 17.4 L36.4 8.4 L29.4 12.6 Z" fill="#f2d024" stroke="#b59a10" stroke-width="0.7"/>
    <path d="M13.4 15.6 L12.4 11.4 L16.4 13.8 Z" fill="#14161c"/>
    <path d="M34.6 15.6 L35.6 11.4 L31.6 13.8 Z" fill="#14161c"/>
    <circle cx="24" cy="23.6" r="8" fill="#f2d024" stroke="#b59a10" stroke-width="0.8"/>
    <circle cx="20.8" cy="22.6" r="1.7" fill="#14161c"/>
    <circle cx="27.2" cy="22.6" r="1.7" fill="#14161c"/>
    <circle cx="20" cy="26.6" r="1.8" fill="#e04545"/>
    <circle cx="28" cy="26.6" r="1.8" fill="#e04545"/>
    <path d="M22.6 28.2 q1.4 1.2 2.8 0" fill="none" stroke="#8a6a10" stroke-width="0.8" stroke-linecap="round"/>
    <ellipse cx="24" cy="38.6" rx="8.6" ry="8" fill="#f2d024" stroke="#b59a10" stroke-width="0.9"/>
    <path d="M19.4 33 Q14.4 ${35 + s} ${12.4 + s} ${39 - s}" fill="none" stroke="#f2d024" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M28.6 33 Q33.6 ${35 - s} ${35.6 - s} ${39 + s}" fill="none" stroke="#f2d024" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M16.2 36.4 Q12.8 39.2 12.2 43.4 L15 44.6 Q15.4 40 17.8 37.8 Z" fill="#e04545" stroke="#a53030" stroke-width="0.5"/>
    <path d="M31.8 36.4 Q35.2 39.2 35.8 43.4 L33 44.6 Q32.6 40 30.2 37.8 Z" fill="#e04545" stroke="#a53030" stroke-width="0.5"/>
    <path d="M20.6 ${46.4 - s} Q20 ${51} 20.2 ${55.4}" fill="none" stroke="#f2d024" stroke-width="2.9" stroke-linecap="round"/>
    <path d="M27.4 ${46.4 + s} Q28 ${51} 27.8 ${55.4}" fill="none" stroke="#f2d024" stroke-width="2.9" stroke-linecap="round"/>
    <path d="M23.2 47 l1.6 3.4 -1.2 0.6 -1.6 -3.4 z" fill="#b59a10"/>
    <ellipse cx="19.4" cy="56.6" rx="2.9" ry="1.9" fill="#f2d024" stroke="#b59a10" stroke-width="0.5"/>
    <ellipse cx="28.6" cy="56.6" rx="2.9" ry="1.9" fill="#f2d024" stroke="#b59a10" stroke-width="0.5"/>`;
}

function eevee(frame) {
  const s = frame === 1 ? -1.5 : frame === 3 ? 1.5 : 0;
  return `    <path d="M15.4 18.2 L12.2 8.8 L19.6 14.2 Z" fill="#9a6b3a" stroke="#6d4924" stroke-width="0.7"/>
    <path d="M32.6 18.2 L35.8 8.8 L28.4 14.2 Z" fill="#9a6b3a" stroke="#6d4924" stroke-width="0.7"/>
    <path d="M14.8 16.6 L13.6 11.8 L17.8 14.8 Z" fill="#3a2a1a"/>
    <path d="M33.2 16.6 L34.4 11.8 L30.2 14.8 Z" fill="#3a2a1a"/>
    <circle cx="24" cy="23.6" r="8" fill="#b98a52" stroke="#8a6335" stroke-width="0.8"/>
    <path d="M16.4 20.6 a8 8 0 0 1 15.2 0 q-7.6 -3.4 -15.2 0 z" fill="#e8d9c2" stroke="#c2b294" stroke-width="0.4"/>
    <circle cx="20.8" cy="22.8" r="1.6" fill="#2a1c10"/>
    <circle cx="27.2" cy="22.8" r="1.6" fill="#2a1c10"/>
    <circle cx="21.2" cy="22.3" r="0.5" fill="#fff"/>
    <circle cx="27.6" cy="22.3" r="0.5" fill="#fff"/>
    <path d="M24 25.4 l-0.9 1.4 h1.8 z" fill="#2a1c10"/>
    ${mouth(22.8, 25.2, 27.6)}
    <ellipse cx="24" cy="38.4" rx="8.8" ry="8.2" fill="#b98a52" stroke="#8a6335" stroke-width="0.9"/>
    <path d="M31.6 34.6 Q37.6 ${36 + s} ${40 - s} ${41 + s}" fill="none" stroke="#c9a06a" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M32.6 36.4 q3.4 1.4 3 5.4 l-2.6 -0.4 q0.4 -3 -1.8 -4 z" fill="#e8d9c2" stroke="#c2b294" stroke-width="0.4"/>
    <path d="M19.6 35.8 Q15.6 ${38 + s} ${14 + s} ${42 - s}" fill="none" stroke="#b98a52" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="13.6" cy="42.8" r="1.1" fill="#8a6335"/>
    <path d="M20.6 ${46.6 - s} Q20 ${51} 20.2 ${55.6}" fill="none" stroke="#b98a52" stroke-width="2.9" stroke-linecap="round"/>
    <path d="M27.4 ${46.6 + s} Q28 ${51} 27.8 ${55.6}" fill="none" stroke="#a87a45" stroke-width="2.9" stroke-linecap="round"/>
    <ellipse cx="19.4" cy="56.8" rx="3" ry="2" fill="#8a6335"/>
    <ellipse cx="28.6" cy="56.8" rx="3" ry="2" fill="#8a6335"/>`;
}

// ---------------- Luck ----------------

function daruma(frame) {
  const s = frame === 1 ? -3 : frame === 3 ? 3 : 0;
  return `    <path d="M15.6 52.4 Q24 ${56 + s} 32.4 52.4 L33.6 20 Q24 15 14.4 20 Z" fill="#b3171f" stroke="#7a070c" stroke-width="1"/>
    <rect x="17.4" y="20.6" width="13.2" height="9.6" rx="4.8" fill="#f4f4f4" stroke="#d0d0d8" stroke-width="0.4"/>
    <circle cx="21" cy="25.4" r="1.6" fill="#141418"/>
    <circle cx="27" cy="25.4" r="1.6" fill="#141418"/>
    <path d="M16.8 26 q7.2 -3 14.4 0" fill="none" stroke="#7a070c" stroke-width="0.8" opacity="0.6"/>
    <path d="M20 44.6 q4 2.4 8 0" fill="none" stroke="#7a070c" stroke-width="0.9"/>
    <rect x="19.6" y="49.4" width="8.8" height="2" rx="1" fill="#d9a24a" stroke="#a5741f" stroke-width="0.4"/>
    <path d="M14.6 38 q-2.6 3.4 -2 7" stroke="#b3171f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M33.4 38 q2.6 3.4 2 7" stroke="#8f0d13" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
}

function dreamcatcher(frame) {
  const s = frame === 1 ? -3 : frame === 3 ? 3 : 0;
  return `    <circle cx="24" cy="30" r="12" fill="none" stroke="#b9803e" stroke-width="2.4"/>
    <path d="M24 18 v24 M12 30 h24 M15.6 21.6 L32.4 38.4 M32.4 21.6 L15.6 38.4 M16.8 30 a7.2 7.2 0 0 1 14.4 0 a7.2 7.2 0 0 1 -14.4 0" fill="none" stroke="#e8e0d2" stroke-width="0.8"/>
    <path d="M20 24 L24 18 M28 24 L32.4 21.6 M20 36 L15.6 38.4 M28 36 L24 42" stroke="#e8e0d2" stroke-width="0.7"/>
    <path d="M18 41.6 Q17 48 ${18 + s} 54" stroke="#e07b1f" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M24 42 Q24 49 ${24 + s} 56" stroke="#b3171f" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M30 41.6 Q31 48 ${30 - s} 54" stroke="#1f4fa5" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="24" cy="47.2" r="1.6" fill="#e8e0d2" opacity="0.5"/>
    <circle cx="19" cy="51.4" r="1.3" fill="#c2b294"/>
    <circle cx="24" cy="53.4" r="1.3" fill="#c2b294"/>
    <circle cx="29" cy="51.4" r="1.3" fill="#c2b294"/>`;
}

function nazar(frame) {
  const s = frame === 1 ? -2 : frame === 3 ? 2 : 0;
  return `    <g transform="rotate(${s} 24 30)">
    <circle cx="24" cy="30" r="13" fill="#eef2f7" stroke="#c9d2de" stroke-width="0.6"/>
    <circle cx="24" cy="30" r="10.4" fill="#2f6fc4"/>
    <circle cx="24" cy="30" r="7.6" fill="#eef2f7"/>
    <circle cx="24" cy="30" r="5" fill="#2f6fc4"/>
    <circle cx="24" cy="30" r="2.4" fill="#141418"/>
    <circle cx="23" cy="29" r="0.7" fill="#fff"/>
    <path d="M13 24 Q24 14 35 24" stroke="#eef2f7" stroke-width="1.4" fill="none" opacity="0.6"/>
    </g>
    <path d="M19 42.6 q5 3.4 10 0" fill="none" stroke="#d9a24a" stroke-width="1" opacity="0.8"/>`;
}

const CHARACTERS = [
  { id: 'spiderman-hang', draw: spidermanHang, angles: [-7, 0, 7], grip: 9.5 },
  { id: 'spiderman-shoot', draw: spidermanShoot, angles: [-6, 0, 6], grip: 16 },
  { id: 'spiderman-crouch', draw: spidermanCrouch, angles: [-6, 0, 6], grip: 15.5 },
  { id: 'spiderman-swing', draw: spidermanSwing, angles: [-6, 0, 6], grip: null },
  { id: 'venom', draw: venom, angles: [-6, 0, 6], grip: 14.2 },
  { id: 'ironman', draw: ironman, angles: [-6, 0, 6], grip: 14.2 },
  { id: 'hulk', draw: hulk, angles: [-6, 0, 6], grip: 14.2 },
  { id: 'thor', draw: thor, angles: [-6, 0, 6], grip: 14.2 },
  { id: 'captain', draw: captain, angles: [-6, 0, 6], grip: 14.2 },
  { id: 'groot', draw: groot, angles: [-6, 0, 6], grip: 11 },
  { id: 'babygroot', draw: babygroot, angles: [-6, 0, 6], grip: 14 },
  { id: 'deadpool', draw: deadpool, angles: [-6, 0, 6], grip: 15.6 },
  { id: 'drstrange', draw: drstrange, angles: [-6, 0, 6], grip: 17 },
  { id: 'batman', draw: batman, angles: [-6, 0, 6], grip: 13 },
  { id: 'superman', draw: superman, angles: [-6, 0, 6], grip: 16.5 },
  { id: 'wonderwoman', draw: wonderwoman, angles: [-6, 0, 6], grip: 15.8 },
  { id: 'naruto', draw: naruto, angles: [-6, 0, 6], grip: 14 },
  { id: 'pikachu', draw: pikachu, angles: [-6, 0, 6], grip: 15.6 },
  { id: 'eevee', draw: eevee, angles: [-6, 0, 6], grip: 15.6 },
  { id: 'daruma', draw: daruma, angles: [-6, 0, 6], grip: 15.5 },
  { id: 'dreamcatcher', draw: dreamcatcher, angles: [-6, 0, 6], grip: 17 },
  { id: 'nazar', draw: nazar, angles: [-6, 0, 6], grip: 17 },
];

const ROPES = ['web', 'golden', 'chain', 'neon', 'none'];
let written = 0;
for (const char of CHARACTERS) {
  char.angles.forEach((angle, index) => {
    for (const style of ROPES) {
      const rope = ropeLayer(style, char.grip, index);
      const content = svg(char.draw(index), angle, rope);
      const file = path.join(outDir, `${char.id}-f${index + 1}-${style}.svg`);
      fs.writeFileSync(file, content);
      written += 1;
    }
  });
}
console.log('wrote', written, 'charm files');

fs.mkdirSync(ropeDir, { recursive: true });
function miniRope(style, frame) {
  const bend = frame === 1 ? -2.5 : frame === 3 ? 2.5 : 0;
  const d = `M4 0 Q${4 + bend} 8 4 15`;
  let inner = '';
  if (style === 'web') {
    inner = `<path d="${d}" fill="none" stroke="#c3c9d4" stroke-width="1.3" stroke-dasharray="2.5 1.8" opacity="0.85"/>`;
  } else if (style === 'golden') {
    inner = `<path d="${d}" fill="none" stroke="#d9a24a" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (style === 'chain') {
    inner = `<path d="${d}" fill="none" stroke="#9aa4af" stroke-width="1.9" stroke-dasharray="1.4 1.6" stroke-linecap="round"/>`;
  } else if (style === 'neon') {
    inner = `<path d="${d}" fill="none" stroke="#39e6f0" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
    <path d="${d}" fill="none" stroke="#9ff6ff" stroke-width="1.1" stroke-linecap="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 15">
${inner}
</svg>
`;
}
for (const style of ROPES) {
  if (style === 'none') {
    continue;
  }
  for (let frame = 1; frame <= 3; frame += 1) {
    fs.writeFileSync(path.join(ropeDir, `${style}-f${frame}.svg`), miniRope(style, frame));
  }
}
console.log('wrote', ROPES.length - 1, 'rope overlay styles');

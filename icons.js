// GoofyCore Studio icon set: hand-drawn SVG icons (thick dark outline, GoofyCore colors).
// icon('trophy')            -> colored icon
// icon('i-play', 'big')     -> one-color icon that follows the text color (for buttons)
// Shared by the launcher (index.html) and the website (website/icons.js is a copy).
(function () {
  const O = '#1a0f08';                       // outline
  const C = { gold: '#e0b23a', gold2: '#b07d10', brown: '#7a3f00', tan: '#c18c5d', pink: '#c05a66',
    red: '#c8442e', green: '#6cbf3a', green2: '#4f9a25', blue: '#3d8fd1', cream: '#f3e6d8', dark: '#331c0e', grey: '#8c8f99' };
  const g = (body) => `<g stroke="${O}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
  // a thick colored stroke with a dark outline around it
  const line = (d, color, w = 3) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const ICONS = {
    trophy: g(`
      <path d="M10 7H5v3a5 5 0 0 0 6 5" fill="none"/><path d="M22 7h5v3a5 5 0 0 1-6 5" fill="none"/>
      <path d="M9 4h14v8a7 7 0 0 1-14 0z" fill="${C.gold}"/>
      <path d="M13 7v5" stroke="${C.cream}" stroke-width="2"/>
      <rect x="14" y="18" width="4" height="4" fill="${C.gold2}"/>
      <rect x="9" y="22" width="14" height="6" rx="1.5" fill="${C.brown}"/>
      <rect x="13" y="24" width="6" height="2" fill="${C.gold}" stroke="none"/>`),
    hand: g(`
      <path d="M9 17V10a2 2 0 0 1 4 0v5V6a2 2 0 0 1 4 0v9V7a2 2 0 0 1 4 0v9-4a2 2 0 0 1 4 0v8c0 5-3.5 9-9 9-4 0-6.5-2-8.5-5L5 19a2 2 0 0 1 3.2-2.4z" fill="${C.gold}"/>
      <path d="M4 9a6 6 0 0 1 2-4M27 4a6 6 0 0 1 2 4" fill="none" stroke-width="2.2"/>`),
    books: g(`
      <rect x="4" y="9" width="6" height="18" rx="1" fill="${C.red}"/>
      <rect x="10" y="6" width="7" height="21" rx="1" fill="${C.blue}"/>
      <rect x="18.5" y="9" width="6" height="18" rx="1" fill="${C.green}" transform="rotate(-14 21.5 18)"/>
      <path d="M5.5 13h3M11.5 10h4M11.5 22h4" stroke="${C.cream}" stroke-width="1.6"/>
      <path d="M2 28h28" stroke-width="2.4"/>`),
    folder: g(`
      <rect x="8" y="5" width="12" height="10" rx="1" fill="${C.cream}" transform="rotate(-8 14 10)"/>
      <rect x="12" y="5" width="12" height="10" rx="1" fill="${C.pink}" transform="rotate(7 18 10)"/>
      <path d="M3 11h10l2 3h14v13H3z" fill="${C.gold}"/>
      <path d="M3 16h26" stroke="${C.gold2}" stroke-width="1.6"/>`),
    floppy: g(`
      <path d="M5 4h18l4 4v19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" fill="${C.blue}"/>
      <rect x="10" y="4" width="11" height="8" fill="${C.grey}"/><rect x="17" y="6" width="2.4" height="4" fill="${C.dark}" stroke="none"/>
      <rect x="9" y="16" width="14" height="12" fill="${C.cream}"/>
      <path d="M12 20h8M12 24h6" stroke-width="1.6"/>`),
    house: g(`
      <path d="M7 15v13h18V15" fill="${C.tan}"/>
      <path d="M3 17L16 5l13 12" fill="${C.red}"/><path d="M3 17L16 5l13 12" fill="none" stroke-width="2.4"/>
      <rect x="13" y="20" width="6" height="8" fill="${C.brown}"/>
      <rect x="20" y="17" width="4" height="4" fill="${C.gold}"/>
      <path d="M22 6v5" stroke-width="2"/><rect x="21" y="5" width="3" height="5" fill="${C.grey}"/>`),
    gamepad: g(`
      <path d="M9 9h14a7 7 0 0 1 7 7v3a5 5 0 0 1-9 3l-1.5-2h-7L11 22a5 5 0 0 1-9-3v-3a7 7 0 0 1 7-7z" fill="${C.pink}"/>
      <path d="M9 13v7M5.5 16.5h7" stroke="${O}" stroke-width="2.6"/>
      <circle cx="21" cy="14.5" r="1.8" fill="${C.gold}"/><circle cx="25" cy="17.5" r="1.8" fill="${C.green}"/>
      <path d="M14 11h4" stroke="${C.cream}" stroke-width="1.4"/>`),
    repeat:
      line('M6 15a9 9 0 0 1 15.5-6.2', C.green) + line('M22 4v5h-5', C.green) +
      line('M26 17a9 9 0 0 1-15.5 6.2', C.green) + line('M10 28v-5h5', C.green),
    dice: g(`
      <rect x="4" y="4" width="24" height="24" rx="6" fill="${C.cream}"/>
      <path d="M8 6h14" stroke="#fff" stroke-width="1.4" opacity=".8"/>
      ${[[10, 10], [22, 10], [16, 16], [10, 22], [22, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${C.red}" stroke="none"/>`).join('')}`),
    rainbow:
      line('M4 24a12 12 0 0 1 24 0', C.red, 3.2) + line('M8.5 24a7.5 7.5 0 0 1 15 0', C.gold, 3.2) + line('M13 24a3 3 0 0 1 6 0', C.blue, 3.2) +
      g(`<circle cx="5" cy="25" r="3" fill="#fff"/><circle cx="8" cy="26" r="2.4" fill="#fff"/><circle cx="27" cy="25" r="3" fill="#fff"/><circle cx="24" cy="26" r="2.4" fill="#fff"/>`),
    stopwatch: g(`
      <rect x="13.5" y="2.5" width="5" height="4" rx="1" fill="${C.gold}"/>
      <path d="M24 8l2-2" stroke-width="2.6"/>
      <circle cx="16" cy="18" r="11" fill="${C.cream}"/>
      <path d="M16 9v2M16 25v2M7 18h2M23 18h2" stroke-width="1.6"/>
      <path d="M16 18l5-5" stroke="${C.red}" stroke-width="2.6"/><circle cx="16" cy="18" r="1.8" fill="${O}"/>`),
    owl: g(`
      <path d="M6 13L7 4l6 5h6l6-5 1 9v8a10 10 0 0 1-20 0z" fill="#a8652a"/>
      <ellipse cx="16" cy="24" rx="6" ry="5" fill="${C.tan}"/>
      <circle cx="11.5" cy="15" r="4.2" fill="${C.cream}"/><circle cx="20.5" cy="15" r="4.2" fill="${C.cream}"/>
      <circle cx="12" cy="15" r="1.9" fill="${O}"/><circle cx="20" cy="15" r="1.9" fill="${O}"/>
      <path d="M14.5 19h3l-1.5 2.5z" fill="${C.gold}"/>
      <path d="M13 24l1 1.5 1-1.5M17 24l1 1.5 1-1.5" fill="none" stroke-width="1.4"/>`),
    calendar: g(`
      <rect x="4" y="7" width="24" height="21" rx="2" fill="${C.cream}"/>
      <path d="M4 9a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v4H4z" fill="${C.red}"/>
      <path d="M10 4v6M22 4v6" stroke-width="3"/>
      ${[[9, 17], [14, 17], [19, 17], [9, 22], [14, 22]].map(([x, y]) => `<rect x="${x - 1.5}" y="${y - 1.5}" width="3" height="3" fill="${C.tan}" stroke="none"/>`).join('')}
      <rect x="18" y="20" width="5" height="5" rx="1" fill="${C.pink}"/>`),
    gear: g(`
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="13.5" y="2" width="5" height="7" rx="1" fill="${C.tan}" transform="rotate(${a} 16 16)"/>`).join('')}
      <circle cx="16" cy="16" r="9" fill="${C.tan}"/><circle cx="16" cy="16" r="3.6" fill="${C.dark}"/>`),
    user: g(`
      <circle cx="16" cy="11" r="6" fill="${C.gold}"/>
      <path d="M5 28a11 9 0 0 1 22 0z" fill="${C.pink}"/>`),
    pizza: g(`
      <path d="M4 7c8-4 16-4 24 0L16 29z" fill="${C.gold}"/>
      <path d="M4 7c8-4 16-4 24 0l-1.6 3.4c-7-3.2-13.8-3.2-20.8 0z" fill="${C.brown}"/>
      <circle cx="13" cy="14" r="2.3" fill="${C.red}"/><circle cx="19" cy="15" r="2" fill="${C.red}"/><circle cx="16" cy="21" r="1.8" fill="${C.red}"/>`),
    lock: g(`
      <path d="M10 14V10a6 6 0 0 1 12 0v4" fill="none" stroke-width="3"/>
      <rect x="6" y="14" width="20" height="14" rx="3" fill="${C.gold}"/>
      <path d="M16 19v4" stroke-width="2.6"/>`),
    check: g(`<circle cx="16" cy="16" r="13" fill="${C.green2}"/><path d="M10 16.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="3.4"/>`),

    // one-color icons for buttons (follow the text color)
    'i-play': '<path d="M9 5.5l18 10.5-18 10.5z" fill="currentColor"/>',
    'i-download': '<path d="M16 4v15M9 12.5l7 7 7-7M5 21v6h22v-6" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
    'i-update': '<path d="M26 16a10 10 0 1 1-3.2-7.3" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M24 3v7h-7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
    'i-check': '<path d="M6 17l6.5 6.5L26 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    'i-gear': '<path fill="currentColor" fill-rule="evenodd" d="M13.6 2h4.8l.8 3.6 2.3 1 3.1-2 3.4 3.4-2 3.1 1 2.3 3.6.8v4.8l-3.6.8-1 2.3 2 3.1-3.4 3.4-3.1-2-2.3 1-.8 3.6h-4.8l-.8-3.6-2.3-1-3.1 2-3.4-3.4 2-3.1-1-2.3L2 18.4v-4.8l3.6-.8 1-2.3-2-3.1 3.4-3.4 3.1 2 2.3-1zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>',
    'i-trophy': '<path fill="currentColor" d="M9 3h14v2h5v4a6 6 0 0 1-6.2 6 7 7 0 0 1-3.8 3.4V22h3a2 2 0 0 1 2 2v4H9v-4a2 2 0 0 1 2-2h3v-3.6A7 7 0 0 1 10.2 15 6 6 0 0 1 4 9V5h5zm0 4.5H6.5V9A3.5 3.5 0 0 0 9 12.3zm14 0v4.8A3.5 3.5 0 0 0 25.5 9V7.5z"/>',
  };

  function icon(name, cls = '') {
    const body = ICONS[name] || ICONS.trophy;
    return `<svg class="ico ${cls}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  }
  window.ICONS = ICONS;
  window.icon = icon;
})();

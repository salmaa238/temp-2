export const Icon = ({ d, className = 'h-5 w-5', stroke = 'currentColor', fill = 'none', strokeWidth = 1.5 }) => (
  <svg className={className} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

export const Icons = {
  cart: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 6h13',
  user: 'M16 14a4 4 0 10-8 0 M4 21a8 8 0 0116 0',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  close: 'M6 6l12 12 M18 6L6 18',
  search: 'M21 21l-4.3-4.3 M11 19a8 8 0 100-16 8 8 0 000 16z',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  trash: 'M3 6h18 M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2 M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6',
  check: 'M5 12l5 5L20 7',
  clock: 'M12 7v5l3 2 M12 22a10 10 0 100-20 10 10 0 000 20z',
  pin: 'M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z M12 11a2 2 0 100-4 2 2 0 000 4z',
  phone: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.1-1.1a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6A2 2 0 0122 16.9z',
  mail: 'M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z M22 6l-10 7L2 6',
  calendar: 'M3 6h18v15H3z M3 10h18 M8 3v4 M16 3v4',
  star: 'M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z',
  bag: 'M6 7h12l-1 14H7L6 7z M9 7V5a3 3 0 016 0v2',
  bell: 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9 M13.7 21a2 2 0 01-3.4 0',
  chevronDown: 'M6 9l6 6 6-6',
  chevronRight: 'M9 6l6 6-6 6',
  chevronLeft: 'M15 6l-6 6 6 6',
  truck: 'M1 3h15v13H1z M16 8h4l3 3v5h-7z M5.5 18.5a2 2 0 100-4 2 2 0 000 4z M18.5 18.5a2 2 0 100-4 2 2 0 000 4z',
  store: 'M3 9l2-5h14l2 5 M3 9v11h18V9 M3 9h18 M9 20v-6h6v6',
  table: 'M3 5h18 M5 5v14 M19 5v14 M3 19h18 M9 9h6v6H9z',
  logout: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9',
  globe: 'M12 22a10 10 0 100-20 10 10 0 000 20z M2 12h20 M12 2a15 15 0 010 20 M12 2a15 15 0 000 20',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeOff: 'M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94 M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19 M14.12 14.12a3 3 0 11-4.24-4.24 M1 1l22 22',
  lock: 'M5 11h14a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7a2 2 0 012-2z M7 11V7a5 5 0 0110 0v4',
  fire: 'M8 16a4 4 0 008 0c0-3-4-4-4-9 0 0-4 3-4 9z',
  qr: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M19 19h2v2h-2z M14 19h2v2h-2z M19 14h2v3h-2z',
};

export function GoogleMark({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 01-11.3 8c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.2 8 3.1l5.7-5.7C34 6.3 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3 0 5.8 1.2 8 3.1l5.7-5.7C34 6.3 29.3 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0124 36a12 12 0 01-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 01-4.1 5.6l6.2 5.2C41 35.2 44 30 44 24c0-1.3-.1-2.3-.4-3.5z"/>
    </svg>
  );
}

export function AppleMark({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.36 12.6c0-2.43 2-3.6 2.09-3.66-1.14-1.66-2.91-1.89-3.54-1.92-1.5-.15-2.94.89-3.7.89-.78 0-1.94-.87-3.2-.85-1.64.03-3.16.96-4 2.43-1.71 2.97-.43 7.36 1.22 9.77.81 1.18 1.77 2.5 3.03 2.46 1.22-.05 1.68-.79 3.16-.79 1.47 0 1.89.79 3.18.76 1.31-.02 2.14-1.2 2.94-2.39.93-1.37 1.32-2.7 1.34-2.77-.03-.01-2.58-1-2.6-3.93zM13.93 5.27c.67-.81 1.13-1.94 1-3.07-.97.04-2.14.65-2.83 1.46-.62.72-1.17 1.87-1.02 2.98 1.08.08 2.18-.55 2.85-1.37z"/>
    </svg>
  );
}

export function Monogram({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none">
      <rect x="0.5" y="0.5" width="39" height="39" stroke="currentColor" strokeWidth="1" />
      <text x="20" y="27" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="600" textAnchor="middle" fill="currentColor">D</text>
    </svg>
  );
}

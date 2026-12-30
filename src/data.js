const C = {
  Silver: '#d5d8dc',
  'Cosmic Orange': '#e8793a',
  'Deep Blue': '#34415e',
  Black: '#2b2d30',
  White: '#eceef0',
  'Mist Blue': '#a9bdd6',
  Sage: '#aab79a',
  Lavender: '#c6bbdc',
  'Space Black': '#35363a',
  'Cloud White': '#f0f0ee',
  'Light Gold': '#e9dcbd',
  'Sky Blue': '#bcd3e6',
  Blue: '#6f98cf',
  Pink: '#e7a3b4',
  Yellow: '#ead36b',
  Midnight: '#273040',
  Starlight: '#e8e0cf',
  'Jet Black': '#1d1e21',
  'Rose Gold': '#e2bcae',
  'Space Gray': '#6c6e72',
};
const P = {};
function add(id, name, cat, kind, price, colors, storage, desc, specs, compat, stock) {
  P[id] = {
    id,
    name,
    cat,
    kind,
    price,
    colors: colors.split(','),
    storage,
    desc,
    specs,
    compat,
    stock: stock || 'In stock',
  };
}
const sim =
  'Works with most carriers; check 5G band and eSIM support with yours. USB-C and MagSafe accessories.';
add(
  '17pro',
  'iPhone 17 Pro',
  'smartphones',
  'pro',
  1329,
  'Cosmic Orange,Deep Blue,Silver',
  [
    ['256GB', 0],
    ['512GB', 250],
    ['1TB', 500],
  ],
  'Pro camera system with three 48MP rear cameras and the A19 Pro chip.',
  {
    Display: '6.3-inch OLED, up to 120Hz',
    Chip: 'A19 Pro',
    'Rear cameras': '48MP main, ultra wide, telephoto',
    'Front camera': '18MP',
    Video: 'Up to 4K at 120 fps',
    'Water resistance': 'IP68',
    Weight: '206 g',
    USB: 'USB-C, USB 3',
  },
  sim,
);
add(
  '17',
  'iPhone 17',
  'smartphones',
  'phone',
  969,
  'Mist Blue,Sage,Lavender,White,Black',
  [
    ['256GB', 0],
    ['512GB', 250],
  ],
  'A 120Hz display, dual 48MP cameras and the A19 chip.',
  {
    Display: '6.3-inch OLED, up to 120Hz',
    Chip: 'A19',
    'Rear cameras': '48MP main, 48MP ultra wide',
    'Front camera': '18MP',
    Video: 'Up to 4K at 60 fps',
    'Water resistance': 'IP68',
    Weight: '177 g',
    USB: 'USB-C, USB 2',
  },
  sim,
);
add(
  'air',
  'iPhone Air',
  'smartphones',
  'air',
  1219,
  'Sky Blue,Light Gold,Cloud White,Space Black',
  [
    ['256GB', 0],
    ['512GB', 250],
    ['1TB', 500],
  ],
  'A 5.6 mm thin phone with a large display and a single rear camera.',
  {
    Display: '6.5-inch OLED, up to 120Hz',
    Chip: 'A19 Pro',
    'Rear cameras': '48MP main only',
    'Front camera': '18MP',
    Video: 'Up to 4K at 60 fps',
    'Water resistance': 'IP68',
    Weight: '165 g',
    USB: 'USB-C, USB 2',
  },
  'eSIM only: no physical SIM tray. Confirm your carrier supports eSIM before buying.',
  'Low stock',
);
add(
  'ipad',
  'iPad (A16)',
  'tablets',
  'tab',
  399,
  'Blue,Pink,Yellow,Silver',
  [
    ['128GB', 0],
    ['256GB', 130],
    ['512GB', 380],
  ],
  'An 11-inch everyday tablet for study, streaming and notes.',
  { Display: '11-inch LCD', Chip: 'A16', Camera: '12MP rear and front', Port: 'USB-C' },
  'Apple Pencil (USB-C) and Magic Keyboard Folio, sold separately.',
);
add(
  'mac',
  'MacBook Air 13″ (M5)',
  'tablets',
  'lap',
  1199,
  'Sky Blue,Silver,Starlight,Midnight',
  [
    ['512GB', 0],
    ['1TB', 250],
    ['2TB', 750],
  ],
  'A thin, fanless laptop for work and study.',
  { Display: '13.6-inch LCD', Chip: 'M5', Memory: '16GB', Ports: 'MagSafe, two Thunderbolt 4, headphone' },
  'Runs macOS. Older USB-A devices need an adapter.',
);
add(
  'watch',
  'Apple Watch Series 11',
  'accessories',
  'watch',
  449,
  'Jet Black,Silver,Rose Gold,Space Gray',
  [
    ['42mm', 0],
    ['46mm', 30],
  ],
  'Health and fitness tracking on your wrist.',
  { Display: 'Always-On OLED', 'Water resistance': '50 m', Battery: 'Up to 24 hours' },
  'Requires a compatible iPhone running a current iOS version. Not for Android.',
);
add(
  'pods',
  'AirPods Pro 3',
  'accessories',
  'pods',
  249,
  'White',
  [],
  'In-ear headphones with active noise cancellation.',
  { Fit: 'In-ear, multiple tip sizes', Charging: 'USB-C case' },
  'Full features need Apple devices; basic Bluetooth audio works elsewhere.',
);
add(
  'charger',
  'INOVA 30W USB-C Charger',
  'accessories',
  'plug',
  25,
  'White,Black',
  [],
  'Compact wall charger. Cable not included.',
  { Output: 'Up to 30W', Port: 'USB-C' },
  'Phones, tablets and earbud cases that charge over USB-C.',
);
add(
  'case',
  'INOVA Clear Magnetic Case',
  'accessories',
  'case',
  29,
  'White',
  [],
  'Clear protective case with a magnet ring. Choose your phone model at dispatch (demo).',
  { Material: 'Polycarbonate and TPU' },
  'Made to order for iPhone 17, 17 Pro or Air; the sizes are not interchangeable.',
);

function art(p, c, v = 0) {
  const f = C[c] || '#ccc',
    k = p.kind,
    s = 'stroke="#8a929c" stroke-width="2"';
  let b = '',
    r = (x, y, w, h, q, fill = f) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${fill}" ${s}/>`,
    o = (x, y, q, fill = '#171a20') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${fill}" ${s}/>`,
    scr = 'url(#g)';
  if (['pro', 'phone', 'air'].includes(k)) {
    if (v == 2) b = r(k == 'air' ? 144 : 138, 20, k == 'air' ? 12 : 24, 360, 6) + r(132, 90, 8, 50, 3);
    else {
      b = r(60, 20, 180, 360, 36);
      if (v == 1) b += r(68, 28, 164, 344, 29, scr) + r(120, 38, 60, 18, 9, '#08090b');
      else
        b +=
          k == 'pro'
            ? r(68, 30, 164, 110, 28) + o(102, 62, 21) + o(102, 110, 21) + o(150, 86, 21)
            : k == 'air'
              ? r(72, 34, 156, 48, 24) + o(98, 58, 17)
              : r(78, 36, 52, 108, 26) + o(104, 63, 19) + o(104, 116, 19);
    }
  } else if (k == 'tab')
    b = r(30, 50, 240, 310, 22) + (v == 1 ? r(40, 60, 220, 290, 12, scr) : o(62, 80, 11));
  else if (k == 'lap')
    b =
      r(45, 100, 210, 140, 10, '#15171b') +
      r(53, 108, 194, 124, 3, scr) +
      `<path d="M15 242H285L270 262H30Z" fill="${f}" ${s}/>`;
  else if (k == 'watch')
    b =
      r(105, 40, 90, 320, 28) +
      r(75, 125, 150, 160, 44) +
      r(87, 137, 126, 136, 34, '#101216') +
      `<text x="150" y="218" text-anchor="middle" font-size="34" fill="#fff">10:09</text>`;
  else if (k == 'pods')
    b =
      r(75, 190, 150, 130, 48) +
      r(95, 70, 30, 100, 15) +
      r(175, 70, 30, 100, 15) +
      o(118, 85, 24, f) +
      o(182, 85, 24, f);
  else if (k == 'plug')
    b =
      r(85, 150, 130, 140, 26) +
      r(115, 90, 14, 62, 5, '#aab') +
      r(171, 90, 14, 62, 5, '#aab') +
      r(132, 250, 36, 12, 6, '#222');
  else b = r(65, 30, 170, 340, 34, '#dbe4ee') + o(150, 200, 52, 'none') + r(80, 45, 80, 80, 22, 'none');
  return `<svg viewBox="0 0 300 400" role="img" aria-label="${p.name}, ${c}, illustration"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#0b1020"/><stop offset=".65" stop-color="#1463ff"/><stop offset="1" stop-color="#cfe0ff"/></linearGradient></defs>${b}</svg>`;
}

export { P, art };

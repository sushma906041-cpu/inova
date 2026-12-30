import { useState, useEffect } from 'react';
import { P, art } from './data';
import hero from './hero.jpg';

const money = (n) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(n);
const ids = (c) => Object.keys(P).filter((i) => P[i].cat == c);
const Art = ({ p, c, v, className }) => (
  <div
    className={className}
    style={className ? null : { height: '100%' }}
    dangerouslySetInnerHTML={{ __html: art(p, c || p.colors[0], v) }}
  />
);
const Grid = ({ list, add }) => (
  <div className="grid">
    {list.map((i) => {
      const p = P[i];
      return (
        <article key={i} className="c">
          <a href={'#p-' + i} aria-label={p.name}>
            <Art p={p} className="stage" />
          </a>
          <h3 style={{ marginTop: 14 }}>{p.name}</h3>
          <p className="m">{p.desc}</p>
          <p>From {money(p.price)}</p>
          <button className="btn" onClick={() => add(i)}>
            Add to cart
          </button>
        </article>
      );
    })}
  </div>
);
const bundles = [
  ['Everyday power', ['charger', 'case']],
  ['Listen and charge', ['pods', 'charger']],
];
const Bundles = ({ add }) => (
  <div className="band">
    {bundles.map(([n, l]) => {
      const t = l.reduce((a, i) => a + P[i].price, 0);
      return (
        <div key={n} className="tile c">
          <h3>{n} bundle</h3>
          <p>{l.map((i) => P[i].name).join(' and ')}</p>
          <p>
            {money(t)}, or {money(t * 0.9)} with TECH10
          </p>
          <button className="btn" onClick={() => l.forEach((i) => add(i))}>
            Add bundle
          </button>
        </div>
      );
    })}
  </div>
);

function Product({ id, add }) {
  const p = P[id];
  const [c, setC] = useState(p.colors[0]),
    [s, setS] = useState(0),
    [v, setV] = useState(0);
  const st = p.storage[s];
  const views = ['pro', 'phone', 'air'].includes(p.kind) ? [0, 1, 2] : p.kind == 'tab' ? [0, 1] : [0];
  const pick = (label, list, cur, set) => (
    <>
      <b>{label}</b>
      <div className="opt">
        {list.map((x, n) => (
          <button key={x} aria-pressed={n == cur} onClick={() => set(n)}>
            {x}
          </button>
        ))}
      </div>
    </>
  );
  return (
    <>
      <div className="pdp">
        <div>
          <Art p={p} c={c} v={v} className="stage big" />
          {views.map((n) => (
            <button
              key={n}
              className="thumb"
              aria-label={'View ' + (n + 1)}
              aria-pressed={n == v}
              onClick={() => setV(n)}
            >
              <Art p={p} c={c} v={n} />
            </button>
          ))}
        </div>
        <div>
          <h1>{p.name}</h1>
          <p>{p.desc}</p>
          <h3>{money(p.price + (st ? st[1] : 0))}</h3>
          <p className="m">{p.stock} (demo inventory). Illustrative price.</p>
          {pick('Colour: ' + c, p.colors, p.colors.indexOf(c), (n) => setC(p.colors[n]))}
          {st &&
            pick(
              p.kind == 'watch' ? 'Case size' : 'Storage',
              p.storage.map((x) => x[0]),
              s,
              setS,
            )}
          <button className="btn fill" onClick={() => add(id, s, c)}>
            Add to cart
          </button>
        </div>
      </div>
      <h2>Specifications</h2>
      <table>
        <tbody>
          {Object.entries(p.specs).map(([k, x]) => (
            <tr key={k}>
              <th>{k}</th>
              <td>{x}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Compatibility</h2>
      <p className="c">{p.compat}</p>
      <h2>Customer reviews</h2>
      <p className="m c">Sample reviews written for this demo, not from real customers.</p>
      <div className="band">
        <div className="tile">
          ★★★★★<p>Sample: easy to set up and feels well made.</p>
        </div>
        <div className="tile">
          ★★★★☆<p>Sample: happy with it, though I wish it cost less.</p>
        </div>
      </div>
    </>
  );
}

const JOURNEYS = {
  study: ['Study and notes', 'A light setup for lectures, reading and assignments.', ['ipad', 'mac', 'pods']],
  create: ['Photo and video', 'A pro camera phone with a laptop for editing.', ['17pro', 'mac', 'pods']],
  move: ['On the move', 'A thin phone, a watch and power for long days.', ['air', 'watch', 'charger']],
  daily: [
    'Everyday essentials',
    'A capable phone with the basics to protect and charge it.',
    ['17', 'case', 'charger'],
  ],
};
const FAQ = [
  [
    'Which iPhone should I choose?',
    'Compare camera, weight and price on the compare page. Choose Pro for a telephoto camera, Air for a thinner body.',
  ],
  ['Are these real prices and stock?', 'No. This is a demo, so prices, stock and offers are illustrative.'],
  [
    'How does TECH10 work?',
    'Claim it on the Deals page or enter it in your cart for 10% off the demo total.',
  ],
  [
    'Will accessories fit my device?',
    'Check the compatibility section on each product page before adding it to your cart.',
  ],
  ['Are you an Apple store?', 'No. INOVA is an independent retailer demo and is not affiliated with Apple.'],
];
const Faqs = () => (
  <div className="narrow">
    {FAQ.map(([q, a]) => (
      <details key={q}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </div>
);
const Visit = () => (
  <div className="band">
    {[
      ['Visit', 'Your store address goes here'],
      ['Opening hours', 'Monday to Saturday, 10:00–19:00 (sample)'],
      ['Email', 'hello@inova.example (placeholder)'],
    ].map(([a, b]) => (
      <div key={a} className="tile c">
        <h3>{a}</h3>
        <p className="m">{b}</p>
      </div>
    ))}
  </div>
);
const INFO = {
  about: [
    'About INOVA',
    'An independent technology store concept built around clear specifications, honest advice and calm, simple shopping.',
  ],
  faqs: ['Questions and answers', ''],
  contact: ['Visit and contact', 'Replace these placeholders with your real details before launch.'],
  privacy: [
    'Privacy',
    'This demo keeps no personal details and takes no payment. A live store needs its own privacy policy.',
  ],
  terms: ['Terms', 'No orders are placed through this demo. A live store needs its own terms of sale.'],
};
function Extra() {
  return (
    <>
      <h2>Find the setup that suits you</h2>
      <p className="lead">Four starting points, built around how you spend your day.</p>
      <div className="band">
        {Object.entries(JOURNEYS).map(([k, [a, b]]) => (
          <a key={k} className="tile journey" href={'#setup-' + k}>
            <h3>{a}</h3>
            <p className="m">{b}</p>
            <u>View the setup</u>
          </a>
        ))}
      </div>
      <section className="wide">
        <h2>Advice before you buy</h2>
        <p className="lead">Tell us what you need and we’ll help you weigh the options, with no pressure.</p>
        <div className="band">
          {[
            ['Choosing', 'Match camera, storage and size to the way you use your device.'],
            ['Switching', 'Plan your backup and move photos, contacts and apps.'],
            ['After purchase', 'Get help with setup, warranty questions and returns.'],
          ].map(([a, b]) => (
            <div key={a} className="tile">
              <h3>{a}</h3>
              <p className="m">{b}</p>
            </div>
          ))}
        </div>
        <p>
          <a className="btn fill" href="#contact">
            Talk to us
          </a>
        </p>
      </section>
      <h2>Popular starting prices</h2>
      <p className="lead">In euros, illustrative.</p>
      <div className="narrow">
        {['17pro', 'air', '17', 'mac', 'ipad', 'watch', 'pods'].map((i) => (
          <a key={i} className="row" href={'#p-' + i}>
            <span>{P[i].name}</span>
            <b>From {money(P[i].price)}</b>
          </a>
        ))}
      </div>
      <div className="strip">
        {[
          'Clear specifications',
          'Side-by-side comparison',
          'Prices shown in euros',
          'Compatibility on every product',
        ].map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <h2>What a good visit feels like</h2>
      <p className="lead">
        Sample testimonials for layout. Replace them with real, permitted customer feedback.
      </p>
      <div className="band">
        {[
          ['The comparison made my choice much easier.', 'Sample phone buyer'],
          ['I knew which accessories would fit before ordering.', 'Sample accessory buyer'],
          ['Clear advice, and nobody pushed the expensive option.', 'Sample laptop buyer'],
        ].map(([q, w]) => (
          <div key={w} className="tile c">
            <p style={{ fontSize: 22, fontWeight: 300 }}>“{q}”</p>
            <p className="m">{w}</p>
          </div>
        ))}
      </div>
      <h2>Good to know</h2>
      <Faqs />
      <h2>Come and see us</h2>
      <Visit />
      <section className="wide">
        <h2>Your next device starts with a conversation</h2>
        <a className="btn fill" href="#smartphones">
          Shop Smartphones
        </a>{' '}
        <a className="btn" href="#contact">
          Contact us
        </a>
      </section>
    </>
  );
}
const Footer = () => (
  <footer>
    <div className="cols">
      <div>
        <b className="logo">INOVA</b>
        <p className="m">Technology That Moves You.</p>
      </div>
      {[
        [
          'Shop',
          [
            ['smartphones', 'Smartphones'],
            ['tablets', 'Tablets & Laptops'],
            ['accessories', 'Accessories'],
            ['deals', 'Deals'],
          ],
        ],
        [
          'Store',
          [
            ['about', 'About'],
            ['compare', 'Compare phones'],
            ['faqs', 'FAQs'],
            ['contact', 'Visit and contact'],
          ],
        ],
        [
          'Legal',
          [
            ['privacy', 'Privacy'],
            ['terms', 'Terms'],
          ],
        ],
      ].map(([t, l]) => (
        <div key={t}>
          <b>{t}</b>
          {l.map(([h, n]) => (
            <a key={h} href={'#' + h}>
              {n}
            </a>
          ))}
        </div>
      ))}
    </div>
    <p className="m c">
      © 2026 INOVA Technology. Independent retailer demo, not affiliated with or endorsed by Apple Inc.
      Prices, stock, offers, delivery terms and reviews are illustrative; no orders are placed.
    </p>
  </footer>
);
function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || 'home'),
    [cart, setCart] = useState([]),
    [code, setCode] = useState(false),
    [typed, setTyped] = useState(''),
    [note, setNote] = useState(''),
    [diff, setDiff] = useState(false),
    [trade, setTrade] = useState(0);
  useEffect(() => {
    const f = () => {
      setRoute(location.hash.slice(1) || 'home');
      setNote('');
      scrollTo(0, 0);
    };
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  const add = (id, s = 0, c = P[id].colors[0]) => {
    setCart((x) => [...x, { id, s, c }]);
    setNote(P[id].name + ' added to cart');
  };
  const price = (i) => P[i.id].price + (P[i.id].storage[i.s]?.[1] || 0),
    sub = cart.reduce((a, i) => a + price(i), 0);
  const phones = ids('smartphones'),
    keys = Object.keys(P['17'].specs);
  let page;
  if (route.startsWith('p-') && P[route.slice(2)])
    page = <Product key={route} id={route.slice(2)} add={add} />;
  else if (route == 'smartphones')
    page = (
      <>
        <h1>Smartphones</h1>
        <p className="c">
          <a className="btn" href="#compare">
            Compare smartphones
          </a>
        </p>
        <Grid list={phones} add={add} />
      </>
    );
  else if (route == 'tablets')
    page = (
      <>
        <h1>Tablets & Laptops</h1>
        <Grid list={ids('tablets')} add={add} />
      </>
    );
  else if (route == 'accessories')
    page = (
      <>
        <h1>Accessories</h1>
        <Grid list={ids('accessories')} add={add} />
      </>
    );
  else if (route == 'deals')
    page = (
      <>
        <h1>10% off with TECH10</h1>
        <p className="c">
          <button
            className="btn fill"
            onClick={() => {
              setCode(true);
              setNote('TECH10 applied to your cart');
            }}
          >
            Claim TECH10
          </button>
        </p>
        <h2>Smartphone upgrade</h2>
        <div className="tile c">
          <p>Estimate a demo trade-in credit. A real offer would depend on inspection.</p>
          <select aria-label="Old phone condition" onChange={(e) => setTrade(+e.target.value)} value={trade}>
            <option value="0">Condition of your old phone</option>
            <option value="200">Excellent</option>
            <option value="130">Good</option>
            <option value="50">Cracked screen</option>
          </select>
          {trade > 0 && <p>Estimated demo credit: {money(trade)}</p>}
        </div>
        <h2>Accessory bundles</h2>
        <Bundles add={add} />
        <h2>On promotion with TECH10</h2>
        <Grid list={['17', 'ipad', 'pods']} add={add} />
      </>
    );
  else if (route == 'compare')
    page = (
      <>
        <h1>Compare smartphones</h1>
        <p className="c">
          <label>
            <input type="checkbox" checked={diff} onChange={(e) => setDiff(e.target.checked)} /> Show only
            differences
          </label>
        </p>
        <div className="scroll">
          <table>
            <tbody>
              <tr>
                <th></th>
                {phones.map((i) => (
                  <th key={i}>
                    <Art p={P[i]} />
                    <a href={'#p-' + i}>{P[i].name}</a>
                  </th>
                ))}
              </tr>
              <tr>
                <th>From</th>
                {phones.map((i) => (
                  <td key={i}>{money(P[i].price)}</td>
                ))}
              </tr>
              {keys
                .filter((k) => !diff || new Set(phones.map((i) => P[i].specs[k])).size > 1)
                .map((k) => (
                  <tr key={k}>
                    <th>{k}</th>
                    {phones.map((i) => (
                      <td key={i}>{P[i].specs[k]}</td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </>
    );
  else if (route == 'cart')
    page = (
      <>
        <h1>{cart.length ? 'Your cart' : 'Your cart is empty'}</h1>
        {cart.length ? (
          <>
            <table>
              <tbody>
                {cart.map((i, n) => (
                  <tr key={n}>
                    <td>
                      {P[i.id].name}
                      <div className="m">
                        {i.c} {P[i.id].storage[i.s]?.[0]}
                      </div>
                    </td>
                    <td>{money(price(i))}</td>
                    <td>
                      <button className="btn" onClick={() => setCart(cart.filter((_, k) => k != n))}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              <input
                aria-label="Discount code"
                placeholder="Discount code"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
              />{' '}
              <button
                className="btn"
                onClick={() => {
                  const ok = typed.trim().toUpperCase() == 'TECH10';
                  if (ok) setCode(true);
                  setNote(ok ? 'TECH10 applied' : 'Code not recognised. Try TECH10.');
                }}
              >
                Apply code
              </button>
            </p>
            {code && <p>TECH10 discount: −{money(sub * 0.1)}</p>}
            <h3>Total {money(sub * (code ? 0.9 : 1))}</h3>
            <p className="m">This demo has no checkout and takes no payment.</p>
          </>
        ) : (
          <p className="c">
            <a className="btn" href="#smartphones">
              Shop Smartphones
            </a>
          </p>
        )}
      </>
    );
  else if (INFO[route])
    page = (
      <>
        <h1>{INFO[route][0]}</h1>
        <p className="lead">{INFO[route][1]}</p>
        {route == 'faqs' && <Faqs />}
        {route == 'contact' && <Visit />}
      </>
    );
  else if (JOURNEYS[route.slice(6)]) {
    const j = JOURNEYS[route.slice(6)];
    page = (
      <>
        <h1>{j[0]}</h1>
        <p className="lead">{j[1]}</p>
        <Grid list={j[2]} add={add} />
      </>
    );
  } else
    page = (
      <>
        <h1>Technology That Moves You.</h1>
        <p className="c">
          <a className="btn fill" href="#smartphones">
            Shop Smartphones
          </a>{' '}
          <a className="btn" href="#deals">
            Explore Deals
          </a>
        </p>
        <img
          className="hero"
          src={hero}
          alt="Silver smartphone on a white round podium between hexagon blocks"
        />
        <p className="m c">Campaign photo. The model pictured may differ from those on sale.</p>
        <h2>Featured phones and tablets</h2>
        <Grid list={['17pro', '17', 'air', 'ipad']} add={add} />
        <h2>Collections</h2>
        <div className="band">
          {[
            ['tablets', 'Work anywhere', 'Tablets and laptops'],
            ['accessories', 'Wear and listen', 'Watches, earbuds and essentials'],
            ['compare', 'Find your phone', 'Compare three models'],
          ].map(([h, a, b]) => (
            <a key={h} className="tile c" href={'#' + h}>
              <h3>{a}</h3>
              <p>{b}</p>
            </a>
          ))}
        </div>
        <h2>New in the INOVA demo store</h2>
        <Grid list={['mac', 'watch', 'pods']} add={add} />
        <h2>Technology deals</h2>
        <Bundles add={add} />
        <h2>Buying from INOVA</h2>
        <div className="band">
          {[
            ['Delivery', 'Demo estimate: 2–5 working days.'],
            ['Returns', 'Demo policy: 14 days. Statutory rights apply.'],
            ['Warranty', 'Terms depend on product and country.'],
          ].map(([a, b]) => (
            <div key={a} className="tile c">
              <h3>{a}</h3>
              <p className="m">{b}</p>
            </div>
          ))}
        </div>
      </>
    );
  return (
    <>
      <header>
        <a className="logo" href="#home">
          INOVA
        </a>
        <nav>
          {[
            ['home', 'Home'],
            ['smartphones', 'Smartphones'],
            ['tablets', 'Tablets & Laptops'],
            ['accessories', 'Accessories'],
            ['deals', 'Deals'],
          ].map(([h, t]) => (
            <a key={h} href={'#' + h} className={route == h ? 'on' : ''}>
              {t}
            </a>
          ))}
        </nav>
        <a href="#compare">Compare</a>
        <a className="btn" href="#cart">
          Cart {cart.length}
        </a>
      </header>
      <main>
        <p className="m c" role="status">
          {note}
        </p>
        {page}
        {route == 'home' && <Extra />}
      </main>
      <Footer />
    </>
  );
}

export default App;

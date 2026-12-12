import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV, wa } from '../data';
import { reduceMotion, useCountdown, useCountUp, useScrolled, useSnow } from '../hooks';

export function Nav() {
  const solid = useScrolled();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, []);
  return (
    <header className={'nav' + (solid ? ' solid' : '')}>
      <div className="wrap nav__in">
        <Link to="/" className="brand" aria-label="Pathway Consultancy home">
          <svg viewBox="0 0 48 48" className="brand__logo" aria-hidden="true">
            <circle cx="24" cy="24" r="18" fill="none" stroke="url(#g1)" strokeWidth="4" strokeDasharray="85 30" strokeLinecap="round" />
            <path d="M14 29l22-9-3-3-9 3-7-6-3 1 5 7-5 2z" fill="#4aa8ff" />
            <defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#f3d27a" /><stop offset="1" stopColor="#b8861b" /></linearGradient></defs>
          </svg>
          <span className="brand__txt">Pathway<small>Consultancy</small></span>
        </Link>
        <nav className={'menu' + (open ? ' open' : '')} aria-label="Main">
          {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <Link to="/contact" className="btn btn--gold btn--sm">Free Consultation</Link>
        </nav>
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}

function Plane() {
  const path = useRef(null), plane = useRef(null);
  useEffect(() => {
    const p = path.current, g = plane.current; if (!p || !g) return;
    const L = p.getTotalLength(); let t = 0, raf;
    const fly = () => {
      t = reduceMotion() ? 0.5 : (t + 0.0016) % 1;
      const a = p.getPointAtLength(L * t), b = p.getPointAtLength(Math.min(L, L * t + 2));
      g.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI})`);
      if (!reduceMotion()) raf = requestAnimationFrame(fly);
    };
    fly(); return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <svg className="route" viewBox="0 0 340 150" aria-hidden="true">
      <path ref={path} d="M20 120 C 90 20, 190 20, 320 60" fill="none" stroke="#ffffff55" strokeWidth="2" strokeDasharray="6 7" />
      <circle cx="20" cy="120" r="6" fill="#f3d27a" /><circle cx="320" cy="60" r="6" fill="#4aa8ff" />
      <g ref={plane}><path d="M-12 5l24-8-3-3-10 3-7-7-3 1 4 8-5 2z" fill="#fff" transform="scale(1.25)" /></g>
    </svg>
  );
}

function Ticket() {
  const [d, h, m, s] = useCountdown('2027-01-20T00:00:00+05:00');
  const box = useRef(null), tk = useRef(null);
  const move = (e) => {
    if (reduceMotion() || !window.matchMedia('(hover:hover)').matches) return;
    const r = box.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tk.current.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div className="hero__art reveal" ref={box} onMouseMove={move} onMouseLeave={() => (tk.current.style.transform = '')}>
      <div className="ticket" ref={tk}>
        <div className="ticket__top"><span>BOARDING PASS</span><span>KHI → EUR</span></div>
        <Plane />
        <div className="ticket__row">
          <div><small>FROM</small><b>Karachi</b></div>
          <div className="ticket__mid"><small>NEXT DEPARTURE</small><b>20 Jan 2027</b></div>
          <div><small>TO</small><b>Europe &amp; UK</b></div>
        </div>
        <div className="count">
          {[[d, 'days'], [h, 'hrs'], [m, 'min'], [s, 'sec']].map(([v, l]) => <div key={l}><b>{pad(v)}</b><span>{l}</span></div>)}
        </div>
        <p className="ticket__note">Countdown to our Scandinavian &amp; Nordic departure.</p>
      </div>
      <span className="float f1">Schengen</span><span className="float f2">UK</span><span className="float f3">Nordic</span>
    </div>
  );
}

function Stat({ end, suffix = '', label }) {
  const ref = useRef(null); const n = useCountUp(end, ref);
  return <li ref={ref}><b>{n.toLocaleString()}{suffix}</b><span>{label}</span></li>;
}

export function Hero() {
  const cv = useRef(null); useSnow(cv);
  return (
    <section className="hero" id="top">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <canvas id="snow" ref={cv} aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="chip reveal"><span className="dot" /> Winter 2027 group tours now booking</p>
          <h1 className="reveal">Your pathway to <span className="grad">the world</span> starts in Karachi.</h1>
          <p className="lead reveal">Visit, work, study and immigration visas, handled end to end by people who answer on WhatsApp. Reliable. Fast. Transparent.</p>
          <div className="hero__cta reveal">
            <button type="button" className="btn btn--gold" onClick={() => document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' })}>Find my tour <span aria-hidden="true">→</span></button>
            <a className="btn btn--ghost" href={wa('Hi Pathway Consultancy, I need visa guidance.')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <ul className="trust reveal">
            <Stat end={6400} suffix="+" label="community followers" />
            <Stat end={4} label="winter tours open" />
            <Stat end={6} label="visa destinations" />
          </ul>
        </div>
        <Ticket />
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 240 100 480 0 720 40 S 1200 90 1440 30 V90 H0z" fill="#f6f8fc" /></svg>
    </section>
  );
}

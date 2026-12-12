import { useEffect, useMemo, useRef, useState } from 'react';
import { COUNTRIES, FAQS, OFFER_IMG, SERVICES, STEPS, TOURS, fmt, wa } from '../data';

export function Head({ eyebrow, title, sub, light, gold }) {
  return (
    <header className={'sec__head reveal' + (light ? ' sec__head--light' : '')}>
      <p className={'eyebrow' + (gold ? ' eyebrow--gold' : '')}>{eyebrow}</p>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </header>
  );
}

export function Services() {
  const [open, setOpen] = useState(null);
  return (
    <section className="sec" id="services"><div className="wrap">
      <Head eyebrow="What we do" title="Pick your journey. We handle the paperwork." sub="Tap a card to see what is included." />
      <div className="cards">
        {SERVICES.map((s, i) => (
          <button key={s.t} className="svc reveal" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span className="svc__ic">{s.ic}</span><h3>{s.t}</h3><p>{s.s}</p>
            <span className="svc__more">{s.m}</span><span className="svc__plus" aria-hidden="true">+</span>
          </button>
        ))}
      </div>
    </div></section>
  );
}

export function Countries() {
  const [sel, setSel] = useState(3);
  const c = COUNTRIES[sel];
  return (
    <section className="sec sec--tint" id="countries"><div className="wrap">
      <Head eyebrow="Visa destinations" title="Where do you want to go?" sub="Choose a destination and message us for a free eligibility check." />
      <div className="dest reveal">
        <div className="dest__tabs" role="tablist" aria-label="Visa destinations">
          {COUNTRIES.map((x, i) => (
            <button key={x.n} role="tab" aria-selected={sel === i} className={'dest__tab' + (sel === i ? ' is-on' : '')} onClick={() => setSel(i)}>
              <span aria-hidden="true">{x.f}</span> {x.n}{x.hot && <em>Offer</em>}
            </button>
          ))}
        </div>
        <div className="dest__panel" role="tabpanel" key={c.n}>
          <div className="dest__flag" aria-hidden="true">{c.f}</div>
          <div>
            <h3>{c.n} visa</h3>
            <p>{c.d} We prepare your file, book your appointment and guide you through to a decision.</p>
            <ul className="plus plus--dark"><li>Document checklist</li><li>File preparation</li><li>Appointment booking</li><li>Interview coaching</li></ul>
            {c.hot && <p className="dest__hot">12.12 offer: any Schengen visa service for PKR 50,000 (embassy fee not included).</p>}
            <a className="btn btn--gold" target="_blank" rel="noopener noreferrer" href={wa(`Hi, I want a ${c.n} visa. Please guide me.`)}>Ask about {c.n} →</a>
          </div>
        </div>
      </div>
    </div></section>
  );
}

export function Offer({ openFlyer }) {
  const now = new Date(), end = new Date(2026, 11, 31, 23, 59, 59);
  const ended = now > end;
  const days = Math.max(0, Math.ceil((end - now) / 864e5));
  const pct = ended ? 100 : now.getFullYear() === 2026 && now.getMonth() === 11 ? Math.round(now.getDate() / 31 * 100) : 0;
  const [w, setW] = useState(0);
  const ref = useRef(null);
  return (
    <section className="offer" id="offer">
      <div className="wrap offer__in">
        <div className="offer__badge reveal"><span>12.12</span><b>SALE</b></div>
        <div className="offer__txt reveal" ref={(el) => { ref.current = el; if (el && !el._o) { el._o = 1; el.addEventListener('revealed', () => setW(pct)); } }}>
          <p className="eyebrow eyebrow--gold">Limited time offer</p>
          <h2>Apply for any Schengen country visa for just <span className="price">PKR 50,000</span></h2>
          <ul className="plus"><li>Appointment booking</li><li>File preparation</li><li>End-to-end case handling</li></ul>
          <p className="fine">Visa / embassy fee not included. Valid for the entire month of December.</p>
          <div className="bar" aria-hidden="true"><i style={{ width: w + '%' }} /></div>
          <p className="left">{ended ? 'This December offer has ended. Message us for current deals.' : `${days} ${days === 1 ? 'day' : 'days'} left in December`}</p>
          <div className="offer__btns">
            <a className="btn btn--gold" target="_blank" rel="noopener noreferrer" href={wa('Hi, I want the 12.12 Schengen visa offer.')}>Claim this offer →</a>
            <button type="button" className="btn btn--ghost" onClick={() => openFlyer(OFFER_IMG, '12.12 Sale flyer')}>View flyer</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Finder({ budget, setBudget, maxDays, setMaxDays, fits }) {
  const chips = [[0, 'Any length'], [9, 'Up to 9 days'], [11, 'Up to 11 days'], [14, 'Up to 14 days']];
  return (
    <section className="sec sec--tint" id="finder"><div className="wrap">
      <Head eyebrow="Tour finder" title="Tell us your budget. We'll show the best fit." />
      <div className="finder reveal">
        <label htmlFor="budget">Budget per person: <output>{fmt(budget)}</output></label>
        <input type="range" id="budget" min="400000" max="800000" step="25000" value={budget} onChange={(e) => setBudget(+e.target.value)} />
        <div className="finder__chips" role="group" aria-label="Trip length">
          {chips.map(([d, l]) => <button key={d} className={'pill' + (maxDays === d ? ' is-on' : '')} aria-pressed={maxDays === d} onClick={() => setMaxDays(d)}>{l}</button>)}
        </div>
        <p className="finder__res" aria-live="polite">
          {fits ? `${fits} priced tour${fits > 1 ? 's' : ''} fit. The longest trip within your budget is highlighted below.` : 'No priced tour fits yet. Try raising the budget, or message us for a custom plan.'}
        </p>
      </div>
    </div></section>
  );
}

export function Tours({ budget, maxDays, openFlyer, onFits }) {
  const state = useMemo(() => {
    const list = TOURS.map((t) => ({ t, ok: (!t.price || t.price <= budget) && (!maxDays || t.days <= maxDays) }));
    const fit = list.filter((x) => x.ok && x.t.price).sort((a, b) => b.t.days - a.t.days || b.t.price - a.t.price);
    return { list, best: fit[0]?.t.id, n: fit.length };
  }, [budget, maxDays]);
  useEffect(() => { onFits(state.n); }, [state.n]);
  return (
    <section className="sec" id="tours"><div className="wrap">
      <Head eyebrow="Winter group tours 2027" title="Travel together. Arrive stress-free." sub="Perfect for solo travellers, couples and families." />
      <div className="tours">
        {state.list.map(({ t, ok }) => (
          <article key={t.id} className={'tour reveal' + (ok ? '' : ' dim') + (state.best === t.id ? ' best' : '')}>
            <div className="tour__top" style={{ background: `linear-gradient(140deg,${t.grad[0]},${t.grad[1]})` }}>
              <img className="tour__art" src={t.img} alt="" loading="lazy" style={{ objectPosition: t.pos }} />
              {t.tag && <span className="tour__tag">{t.tag}</span>}
              <h3>{t.name}</h3>
            </div>
            <div className="tour__body">
              <span className="best-flag">Best fit for you</span>
              <div className="tour__meta"><span>{t.nights ? `${t.days} days / ${t.nights} nights` : `${t.days} days`}</span><span>Departs {t.dep}</span></div>
              <p className="tour__route">{t.route}</p>
              <div className="tour__meta">{t.info.map((i) => <span key={i}>{i}</span>)}</div>
              <div className="tour__price">
                {t.price ? <>{t.was ? <s>{fmt(t.was)}</s> : null}<b>{fmt(t.price)}</b> <small>per person</small></> : <b>Call for price</b>}
              </div>
              <button type="button" className="btn btn--line" onClick={() => openFlyer(t.img, t.name + ' flyer')}>View flyer</button>
              <a className="btn btn--gold" target="_blank" rel="noopener noreferrer" href={wa(`Hi, I am interested in the ${t.name} tour departing ${t.dep}.`, t.num)}>Book your seat</a>
            </div>
          </article>
        ))}
      </div>
    </div></section>
  );
}

export function Process() {
  return (
    <section className="sec sec--navy" id="process"><div className="wrap">
      <Head light gold eyebrow="How it works" title={'Four steps from "maybe" to boarding gate.'} />
      <ol className="steps">
        {STEPS.map(([t, p], i) => <li key={t} className="reveal"><i>{i + 1}</i><h3>{t}</h3><p>{p}</p></li>)}
      </ol>
    </div></section>
  );
}

export function Faq() {
  return (
    <section className="sec" id="faq"><div className="wrap wrap--narrow">
      <Head eyebrow="Good to know" title="Questions, answered plainly." />
      <div className="faq reveal">{FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>
  );
}

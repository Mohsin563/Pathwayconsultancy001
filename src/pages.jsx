import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STORIES, TOURS, VALUES, SERVICES, fmt, wa } from './data';
import { Hero } from './components/Top';
import { Contact } from './components/Bottom';
import { Countries, Faq, Finder, Head, Offer, Process, Services, Tours } from './components/Middle';

function PageHero({ title, sub, crumb }) {
  return (
    <section className="phero">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <p className="crumbs"><Link to="/">Home</Link> / {crumb}</p>
        <h1>{title}</h1>
        <p className="lead">{sub}</p>
      </div>
    </section>
  );
}

function CtaBand({ text = 'Ready to start your journey?' }) {
  return (
    <section className="cta"><div className="wrap cta__in">
      <h2>{text}</h2>
      <div className="hero__cta">
        <a className="btn btn--gold" target="_blank" rel="noopener noreferrer" href={wa('Hi Pathway Consultancy, I need visa guidance.')}>Chat on WhatsApp</a>
        <Link className="btn btn--ghost" to="/contact">Book a free consultation</Link>
      </div>
    </div></section>
  );
}

/* ---------- HOME ---------- */
export function Home({ openFlyer }) {
  const [budget, setBudget] = useState(600000);
  const [maxDays, setMaxDays] = useState(0);
  const [fits, setFits] = useState(0);
  return (
    <>
      <Hero />
      <section className="sec"><div className="wrap">
        <Head eyebrow="What we do" title="Visas, tours and guidance in one place." />
        <div className="cards">
          {SERVICES.slice(0, 4).map((s) => (
            <Link key={s.t} to="/services" className="svc svc--link reveal">
              <span className="svc__ic">{s.ic}</span><h3>{s.t}</h3><p>{s.s}</p><span className="svc__go">Learn more →</span>
            </Link>
          ))}
        </div>
      </div></section>
      <Offer openFlyer={openFlyer} />
      <Finder budget={budget} setBudget={setBudget} maxDays={maxDays} setMaxDays={setMaxDays} fits={fits} />
      <Tours budget={budget} maxDays={maxDays} openFlyer={openFlyer} onFits={setFits} />
      <CtaBand />
    </>
  );
}

/* ---------- SERVICES ---------- */
export function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" title="Our services" sub="Visit, work, study and immigration visas, interview coaching and travel support, handled end to end." />
      <Services />
      <Countries />
      <Process />
      <Faq />
      <CtaBand text="Not sure which visa fits you?" />
    </>
  );
}

/* ---------- SUCCESS STORIES ---------- */
export function StoriesPage() {
  return (
    <>
      <PageHero crumb="Success Stories" title="Success stories" sub="Real journeys from real clients, and the trips we are organising next." />
      <section className="sec"><div className="wrap">
        <Head eyebrow="Client stories" title="Stories from travellers we have helped" />
        {STORIES.length ? (
          <div className="stories">
            {STORIES.map((s) => (
              <figure key={s.name} className="story reveal">
                <blockquote>“{s.quote}”</blockquote>
                <figcaption><b>{s.name}</b><span>{s.visa} · {s.trip}</span></figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="story story--empty reveal">
            <h3>Your story could be here</h3>
            <p>We publish client stories only with their permission. Travelled with us? Send your experience and photos and we will feature it.</p>
            <a className="btn btn--gold" target="_blank" rel="noopener noreferrer" href={wa('Hi Pathway Consultancy, I would like to share my travel story.')}>Share your story on WhatsApp →</a>
          </div>
        )}
      </div></section>

      <section className="sec sec--tint"><div className="wrap">
        <Head eyebrow="Upcoming journeys" title="Trips we are organising for 2027" sub="Join a winter group tour departing in January 2027." />
        <div className="gallery">
          {TOURS.map((t) => (
            <Link to="/" key={t.id} className="gal reveal" aria-label={t.name}>
              <img src={t.img} alt={t.name + ' flyer'} loading="lazy" />
              <span>{t.name}<small>{t.price ? fmt(t.price) : 'Call for price'} · {t.dep}</small></span>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <Head eyebrow="Our promise" title="What every client can expect" />
        <div className="cards">
          {VALUES.map(([t, p]) => <div key={t} className="svc reveal"><h3>{t}</h3><p>{p}</p></div>)}
        </div>
      </div></section>
      <CtaBand text="Be our next success story." />
    </>
  );
}

/* ---------- ABOUT ---------- */
export function AboutPage() {
  return (
    <>
      <PageHero crumb="About" title="About Pathway Consultancy" sub="Trusted visa experts helping people start their journey abroad." />
      <section className="sec"><div className="wrap about">
        <div className="reveal">
          <p className="eyebrow">Who we are</p>
          <h2>Pathway Consultancy Pvt. Ltd.</h2>
          <p>We are a Karachi-based consultancy helping individuals and families with visit, work, study and immigration visas, and organising winter group tours to Europe and the UK.</p>
          <p>Our approach is simple: a complete, well-prepared file, an appointment booked on time, and honest answers at every step. We do not promise visas, because embassies decide. We promise preparation and clear communication.</p>
          <ul className="plus plus--dark"><li>Visit &amp; tourist visas</li><li>Work visas</li><li>Study visas</li><li>Immigration</li><li>Group tours</li></ul>
        </div>
        <div className="about__card reveal">
          <b>Visit our office</b>
          <p>Office No. 302, Building 9-C, Street No. 10, Badar Commercial, DHA Phase 5, Karachi</p>
          <a href="tel:+922135845655">(021) 35845655</a>
          <a href="https://wa.me/923282934713" target="_blank" rel="noopener noreferrer">WhatsApp +92 328 2934713</a>
          <a href="mailto:pathwayconsultancy@gmail.com">pathwayconsultancy@gmail.com</a>
        </div>
      </div></section>
      <section className="sec sec--navy"><div className="wrap">
        <Head light gold eyebrow="Our values" title="Reliable. Fast. Transparent." />
        <ol className="steps">
          {VALUES.map(([t, p], i) => <li key={t} className="reveal"><i>{i + 1}</i><h3>{t}</h3><p>{p}</p></li>)}
        </ol>
      </div></section>
      <Process />
      <CtaBand text="Let's talk about your plans." />
    </>
  );
}

/* ---------- CONTACT ---------- */
export function ContactPage() {
  return (
    <>
      <PageHero crumb="Contact" title="Contact us" sub="Visit our DHA Phase 5 office, call us, or message on WhatsApp for a free consultation." />
      <Contact />
    </>
  );
}

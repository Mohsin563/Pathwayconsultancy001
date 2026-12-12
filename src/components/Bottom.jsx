import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV, wa } from '../data';
import { Head } from './Middle';

export function Contact() {
  const [f, setF] = useState({ name: '', interest: '12.12 Schengen visa offer', who: 'Solo' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (k === 'name') setErr(''); };
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) { setErr('Please enter your name so we know who to reply to.'); return; }
    window.open(wa(`Hi Pathway Consultancy, I am ${f.name.trim()}. I am interested in: ${f.interest}. Travellers: ${f.who}.`), '_blank', 'noopener');
  };
  const opts = ['12.12 Schengen visa offer', 'Scandinavian & Nordic Tour', 'Italy & Switzerland Tour', 'England & Scotland Tour', 'Europe Winter Escape', 'UK / USA / Canada / UAE / Australia visa', 'Work / Study / Immigration'];
  return (
    <section className="sec sec--tint" id="contact">
      <div className="wrap contact">
        <div className="contact__info reveal">
          <p className="eyebrow">Visit or message us</p>
          <h2>Let's plan your pathway.</h2>
          <ul className="clist">
            <li><b>Office</b><span>Office No. 302, Building 9-C, Street No. 10, Badar Commercial, DHA Phase 5, Karachi</span></li>
            <li><b>Phone</b><a href="tel:+922135845655">(021) 35845655</a></li>
            <li><b>WhatsApp</b><a href="https://wa.me/923282934713" target="_blank" rel="noopener noreferrer">+92 328 2934713</a></li>
            <li><b>Scandinavia desk</b><a href="https://wa.me/923370105870" target="_blank" rel="noopener noreferrer">Miss Areeba · 0337-0105870</a></li>
            <li><b>Email</b><a href="mailto:pathwayconsultancy@gmail.com">pathwayconsultancy@gmail.com</a></li>
            <li><b>Follow</b><span><a href="https://www.instagram.com/pathwayconsultancy_pvtltd1" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://pathwayconsultancy.pk/" target="_blank" rel="noopener noreferrer">pathwayconsultancy.pk</a></span></li>
          </ul>
          <iframe className="map" title="Pathway Consultancy office, DHA Phase 5 Karachi" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Badar+Commercial+DHA+Phase+5+Karachi&output=embed" />
        </div>
        <form className="form reveal" onSubmit={submit} noValidate>
          <h3>Quick enquiry</h3>
          <p className="form__sub">Opens WhatsApp with your message ready to send.</p>
          <label>Your name<input className={err ? 'bad' : ''} value={f.name} onChange={set('name')} autoComplete="name" placeholder="e.g. Ayesha Khan" /></label>
          <label>I'm interested in<select value={f.interest} onChange={set('interest')}>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>
          <label>Travellers<select value={f.who} onChange={set('who')}><option>Solo</option><option>Couple</option><option>Family</option></select></label>
          <p className="err" role="alert">{err}</p>
          <button className="btn btn--gold btn--block" type="submit">Send on WhatsApp →</button>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__cols">
        <div>
          <b className="foot__brand">Pathway Consultancy</b>
          <p>Trusted visa experts for visit, work, study and immigration. Reliable. Fast. Transparent.</p>
        </div>
        <div><b>Pages</b>{NAV.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
        <div>
          <b>Visit us</b>
          <span>Office 302, Building 9-C, Street 10, Badar Commercial, DHA Phase 5, Karachi</span>
          <a href="tel:+922135845655">(021) 35845655</a>
          <a href="mailto:pathwayconsultancy@gmail.com">pathwayconsultancy@gmail.com</a>
        </div>
      </div>
      <div className="wrap foot__in">
        <span>© {new Date().getFullYear()} Pathway Consultancy Pvt. Ltd. All rights reserved.</span>
        <span>Reliable · Fast · Transparent</span>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="wa" href={wa('Hi Pathway Consultancy')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11 11 0 0 1-4.7-4.2c-.4-.5-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1a7 7 0 0 0 2 1.2c.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.2.5.2.5.4 0 .1 0 .7-.2 1.3z" /></svg>
    </a>
  );
}

export function Lightbox({ item, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (item && d && !d.open) d.showModal();
    if (!item && d?.open) d.close();
  }, [item]);
  return (
    <dialog ref={ref} className="lb" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <button type="button" className="lb__x" aria-label="Close flyer" onClick={onClose}>×</button>
      {item && <img src={item.src} alt={item.title} />}
    </dialog>
  );
}

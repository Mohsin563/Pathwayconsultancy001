export const WA = '923282934713';
export const wa = (msg, num = WA) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
export const fmt = (n) => 'PKR ' + n.toLocaleString('en-US');
const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

export const NAV = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/success-stories', 'Success Stories'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

/* Add REAL client stories here. Each: { name, trip, visa, quote }.
   Only add stories you have the client's permission to publish. */
export const STORIES = [];

export const VALUES = [
  ['Reliable', 'Clear timelines, honest advice and a team that answers on WhatsApp.'],
  ['Fast', 'Appointments booked and files prepared without unnecessary back and forth.'],
  ['Transparent', 'You know what is included, what is not, and what the embassy fee is.'],
];

export const SERVICES = [
  { ic: '🌍', t: 'Visit & Tourist Visas', s: 'Schengen, UK and more.', m: 'Appointment booking, document checklist, file preparation and case follow-up until a decision.' },
  { ic: '💼', t: 'Work Visas', s: 'Overseas job pathways.', m: 'Eligibility check, profile and file preparation, and guidance on what each route requires.' },
  { ic: '🎓', t: 'Study Visas', s: 'Admission to arrival.', m: 'Country and course guidance, application support, and a visa file built around your profile.' },
  { ic: '🏡', t: 'Immigration', s: 'Long-term plans, clear steps.', m: 'An honest assessment of your options and a step-by-step plan, with no unrealistic promises.' },
  { ic: '🎤', t: 'Interview Coaching', s: 'Walk in prepared.', m: 'Mock questions, answer structure and confidence practice before your embassy or VAC appointment.' },
  { ic: '✈️', t: 'Travel Support', s: 'Flights and stays.', m: 'Flight and hotel arrangements and itineraries to go with your visa file.' },
];

export const COUNTRIES = [
  { f: '🇬🇧', n: 'United Kingdom', d: 'Visit, study and work routes.' },
  { f: '🇺🇸', n: 'United States', d: 'Visitor and student visas.' },
  { f: '🇨🇦', n: 'Canada', d: 'Visit, study and migration options.' },
  { f: '🇪🇺', n: 'Schengen', d: 'One visa, 29 European countries.', hot: true },
  { f: '🇦🇪', n: 'UAE', d: 'Tourist and visit visas.' },
  { f: '🇦🇺', n: 'Australia', d: 'Visit and study pathways.' },
];

export const TOURS = [
  { id: 'nordic', name: 'Scandinavian & Nordic', tag: 'NEW', days: 14, dep: '20 Jan 2027', route: 'Denmark · Norway · Sweden · Finland', price: 0, was: 0,
    info: ['4 countries', 'Visa file prep', 'Hotels & flights'], grad: ['#0b1f4b', '#2de2b0'], img: img('tour-nordic.jpg'), pos: '50% 52%', num: '923370105870' },
  { id: 'italyswiss', name: 'Italy & Switzerland', tag: '', days: 7, nights: 6, dep: '23 Jan 2027', route: 'Venice canals to Swiss Alps', price: 475000, was: 0,
    info: ['2 countries', 'Group tour'], grad: ['#e08b4a', '#4aa8ff'], img: img('tour-italy-switzerland.jpg'), pos: '50% 55%', num: WA },
  { id: 'england', name: 'England & Scotland', tag: 'SAVE PKR 100,000', days: 11, dep: '22 Jan 2027', route: 'London · York · Edinburgh · Scottish Highlands', price: 660000, was: 760000,
    info: ['4-star hotels', 'Daily breakfast', 'Tour guide', 'Travel insurance', 'UK visa assistance', 'Return air tickets'], grad: ['#13306d', '#c2559a'], img: img('tour-england-scotland.jpg'), pos: '50% 42%', num: WA },
  { id: 'escape', name: 'Europe Winter Escape', tag: 'SAVE PKR 90,000', days: 9, nights: 8, dep: '22 Jan 2027', route: 'Italy · Switzerland · Spain', price: 570000, was: 660000,
    info: ['Venice Carnival', 'Swiss Balloon Festival', '4-star hotels'], grad: ['#6b2fa3', '#f2a33a'], img: img('tour-europe-escape.jpg'), pos: '50% 38%', num: WA },
];

export const OFFER_IMG = img('offer-1212.jpg');

export const STEPS = [
  ['Free consultation', 'Tell us where, when and who is travelling.'],
  ['File preparation', 'We build a clean, complete visa file.'],
  ['Appointment', 'We book and guide you through it.'],
  ['Flights & hotels', 'Arrangements sorted. You just pack.'],
];

export const FAQS = [
  ['Is the embassy fee included in the 12.12 offer?', 'No. The PKR 50,000 covers our service: appointment booking, file preparation and end-to-end case handling. Visa and embassy fees are paid separately.'],
  ['How long is the 12.12 offer valid?', 'For the entire month of December.'],
  ['Do group tours include visa help?', 'Yes. Our tours include visa file preparation and appointment assistance, plus hotel and flight arrangements. The England & Scotland package also lists UK visa assistance and travel insurance.'],
  ['Can I join solo, as a couple or with family?', 'All of our winter tours are designed for solo travellers, couples and families.'],
  ['Does Pathway guarantee a visa?', 'No consultancy can. Decisions are made by embassies. We make sure your file is complete and well prepared.'],
];

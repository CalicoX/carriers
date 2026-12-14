import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './chrome.css';
import Topbar from './components/Topbar.jsx';
import Footer from './components/Footer.jsx';
import HeroIso from './components/HeroIso.jsx';
import BenefitArt from './components/BenefitArt.jsx';
import GlassIcon from './components/GlassIcon.jsx';
import GlobeBackdrop from './components/GlobeBackdrop.jsx';
import DotWave from './components/DotWave.jsx';

/* ————————————————————————————— landing content ————————————————————————————— */

const benefits = [
  {
    num: '01',
    art: 'tracking',
    title: 'A better tracking experience',
    body: 'Your tracking numbers become searchable on 17TRACK, so sellers and overseas shoppers can follow every parcel you handle.'
  },
  {
    num: '02',
    art: 'reach',
    title: 'More reasons for customers to work with you',
    body: '17TRACK is a tracking brand recognised by users worldwide. Joining adds one more channel where your customers can find you.'
  },
  {
    num: '03',
    art: 'support',
    title: 'Less pressure on customer support',
    body: 'Complete tracking information and a clear data source reduce “where is my parcel” tickets and take pressure off your support team.'
  },
  {
    num: '04',
    art: 'channels',
    title: 'Shared tracking channels',
    body: 'Your parcels can be tracked across the 17TRACK website, mini programs and mobile apps.'
  },
  {
    num: '05',
    art: 'recognition',
    title: 'Smarter number recognition',
    body: 'Brand-aligned tracking number rules help users identify your carrier automatically and strengthen your brand recognition.'
  },
  {
    num: '06',
    art: 'tech',
    title: 'Free technical support',
    body: 'From document review to API debugging, our team supports your integration end to end at no cost.'
  }
];

const steps = [
  {
    num: '01',
    icon: 'consult',
    title: 'One-to-one consultation',
    body: 'A partnership manager walks you through onboarding requirements and answers your questions along the way.'
  },
  {
    num: '02',
    icon: 'review',
    title: 'Materials submission and review',
    body: 'Submit the required materials online and your partnership manager reviews them.'
  },
  {
    num: '03',
    icon: 'launch',
    title: 'Technical debugging and go-live',
    body: 'Once approved, our engineers run the integration and take your service live.'
  }
];

const stats = [
  { value: 3600, suffix: '+', label: 'Partner carriers' },
  { value: 15, suffix: 'M+', label: 'Registered users' },
  { value: 220, suffix: '+', label: 'Countries and regions' },
  { value: 33, suffix: '+', label: 'Supported languages' }
];

/* Real carrier logos hosted by 17TRACK (res.17track.net) */
const heroCarriers = [
  ['USPS', 'usps'],
  ['UPS', 'ups'],
  ['FedEx', 'fedex'],
  ['DHL', 'royal-mail'],
  ['GLS', 'gls']
];

const carrierWall = [
  ['USPS', 'usps'],
  ['UPS', 'ups'],
  ['FedEx', 'fedex'],
  ['Rastrear', 'royal-mail'],
  ['GLS', 'gls'],
  ['EVRi', 'evri'],
  ['Australia Post', 'australia-post'],
  ['Yamato', 'yamato'],
  ['Sagawa', 'sagawa'],
  ['CDEK', 'cdek'],
  ['Toll', 'la-poste'],
  ['Yodel', 'correos'],
  ['SF Express', 'sf-express'],
  ['Cainiao', 'cainiao'],
  ['China Post', 'china-post'],
  ['YunExpress', 'yunexpress']
];

function goForm() {
  window.dispatchEvent(new Event('application:open'));
}

function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    let started = false;
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    let startTime = 0;
    const run = () => {
      if (started) return;
      started = true;
      startTime = 0;
      raf = requestAnimationFrame((now) => {
        startTime = now;
        raf = requestAnimationFrame(tick);
      });
    };

    // Already on screen at mount? Start immediately rather than waiting for an observer event.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      run();
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);

    // Safety net: if the observer never fires (hidden tab, instant jump), show the real number.
    const fallback = setTimeout(() => {
      if (!started) {
        observer.disconnect();
        setValue(target);
      }
    }, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, value];
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            Reach 15 million+
            <em>parcel trackers worldwide</em>
          </h1>
          <p className="lead">
            List your tracking data on 17TRACK so sellers and shoppers can follow every parcel you move, across web,
            mobile app and mini programs.
          </p>
          <div className="hero-actions">
            <button className="btn" type="button" onClick={goForm}>
              Join 17TRACK for Free <span className="arrow" aria-hidden="true">↗</span>
            </button>
            <a className="link-arrow" href="#process">
              See how onboarding works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatars" aria-hidden="true">
              {heroCarriers.map(([name, file]) => (
                <img key={name} src={`/assets/carriers/${file}.png`} alt="" width="32" height="32" loading="eager" />
              ))}
            </div>
            <span>
              <b>3,600+ carriers</b> already connected to 17TRACK
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <HeroIso />
        </div>
      </div>
    </section>
  );
}

function Application() {
  return (
    <section className="section application" id="application">
      <div>
        <h2>Submit Application Materials Online</h2>
        <p className="lead">
          Click “Apply Now” below to fill out and submit your application online. Our team will review your submission
          and reach out to you upon approval or if any clarification is needed.
        </p>
      </div>
      <div className="application-contact">
        <p>Should you have any questions, please reach out to our Logistics Partnership Team via email:</p>
        <a href="mailto:jimmy@17track.net">jimmy@17track.net</a>
        <button className="btn" type="button" onClick={goForm}>
          Join 17TRACK for Free <span className="arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section" id="benefits">
      <div className="section-head">
        <h2>
          An open ecosystem,
          <br />
          <span className="accent">built mutually</span>
        </h2>
        <p className="lead">
          From brand exposure to technical integration, 17TRACK gives carriers a complete growth infrastructure.
        </p>
      </div>
      <div className="bento">
        {benefits.map((item) => (
          <article className="bento-card" key={item.art}>
            <div className="bento-inner">
              <div className="bento-art-panel">
                <BenefitArt name={item.art} />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }) {
  const [ref, current] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <strong>
        {current.toLocaleString('en-US')}
        <span>{suffix}</span>
      </strong>
      <small>{label}</small>
    </div>
  );
}

function Stats() {
  return (
    <section className="stats">
      <div className="stats-globe" aria-hidden="true">
        <GlobeBackdrop />
      </div>
      <div className="stats-inner">
        <div>
          <h2>
            Every delivery,
            <br />
            <span>seen by the world</span>
          </h2>
          <p>Connect with 17TRACK and bring your service to a wider global audience.</p>
        </div>
        <div className="stat-list">
          {stats.map((item) => (
            <Stat key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section" id="process">
      <div className="section-head centered">
        <h2>Carrier onboarding in three steps</h2>
        <p className="lead">A clear path from application to go-live, with a dedicated team beside you.</p>
      </div>
      <ol className="process-track">
        {steps.map((step) => (
          <li className="process-step" key={step.num}>
            <div className="process-card">
              <span className="glass-icon process-icon">
                <GlassIcon name={step.icon} />
              </span>
              <span className="process-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* Badges lie on a floor tilted away from the viewer, so they foreshorten and
   shrink with distance. Spots are authored in screen space around the headline
   (x as a fraction of the band width, y in px) and mapped onto the floor. The
   best-known carriers sit sharp in front and at the sides; the long tail recedes
   behind, small and out of focus. Nothing rotates — when the band scrolls into
   view every badge bursts out from the centre to its own spot. */
const FLOOR_TILT = 55;
const FLOOR_DEPTH = 1600;
const DESIGN_WIDTH = 1440;
const tiltCos = Math.cos((FLOOR_TILT * Math.PI) / 180);
const tiltSin = Math.sin((FLOOR_TILT * Math.PI) / 180);

/* Inverse of the floor projection: screen offset → coordinates on the floor. */
function toFloor(sx, sy) {
  const y = (sy * FLOOR_DEPTH) / (tiltCos * FLOOR_DEPTH + sy * tiltSin);
  const depthScale = FLOOR_DEPTH / (FLOOR_DEPTH - y * tiltSin);
  return { x: sx / depthScale, y };
}

/* Desktop: a ring around the headline — the best-known carriers sharp in front
   and at the sides, the long tail receding behind, small and out of focus. */
const deskSpots = [
  { file: 'usps', sx: -125, sy: 220, scale: 1.1 },
  { file: 'ups', sx: 125, sy: 220, scale: 1.1 },
  { file: 'fedex', sx: -450, sy: 110 },
  { file: 'china-post', sx: 450, sy: 110 },
  { file: 'sf-express', sx: -450, sy: -65 },
  { file: 'cainiao', sx: 450, sy: -65 },
  { file: 'gls', sx: -540, sy: 175, scale: 0.92, blur: 0.8 },
  { file: 'yamato', sx: 540, sy: 175, scale: 0.92, blur: 0.8 },
  { file: 'australia-post', sx: -270, sy: -210, scale: 1.15 },
  { file: 'yunexpress', sx: 270, sy: -210, scale: 1.15 },
  { file: 'correos', sx: -90, sy: -210, scale: 1.05, blur: 2.4 },
  { file: 'royal-mail', sx: 90, sy: -210, scale: 1.05, blur: 2.4 },
  { file: 'evri', sx: -510, sy: -110, scale: 0.9, blur: 2.4 },
  { file: 'la-poste', sx: 510, sy: -110, scale: 0.9, blur: 2.4 },
  { file: 'sagawa', sx: -330, sy: 230, scale: 0.95, blur: 2.4 },
  { file: 'cdek', sx: 330, sy: 230, scale: 0.95, blur: 2.4 }
];

/* Tablet (641–1024): the band is too narrow for two columns per side, so the
   side carriers move out to the edges and the two far-side ones drop out. */
const tabletSpots = [
  { file: 'usps', sx: -150, sy: 255, scale: 1.1 },
  { file: 'ups', sx: 150, sy: 255, scale: 1.1 },
  { file: 'fedex', sx: -600, sy: 150 },
  { file: 'china-post', sx: 600, sy: 150 },
  { file: 'sf-express', sx: -590, sy: -100 },
  { file: 'cainiao', sx: 590, sy: -100 },
  { file: 'gls', sx: -480, sy: -200, scale: 0.92, blur: 0.8 },
  { file: 'yamato', sx: 480, sy: -200, scale: 0.92, blur: 0.8 },
  { file: 'australia-post', sx: -330, sy: -265, scale: 1.15 },
  { file: 'yunexpress', sx: 330, sy: -265, scale: 1.15 },
  { file: 'correos', sx: -110, sy: -265, scale: 1.05, blur: 2.4 },
  { file: 'royal-mail', sx: 110, sy: -265, scale: 1.05, blur: 2.4 },
  { file: 'sagawa', sx: -400, sy: 285, scale: 0.95, blur: 2.4 },
  { file: 'cdek', sx: 400, sy: 285, scale: 0.95, blur: 2.4 }
];

/* Phone (≤640): no room beside the headline — one sharp row in front, one soft
   row behind, both centred. */
const phoneSpots = [
  { file: 'usps', sx: -135, sy: 222, scale: 0.8 },
  { file: 'ups', sx: -45, sy: 222, scale: 0.8 },
  { file: 'fedex', sx: 45, sy: 222, scale: 0.8 },
  { file: 'china-post', sx: 135, sy: 222, scale: 0.8 },
  { file: 'correos', sx: -135, sy: -222, scale: 0.9, blur: 2.4 },
  { file: 'royal-mail', sx: -45, sy: -222, scale: 0.9, blur: 2.4 },
  { file: 'sagawa', sx: 45, sy: -222, scale: 0.9, blur: 2.4 },
  { file: 'cdek', sx: 135, sy: -222, scale: 0.9, blur: 2.4 }
];

const carrierName = Object.fromEntries(carrierWall.map(([name, file]) => [file, name]));


function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mq.addEventListener('change', onChange);
    setMatches(mq.matches);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function CarrierBand() {
  const band = useRef(null);
  const [live, setLive] = useState(false);
  const [bandWidth, setBandWidth] = useState(0);
  const phone = useMediaQuery('(max-width: 640px)');
  const tablet = useMediaQuery('(max-width: 1024px)');

  useEffect(() => {
    const el = band.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    const ro = new ResizeObserver(([entry]) => setBandWidth(entry.contentRect.width));
    ro.observe(el);
    return () => {
      observer.disconnect();
      ro.disconnect();
    };
  }, []);

  const spots = phone ? phoneSpots : tablet ? tabletSpots : deskSpots;
  const maxTravel = Math.max(...spots.map((spot) => Math.hypot(spot.sx, spot.sy)));
  const widthScale = (phone ? 1 : bandWidth / DESIGN_WIDTH) || 0;

  return (
    <section className={`carrier-band${live ? ' is-live' : ''}`} ref={band}>
      <div className="carrier-orbit">
        <div className="orbit-stage" aria-hidden="true">
          <div className="orbit-plane">
            {spots.map(({ file, sx, sy, scale = 1, blur = 0 }, i) => {
              const { x, y } = toFloor(sx * widthScale, sy);
              return (
                <div
                  className="orbit-item"
                  key={file}
                  style={{
                    '--x': `${x.toFixed(1)}px`,
                    '--y': `${y.toFixed(1)}px`,
                    '--tile-scale': scale,
                    '--tile-blur': `${blur}px`,
                    '--delay': `${((Math.hypot(sx, sy) / maxTravel) * 0.22 + (i % 4) * 0.03).toFixed(3)}s`
                  }}
                >
                  <span className="orbit-tile">
                    <span className="carrier-tile">
                      <img src={`/assets/carriers/${file}.png`} alt="" width="44" height="44" loading="lazy" />
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="orbit-center">
          <h2>
            3,600+ carriers
            <br />
            <span className="accent">already on the network</span>
          </h2>
          <p>
            17TRACK supports tracking for more than 3,600 postal carriers, international express services and major
            cross-border e-commerce logistics lines.
          </p>
          <a
            className="btn btn-outline"
            href="https://www.17track.net/zh-cn/carriers"
            target="_blank"
            rel="noreferrer"
          >
            View all carriers <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <span className="visually-hidden">Carriers shown: {spots.map((spot) => carrierName[spot.file]).join(', ')}</span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact">
      <div className="contact-head">
        <h2>
          Get started
          <br />
          <span className="accent">with your application</span>
        </h2>
        <p className="lead">
          Joining 17TRACK improves the tracking experience your customers get and reduces pressure on your support
          team.
        </p>
      </div>
      <div className="contact-cards">
        <a className="contact-card" href="mailto:jimmy@17track.net">
          <span className="glass-icon contact-icon">
            <GlassIcon name="mail" />
          </span>
          <span className="contact-copy">
            <span className="contact-label">Email</span>
            <strong>jimmy@17track.net</strong>
            <span className="contact-meta">Logistics Partnership Team</span>
          </span>
          <span className="contact-go" aria-hidden="true">↗</span>
        </a>
        <a
          className="contact-card"
          href="#apply"
          onClick={(event) => {
            event.preventDefault();
            goForm();
          }}
        >
          <span className="glass-icon contact-icon">
            <GlassIcon name="help" />
          </span>
          <span className="contact-copy">
            <span className="contact-label">Application support</span>
            <strong>Online application help</strong>
            <span className="contact-meta">We reply after you submit</span>
          </span>
          <span className="contact-go" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta">
      <DotWave />
      <div className="cta-inner">
        <h2>
          Let more shoppers see
          <em>every delivery you make</em>
        </h2>
        <p className="lead">
          Submit your materials and join the 17TRACK carrier network. Our partnership team will get back to you
          shortly.
        </p>
        <div className="cta-actions">
          <button className="btn btn-light" type="button" onClick={goForm}>
            Join 17TRACK for Free <span className="arrow" aria-hidden="true">↗</span>
          </button>
          <a className="cta-email" href="mailto:jimmy@17track.net">
            jimmy@17track.net
          </a>
        </div>
      </div>
    </section>
  );
}

function Landing() {
  return (
    <>
      <Topbar />
      <main>
        <Hero />
        <Application />
        <Benefits />
        <Stats />
        <Process />
        <CarrierBand />
        <Contact />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

/* ————————————————————————————— application form ————————————————————————————— */

const initial = {
  company: '',
  brand: '',
  country: '',
  address: '',
  registration: '',
  phone: '',
  email: '',
  intro: '',
  website: '',
  trackingUrl: '',
  logo: null,
  trackings: ['', '', ''],
  pattern: '',
  apiDocs: '',
  apiDocsFile: null,
  apiKey: '',
  status: '',
  statusFile: null,
  environments: '',
  edd: '',
  eddDetail: '',
  pod: '',
  podDetail: '',
  serviceType: '',
  serviceTypeDetail: ''
};

const COUNTRY_OPTIONS = [
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Netherlands',
  'Spain',
  'Japan',
  'South Korea',
  'Australia',
  'Other'
];

const MAX_FILE = 10 * 1024 * 1024;

function Field({ label, required, hint, error, full, children }) {
  return (
    <label className={`field${full ? ' field-full' : ''}${error ? ' invalid' : ''}`}>
      <span className="label">
        {label}
        {required && <b aria-hidden="true">*</b>}
      </span>
      {children}
      {hint && <small className="hint">{hint}</small>}
      {error && <em className="error">{error}</em>}
    </label>
  );
}

function FileUpload({ value, onChange, accept }) {
  const [dragging, setDragging] = useState(false);
  const fileSize = value
    ? value.size >= 1024 * 1024
      ? `${(value.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.ceil(value.size / 1024))} KB`
    : 'Maximum file size: 10 MB';

  return (
    <div
      className={`file-upload${dragging ? ' dragging' : ''}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) onChange(file);
      }}
    >
      <input
        className="file-upload-input"
        type="file"
        accept={accept}
        onChange={(event) => onChange(event.target.files?.[0] || null)}
      />
      <span className="file-upload-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14" />
        </svg>
      </span>
      <span className="file-upload-copy">
        <b title={value?.name}>{value ? value.name : 'Drop a file here or browse'}</b>
        <small>{fileSize}</small>
      </span>
      <span className="file-upload-action">{value ? 'Replace' : 'Choose file'}</span>
    </div>
  );
}
function ApplyForm({ onClose, onSubmitted }) {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const updateTrack = (index, value) =>
    setData((d) => ({ ...d, trackings: d.trackings.map((v, i) => (i === index ? value.toUpperCase() : v)) }));

  const validate = () => {
    const normalized = {
      ...data,
      company: data.company.trim(),
      brand: data.brand.trim(),
      address: data.address.trim(),
      registration: data.registration.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      intro: data.intro.trim(),
      website: data.website.trim(),
      trackingUrl: data.trackingUrl.trim(),
      pattern: data.pattern.trim(),
      apiDocs: data.apiDocs.trim(),
      apiKey: data.apiKey.trim(),
      status: data.status.trim(),
      environments: data.environments.trim(),
      trackings: data.trackings.map((v) => v.trim().toUpperCase())
    };
    setData(normalized);

    const next = {};
    const required = [
      ['company', 'Enter your registered company name'],
      ['brand', 'Enter the D.B.A or brand name'],
      ['country', 'Select a country or region'],
      ['address', 'Enter the registered address'],
      ['registration', 'Enter the registered number'],
      ['website', 'Enter your company website URL'],
      ['apiKey', 'Enter your API key']
    ];
    required.forEach(([key, message]) => {
      if (!String(normalized[key]).trim()) next[key] = message;
    });

    if (!normalized.apiDocs && !normalized.apiDocsFile) {
      next.apiDocs = 'Provide API documentation as a link or attachment';
    }
    if (normalized.website && !/^https?:\/\//i.test(normalized.website)) {
      next.website = 'Enter a valid URL starting with http:// or https://';
    }
    if (normalized.trackingUrl && !/^https?:\/\//i.test(normalized.trackingUrl)) {
      next.trackingUrl = 'Enter a valid URL starting with http:// or https://';
    }
    if (normalized.email && !/^\S+@\S+\.\S+$/.test(normalized.email)) {
      next.email = 'Enter a valid email address';
    }

    const validTrackings = normalized.trackings.filter(Boolean);
    if (validTrackings.length < 3) next.trackings = 'Provide at least 3 valid tracking numbers';
    if (new Set(validTrackings).size !== validTrackings.length) next.trackings = 'Tracking numbers must be unique';

    if (!normalized.status && !normalized.statusFile) {
      next.status = 'Describe your logistics status codes or attach a file';
    }
    if (!normalized.logo) next.logo = 'Attach your carrier logo';
    if (normalized.intro.length > 45) next.intro = 'No more than 45 characters';

    if (normalized.logo && normalized.logo.size > MAX_FILE) next.logo = 'Each attachment must be 10 MB or smaller';
    if (normalized.apiDocsFile && normalized.apiDocsFile.size > MAX_FILE) {
      next.apiDocs = 'Each attachment must be 10 MB or smaller';
    }
    if (normalized.statusFile && normalized.statusFile.size > MAX_FILE) {
      next.status = 'Each attachment must be 10 MB or smaller';
    }

    if (normalized.edd === 'yes' && !normalized.eddDetail.trim()) next.eddDetail = 'Explain your EDD support';
    if (normalized.pod === 'yes' && !normalized.podDetail.trim()) next.podDetail = 'Explain your POD support';
    if (normalized.serviceType === 'yes' && !normalized.serviceTypeDetail.trim()) {
      next.serviceTypeDetail = 'Describe the service types you offer';
    }

    setErrors(next);
    return !Object.keys(next).length;
  };

  const submit = (event) => {
    event.preventDefault();
    if (validate()) {
      setSubmitted(true);
      onSubmitted();
    }
  };

  if (submitted) {
    return (
      <main className="success-page">
        <div className="success-icon">✓</div>
        <h1 id="application-title">Your materials are in review</h1>
        <p>
          Thanks for applying to join 17TRACK. Our Logistics Partnership Team will review your submission and
          contact you by email if we need anything else.
        </p>
        <a className="success-email" href="mailto:jimmy@17track.net">
          jimmy@17track.net
        </a>
        <button className="btn" type="button" onClick={onClose}>
          Close <span className="arrow" aria-hidden="true">↗</span>
        </button>
      </main>
    );
  }

  return (
    <main className="form-page">
      <aside className="form-intro">
        <img className="form-brand" src="/assets/logo-17track.svg" alt="17TRACK" width="130" height="20" />
        <h1 id="application-title">
            Carrier Information
            <em>Collection Form</em>
          </h1>
          <p>
            This form is used for collecting carrier information for integration purposes. Fields marked * are
            required.
          </p>
          <div className="form-note">
            <b>Before you submit</b>
            <span>
              Have your company website, logo, at least 3 valid tracking numbers, API documentation and credentials
              ready.
            </span>
          </div>
        </aside>

        <form className="application-form" onSubmit={submit} noValidate>
          <div className="form-meta">
            <span>Application materials</span>
            <b>3 sections</b>
          </div>

          <fieldset className="form-section">
            <div className="form-section-head">
              <span className="num">01</span>
              <h2>Basic Information</h2>
            </div>
            <div className="field-grid">
              <Field label="Registered Company Name (Legal Name)" required error={errors.company}>
                <input
                  maxLength="200"
                  value={data.company}
                  onChange={(e) => update('company', e.target.value)}
                  placeholder="Legal company name"
                />
              </Field>
              <Field label="D.B.A or Brand Name" required error={errors.brand}>
                <input
                  maxLength="100"
                  value={data.brand}
                  onChange={(e) => update('brand', e.target.value)}
                  placeholder="Brand name"
                />
              </Field>
              <Field label="Country / Region" required error={errors.country}>
                <select value={data.country} onChange={(e) => update('country', e.target.value)}>
                  <option value="">Select country or region</option>
                  {COUNTRY_OPTIONS.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Registered Number"
                required
                hint="Company number or tax number"
                error={errors.registration}
              >
                <input
                  maxLength="100"
                  value={data.registration}
                  onChange={(e) => update('registration', e.target.value)}
                  placeholder="Registration number"
                />
              </Field>
              <Field label="Registered Address" required error={errors.address} full>
                <input
                  maxLength="500"
                  value={data.address}
                  onChange={(e) => update('address', e.target.value)}
                  placeholder="Full registered address"
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="form-section">
            <div className="form-section-head">
              <span className="num">02</span>
              <h2>Information to be displayed on the tracking page</h2>
            </div>
            <div className="field-grid">
              <Field label="Service Phone">
                <input
                  value={data.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="Customer service phone"
                />
              </Field>
              <Field label="Support E-mail" error={errors.email}>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="support@company.com"
                />
              </Field>
              <Field
                label="A Brief Introduction of Carrier or its Service"
                hint="No more than 45 characters"
                error={errors.intro}
                full
              >
                <textarea
                  maxLength="45"
                  value={data.intro}
                  onChange={(e) => update('intro', e.target.value)}
                  placeholder="A short introduction of your service"
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="form-section">
            <div className="form-section-head">
              <span className="num">03</span>
              <h2>Information to be used for integration purpose</h2>
            </div>
            <div className="field-grid">
              <Field
                label="Company Website URL"
                required
                hint="The website shall be accessible and viewable. The content shall include the company name, brand, logo, and the ability to display logistics information."
                error={errors.website}
              >
                <input
                  value={data.website}
                  onChange={(e) => update('website', e.target.value)}
                  placeholder="https://www.company.com"
                />
              </Field>
              <Field label="Tracking Page URL" error={errors.trackingUrl}>
                <input
                  value={data.trackingUrl}
                  onChange={(e) => update('trackingUrl', e.target.value)}
                  placeholder="https://www.company.com/track"
                />
              </Field>
              <Field label="Carrier Logo" required hint="png, jpg, etc. can be attached. Up to 10 MB." error={errors.logo}>
                <FileUpload
                  value={data.logo}
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(file) => update('logo', file)}
                />
              </Field>
              <Field
                label="Valid Tracking Numbers"
                required
                hint="Case-sensitive tracking numbers are not accepted. At least 3. Values are normalized to uppercase."
                error={errors.trackings}
              >
                <div className="tracking-list">
                  {data.trackings.map((value, index) => (
                    <input
                      key={index}
                      value={value}
                      onChange={(e) => updateTrack(index, e.target.value)}
                      placeholder={`Tracking number ${index + 1}`}
                    />
                  ))}
                </div>
              </Field>
              <Field
                label="Description of Tracking Numbers Pattern"
                hint="A standardized order-number system makes it easier for users to use and enhances your company’s brand recognition."
                full
              >
                <textarea
                  value={data.pattern}
                  onChange={(e) => update('pattern', e.target.value)}
                  placeholder="Describe the pattern your tracking numbers follow"
                />
              </Field>
              <Field
                label="API Documentation"
                required
                hint="Accessible link or attachment. Up to 10 MB."
                error={errors.apiDocs}
              >
                <input
                  value={data.apiDocs}
                  onChange={(e) => update('apiDocs', e.target.value)}
                  placeholder="https://docs.company.com/api"
                />
                <FileUpload
                  value={data.apiDocsFile}
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(file) => update('apiDocsFile', file)}
                />
              </Field>
              <Field label="Please provide Credentials (API Key)" required error={errors.apiKey}>
                <input
                  value={data.apiKey}
                  onChange={(e) => update('apiKey', e.target.value)}
                  placeholder="API key or sandbox credentials"
                />
              </Field>
              <Field
                label="Please describe the logistics status (code) or provide attachment(s)"
                required
                hint="Example: 0001 >> picked up. Up to 10 MB per file."
                error={errors.status}
              >
                <textarea
                  value={data.status}
                  onChange={(e) => update('status', e.target.value)}
                  placeholder="Describe your status codes"
                />
                <FileUpload
                  value={data.statusFile}
                  accept=".pdf,.doc,.docx,.txt,.xlsx,.csv"
                  onChange={(file) => update('statusFile', file)}
                />
              </Field>
              <Field
                label="Sandbox and Production Environments"
                hint="If the environments are distinguished between sandbox and production, describe them in detail. No more than 2,000 characters."
                error={errors.environments}
              >
                <textarea
                  maxLength="2000"
                  value={data.environments}
                  onChange={(e) => update('environments', e.target.value)}
                  placeholder="Describe each environment and endpoint"
                />
              </Field>
              <Field
                label="Additional Capabilities"
                hint="If the following answers are YES, please explain them in detail."
                full
              >
                <div className="checks">
                  {[
                    ['edd', 'EDD (Estimated Delivery Date)'],
                    ['pod', 'POD (Proof of Delivery)'],
                    ['serviceType', 'Service type']
                  ].map(([key, label]) => (
                    <label className={`check${data[key] === 'yes' ? ' on' : ''}`} key={key}>
                      <input
                        type="checkbox"
                        checked={data[key] === 'yes'}
                        onChange={(e) => update(key, e.target.checked ? 'yes' : '')}
                      />
                      {label}
                    </label>
                  ))}
                </div>
                <div className="capability-details">
                  {data.edd === 'yes' && (
                    <input
                      value={data.eddDetail}
                      onChange={(e) => update('eddDetail', e.target.value)}
                      placeholder="Explain how you provide the estimated delivery date"
                    />
                  )}
                  {errors.eddDetail && <em className="error">{errors.eddDetail}</em>}
                  {data.pod === 'yes' && (
                    <input
                      value={data.podDetail}
                      onChange={(e) => update('podDetail', e.target.value)}
                      placeholder="Explain how you provide proof of delivery"
                    />
                  )}
                  {errors.podDetail && <em className="error">{errors.podDetail}</em>}
                  {data.serviceType === 'yes' && (
                    <input
                      value={data.serviceTypeDetail}
                      onChange={(e) => update('serviceTypeDetail', e.target.value)}
                      placeholder="Describe your service types, e.g. express, economic"
                    />
                  )}
                  {errors.serviceTypeDetail && <em className="error">{errors.serviceTypeDetail}</em>}
                </div>
              </Field>
            </div>
          </fieldset>

          <div className="form-submit">
            <span>By submitting, you agree that 17TRACK may contact you about this application.</span>
            <button className="btn" type="submit">
              Submit Application <span className="arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </form>
    </main>
  );
}

function ApplicationModal({ onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...dialog.current.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.disabled);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (active === dialog.current) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="application-modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="application-dialog"
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-title"
        tabIndex={-1}
      >
        <button className="application-modal-close" type="button" onClick={onClose} aria-label="Close application form">
          ×
        </button>
        <ApplyForm
          onClose={onClose}
          onSubmitted={() => {
            if (dialog.current) dialog.current.scrollTop = 0;
          }}
        />
      </div>
    </div>
  );
}
function App() {
  const [isApply, setIsApply] = useState(() => window.location.hash === '#apply');

  useEffect(() => {
    const open = () => setIsApply(true);
    const onHash = () => {
      if (window.location.hash === '#apply') open();
    };
    window.addEventListener('application:open', open);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('application:open', open);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const close = () => {
    setIsApply(false);
    if (window.location.hash === '#apply') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <Landing />
      {isApply && <ApplicationModal onClose={close} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);

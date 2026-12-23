"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Music2, Menu, MapPin, CalendarDays, Heart, Flower2, Sparkles, ChevronDown, Volume2, VolumeX } from "lucide-react";

const wedding = {
  bride: "Neetu",
  groom: "Shubham",
  date: "14 March 2027",
  dateISO: "2027-03-14T00:00:00+05:30",
  venue: "Narayan Utsav Hall",
  address: "Patna, Bihar, India",
  cityLine: "Patna, Bihar",
  mantra: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  familyLine: "Together with our families, we invite you to celebrate our wedding."
};

const events = [
  { name: "Mehendi", hindi: "मेहंदी", date: "12 March 2027", time: "4:00 PM", note: "An afternoon of colour, music and beautiful memories.", icon: "🌿" },
  { name: "Haldi", hindi: "हल्दी", date: "13 March 2027", time: "10:00 AM", note: "A bright celebration filled with love and laughter.", icon: "🌼" },
  { name: "Sangeet", hindi: "संगीत", date: "13 March 2027", time: "7:00 PM", note: "Let’s celebrate with music, dance and joy.", icon: "♪" },
  { name: "Wedding", hindi: "विवाह", date: "14 March 2027", time: "7:00 PM", note: "The beginning of our forever.", icon: "♡" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

function Section({ children, id, className = "" }: { children: React.ReactNode; id: string; className?: string }) {
  return <motion.section id={id} className={`section ${className}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={fadeUp}>{children}</motion.section>;
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [submitted, setSubmitted] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [attending, setAttending] = useState<string[]>(["Wedding"]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(wedding.dateISO).getTime() - Date.now());
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleEvent = (event: string) => setAttending(current => current.includes(event) ? current.filter(x => x !== event) : [...current, event]);
  const submitRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { guestName, guestCount, attending, message, submittedAt: new Date().toISOString() };
    const existing = JSON.parse(localStorage.getItem("wedding-rsvps") || "[]");
    localStorage.setItem("wedding-rsvps", JSON.stringify([...existing, payload]));
    setSubmitted(true);
  };

  return (
    <main>
      <div className="topbar">
        <a className="brand" href="#opening">S <span>♡</span> N</a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {["Our Story", "The Date", "Celebrations", "Venue", "RSVP"].map((item, i) =>
            <a key={item} href={["#invitation", "#date", "#celebrations", "#venue", "#rsvp"][i]} onClick={() => setMenuOpen(false)}>{item}</a>
          )}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Toggle music" onClick={() => setMusicOn(!musicOn)}>{musicOn ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button>
          <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={18}/></button>
        </div>
      </div>

      <div className="petal-field" aria-hidden="true">
        {Array.from({length: 15}).map((_, i) => <span key={i} style={{left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * -1.7}s`, animationDuration: `${13 + (i % 5) * 2}s`}}>✿</span>)}
      </div>

      <Section id="opening" className="hero">
        <div className="hero-frame">
          <div className="corner-flower top-left">✿</div><div className="corner-flower top-right">✿</div>
          <div className="eyebrow"><span>॥ श्री गणेशाय नमः ॥</span></div>
          <motion.div className="om" animate={reduceMotion ? {} : { y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>ॐ</motion.div>
          <p className="small-caps">A CELEBRATION OF LOVE</p>
          <h1>{wedding.groom}<em>&</em>{wedding.bride}</h1>
          <p className="hero-sub">शुभ विवाह</p>
          <div className="silk-bow"><span></span><b>♡</b><span></span></div>
          <p className="hero-date">{wedding.date} <i>·</i> {wedding.cityLine}</p>
          <a className="gold-button" href="#mantra">Open Invitation <span>↓</span></a>
          <p className="scroll-hint">SCROLL TO EXPLORE</p>
        </div>
      </Section>

      <Section id="mantra" className="mantra section-card">
        <div className="section-kicker">A BLESSING FOR THE BEGINNING</div>
        <div className="ganesha">ॐ</div>
        <div className="ornament">❧ ✧ ❧</div>
        <h2>श्री गणेशाय नमः</h2>
        <p className="shlok">{wedding.mantra.split("\\n").map(line => <span key={line}>{line}<br/></span>)}</p>
        <p className="muted">With the blessings of Lord Ganesha</p>
        <div className="ornament">❧ ✧ ❧</div>
      </Section>

      <Section id="invitation" className="invitation">
        <div className="section-kicker">WITH JOY IN OUR HEARTS</div>
        <h2>You are warmly invited</h2>
        <p className="invitation-copy">{wedding.familyLine}</p>
        <div className="name-lockup"><span>{wedding.groom}</span><b>&</b><span>{wedding.bride}</span></div>
        <p className="muted">request the pleasure of your company<br/>as they begin their journey together</p>
        <div className="date-ribbon">{wedding.date}</div>
      </Section>

      <Section id="date" className="date-section section-card">
        <div className="section-kicker">THE DAY WE BECOME FOREVER</div>
        <h2>Save the Date</h2>
        <p className="date-large">{wedding.date}</p>
        <div className="countdown">
          {Object.entries(countdown).map(([unit, value]) => <div className="count-cell" key={unit}><strong>{String(value).padStart(2, "0")}</strong><span>{unit}</span></div>)}
        </div>
        <a className="outline-button" href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(wedding.groom+" & "+wedding.bride+" Wedding")}&dates=20270314T133000Z/20270314T173000Z&details=${encodeURIComponent("We look forward to celebrating with you!")}&location=${encodeURIComponent(wedding.venue+", "+wedding.address)}`} target="_blank" rel="noreferrer"><CalendarDays size={16}/> Add to calendar</a>
      </Section>

      <Section id="celebrations" className="celebrations">
        <div className="section-kicker">JOIN US FOR THE FESTIVITIES</div>
        <h2>Wedding Celebrations</h2>
        <p className="muted">Every moment is more beautiful with you.</p>
        <div className="event-grid">
          {events.map((event, i) => <motion.article className="event-card" key={event.name} whileHover={{ y: -7 }} transition={{ duration: .25 }}>
            <div className="event-art"><span>{event.icon}</span><small>0{i+1}</small></div>
            <p className="event-hindi">{event.hindi}</p><h3>{event.name}</h3>
            <p className="event-note">{event.note}</p><div className="event-meta">{event.date}<br/><b>{event.time}</b></div>
          </motion.article>)}
        </div>
      </Section>

      <Section id="venue" className="venue section-card">
        <div className="section-kicker">WHERE WE CELEBRATE</div>
        <h2>The Venue</h2>
        <div className="venue-art"><div className="palace-sun"></div><div className="palace">♜</div><div className="palace-caption">A PLACE FOR OUR PROMISE</div></div>
        <h3>{wedding.venue}</h3>
        <p className="muted">{wedding.address}</p>
        <a className="gold-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.venue+" "+wedding.address)}`} target="_blank" rel="noreferrer"><MapPin size={16}/> Get Directions ↗</a>
      </Section>

      <Section id="rsvp" className="rsvp">
        <div className="section-kicker">KINDLY REPLY</div>
        <h2>Will you join us?</h2>
        <p className="muted">Your presence will make our day even more special.</p>
        {submitted ? <div className="success"><Heart size={30}/><h3>Thank you, {guestName}!</h3><p>Your response has been saved on this device.</p><button className="outline-button" onClick={() => setSubmitted(false)}>Edit response</button></div> :
          <form className="rsvp-form" onSubmit={submitRSVP}>
            <label>Your name<input required value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Enter your full name"/></label>
            <label>Number of guests<select value={guestCount} onChange={e => setGuestCount(e.target.value)}>{["1","2","3","4","5","6"].map(n => <option key={n}>{n}</option>)}</select></label>
            <fieldset><legend>Which celebrations will you attend?</legend><div className="check-grid">{events.map(event => <label key={event.name} className="check"><input type="checkbox" checked={attending.includes(event.name)} onChange={() => toggleEvent(event.name)}/>{event.name}</label>)}</div></fieldset>
            <label>A little message (optional)<textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your wishes for the couple..."/></label>
            <button className="gold-button submit" type="submit">Send RSVP <Heart size={16}/></button>
          </form>}
      </Section>

      <Section id="thanks" className="thanks">
        <div className="thanks-emblem">शु <span>♡</span> नी</div>
        <div className="ornament">❧ ✧ ❧</div>
        <p>Thank you for being a part of our happiness.</p>
        <h2>{wedding.groom} <em>&</em> {wedding.bride}</h2>
        <p className="muted">With love, and looking forward to celebrating with you.</p>
        <a className="outline-button" href="#opening">↗ Back to beginning</a>
      </Section>
      <footer>MADE WITH <Heart size={12} fill="currentColor"/> FOR A BEAUTIFUL BEGINNING</footer>
    </main>
  );
}

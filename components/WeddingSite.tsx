"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { CalendarDays, MapPin, Music2, Music, VolumeX, Heart, ArrowUp, ChevronLeft, ChevronRight, X, Send, Sparkles, Flower2, Menu } from "lucide-react";
import Opening from "@/components/Opening";
import SceneTitle from "@/components/SceneTitle";
import { wedding } from "@/config/wedding";
import { submitRSVP } from "@/lib/rsvp";

const petals = Array.from({ length: 18 }, (_, i) => ({ left: `${(i * 37) % 100}%`, delay: `${(i % 7) * -1.7}s`, duration: `${9 + (i % 6) * 2}s`, size: `${10 + (i % 4) * 4}px` }));

export default function WeddingSite() {
  const [started, setStarted] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [rsvpState, setRsvpState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [rsvpMode, setRsvpMode] = useState("");
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [form, setForm] = useState({ name: "", attending: "yes" as "yes" | "no", guests: 1, events: [] as string[], message: "" });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(wedding.dateISO).getTime() - Date.now());
      setCountdown({ days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 });
    };
    update(); const timer = window.setInterval(update, 1000); return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const audio = document.getElementById("wedding-audio") as HTMLAudioElement | null;
    if (!audio) return;
    if (musicOn) audio.play().catch(() => setMusicOn(false)); else audio.pause();
  }, [musicOn, started]);

  const gallery = useMemo(() => wedding.gallery, []);
  const toggleEvent = (event: string) => setForm(f => ({ ...f, events: f.events.includes(event) ? f.events.filter(x => x !== event) : [...f.events, event] }));
  const sendRSVP = async (e: React.FormEvent) => {
    e.preventDefault(); setRsvpState("sending");
    try { const result = await submitRSVP(form); setRsvpMode(result.mode); setRsvpState("sent"); }
    catch { setRsvpState("error"); }
  };
  const share = async () => {
    const text = `You're invited to celebrate the wedding of ${wedding.groom} & ${wedding.bride} on ${wedding.dateLabel}.`;
    if (navigator.share) await navigator.share({ title: "Wedding Invitation", text, url: location.href });
    else { await navigator.clipboard.writeText(`${text} ${location.href}`); alert("Invitation link copied!"); }
  };

  if (!started) return <Opening onOpen={() => setStarted(true)} />;

  return <main className="wedding-site">
    <audio id="wedding-audio" src={wedding.musicPath} loop preload="none" />
    <div className="petal-layer" aria-hidden="true">{petals.map((p, i) => <span key={i} style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration, fontSize: p.size }}>✿</span>)}</div>
    <header className="site-header">
      <a href="#home" className="brand-mark">S <i>&</i> N</a>
      <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu size={20}/></button>
      <nav className={mobileMenu ? "nav-open" : ""}>
        {["Our Story","Celebrations","Gallery","Venue","RSVP"].map((n,i)=><a key={n} href={["#story","#events","#gallery","#venue","#rsvp"][i]} onClick={()=>setMobileMenu(false)}>{n}</a>)}
      </nav>
      <button className="music-button" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music">{musicOn ? <Music size={16}/> : <VolumeX size={16}/>}<span>{musicOn ? "Music on" : "Music off"}</span></button>
    </header>

    <section id="home" className="hero-section">
      <div className="hero-frame">
        <div className="hero-topline">✧ TWO HEARTS · ONE JOURNEY · FOREVER ✧</div>
        <div className="hero-flower flower-a">❀</div><div className="hero-flower flower-b">✿</div>
        <div className="hero-art"><div className="sun-disc"/><div className="palace-line">♜　♜　♜</div><div className="couple-silhouette"><span>♡</span></div></div>
        <p className="script-note">Together with our families</p>
        <h1>{wedding.groom} <em>&</em> {wedding.bride}</h1>
        <p className="hero-subtitle">REQUEST THE HONOUR OF YOUR PRESENCE</p>
        <div className="hero-date"><span>{wedding.dateLabel}</span><i>✦</i><span>{wedding.city}</span></div>
        <a href="#story" className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></a>
      </div>
    </section>

    <section id="story" className="section invitation-section">
      <SceneTitle eyebrow="WITH THE BLESSINGS OF OUR FAMILIES" title="A Promise of Forever" subtitle="Two families, two hearts, one beautiful beginning."/>
      <div className="ganesha-seal">ॐ<br/><span>श्री गणेशाय नमः</span><b>❀</b></div>
      <div className="invitation-card">
        <span className="card-corner">❧</span><span className="card-corner right">❧</span>
        <p className="eyebrow">THE HONOUR OF YOUR PRESENCE IS REQUESTED</p>
        <p className="invitation-copy">{wedding.invitation}</p>
        <div className="family-names"><span>{wedding.familyBride}</span><i>with</i><span>{wedding.familyGroom}</span></div>
        <div className="names-script">{wedding.groom} <i>&</i> {wedding.bride}</div>
        <p className="date-small">{wedding.dateLabel}</p>
      </div>
    </section>

    <section className="section countdown-section">
      <SceneTitle eyebrow="MARK YOUR CALENDAR" title="The Day We Become Forever" subtitle="A beautiful new chapter is almost here."/>
      <div className="countdown-grid">{Object.entries(countdown).map(([label,value])=><div className="count-box" key={label}><strong>{String(value).padStart(2,"0")}</strong><span>{label}</span></div>)}</div>
      <a className="outline-button" href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(wedding.groom+" & "+wedding.bride+" Wedding")}&dates=${wedding.dateISO.replace(/[-:]/g,"").replace(".000","")}/${wedding.dateISO.replace(/[-:]/g,"").replace(".000","")}`} target="_blank" rel="noreferrer"><CalendarDays size={16}/> Save the date</a>
    </section>

    <section id="events" className="section events-section">
      <SceneTitle eyebrow="THE CELEBRATIONS" title="Moments to Cherish" subtitle="Join us for the festivities, laughter and memories."/>
      <div className="event-grid">{wedding.events.map((event,i)=><article className="event-card" key={event.name}><div className="event-art"><span>{event.symbol}</span><small>THE CELEBRATION</small></div><div className="event-content"><span className="event-number">0{i+1} / CELEBRATION</span><h3>{event.name}</h3><p>{event.description}</p><div className="event-meta"><span><CalendarDays size={14}/>{event.date}</span><span><MapPin size={14}/>{event.venue}</span></div><b>{event.time}</b></div></article>)}</div>
    </section>

    <section className="section dress-section">
      <SceneTitle eyebrow="A NOTE ON ATTIRE" title="Dress with Joy" subtitle="A little inspiration for our beautiful celebrations."/>
      <div className="dress-grid">{[{n:"Mehendi",c:"Sage · Floral",s:"✿"},{n:"Haldi",c:"Sunshine · Yellow",s:"☼"},{n:"Sangeet",c:"Festive · Glamorous",s:"✧"},{n:"Wedding",c:"Traditional · Royal",s:"❀"}].map(x=><div className="dress-card" key={x.n}><span>{x.s}</span><h3>{x.n}</h3><p>{x.c}</p></div>)}</div>
    </section>

    <section id="gallery" className="section gallery-section">
      <SceneTitle eyebrow="LITTLE MOMENTS, BIG MEMORIES" title="Our Gallery" subtitle="A few frames from our story. More memories coming soon."/>
      <div className="gallery-grid">{gallery.map((item,i)=><button className={`gallery-item gallery-${i+1}`} key={item.src} onClick={()=>setGalleryIndex(i)}><Image src={item.src} alt={item.caption} fill sizes="(max-width: 700px) 45vw, 25vw"/><span>{item.caption}</span></button>)}</div>
    </section>

    <section id="venue" className="section venue-section">
      <SceneTitle eyebrow="WHERE THE MAGIC HAPPENS" title="Find Your Way to Us" subtitle="It would mean the world to have you by our side."/>
      <div className="venue-card"><div className="venue-art"><span>⌖</span><p>A PLACE FOR<br/>OUR FOREVER</p></div><div className="venue-info"><span className="eyebrow">THE WEDDING VENUE</span><h3>{wedding.venue}</h3><p>{wedding.address}</p><p>{wedding.city}</p><a className="outline-button" href={wedding.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16}/> Get directions</a></div></div>
    </section>

    <section id="rsvp" className="section rsvp-section">
      <SceneTitle eyebrow="KINDLY REPLY" title="Will You Join Us?" subtitle="Your presence is the most beautiful gift."/>
      {rsvpState === "sent" ? <div className="success-card"><Heart size={30}/><h3>Thank you, {form.name}!</h3><p>Your response has been {rsvpMode === "firebase" ? "saved" : "recorded in this browser's demo mode"}. We can't wait to celebrate with you.</p></div> :
      <form className="rsvp-form" onSubmit={sendRSVP}>
        <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label>
        <fieldset><legend>Will you be joining us?</legend><label className="radio-label"><input type="radio" checked={form.attending==="yes"} onChange={()=>setForm({...form,attending:"yes"})}/> Joyfully accepts</label><label className="radio-label"><input type="radio" checked={form.attending==="no"} onChange={()=>setForm({...form,attending:"no"})}/> Regretfully declines</label></fieldset>
        {form.attending==="yes" && <><label>Number of guests<select value={form.guests} onChange={e=>setForm({...form,guests:Number(e.target.value)})}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n}</option>)}</select></label><fieldset><legend>Which celebrations will you attend?</legend>{wedding.events.map(event=><label className="check-label" key={event.name}><input type="checkbox" checked={form.events.includes(event.name)} onChange={()=>toggleEvent(event.name)}/>{event.name}</label>)}</fieldset></>}
        <label>A little message for us<textarea rows={3} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Send your love and blessings..."/></label>
        {rsvpState==="error" && <p className="error-message">We couldn't submit your response. Please try again.</p>}
        <button className="solid-button" disabled={rsvpState==="sending"} type="submit">{rsvpState==="sending" ? "Sending..." : "Send my RSVP"} <Send size={15}/></button>
        <p className="form-note">Your details are used only for this wedding invitation.</p>
      </form>}
    </section>

    <footer className="finale-section">
      <div className="finale-peacocks">❧ <span>♡</span> ❧</div>
      <p className="eyebrow">WITH LOVE AND BLESSINGS</p>
      <h2>{wedding.groom} <i>&</i> {wedding.bride}</h2>
      <p className="forever-line">Save us a dance in our forever.</p>
      <button className="solid-button" onClick={share}>Share this invitation <Heart size={15}/></button>
      <p className="footer-date">{wedding.dateLabel} · {wedding.city}</p>
      <button className="back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={16}/> Back to top</button>
    </footer>

    {galleryIndex !== null && <div className="lightbox" role="dialog" aria-modal="true"><button className="lightbox-close" onClick={()=>setGalleryIndex(null)}><X/></button><button onClick={()=>setGalleryIndex((galleryIndex+gallery.length-1)%gallery.length)}><ChevronLeft/></button><div className="lightbox-image"><Image src={gallery[galleryIndex].src} alt={gallery[galleryIndex].caption} fill sizes="90vw"/></div><button onClick={()=>setGalleryIndex((galleryIndex+1)%gallery.length)}><ChevronRight/></button><p>{gallery[galleryIndex].caption}</p></div>}
    <button className="floating-music" onClick={()=>setMusicOn(!musicOn)} aria-label="Toggle wedding music">{musicOn?<Music2/>:<VolumeX/>}</button>
  </main>;
}

 "use client";

import { useEffect, useState } from "react";

const weddingDate = new Date("2027-01-03T00:00:00+05:30");  
const venue = "Taj Rayed Mahal, Ammapet, Thanjavur - 614401";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venue);

type Countdown = { days: number; hours: number; minutes: number; seconds: number };

function getCountdown(): Countdown {
  const diff = Math.max(0, weddingDate.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export default function Home() {
  const [countdown, setCountdown] = useState<Countdown>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setCountdown(getCountdown());
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <div className="petal petal-one">✿</div><div className="petal petal-two">✿</div>
      <div className="petal petal-three">✿</div><div className="petal petal-four">✿</div>
      <header className="hero" id="home">
        <div className="top-flourish">❧</div>
        <p className="eyebrow">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
        <p className="intro">Together with our families</p>
        <p className="invite-line">request the pleasure of your company<br />as we celebrate our Nikah</p>
        <div className="names">
          <h1>Basheer Ahamed</h1>
          <span className="ampersand">&amp;</span>
          <h1>Sumaiya Banu</h1>
        </div>
        <div className="ornament"><span />✧<span /></div>
        <p className="date-line">SUNDAY <i>·</i> 03 JANUARY 2027</p>
        <p className="hero-note">A day of love, duas and new beginnings</p>
        <a className="scroll-link" href="#details" aria-label="Scroll to invitation details">↓</a>
      </header>

      <section className="countdown-section">
        <p className="eyebrow">THE CELEBRATION BEGINS IN</p>
        <div className="countdown">
          {Object.entries(countdown).map(([unit, value]) => (
            <div className="time-unit" key={unit}><strong>{String(value).padStart(2, "0")}</strong><span>{unit}</span></div>
          ))}
        </div>
      </section>

      <section className="message-section" id="details">
        <div className="section-flower">❀</div>
        <p className="eyebrow">WITH JOY IN OUR HEARTS</p>
        <h2>A beautiful beginning</h2>
        <p className="body-copy">With the blessings of Allah and the love of our families, we warmly invite you to join us as we begin this beautiful new chapter together.</p>
        <div className="date-card">
          <div><span className="small-label">THE DAY</span><strong>03</strong><span>JANUARY</span><span className="year">2027</span></div>
          <div className="date-divider" />
          <div><span className="small-label">THE OCCASION</span><strong className="nikah">Nikah</strong><span>WITH LOVE &amp; DUAS</span></div>
        </div>
      </section>

      <section className="venue-section">
        <p className="eyebrow">WHERE WE MEET</p>
        <h2>Join us for the celebration</h2>
        <div className="venue-card">
          <div className="venue-icon">⌖</div>
          <h3>Taj Rayed Mahal</h3>
          <p>Ammapet, Thanjavur<br />Tamil Nadu – 614401</p>
          <a className="outline-button" href={mapUrl} target="_blank" rel="noreferrer">VIEW ON GOOGLE MAPS ↗</a>
        </div>
        <p className="venue-note">We look forward to celebrating this special day with you.</p>
      </section>

      <footer>
        <div className="footer-flower">❀</div>
        <p className="eyebrow">WITH LOVE AND REGARDS</p>
        <p className="footer-line">The Families of</p>
        <p className="footer-names">Basheer Ahamed &amp; Sumaiya Banu</p>
        <p className="footer-dua">May Allah bless this union with love, mercy and happiness.</p>
        <span className="footer-date">03 · 01 · 2027</span>
      </footer>
    </main>
  );
}

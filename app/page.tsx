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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [attendance, setAttendance] = useState("yes");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setCountdown(getCountdown());
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  async function submitRsvp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, attendance, guests: attendance === "yes" ? Number(guests) : 0, message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to submit your RSVP.");
      setStatus("Thank you! Your response has been received.");
      setName(""); setPhone(""); setMessage(""); setGuests("1"); setAttendance("yes");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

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

      <section className="rsvp-section" id="rsvp">
        <p className="eyebrow">KINDLY REPLY</p>
        <h2>Will you join us?</h2>
        <p className="body-copy">Your presence would mean the world to us. Please let us know if you can make it.</p>
        <form className="rsvp-form" onSubmit={submitRsvp}>
          <label>Your name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" maxLength={100} /></label>
          <label>Phone number <span className="optional">(optional)</span><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="For any event updates" maxLength={30} /></label>
          <fieldset>
            <legend>Will you be attending?</legend>
            <label className="radio-option"><input type="radio" name="attendance" value="yes" checked={attendance === "yes"} onChange={() => setAttendance("yes")} /> Joyfully accept</label>
            <label className="radio-option"><input type="radio" name="attendance" value="no" checked={attendance === "no"} onChange={() => setAttendance("no")} /> Regretfully decline</label>
          </fieldset>
          {attendance === "yes" && <label>Number of guests<select value={guests} onChange={e => setGuests(e.target.value)}>{[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}</select></label>}
          <label>A message for the couple <span className="optional">(optional)</span><textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Share your wishes..." rows={3} maxLength={500} /></label>
          <button type="submit" disabled={submitting}>{submitting ? "SENDING..." : "SEND RSVP"}</button>
          {status && <p className="form-status" role="status">{status}</p>}
        </form>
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

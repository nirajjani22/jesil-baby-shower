"use client";

import { useEffect, useState } from "react";

type RSVPState = "idle" | "sending" | "success" | "error";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState("2");
  const [status, setStatus] = useState<RSVPState>("idle");
  const [error, setError] = useState("");
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date("2027-02-14T00:00:00-08:00").getTime();
    const update = () => setDaysLeft(Math.max(0, Math.ceil((target - Date.now()) / 86400000)));
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  async function submitRSVP(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      attendance,
      guests: attendance === "yes" ? Number(guestCount) : 0,
      message: String(form.get("message") || "")
    };
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your RSVP. Please try again.");
      setStatus("success");
      (event.currentTarget as HTMLFormElement).reset();
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      {!opened && (
        <section className={`curtain-screen ${opening ? "opening" : ""}`} aria-label="Invitation opening">
          <div className="arch-frame">
            <div className="arch-top"><span>✦</span><span>❋</span><span>✦</span></div>
            <div className="curtain-stage">
              <div className="curtain curtain-left"><div className="curtain-pattern">❋　✦　❋<br/>✦　❋　✦<br/>❋　✦　❋</div></div>
              <div className="curtain curtain-right"><div className="curtain-pattern">❋　✦　❋<br/>✦　❋　✦<br/>❋　✦　❋</div></div>
              <div className="door-message">
                <div className="mini-lotus">❀</div>
                <p className="eyebrow">A little miracle is on its way</p>
                <h1>A Little<br/><em>Blessing</em></h1>
                <p className="tap-hint">TAP TO OPEN YOUR INVITATION</p>
                <button className="open-button" onClick={() => { setOpening(true); window.setTimeout(() => setOpened(true), 1750); }} disabled={opening} aria-label="Open the invitation">Open Invitation <span>↗</span></button>
              </div>
            </div>
            <div className="arch-base"><span>❧</span> WITH LOVE, NIRAJ & JESIL <span>❧</span></div>
          </div>
          <p className="outside-note">A celebration of love, joy & new beginnings</p>
        </section>
      )}

      <div className={`invitation ${opened ? "is-open" : "is-hidden"}`}>
        <header className="topbar">
          <div className="brand-mark">❀ <span>A LITTLE BLESSING</span></div>
          <button className="music-toggle" onClick={async () => {
              const audio = document.getElementById("invite-music") as HTMLAudioElement | null;
              if (!audio) return;
              if (musicOn) { audio.pause(); setMusicOn(false); }
              else {
                try { await audio.play(); setMusicOn(true); }
                catch { alert("Add your licensed instrumental track as public/indian-instrumental.mp3 to enable music."); }
              }
            }} aria-pressed={musicOn}>
            <span className={`music-dot ${musicOn ? "playing" : ""}`} /> Music {musicOn ? "On" : "Off"}
          </button>
        </header>

        <section className="hero section-shell">
          <div className="corner corner-tl">❋</div><div className="corner corner-tr">❋</div>
          <div className="hero-ornament">✦　❀　✦</div>
          <p className="eyebrow">WITH HEARTS FULL OF HAPPINESS</p>
          <h1>A Little <em>Blessing</em></h1>
          <div className="gold-rule"><span>❧</span></div>
          <h2>A Celebration of Love,<br/>Joy & New Beginnings</h2>
          <p className="intro">We invite you to join us as we celebrate the beautiful journey of motherhood and the little miracle soon joining our family.</p>
          <div className="flower-seal">❀</div>
          <p className="eyebrow">PLEASE JOIN US FOR</p>
          <h3>Jesil’s Baby Shower</h3>
          <div className="date-card">
            <span className="date-small">SUNDAY</span>
            <strong>14</strong>
            <span className="date-month">FEBRUARY · 2027</span>
          </div>
          <p className="venue">Venue details coming soon</p>
          <button className="primary-button" onClick={() => document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" })}>Kindly RSVP <span>↓</span></button>
          <p className="host-line">WITH LOVE, NIRAJ & JESIL</p>
          <div className="corner corner-bl">❋</div><div className="corner corner-br">❋</div>
        </section>

        <section className="countdown">
          <p className="eyebrow">COUNTING DOWN TO OUR SPECIAL DAY</p>
          <div className="count-number">{daysLeft === null ? "—" : daysLeft}</div>
          <div className="count-label">DAYS TO GO</div>
        </section>

        <section className="blessing section-shell">
          <div className="lotus-line">❀　❀　❀</div>
          <h2>Your presence<br/><em>is our present.</em></h2>
          <p>Come bless the mommy-to-be and shower our little one with love, laughter and blessings.</p>
          <div className="blessing-signoff">We can’t wait to celebrate with you.</div>
        </section>

        <section id="rsvp" className="rsvp-section">
          <div className="rsvp-card">
            <p className="eyebrow">KINDLY REPLY</p>
            <h2>Will you <em>join us?</em></h2>
            <p className="form-intro">Please let us know if you can make it. Your response will be sent directly to our family.</p>
            {status === "success" ? (
              <div className="success-message" role="status">
                <div className="success-icon">✓</div>
                <h3>Thank you!</h3>
                <p>Thank you for sharing in our happiness! Your response has been received. We can’t wait to celebrate this special occasion with you.</p>
                <button className="text-button" onClick={() => setStatus("idle")}>Submit another response</button>
              </div>
            ) : (
              <form onSubmit={submitRSVP}>
                <label>YOUR NAME<input name="name" autoComplete="name" required placeholder="Full name"/></label>
                <label>EMAIL ADDRESS<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
                <fieldset>
                  <legend>WILL YOU ATTEND?</legend>
                  <div className="choice-row">
                    <button type="button" className={`choice ${attendance === "yes" ? "selected" : ""}`} onClick={() => setAttendance("yes")}>Joyfully accept</button>
                    <button type="button" className={`choice ${attendance === "no" ? "selected" : ""}`} onClick={() => setAttendance("no")}>Regretfully decline</button>
                  </div>
                </fieldset>
                {attendance === "yes" && <label>NUMBER OF GUESTS
                  <select value={guestCount} onChange={e => setGuestCount(e.target.value)}>
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                  </select>
                </label>}
                <label>A MESSAGE OR BLESSING FOR THE BABY <span className="optional">(OPTIONAL)</span>
                  <textarea name="message" rows={3} placeholder="Share a little love..."/>
                </label>
                {status === "error" && <p className="error-message" role="alert">{error}</p>}
                <button className="primary-button submit-button" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Send my RSVP"} <span>✦</span>
                </button>
                <p className="privacy-note">Your details will only be used to manage this celebration.</p>
              </form>
            )}
          </div>
        </section>

        <footer>
          <div className="footer-flower">❀</div>
          <p>A LITTLE BLESSING</p>
          <span>MADE WITH LOVE BY NIRAJ & JESIL</span>
        </footer>
      </div>

      {/* Add a licensed instrumental MP3 at public/indian-instrumental.mp3 and uncomment the audio element to enable music playback. */}
      {/*
      <audio id="invite-music" src="/indian-instrumental.mp3" loop />
      */}
    </main>
  );
}

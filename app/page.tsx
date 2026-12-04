'use client';

import { useState } from 'react';

const TO_EMAIL = 'info@nithyaforthecity.com';
const SUBJECT = "Please keep your campaign promises to LA's film workers";

const PROMISES = [
  {
    title: (
      <>
        Appoint a Film Liaison by <span className="circled">Dec&nbsp;13th</span>
      </>
    ),
    note: 'A named person, in place, on the timeline she committed to.',
  },
  {
    title: (
      <>
        Give that liaison <mark>Deputy Mayor authority</mark>
      </>
    ),
    note: 'Real power to get things done across City departments, not an advisory title.',
  },
  {
    title: (
      <>
        A <mark>clear department funding strategy</mark>
      </>
    ),
    note: 'A plan with money behind it, so the office can actually do the work.',
  },
  {
    title: (
      <>
        Back <mark>every level of production</mark>
      </>
    ),
    note: 'From emerging artists, new formats and micro-budgets to commercials, indies and major studio films.',
  },
];

const DEFAULT_LETTER = `Dear Mayor-Elect Raman,

Congratulations on your election. I'm writing as someone who wants film and television production, and the jobs that come with it, to stay in Los Angeles.

During your campaign, you made four promises to LA's production community. I'm asking you to keep them:

1. Appoint a Film Liaison by December 13th.
2. Give that Film Liaison Deputy Mayor authority.
3. Put a clear department funding strategy behind it.
4. Support every level of production: small to large budgets, emerging artists to new content formats, commercials to indie to big studio films.

When production leaves Los Angeles, it isn't only crews who feel it. Rental houses, caterers, post houses, drivers and the small businesses around every set feel it too. Keeping these promises would show the people who make this city's signature industry that City Hall is on their side.

If you need suggestions for the role, the production community has them, and we're ready to help.

Thank you,`;

export default function Page() {
  const [name, setName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [letter, setLetter] = useState(DEFAULT_LETTER);
  const [status, setStatus] = useState<'' | 'opened' | 'copied' | 'shared' | 'linkCopied'>('');
  const [error, setError] = useState('');

  const signature = [name.trim() || '[Your name]', neighborhood.trim()].filter(Boolean).join('\n');
  const fullLetter = `${letter.trim()}\n${signature}`;

  function handleSend() {
    if (!name.trim()) {
      setError('Add your name so the letter is signed.');
      return;
    }
    setError('');
    const href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(fullLetter)}`;
    window.location.href = href;
    setStatus('opened');
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullLetter);
      setStatus('copied');
    } catch {
      setError('Could not copy. Select the letter text and copy it by hand.');
    }
  }

  async function handleShare() {
    const url = window.location.href;
    const text = 'Ask Mayor-Elect Nithya Raman to keep her four promises to LA film workers.';
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Dear Nithya', text, url });
        setStatus('shared');
      } else {
        await navigator.clipboard.writeText(url);
        setStatus('linkCopied');
      }
    } catch {
      /* share sheet closed */
    }
  }

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <header className="hero">
        <div className="wrap heroInner">
          <img src="/STAYinLA_LogoBlue.png" alt="Stay in LA" className="heroLogo" />

          <p className="eyebrow">An open letter to</p>
          <h1 className="heroTitle">
            Mayor-Elect
            <br />
            <span>Nithya Raman</span>
          </h1>

          <div className="heroBanner">
            <p>Keep your campaign promises to LA&apos;s film workers.</p>
          </div>

          <a href="#write" className="btn btnYellow heroCta">
            Write to her now
          </a>
        </div>
      </header>

      {/* ---------- WHY ---------- */}
      <section className="why">
        <div className="wrap narrow">
          <h2 className="sectionTitle">Why this matters</h2>
          <p className="lede">
            Film and TV production has been leaving Los Angeles, and the people who make it here
            are paying for it. Crews are waiting longer between jobs, and the rental houses, caterers,
            post houses and small businesses that live off filming are feeling it too.
          </p>
          <p>
            During her campaign, Nithya Raman made four specific promises to LA&apos;s production
            community. She&apos;s about to take office, and the first deadline is days away. A flood
            of emails now is the clearest way to show her people are paying attention.
          </p>
        </div>
      </section>

      {/* ---------- PROMISES ---------- */}
      <section className="promises">
        <div className="wrap">
          <div className="promisesHead">
            <h2 className="sectionTitle">The four promises</h2>
            <span className="scribble" aria-hidden="true">
              jobs, jobs, jobs
            </span>
          </div>

          <ol className="promiseList">
            {PROMISES.map((p, i) => (
              <li key={i} className="promise">
                <span className="promiseNum">{i + 1}</span>
                <div>
                  <h3 className="promiseTitle">{p.title}</h3>
                  <p className="promiseNote">{p.note}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="aside">
            And if the new administration needs suggestions for the role? <strong>We have them.</strong>
          </p>
        </div>
      </section>

      {/* ---------- LETTER ---------- */}
      <section id="write" className="write">
        <div className="wrap writeGrid">
          <div className="writeIntro">
            <h2 className="sectionTitle light">Send the letter</h2>
            <p>
              Add your name, make the letter your own if you like, and hit send. It opens in your
              email app, addressed to Nithya and her team.
            </p>
            <ol className="steps">
              <li>Fill in your name</li>
              <li>Edit or add your own points</li>
              <li>Send, then pass it on</li>
            </ol>
          </div>

          <div className="paper">
            <div className="row">
              <label>
                <span className="label">Your name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First and last name"
                  autoComplete="name"
                />
              </label>
              <label>
                <span className="label">
                  Neighborhood <em>(optional)</em>
                </span>
                <input
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="e.g. Echo Park"
                />
              </label>
            </div>

            <div className="meta">
              <div>
                <span className="metaKey">To</span> {TO_EMAIL}
              </div>
              <div>
                <span className="metaKey">Subject</span> {SUBJECT}
              </div>
            </div>

            <label className="letterLabel">
              <span className="label">Your letter</span>
              <textarea value={letter} onChange={(e) => setLetter(e.target.value)} rows={18} />
            </label>
            <div className="signature">
              {signature.split('\n').map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>

            {error ? <p className="error">{error}</p> : null}

            <div className="actions">
              <button type="button" className="btn btnBlue" onClick={handleSend}>
                Open in my email
              </button>
              <button type="button" className="btn btnGhost" onClick={handleCopy}>
                {status === 'copied' ? 'Copied!' : 'Copy letter'}
              </button>
            </div>
            <p className="fine">
              Email app didn&apos;t open? Copy the letter and send it to{' '}
              <a href={`mailto:${TO_EMAIL}`}>{TO_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- PASS IT ON ---------- */}
      <section className="pass">
        <div className="wrap narrow center">
          <h2 className="sectionTitle">
            {status === 'opened' ? 'Sent? Now pass it on.' : 'Pass it on'}
          </h2>
          <p>
            One email is a note. Hundreds are a message. Send this page to everyone you&apos;ve
            worked with on a set.
          </p>
          <button type="button" className="btn btnYellow" onClick={handleShare}>
            {status === 'linkCopied' ? 'Link copied!' : 'Share this page'}
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footerInner">
          <img src="/STAYinLA_LogoBlue.png" alt="Stay in LA" className="footerLogo" />
          <span>A Stay in LA campaign</span>
        </div>
      </footer>
    </main>
  );
}

'use client';

import { useState } from 'react';

const MAIN_SITE = 'https://stayinla.org';
const TO_EMAIL = 'info@nithyaforthecity.com';
const SUBJECT = "Please keep your campaign promises to LA's film workers";

const PROMISES = [
  <>
    Appoint a Film Liaison by <span className="circled">Dec&nbsp;13th</span>
  </>,
  <>
    Give that liaison <mark>Deputy Mayor authority</mark>
  </>,
  <>
    A <mark>clear department funding strategy</mark>
  </>,
  <>
    Back <mark>every level of production</mark>, from micro-budgets to major studio films
  </>,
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
  const [status, setStatus] = useState<'' | 'opened' | 'copied' | 'linkCopied'>('');
  const [error, setError] = useState('');

  const signature = [name.trim() || '[Your name]', neighborhood.trim()].filter(Boolean).join('\n');
  const fullLetter = `${letter.trim()}\n${signature}`;

  function handleSend() {
    if (!name.trim()) {
      setError('Add your name so the letter is signed.');
      return;
    }
    setError('');
    window.location.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(fullLetter)}`;
    setStatus('opened');
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullLetter);
      setStatus('copied');
      setError('');
    } catch {
      setError('Could not copy. Select the letter text and copy it by hand.');
    }
  }

  async function handleShare() {
    const url = window.location.origin + window.location.pathname;
    const text = 'Ask Mayor-Elect Nithya Raman to keep her four promises to LA film workers.';
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Dear Nithya', text, url });
      } else {
        await navigator.clipboard.writeText(url);
        setStatus('linkCopied');
      }
    } catch {
      /* share sheet closed */
    }
  }

  return (
    <main className="page">
      <div className="layout">
        {/* ---------- LEFT: the situation ---------- */}
        <section className="story">
          <a href={MAIN_SITE} className="logoLink" aria-label="Stay in LA home">
            <img src="/STAYinLA_LogoBlue.png" alt="Stay in LA" className="logo" />
          </a>

          <p className="eyebrow">An open letter to</p>
          <h1 className="title">
            <span className="titleSmall">Mayor-Elect</span>
            Nithya Raman
          </h1>

          <div className="banner">Keep your promises to LA&apos;s film workers.</div>

          <p className="why">
            Production has been leaving Los Angeles, and crews, vendors and the small businesses
            around every set are feeling it. During her campaign, Nithya Raman made four promises
            to fix that. The first deadline is days away.
          </p>

          <ol className="promises">
            {PROMISES.map((p, i) => (
              <li key={i}>
                <span className="num">{i + 1}</span>
                <span className="promiseText">{p}</span>
              </li>
            ))}
          </ol>

          <a href="#write" className="btn btnYellow jump">
            Write to her now
          </a>
        </section>

        {/* ---------- RIGHT: the letter ---------- */}
        <section id="write" className="card">
          <ol className="steps">
            <li>
              <span className="stepNum">1</span>Add your name
            </li>
            <li>
              <span className="stepNum">2</span>Make it yours
            </li>
            <li>
              <span className="stepNum">3</span>Send, then pass it on
            </li>
          </ol>

          <div className="fields">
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

          <div className="letterBox">
            <div className="meta">
              <span>
                <b>To</b> {TO_EMAIL}
              </span>
              <span>
                <b>Subject</b> {SUBJECT}
              </span>
            </div>
            <textarea
              aria-label="Your letter"
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
            />
            <div className="signature">
              {signature.split('\n').map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>

          {error ? <p className="error">{error}</p> : null}

          <div className="actions">
            <button type="button" className="btn btnBlue" onClick={handleSend}>
              Open in my email
            </button>
            <button type="button" className="btn btnGhost" onClick={handleCopy}>
              {status === 'copied' ? 'Copied!' : 'Copy letter'}
            </button>
            <button type="button" className="btn btnYellow" onClick={handleShare}>
              {status === 'linkCopied' ? 'Link copied!' : 'Share this page'}
            </button>
          </div>

          <p className="fine">
            {status === 'opened'
              ? 'Sent it? Now share the page with everyone you’ve worked with on a set.'
              : 'Email app didn’t open? Copy the letter and send it to '}
            {status === 'opened' ? null : (
              <>
                <a href={`mailto:${TO_EMAIL}`}>{TO_EMAIL}</a>.
              </>
            )}
          </p>
        </section>
      </div>
    </main>
  );
}

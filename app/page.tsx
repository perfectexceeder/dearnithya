'use client';

import { useState } from 'react';

const MAIN_SITE = 'https://stayinla.org';
const TO_EMAIL = 'info@nithyaforthecity.com';
const SUBJECT = "Please keep your campaign promises to LA's film workers";

// Words set in BN Cringe Serif, cut from a screenshot of the main site's font.
// Each image is used as a mask, so CSS sets its color. Sizes are the PNGs' pixels.
const TYPE = {
  mayorElect: { src: '/type/mayor-elect.png', w: 1161, h: 270, label: 'Mayor-Elect' },
  nithyaRaman: { src: '/type/nithya-raman.png', w: 1374, h: 270, label: 'Nithya Raman' },
  banner: { src: '/type/banner.png', w: 2646, h: 174, label: "Keep your promises to LA's film workers." },
  p1: { src: '/type/p1.png', w: 1238, h: 105, label: 'Appoint a Film Liaison by Dec 13th' },
  p2: { src: '/type/p2.png', w: 1434, h: 105, label: 'Give that liaison Deputy Mayor authority' },
  p3: { src: '/type/p3.png', w: 1270, h: 105, label: 'A clear department funding strategy' },
  p4a: { src: '/type/p4a.png', w: 1099, h: 105, label: 'Back every level of production,' },
  p4b: { src: '/type/p4b.png', w: 1442, h: 105, label: 'from micro-budgets to major studio films' },
};

type TypeKey = keyof typeof TYPE;
type Mark = { left: number; width: number; kind: 'highlight' | 'circle' };

/** One line of Cringe Serif lettering. `size` is its height in em. */
function Ink({ k, size, marks = [] }: { k: TypeKey; size: number; marks?: Mark[] }) {
  const t = TYPE[k];
  return (
    <span
      className="inkWrap"
      style={{ width: `${(t.w / t.h) * size}em`, aspectRatio: `${t.w} / ${t.h}` }}
    >
      {marks.map((m, i) => (
        <span
          key={i}
          className={m.kind === 'circle' ? 'inkCircle' : 'inkHighlight'}
          style={{ left: `${m.left}%`, width: `${m.width}%` }}
          aria-hidden="true"
        />
      ))}
      <span
        className="ink"
        role="img"
        aria-label={t.label}
        style={{ WebkitMaskImage: `url(${t.src})`, maskImage: `url(${t.src})` }}
      />
    </span>
  );
}

const LINE = 1.62;

const PROMISES = [
  <Ink key="1" k="p1" size={LINE} marks={[{ kind: 'circle', left: 76.1, width: 22.9 }]} />,
  <Ink key="2" k="p2" size={LINE} marks={[{ kind: 'highlight', left: 42.1, width: 57.1 }]} />,
  <Ink key="3" k="p3" size={LINE} marks={[{ kind: 'highlight', left: 7.5, width: 91.5 }]} />,
  <span key="4" className="inkStack">
    <Ink k="p4a" size={LINE} marks={[{ kind: 'highlight', left: 19, width: 78.9 }]} />
    <Ink k="p4b" size={LINE} />
  </span>,
];

const DEFAULT_LETTER = `Dear Mayor-Elect Raman,

Congratulations. You have been given the rare and special opportunity to lead Los Angeles, a city of so many industries and walks of life. Today, I'm writing to you about one of them: the film industry, and all of the jobs it's made of.

During your campaign, you promised to:

1. Appoint a Film Liaison by December 13th.
2. Give that Film Liaison Deputy Mayor authority.
3. Develop a clear department funding strategy.
4. Support all levels of production, from emerging artists and new content formats to commercials, indie films and big studio pictures.

I work in film. I have friends who work in film, family who work in film, and neighbors who work in film. We are all incredibly lucky to have had the chance to contribute to this industry, from small productions to large ones, from music videos and commercials to public television.

Production isn't just a job. It's a dream, and it's what makes LA LA.

Los Angeles needs film. We need the jobs, we need the revenue, and we have businesses that need to stay open. But film also needs LA: the talent pool, the technical skill, the infrastructure, the landscapes. LA is film's home.

Please fulfill the promises you made during your campaign, the promises that inspired so many votes for you, and so much hope, trust and confidence in you as our mayor.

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
            <span className="titleSmall">
              <Ink k="mayorElect" size={1.45} />
            </span>
            <Ink k="nithyaRaman" size={1.45} />
          </h1>

          <div className="banner">
            <Ink k="banner" size={1.45} />
          </div>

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
              Send
            </button>
            <button type="button" className="btn btnGhost" onClick={handleCopy}>
              {status === 'copied' ? 'Copied!' : 'Copy'}
            </button>
            <button type="button" className="btn btnYellow" onClick={handleShare}>
              {status === 'linkCopied' ? 'Link copied!' : 'Share'}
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

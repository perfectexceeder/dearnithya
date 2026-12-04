'use client';

import { useEffect, useMemo, useState } from 'react';

const COLORS = {
  blue: '#2f58b8',
  cream: '#f4f1ec',
};

const LOOKUP_ENDPOINT = '/api/lookup-councilmember';
const SEND_ENDPOINT = '/api/send-advocacy-email';

const MOTIONS = [
  {
    id: 1,
    code: '26-0195',
    title: 'Production Seed Fund',
    summary:
      'This motion creates a pilot public-private fund designed to help small and mid-scale productions afford to film in Los Angeles by offsetting key cost barriers such as permitting fees, public safety staffing, and access to city-owned filming locations.',
    link: 'https://www.instagram.com/reel/DWUWAm8gW4O/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 2,
    code: '26-0195-S1',
    title: 'Post-Production and VFX Retention Program',
    summary:
      'This motion directs City departments to develop a strategy to retain and expand post-production and creative infrastructure including visual effects, editing, sound mixing, animation, and finishing facilities.',
    link: 'https://www.instagram.com/reel/DWWwVQgyDLL/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 3,
    code: '26-0195-S2',
    title: 'Creator Pass Pilot Program',
    summary:
      'This motion creates a 12-month pilot providing targeted fee relief for productions with 50 or fewer on-set personnel that do not trigger public safety staffing requirements.',
    link: 'https://www.instagram.com/reel/DWZYJSVDxQQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 4,
    code: '26-0195-S3',
    title: 'FilmLA Accountability and Performance Standards',
    summary:
      'This motion directs the City to strengthen FilmLA contract standards including transparency, measurable performance metrics, digital permitting modernization, and reporting on permit timelines.',
    link: 'https://www.instagram.com/reel/DWeZESmjVBQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 5,
    code: '26-0195-S4',
    title: 'Major Production Retention Strategy',
    summary:
      'This motion directs the City to develop a retention strategy for episodic television, feature films, and commercial production including concierge permitting pathways and predictable production cost structures.',
    link: 'https://www.instagram.com/reel/DWhUqQXAXj1/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 6,
    code: '26-0195-S5',
    title: 'Vendor and Production Ecosystem Incentive Program',
    summary:
      'This motion explores incentives supporting the local production supply chain including rental houses, post-production facilities, fabrication shops, transportation providers, and other vendors that depend on filming activity.',
    link: 'https://www.instagram.com/reel/DWj8VQukpLl/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
];

const COUNCIL_DISTRICTS = [
  { district: '1', name: 'Eunisses Hernandez', email: 'councilmember.hernandez@lacity.org' },
  { district: '2', name: 'Adrin Nazarian', email: 'councilmember.nazarian@lacity.org' },
  { district: '3', name: 'Bob Blumenfield', email: 'councilmember.blumenfield@lacity.org' },
  { district: '4', name: 'Nithya Raman', email: 'councilmember.raman@lacity.org' },
  { district: '5', name: 'Katy Yaroslavsky', email: 'councilmember.yaroslavsky@lacity.org' },
  { district: '6', name: 'Imelda Padilla', email: 'councilmember.padilla@lacity.org' },
  { district: '7', name: 'Monica Rodriguez', email: 'councilmember.rodriguez@lacity.org' },
  { district: '8', name: 'Marqueece Harris-Dawson', email: 'councilmember.harris-dawson@lacity.org' },
  { district: '9', name: 'Curren D. Price, Jr.', email: 'councilmember.price@lacity.org' },
  { district: '10', name: 'Heather Hutt', email: 'councilmember.hutt@lacity.org' },
  { district: '11', name: 'Traci Park', email: 'councilmember.park@lacity.org' },
  { district: '12', name: 'John Lee', email: 'councilmember.lee@lacity.org' },
  { district: '13', name: 'Hugo Soto-Martinez', email: 'councilmember.soto-martinez@lacity.org' },
  { district: '14', name: 'Ysabel Jurado', email: 'councilmember.jurado@lacity.org' },
  { district: '15', name: 'Tim McOsker', email: 'councilmember.mcosker@lacity.org' },
];

const DEFAULT_LETTER = `Dear Councilmember [Councilmember Last Name],

I’m a Los Angeles resident living in your council district, and I am asking you to vote YES on the Keep Hollywood Home (KHH) Production Recovery 6 Package.

Film and television production remains one of the most powerful economic engines in Los Angeles. When productions leave Los Angeles, the economic impact is felt across the entire regional supply chain—from rental houses and caterers to post-production facilities and hotels. These motions are an important step in regaining and retaining production and post production jobs that have been lost, and fortifying our local production ecosystem to stay globally relevant and competitive.

Please support items 26-0195, 26-0195-S1, 26-0195-S2, 26-0195-S3, 26-0195-S4, and 26-0195-S5 when they are scheduled for a vote.

Thank you for your time.

Sincerely,
[Your name]
[Your address]`;

function getDistrictDetails(districtNumber: string) {
  return COUNCIL_DISTRICTS.find((item) => item.district === String(districtNumber)) || null;
}

function getCouncilLastName(fullName: string | undefined) {
  if (!fullName) return '[Councilmember Last Name]';
  const cleaned = fullName.replace(/,?\s*Jr\.?$/i, '').trim();
  const parts = cleaned.split(/\s+/);
  return parts[parts.length - 1] || '[Councilmember Last Name]';
}

function fillTemplate(
  template: string,
  councilmemberName: string | undefined,
  senderName: string,
  address: string
) {
  return template
    .replaceAll('[Councilmember Last Name]', getCouncilLastName(councilmemberName))
    .replaceAll('[Your name]', senderName || '[Your name]')
    .replaceAll('[Your address]', address || '[Your address]');
}

function unfillTemplate(
  filled: string,
  councilmemberName: string | undefined,
  senderName: string,
  address: string
) {
  return filled
    .replaceAll(`Councilmember ${getCouncilLastName(councilmemberName)}`, 'Councilmember [Councilmember Last Name]')
    .replaceAll(senderName || '', senderName ? '[Your name]' : '')
    .replaceAll(address || '', address ? '[Your address]' : '');
}

export default function Page() {
  const [address, setAddress] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [matchedAddress, setMatchedAddress] = useState('');
  const [lookupState, setLookupState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [lookupError, setLookupError] = useState('');
  const [senderName, setSenderName] = useState('');
  const [messageTemplate, setMessageTemplate] = useState(DEFAULT_LETTER);
  const [customMessage, setCustomMessage] = useState(DEFAULT_LETTER);
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [sendError, setSendError] = useState('');

  const chosenCouncilmember = useMemo(() => {
    if (!selectedDistrict) return null;
    return getDistrictDetails(selectedDistrict);
  }, [selectedDistrict]);

  const emailSubject = 'Please support the Keep Hollywood Home motions';

  useEffect(() => {
    setCustomMessage(fillTemplate(messageTemplate, chosenCouncilmember?.name, senderName, address));
  }, [messageTemplate, chosenCouncilmember?.name, senderName, address]);

  async function handleAddressLookup() {
    setLookupState('loading');
    setLookupError('');
    setMatchedAddress('');

    try {
      const response = await fetch(LOOKUP_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || 'Address lookup failed.');
      }

      if (!data?.district) {
        throw new Error('Address lookup did not return a district.');
      }

      setSelectedDistrict(String(data.district));
      setMatchedAddress(data.matchedAddress || address);
      setLookupState('success');
    } catch (error) {
      setLookupError(error instanceof Error ? error.message : 'Lookup failed.');
      setLookupState('error');
    }
  }

  function handleMessageChange(value: string) {
    setCustomMessage(value);
    setMessageTemplate(unfillTemplate(value, chosenCouncilmember?.name, senderName, address));
  }

  async function handleSend() {
    if (!chosenCouncilmember) {
      setSendState('error');
      setSendError('Select or find a council district first.');
      return;
    }

    if (!senderName.trim()) {
      setSendState('error');
      setSendError('Enter your name before sending.');
      return;
    }

    if (!address.trim()) {
      setSendState('error');
      setSendError('Enter your address before sending.');
      return;
    }

    setSendState('sending');
    setSendError('');

    try {
      const response = await fetch(SEND_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: chosenCouncilmember.email,
          fromName: senderName,
          fromAddress: address,
          subject: emailSubject,
          body: customMessage,
          district: chosenCouncilmember.district,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || 'Unable to send.');
      }

      if (data?.mode === 'mailto' && data?.mailto) {
        window.location.href = data.mailto;
        setSendState('success');
        return;
      }

      setSendState('success');
    } catch (error) {
      setSendState('error');
      setSendError(error instanceof Error ? error.message : 'Unable to send.');
    }
  }

  return (
    <>
      <main className="page">
        <div className="container">
          <section className="hero">
            <div className="titleLock">
  <img
    src="/STAYinLA_LogoBlue.png"
    alt="Stay in LA"
    className="siteLogo"
  />
</div>

            <div className="introWrap">
              <p className="intro">
                City Council has an upcoming vote on six motions that will impact production in the
                City of Los Angeles. These motions, which are being put forth by Councilmember
                Adrin Nazarian as part of his Keep Hollywood Home initiative, are meant to protect
                entertainment workers and keep production in LA. See below for a breakdown of all
                six motions, then enter your address and send your councilmember an email to vote
                yes.
              </p>
            </div>
          </section>

          <section className="motionsSection">
            <div className="motionsGrid">
              {MOTIONS.map((motion) => (
                <div key={motion.id} className="motionCard">
                  <div>
                    <div className="motionCode">{motion.code}</div>
                    <div className="motionTitle">{motion.title}</div>
                    <div className="motionSummary">{motion.summary}</div>
                  </div>
                  <div className="motionLinkWrap">
                    <a
                      href={motion.link}
                      target="_blank"
                      rel="noreferrer"
                      className="motionLink"
                    >
                      Learn more
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bottomGrid">
            <div className="panel panelLight">
              <div className="panelKicker">Find your councilmember</div>

              <div className="fieldGrid">
                <div>
                  <label htmlFor="address" className="label">
                    Los Angeles street address
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="1234 W Sunset Blvd"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="input inputBlue"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAddressLookup}
                  disabled={!address.trim() || lookupState === 'loading'}
                  className="button buttonBlue"
                >
                  {lookupState === 'loading' ? 'Looking up…' : 'Find district'}
                </button>

                {matchedAddress ? (
                  <div className="notice noticeBlue">
                    <div className="noticeTitle">Address matched</div>
                    <div className="noticeBody">{matchedAddress}</div>
                  </div>
                ) : null}

                {lookupError ? (
                  <div className="notice noticeBlue">
                    <div className="noticeTitle">Lookup error</div>
                    <div className="noticeBody">{lookupError}</div>
                  </div>
                ) : null}

                <div className="districtBlock">
                  <label htmlFor="district" className="label">
                    District
                  </label>
                  <select
                    id="district"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="input inputBlue"
                  >
                    <option value="">Select district</option>
                    {COUNCIL_DISTRICTS.map((item) => (
                      <option key={item.district} value={item.district}>
                        District {item.district} • {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                {chosenCouncilmember ? (
                  <div className="officeCard">
                    <div className="officeKicker">Council office</div>
                    <div className="officeName">{chosenCouncilmember.name}</div>
                    <div className="officeMeta">District {chosenCouncilmember.district}</div>
                    <div className="officeMeta officeEmail">{chosenCouncilmember.email}</div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="panel panelBlue">
              <div className="panelKicker panelKickerLight">Send your message</div>

              <div>
                <label htmlFor="name" className="label labelLight">
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="input inputCream"
                />
              </div>

              <div className="messageBlock">
                <label htmlFor="message" className="label labelLight">
                  Your message
                </label>
                <div className="messageHelp">
                  You can edit this message. Your councilmember&apos;s name and your address will
                  fill in automatically.
                </div>
                <textarea
                  id="message"
                  value={customMessage}
                  onChange={(e) => handleMessageChange(e.target.value)}
                  className="textarea"
                />
              </div>

              <div className="sendButtonWrap">
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={sendState === 'sending'}
                  className="button buttonCream"
                >
                  {sendState === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </div>

              {sendState === 'success' ? (
                <div className="notice noticeCream">
                  <div className="noticeTitle">Message sent</div>
                  <div className="noticeBody">
                    Your message was sent or opened in your email app.
                  </div>
                </div>
              ) : null}

              {sendState === 'error' ? (
                <div className="notice noticeCream">
                  <div className="noticeTitle">Send error</div>
                  <div className="noticeBody">{sendError}</div>
                </div>
              ) : null}
            </div>
          </section>
        </div>
      </main>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: ${COLORS.cream};
          color: ${COLORS.blue};
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          overflow-x: hidden;
        }

        .siteLogo {
  display: block;
  width: clamp(220px, 42vw, 520px);
  height: auto;
  margin: 0 auto;
}

        .container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 20px 16px 40px;
          box-sizing: border-box;
        }

        .hero {
          text-align: center;
          padding-top: 20px;
          padding-bottom: 4px;
          margin-bottom: 28px;
        }

        .titleLock {
          position: relative;
          display: inline-block;
          margin: 0 auto 18px;
          padding: 0 42px;
          max-width: 100%;
        }

        .titleStar {
          position: absolute;
          display: block;
          width: auto;
          height: auto;
          pointer-events: none;
        }

        .titleStarLeft {
          width: 54px;
          left: 0;
          top: 10px;
        }

        .titleStarRight {
          width: 46px;
          right: 0;
          top: 8px;
        }

        .siteTitle {
          margin: 0;
          color: ${COLORS.blue};
          font-size: clamp(2.55rem, 12.2vw, 6rem);
          line-height: 0.95;
          font-weight: 800;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .introWrap {
          max-width: 720px;
          margin: 0 auto;
          padding: 0 4px;
        }

        .intro {
          margin: 0;
          font-size: 18px;
          line-height: 1.55;
          font-weight: 400;
          text-align: center;
          text-wrap: pretty;
        }

        .motionsSection {
          margin-bottom: 24px;
        }

        .motionsGrid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }

        .motionCard {
          border: 3px solid ${COLORS.blue};
          border-radius: 24px;
          padding: 18px;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .motionCode {
          font-size: 12px;
          line-height: 1.3;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .motionTitle {
          font-size: 28px;
          line-height: 1.08;
          font-weight: 800;
          margin-bottom: 12px;
          text-wrap: balance;
        }

        .motionSummary {
          font-size: 16px;
          line-height: 1.55;
          font-weight: 400;
        }

        .motionLinkWrap {
          margin-top: 14px;
        }

        .motionLink {
          color: ${COLORS.blue};
          font-size: 14px;
          font-weight: 800;
          text-decoration: underline;
        }

        .bottomGrid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
          align-items: stretch;
        }

        .panel {
          border-radius: 28px;
          padding: 20px 18px;
          min-height: 0;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
        }

        .panelLight {
          border: 3px solid ${COLORS.blue};
          background: ${COLORS.cream};
          color: ${COLORS.blue};
        }

        .panelBlue {
          border: 3px solid ${COLORS.blue};
          background: ${COLORS.blue};
          color: ${COLORS.cream};
        }

        .panelKicker {
          font-size: 13px;
          line-height: 1.4;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          margin-bottom: 24px;
        }

        .panelKickerLight {
          color: ${COLORS.cream};
        }

        .fieldGrid {
          display: grid;
          gap: 16px;
        }

        .districtBlock {
          margin-top: 8px;
        }

        .label {
          display: block;
          font-size: 16px;
          line-height: 1.35;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .labelLight {
          color: ${COLORS.cream};
        }

        .input,
        .textarea,
        select.input {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          appearance: none;
          -webkit-appearance: none;
          font-family: inherit;
        }

        .input {
          height: 52px;
          border-radius: 18px;
          padding: 0 16px;
          outline: none;
          font-size: 16px;
          font-weight: 400;
          background: transparent;
        }

        .inputBlue {
          border: 3px solid ${COLORS.blue};
          color: ${COLORS.blue};
        }

        .inputCream {
          border: 3px solid ${COLORS.cream};
          color: ${COLORS.cream};
        }

        .inputBlue::placeholder {
          color: rgba(47, 88, 184, 0.55);
        }

        .inputCream::placeholder {
          color: rgba(244, 241, 236, 0.7);
        }

        .button {
          width: 100%;
          height: 52px;
          border-radius: 18px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          font-family: inherit;
        }

        .button:disabled {
          opacity: 0.72;
          cursor: default;
        }

        .buttonBlue {
          border: 3px solid ${COLORS.blue};
          background: ${COLORS.blue};
          color: ${COLORS.cream};
        }

        .buttonCream {
          border: 3px solid ${COLORS.cream};
          background: ${COLORS.cream};
          color: ${COLORS.blue};
        }

        .notice {
          border-radius: 20px;
          padding: 14px;
          font-size: 14px;
          line-height: 1.55;
        }

        .noticeBlue {
          border: 3px solid ${COLORS.blue};
        }

        .noticeCream {
          border: 3px solid ${COLORS.cream};
        }

        .noticeTitle {
          font-weight: 800;
          margin-bottom: 6px;
        }

        .noticeBody {
          font-weight: 400;
        }

        .officeCard {
          border: 3px solid ${COLORS.blue};
          border-radius: 20px;
          padding: 16px;
        }

        .officeKicker {
          font-size: 12px;
          line-height: 1.4;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          margin-bottom: 8px;
        }

        .officeName {
          font-size: 24px;
          line-height: 1.12;
          font-weight: 800;
          margin-bottom: 8px;
          text-wrap: balance;
        }

        .officeMeta {
          font-size: 14px;
          line-height: 1.5;
          font-weight: 400;
          margin-bottom: 6px;
        }

        .officeEmail {
          word-break: break-word;
          margin-bottom: 0;
        }

        .messageBlock {
          margin-top: 18px;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        .messageHelp {
          font-size: 14px;
          line-height: 1.55;
          font-weight: 400;
          margin-bottom: 10px;
        }

        .textarea {
          min-height: 300px;
          border-radius: 24px;
          border: 3px solid ${COLORS.cream};
          background: transparent;
          color: ${COLORS.cream};
          padding: 16px;
          outline: none;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.6;
          resize: vertical;
        }

        .sendButtonWrap {
          margin-top: 18px;
        }

        @media (min-width: 700px) {
          .container {
            padding: 24px 24px 44px;
          }

          .hero {
            padding-top: 24px;
            margin-bottom: 32px;
          }

          .titleLock {
            margin-bottom: 22px;
            padding: 0 52px;
          }

          .titleStarLeft {
            width: 68px;
            top: 10px;
          }

          .titleStarRight {
            width: 56px;
            top: 8px;
          }

          .introWrap {
            max-width: 780px;
            padding: 0 24px;
          }

          .intro {
            font-size: 20px;
            line-height: 1.65;
          }

          .motionsGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .motionTitle {
            font-size: 24px;
          }

          .panel {
            padding: 24px;
          }

          .panelKicker {
            font-size: 14px;
            margin-bottom: 28px;
          }

          .districtBlock {
            margin-top: 10px;
          }

          .textarea {
            min-height: 340px;
          }
        }

        @media (min-width: 1024px) {
          .container {
            padding: 24px 24px 48px;
          }

          .hero {
            padding-top: 18px;
            padding-bottom: 8px;
          }

          .titleLock {
            margin-bottom: 24px;
            padding: 0 62px;
          }

          .titleStarLeft {
            width: 84px;
            top: 6px;
          }

          .titleStarRight {
            width: 70px;
            top: 2px;
          }

          .introWrap {
            max-width: 760px;
            padding: 0 24px;
          }

          .intro {
            font-size: 20px;
            line-height: 1.68;
          }

          .motionsSection {
            margin-bottom: 28px;
          }

          .motionsGrid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .motionCard {
            min-height: 220px;
          }

          .motionTitle {
            font-size: 19px;
            line-height: 1.3;
          }

          .motionSummary {
            font-size: 14px;
            line-height: 1.6;
          }

          .bottomGrid {
            grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
            gap: 24px;
          }

          .panel {
            min-height: 560px;
          }

          .panelKicker {
            margin-bottom: 18px;
          }

          .districtBlock {
            margin-top: 2px;
          }

          .officeName {
            font-size: 28px;
            line-height: 1.15;
          }

          .messageBlock {
            margin-top: 16px;
          }

          .textarea {
            min-height: 250px;
          }

          .sendButtonWrap {
            margin-top: 18px;
          }
        }
      `}</style>
    </>
  );
}

'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { ExternalLink, Map, Send } from 'lucide-react';
import { profileData } from '@/data/profile';
import { getImageMeta } from '@/lib/image-meta';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactView() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const isEmailValid = EMAIL_PATTERN.test(email.trim());
  const mapPreviewMeta = getImageMeta('/images/map-preview.svg');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setStatusMsg(null);

    if (!name.trim() || !isEmailValid || !subject.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, a valid email address, subject, and message.');
      return;
    }

    setErrorMsg(null);
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatusMsg(`Opening your email client to send directly to ${profileData.email}.`);
  };

  return (
    <article className="panel-article" aria-label="Contact">
      <header>
        <h2 className="h2 article-title">Contact</h2>
      </header>

      <section className="mapbox" aria-label="Location map">
        <a
          href={profileData.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`map-open-pill ${mapLoaded ? 'loaded' : ''}`}
        >
          <span>Open in Google Maps</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>

        {mapLoaded ? (
          <iframe
            title="Malegaon, Nashik, Maharashtra interactive map"
            src={profileData.osmEmbedUrl}
            loading="lazy"
          />
        ) : (
          <>
            <Image
              src="/images/map-preview.svg"
              alt="Dark map preview of Malegaon, Nashik, Maharashtra, India"
              width={mapPreviewMeta.width}
              height={mapPreviewMeta.height}
              className="map-preview-img"
              loading="eager"
              unoptimized={mapPreviewMeta.isSvg}
            />
            <button
              type="button"
              className="map-load-btn"
              onClick={() => setMapLoaded(true)}
            >
              <Map size={15} aria-hidden="true" />
              <span>Load interactive map</span>
            </button>
          </>
        )}
      </section>

      <section aria-labelledby="contact-form-heading">
        <h3 id="contact-form-heading" className="h3 form-title">
          Contact Form
        </h3>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
          toolname="contact_aqueel_ahmed"
          tooldescription="Send an inquiry or project message to Aqueel Ahmed via his email client."
        >
          <div className="form-row">
            <input
              type="text"
              name="fullname"
              autoComplete="name"
              className={`form-input ${submitted && !name.trim() ? 'invalid' : ''}`}
              placeholder="Full name"
              aria-label="Full name"
              toolparamdescription="Sender's full name"
              aria-invalid={submitted && !name.trim()}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              name="email"
              autoComplete="email"
              className={`form-input ${submitted && !isEmailValid ? 'invalid' : ''}`}
              placeholder="Email address"
              aria-label="Email address"
              toolparamdescription="Sender's valid email address for replies"
              aria-invalid={submitted && !isEmailValid}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            autoComplete="off"
            className={`form-input ${submitted && !subject.trim() ? 'invalid' : ''}`}
            placeholder="Subject"
            aria-label="Subject"
            toolparamdescription="Short subject line describing the inquiry"
            aria-invalid={submitted && !subject.trim()}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <textarea
            name="message"
            autoComplete="off"
            className={`form-input ${submitted && !message.trim() ? 'invalid' : ''}`}
            placeholder="Your Message"
            aria-label="Your Message"
            toolparamdescription="Detailed message or project inquiry for Aqueel Ahmed"
            aria-invalid={submitted && !message.trim()}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <div className="form-footer">
            <div aria-live="polite">
              {errorMsg && (
                <p className="form-feedback error" role="alert">
                  {errorMsg}
                </p>
              )}
              {statusMsg && <p className="form-feedback">{statusMsg}</p>}
            </div>

            <button type="submit" className="btn-primary form-btn">
              <Send size={15} aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </section>
    </article>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { QuoteForm } from "./quote-form";
import { site } from "../lib/site-data";

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const confirmationRef = useRef(null);

  useEffect(() => {
    if (submitted) confirmationRef.current?.focus();
  }, [submitted]);

  if (submitted) {
    return <section className="shell contact-page contact-confirmation" aria-labelledby="confirmation-heading">
      <div className="contact-page-intro contact-confirmation-intro">
        <p className="eyebrow">Request received</p>
        <h1 id="confirmation-heading" ref={confirmationRef} tabIndex={-1}>Nicely done! That&apos;s one big thing checked off your list. <span className="confirmation-check" aria-label="Request received">✓</span></h1>
        <p className="confirmation-lead">You just took the first step toward getting your home exactly where you want it. Great move.</p>
        <p>Jason is already on it. He&apos;ll review your details and reach out soon to talk through your project—no pressure, no guesswork.</p>
        <div className="contact-callout confirmation-callout">
          <p className="eyebrow">Prefer to connect right away?</p>
          <a href={`tel:${site.phone}`}><span aria-hidden="true">☎ </span>Call Jason at {site.phoneDisplay}</a>
          <p>Based in Lake Butler · Monday–Friday, 8am–5pm</p>
          <a className="contact-social-link" href={site.facebookUrl} target="_blank" rel="noreferrer">Follow recent projects on Facebook</a>
        </div>
      </div>
      <div className="confirmation-card">
        <p className="eyebrow">What comes next</p>
        <ol className="confirmation-timeline">
          <li><h2>You set the priorities <span className="timeline-check" aria-label="completed">✓</span></h2><p>You told us what matters most, even if you&apos;re still figuring out the details.</p></li>
          <li><h2>Jason reviews &amp; connects</h2><p>He&apos;ll look over your notes and reach out soon to chat.</p></li>
          <li><h2>A practical plan</h2><p>Together, we&apos;ll map out a straightforward, realistic plan for your home and budget.</p></li>
        </ol>
        <p className="confirmation-closing">You&apos;re in good hands. Speak with you soon!</p>
      </div>
    </section>;
  }

  return <section className="shell contact-page"><div className="contact-page-intro"><p className="eyebrow">Request a quote</p><h1>Tell Jason what needs attention.</h1><p>Start with the room, repair, or outdoor space you want to improve. A few details are enough to begin a practical conversation.</p><div className="contact-next-steps"><h2>What happens after you reach out?</h2><p>Jason reviews the details you shared, talks through the project with you, and helps you decide on a practical next step. You do not need every decision figured out before you start.</p></div><div className="contact-callout"><p className="eyebrow">Prefer to call?</p><a href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a><p>Based in Lake Butler. Serving nearby North Florida communities within roughly a 60-minute drive.</p><a className="contact-social-link" href={site.facebookUrl} target="_blank" rel="noreferrer">Follow recent projects on Facebook</a></div></div><div className="contact-form-panel"><QuoteForm onSubmitted={() => setSubmitted(true)} /></div></section>;
}

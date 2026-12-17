"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    name: "Tiffany",
    quote: "Jason, Philip, and Russel at Ridgepoint have done amazing work for us. So far we’ve asked them to install cabinetry, countertops, and floating shelves in the kitchen along with an entire bathroom build from the ground up and so much more. They are reasonably priced, very professional, courteous, punctual, and dependable. I highly recommend them for any type of remodeling or building project, big or small! Updated to add: they have now completed our pantry and I couldn’t be happier! They did an amazing job and it’s just how I envisioned it to look. Thank you guys!",
  },
  { name: "Dwight Mast", quote: "Jason down a wonderful job throughout the entire project!! Would highly recommend Ridge-point Remodeling!!" },
  { name: "Vern Mast", quote: "I hired RidgePoint to put metal and trim on my hanger door! This was a difficult task putting the metal on and around the door structure and bracing. Exceptional job!" },
  {
    name: "Justin B.",
    quote: "Jason and Philip did an exceptional job on 2 bathrooms, installing metal ceiling and tongue and groove ceiling in the porch, . There quality is a 10/10🤩 You never have to worry that they are paying attention to detail and knowing the job is getting done correctly.! Extremely easy to work with! RidgePoint is your place to go if you have a special project or if you are particular and wanting to make sure your job is getting done right !✅",
  },
  { name: "bro dhooks", quote: "Great work on a bathroom 🚻 remodel!" },
  { name: "Mark P.", quote: "Rich point remodelling did a wonderful job as always. I’ve had them do work for me before along with my Neighbor in which we are both delighted with their work.\n\nThis time they came and remodelled my kitchen and did some other work in my house.\n\nJason designed the kitchen Jason Philip and Russell put it all together and it turned out fantastic!\n\nI asked them to put French doors in the dining room which wasn’t an easy task because my house is a block house they took every precaution to make sure the wall wouldn’t fall in once they started knocking out the blocks they put bracing inside and outside the house to keep it safe and put a cement header above the French doors to make it really solid.\n\nI’m very pleased with their work and I also know many people who they have done jobs for who are very pleased!\n\nOnce we talked about and decided exactly what it was that I want it done, They came over and checked with me to make sure that’s what I wanted. once they began work there was no babysitting. They just dug in and got it done. I highly recommend them for any job!" },
];

export function ReviewSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visibleCount, setVisibleCount] = useState(1);
  const trackRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const width = window.matchMedia("(min-width: 900px)");
    const update = () => { setReducedMotion(motion.matches); setVisibleCount(width.matches ? 2 : 1); };
    update();
    motion.addEventListener("change", update);
    width.addEventListener("change", update);
    return () => { motion.removeEventListener("change", update); width.removeEventListener("change", update); };
  }, []);

  const lastIndex = reviews.length - visibleCount;
  const activeIndex = Math.min(index, lastIndex);

  useEffect(() => {
    const update = () => setOffset(trackRef.current?.children[activeIndex]?.offsetLeft || 0);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeIndex, visibleCount]);

  useEffect(() => {
    if (paused || interacting || reducedMotion) return undefined;
    const timer = window.setTimeout(() => setIndex(activeIndex >= lastIndex ? 0 : activeIndex + 1), 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, lastIndex, paused, interacting, reducedMotion]);

  function move(direction) {
    setPaused(true);
    setIndex((activeIndex + direction + lastIndex + 1) % (lastIndex + 1));
  }

  return <section className="section reviews-section" id="reviews" aria-labelledby="reviews-heading">
    <div className="shell reviews-layout">
      <div className="reviews-intro"><p className="eyebrow">From local homeowners</p><h2 id="reviews-heading">What our clients say.</h2><p>Real feedback from homeowners who trusted Ridge Point with their homes.</p><Link className="button" href="/contact">Request a Free Estimate</Link></div>
      <div className="reviews-carousel" role="region" aria-label="Customer reviews" aria-roledescription="carousel" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
        <div className="reviews-viewport"><div className="reviews-track" ref={trackRef} style={{ transform: `translateX(-${offset}px)` }}>
          {reviews.map((review) => <figure className="review-card" key={review.name}>
            <figcaption><span className="review-avatar" aria-hidden="true">{review.name[0]}</span><span className="review-person"><strong>{review.name}</strong><span>Google review</span></span></figcaption>
            <blockquote>{review.quote}</blockquote>
          </figure>)}
        </div></div>
        <div className="review-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous reviews">←</button><button type="button" onClick={() => move(1)} aria-label="Next reviews">→</button>{!reducedMotion && <button className="review-pause" type="button" onClick={() => setPaused((value) => !value)}>{paused ? "Play" : "Pause"}</button>}</div>
      </div>
    </div>
  </section>;
}

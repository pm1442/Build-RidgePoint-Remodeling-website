"use client";

import Image from "next/image";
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
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [moving, setMoving] = useState(false);
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const displayedReviews = [...reviews, ...reviews];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || interacting || reducedMotion || moving) return undefined;
    const timer = window.setTimeout(() => moveTo(indexRef.current + 1), 1000);
    return () => window.clearTimeout(timer);
  }, [paused, interacting, reducedMotion, moving]);

  useEffect(() => {
    const reposition = () => {
      const track = trackRef.current;
      if (!track) return;
      indexRef.current %= reviews.length;
      track.style.transition = "none";
      track.style.transform = `translateX(-${track.children[indexRef.current].offsetLeft}px)`;
      void track.offsetWidth;
      track.style.transition = "";
      setMoving(false);
    };
    window.addEventListener("resize", reposition);
    return () => window.removeEventListener("resize", reposition);
  }, []);

  function moveTo(nextIndex) {
    const track = trackRef.current;
    if (!track) return;
    if (reducedMotion) nextIndex = (nextIndex + reviews.length) % reviews.length;
    if (nextIndex < 0) {
      track.style.transition = "none";
      track.style.transform = `translateX(-${track.children[reviews.length].offsetLeft}px)`;
      void track.offsetWidth;
      track.style.transition = "";
      nextIndex = reviews.length - 1;
    }
    indexRef.current = nextIndex;
    setMoving(!reducedMotion);
    track.style.transform = `translateX(-${track.children[nextIndex].offsetLeft}px)`;
  }

  function finishMove(event) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    const track = trackRef.current;
    if (indexRef.current === reviews.length) {
      track.style.transition = "none";
      track.style.transform = "translateX(0px)";
      void track.offsetWidth;
      track.style.transition = "";
      indexRef.current = 0;
    }
    setMoving(false);
  }

  function move(direction) {
    setPaused(true);
    if (!moving) moveTo(indexRef.current + direction);
  }

  return <section className="section reviews-section" id="reviews" aria-labelledby="reviews-heading">
    <div className="shell reviews-layout">
      <div className="reviews-intro"><p className="eyebrow">Our Reviews</p><h2 id="reviews-heading">What our clients say.</h2></div>
      <div className="reviews-carousel" role="region" aria-label="Customer reviews" aria-roledescription="carousel" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onTouchStart={() => setPaused(true)} onFocus={() => setInteracting(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
        <div className="reviews-viewport"><div className="reviews-track" ref={trackRef} onTransitionEnd={finishMove}>
          {displayedReviews.map((review, position) => <figure className="review-card" key={`${review.name}-${position}`} aria-hidden={position >= reviews.length ? "true" : undefined}>
            <figcaption><span className="review-avatar" aria-hidden="true">{review.name[0]}</span><span className="review-person"><strong>{review.name}</strong><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span></span><Image className="review-google-mark" src="/images/google-g-official.png" alt="Review on Google" width={24} height={24} /></figcaption>
            <blockquote tabIndex={position >= reviews.length ? -1 : 0} aria-label={`Review by ${review.name}; scroll to read the full review`}>{review.quote}</blockquote>
          </figure>)}
        </div></div>
        <div className="review-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous reviews">←</button><button type="button" onClick={() => move(1)} aria-label="Next reviews">→</button>{!reducedMotion && <button className="review-pause" type="button" onClick={() => setPaused((value) => !value)}>{paused ? "Play" : "Pause"}</button>}</div>
      </div>
    </div>
  </section>;
}

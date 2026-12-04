"use client";

import { useState } from "react";

export default function WholesalePage() {
  const [done, setDone] = useState(false);
  return (
    <article className="wrap">
      <p className="kicker">Wholesale partners</p>
      <h1 style={{ fontSize: "clamp(42px, 6vw, 68px)", maxWidth: "14ch" }}>Carry the standard.</h1>
      <p className="lede">Bring purposeful men&apos;s grooming to your shelves. Tell us about your business and why Stove & Barrel belongs in your store.</p>
      <div className="pillars three" style={{ marginBottom: 36 }}>
        <article className="pillar"><h3>Built for retail</h3><p>A focused assortment with strong shelf presence.</p></article>
        <article className="pillar"><h3>Personally reviewed</h3><p>Every wholesale application is reviewed by our team.</p></article>
        <article className="pillar"><h3>Built to grow</h3><p>Oils, tools, and kits meant to sit together on a shelf.</p></article>
      </div>
      <h2>Wholesale inquiry</h2>
      {done ? (
        <p className="note">Application kept in this browser only. To apply for real, use the form on stoveandbarrel.com or email info@stoveandbarrel.com.</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} style={{ maxWidth: 720 }}>
          <div className="field"><label htmlFor="biz">Business name</label><input id="biz" required /></div>
          <div className="field"><label htmlFor="site">Website or shop</label><input id="site" required /></div>
          <div className="field"><label htmlFor="who">Your name</label><input id="who" required /></div>
          <div className="field"><label htmlFor="mail">Email</label><input id="mail" type="email" required /></div>
          <div className="field"><label htmlFor="why">Why Stove & Barrel belongs in your store</label><textarea id="why" rows={5} required /></div>
          <button className="btn" type="submit">Submit application</button>
        </form>
      )}
    </article>
  );
}

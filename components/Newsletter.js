"use client";

import { useState } from "react";
import { assets } from "@/lib/data";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="band ink" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="newsletter">
        <div>
          <h2>Join the Mercantile</h2>
          <p>Get exclusive offers, new product drops, and grooming tips.</p>
          {done ? (
            <p className="note">You&apos;re on the list for this session. This replica does not send email.</p>
          ) : (
            <form className="join" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <input type="email" required placeholder="Email address" aria-label="Email address" />
              <button className="btn" type="submit">Join</button>
            </form>
          )}
        </div>
        <div className="lockup">
          <img src={assets.logo} alt="Stove & Barrel" />
          <div className="tag">- A MAN&apos;S MERCANTILE -</div>
          <div className="texas-line" style={{ justifyContent: "center" }}>
            <img src={assets.texas} alt="" />
            Handcrafted in Texas
          </div>
        </div>
      </div>
    </section>
  );
}

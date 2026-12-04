"use client";

import { useState } from "react";

export default function ContactForm() {
  const [done, setDone] = useState(false);
  if (done) {
    return <p className="note">Message noted in this browser only. Nothing was sent. To reach the brand, email info@stoveandbarrel.com.</p>;
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="first">First name</label>
          <input id="first" name="first" required />
        </div>
        <div className="field">
          <label htmlFor="last">Last name</label>
          <input id="last" name="last" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div className="field">
          <label htmlFor="order">Order number</label>
          <input id="order" name="order" />
        </div>
        <div className="field full">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} required />
        </div>
      </div>
      <button className="btn" type="submit">Send message</button>
    </form>
  );
}

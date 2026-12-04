import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Questions about an order, a scent, wholesale, or Stove & Barrel beard oil? Use the contact form on this page.",
};

export default function ContactPage() {
  return (
    <article className="wrap prose">
      <p className="kicker">Contact Stove & Barrel ★</p>
      <h2>Clear questions. Clear answers. Direct support & no fluff.</h2>
      <p>We believe in accountability and genuine communication, not generic form-filler responses. If something isn&apos;t right, we’ll work with you to make it right.</p>

      <div className="contact-grid" style={{ marginTop: 28 }}>
        <section className="contact-block">
          <h2>General customer support</h2>
          <p>Have a question about a product, your order, or your routine?</p>
          <p><strong style={{ color: "var(--cream)" }}>Email: </strong><a href="mailto:info@stoveandbarrel.com" style={{ color: "var(--gold-2)" }}>info@stoveandbarrel.com</a></p>
          <p>Please include your order number when applicable so we can assist you faster.</p>
          <p><strong style={{ color: "var(--cream)" }}>Response window. </strong>We typically respond within 1–2 business days.</p>
        </section>
        <section className="contact-block">
          <h2>Order & shipping inquiries</h2>
          <p>Questions about your shipping status or delivery?</p>
          <p>Before reaching out, you may check your tracking details first; they’re sent once your order ships.</p>
          <p>Still have questions? Email us at the address above with your order number, and we’ll get it sorted.</p>
        </section>
        <section className="contact-block">
          <h2>Returns & issues with your product</h2>
          <p>If your order arrives damaged, defective, or incorrect, contact us within 14 days of delivery:</p>
          <ol>
            <li>Email info@stoveandbarrel.com</li>
            <li>Attach a photo</li>
            <li>Include your order number</li>
          </ol>
          <p>We’ll send a replacement or a refund. Beard oils, including The Signature Collection, also keep our 30-day money-back guarantee (no return needed for the oil).</p>
        </section>
        <section className="contact-block">
          <h2>Wholesale & partnerships</h2>
          <p>Interested in carrying Stove & Barrel in your shop? For wholesale inquiries, complete the wholesale application.</p>
          <p><Link className="btn" href="/wholesale">Apply for wholesale</Link></p>
          <p>For partnership or collaboration inquiries, email info@stoveandbarrel.com.</p>
        </section>
        <section className="contact-block">
          <h2>Mailing address</h2>
          <p>Stove & Barrel<br />20540 Hwy 46 W<br />STE 115 - 497<br />Spring Branch, TX 78070</p>
        </section>
        <section className="contact-block">
          <h2>Why contact matters</h2>
          <p>We&apos;re not a faceless brand. We stand behind our products and the men who choose them.</p>
          <p>You will hear from a real person — not a chatbot. We aim for clarity, prompt responses, and fair outcomes.</p>
          <p>That’s not marketing. That’s how we operate.</p>
        </section>
      </div>

      <h2 style={{ marginTop: 48 }}>The standard</h2>
      <p>We believe in</p>
      <div className="pillars three">
        <article className="pillar"><h3>Clear communication</h3><p>We respond quickly and communicate honestly.</p></article>
        <article className="pillar"><h3>Fair resolution</h3><p>If something isn&apos;t right, we&apos;ll make it right.</p></article>
        <article className="pillar"><h3>Personal responsibility</h3><p>We stand behind our products and our word.</p></article>
      </div>
      <p>If something isn’t right, we expect to hear from you—and we will respond accordingly.</p>

      <h2 style={{ marginTop: 36 }}>Send us a message</h2>
      <p>Fill out the form and our team will get back to you as soon as possible. On this replica the form stays in your browser and is not delivered.</p>
      <ContactForm />

      <div className="pillars">
        <article className="pillar"><h3>Satisfaction guaranteed</h3><p>30-Day Money-Back Guarantee on Beard Oils</p></article>
        <article className="pillar"><h3>Fast shipping</h3><p>Quick & Reliable</p></article>
        <article className="pillar"><h3>Quality ingredients</h3><p>Crafted with Intention</p></article>
        <article className="pillar"><h3>Real support</h3><p>We&apos;re Here to Help</p></article>
      </div>
    </article>
  );
}

import { faqs } from "@/lib/data";

export const metadata = {
  title: "FAQs",
  description: "Answers to common questions about Stove & Barrel beard oil: how to use it, ingredients, shipping, and the 30-day guarantee.",
};

export default function FaqPage() {
  return (
    <article className="wrap">
      <p className="kicker">★ Clear answers. No confusion. Just the standard.</p>
      <h1 style={{ fontSize: "clamp(42px, 6vw, 68px)", marginBottom: 12 }}>FAQs</h1>
      <p className="muted">We get it—questions matter. Here are the most common ones about our products, orders, and everything in between.</p>
      <div className="faq">
        {faqs.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </article>
  );
}

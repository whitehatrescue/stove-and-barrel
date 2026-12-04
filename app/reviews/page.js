import { reviews } from "@/lib/data";

export const metadata = {
  title: "Reviews",
  description: "Read verified customer reviews of Stove & Barrel premium beard oil.",
};

export default function ReviewsPage() {
  return (
    <article className="wrap">
      <h1 style={{ fontSize: "clamp(42px, 6vw, 68px)" }}>Reviews</h1>
      <div className="rating-bar">
        <div>
          <div className="big-rate">4.94</div>
          <div className="stars">★★★★★</div>
          <p className="muted">Based on 17 reviews</p>
        </div>
        <div className="muted">
          <div>5 stars — 16</div>
          <div>4 stars — 1</div>
          <div>3 stars — 0</div>
          <div>2 stars — 0</div>
          <div>1 star — 0</div>
        </div>
      </div>
      <div className="review-list">
        {reviews.map((r, i) => (
          <article key={`${r.name}-${i}`}>
            <div className="stars">★★★★★</div>
            <p className="fine">{r.date} · {r.name} · {r.product}</p>
            <h3>{r.title}</h3>
            <p className="muted">{r.body}</p>
          </article>
        ))}
      </div>
    </article>
  );
}

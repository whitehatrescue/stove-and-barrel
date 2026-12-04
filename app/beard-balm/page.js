import Link from "next/link";
import { assets } from "@/lib/data";

export const metadata = { title: "Beard Balm Coming Soon" };

export default function BalmPage() {
  return (
    <>
      <section className="page-banner" style={{ backgroundImage: `url(${assets.cardBalm})` }}>
        <div className="banner-inner">
          <p className="kicker">Coming soon</p>
          <h1>Beard Balm — Original</h1>
        </div>
      </section>
      <article className="wrap prose">
        <h2>Control</h2>
        <p>Our Beard Balm is currently in final refinement.</p>
        <p>We don&apos;t release products until they meet the standard.</p>
        <p>The Stove & Barrel Beard Balm is being engineered for structure without stiffness and control without excess shine — built to complement your daily routine, not complicate it.</p>
        <h2>The routine.</h2>
        <ul>
          <li>Firm Bristle Beard Brush</li>
          <li>Precision Shears</li>
          <li>Structured Grooming Tools</li>
        </ul>
        <p>Until the balm is ready, the daily standard is the oil.</p>
        <Link className="btn" href="/shop/beard-oils">Shop Beard Oils</Link>
      </article>
    </>
  );
}

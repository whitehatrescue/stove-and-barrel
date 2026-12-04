import Link from "next/link";
import { assets, categories, products } from "@/lib/data";
import CollectionBrowser from "@/components/CollectionBrowser";

export const metadata = { title: "Shop", description: "Premium grooming essentials crafted with discipline, purpose, and quality ingredients." };

const tiles = categories.filter((c) => ["beard-oils", "beard-balms", "grooming-tools", "lifestyle", "bundles"].includes(c.slug));

export default function ShopPage() {
  return (
    <>
      <section className="page-banner" style={{ backgroundImage: `url(${assets.shopBanner})` }}>
        <div className="banner-inner">
          <h1>Build your routine.</h1>
          <p className="lede">Premium grooming essentials crafted with discipline, purpose, and quality ingredients.</p>
        </div>
      </section>
      <section className="wrap">
        <div className="center">
          <h2>Shop by category</h2>
          <p className="muted">Choose the tools that match your routine.</p>
        </div>
        <div className="cat-grid">
          {tiles.map((c) => (
            <Link key={c.slug} href={c.href} className="cat-card">
              <img className="bg" src={c.image} alt="" />
              <span className="shade" />
              <span className="meta">
                <h3>{c.title}</h3>
                <p style={{ margin: 0 }}>{c.blurb}</p>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="band cream">
        <div className="split">
          <div>
            <h2>Start with the complete routine.</h2>
            <p>For men who don’t cut corners.</p>
            <p>The Signature Bundles combine our best scents and grooming essentials into one complete setup — built for consistency and long-term results.</p>
            <Link className="btn" href="/shop/bundles">View Bundles</Link>
          </div>
          <img src={assets.giftUltimate} alt="Ultimate gift set" />
        </div>
      </section>
      <section className="wrap">
        <h2 style={{ marginBottom: 8 }}>All products</h2>
        <p className="muted">Everything below reflects the same standard. No shortcuts. No unnecessary fillers. Just grooming products built to perform — day after day.</p>
        <CollectionBrowser products={products} />
        <p className="marquee">★ Handcrafted in Texas. · Premium ingredients. · No harsh fillers. · Built for men who take pride.</p>
      </section>
    </>
  );
}

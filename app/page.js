import Link from "next/link";
import { assets, homeReviews, money, products } from "@/lib/data";
import { IconCheck } from "@/components/Icons";

const scents = [
  { name: "Rustic Smoke", copy: "Warm. Grounded. Confident. Smoked tobacco, weathered leather, warm woods, and soft vanilla undertones." },
  { name: "Vanilla Embers", copy: "Smooth. Steady. Refined. Rich vanilla, soft amber, clean musk, and smooth woods." },
  { name: "Urban Forge", copy: "Smoky. Woody. Refined. Campfire embers, mahogany, tobacco vanilla, and warm amber woods." },
  { name: "Velvet Honey", copy: "Warm. Smooth. Magnetic. Golden honey, warm vanilla, soft woods, and light amber." },
];

const routine = [
  { href: "/shop/beard-oils", title: "Beard Oils", sub: "Nourish & Protect", image: assets.cardOil, icon: assets.iconEye },
  { href: "/beard-balm", title: "Beard Balms", sub: "Shape & Style", image: assets.cardBalm, icon: assets.iconBalm, soon: true },
  { href: "/shop/grooming-tools", title: "Beard Care", sub: "Clean & Condition", image: assets.cardBrush, icon: assets.iconBeard },
  { href: "/shop/grooming-tools", title: "Shave", sub: "Close & Comfortable", image: assets.cardRazor, icon: assets.iconRazor },
  { href: "/shop/lifestyle", title: "Lifestyle", sub: "Gear for Daily Life", image: assets.cardMug, icon: assets.iconMug },
];

export default function HomePage() {
  const signature = products.find((p) => p.slug === "bundle");
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${assets.hero})` }}>
        <div className="hero-inner">
          <h1>Grooming for the daily standard</h1>
          <p className="lede">Premium beard oils and men&apos;s grooming essentials, handcrafted in Texas.</p>
          <ul className="checks">
            <li><IconCheck /> Softens and conditions coarse beard hair</li>
            <li><IconCheck /> Helps reduce dryness and improve manageability</li>
            <li><IconCheck /> Distinctive scents that last — never greasy</li>
          </ul>
          <div className="hero-actions">
            <Link className="btn" href="/shop/beard-oils">Shop Beard Oils</Link>
            <Link className="btn ghost" href="/shop">Shop All Products</Link>
          </div>
        </div>
      </section>

      <section className="trust">
        <article>
          <img src={assets.texas} alt="Texas state outline in tan" />
          <h3>Made in Texas</h3>
          <p>Handcrafted with pride</p>
        </article>
        <article>
          <img src={assets.premium} alt="Golden diamond icon" />
          <h3>Premium Ingredients</h3>
          <p>Nourish. Protect. Perform.</p>
        </article>
        <article>
          <img src={assets.scent} alt="Wavy gold lines" />
          <h3>Long-lasting Scent</h3>
          <p>Subtle, not overpowering</p>
        </article>
        <article>
          <img src={assets.shield} alt="Beard shield icon" />
          <h3>30-Day Oil Guarantee</h3>
          <p>If you&apos;re not satisfied with your beard oil, we&apos;ll refund you.</p>
        </article>
      </section>

      <section className="band ink">
        <div className="split">
          <img className="frame" src={assets.mix} alt="Stove & Barrel Vanilla Embers and Velvet Honey beard oil, two 1 oz bottles" />
          <div>
            <p className="kicker">Holiday Gift Deal</p>
            <h2>Any two oils. $36.</h2>
            <p>Pick any two Stove & Barrel beard oils — mix two scents or double up on one — for $36. Free U.S. shipping on retail orders.</p>
            <Link className="btn" href="/products/mix-and-match-two-scent-set">Build your set</Link>
          </div>
        </div>
      </section>

      <section className="scent-hero">
        <div className="scent-copy">
          <p className="kicker">Our signature scents</p>
          <h2>Four scents. One standard.</h2>
          <p>Each scent is crafted to complement your style and last throughout the day.</p>
          <Link className="btn" href="/shop/beard-oils">Explore Scents</Link>
        </div>
        <div className="scent-photo" style={{ backgroundImage: `url(${assets.scentBanner})` }} role="img" aria-label="Stove & Barrel signature scent bottles" />
      </section>
      <div className="scent-grid">
        {scents.map((s) => (
          <article key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.copy}</p>
          </article>
        ))}
      </div>

      <section className="collection-panel">
        <img src={assets.fourBottles} alt="All four Stove & Barrel signature beard oils" />
        <div className="copy">
          <p className="kicker">The Signature Collection</p>
          <h2>All four signature scents</h2>
          <p>Rustic Smoke · Urban Forge · Vanilla Embers · Velvet Honey</p>
          <div className="price"><s>{money(signature.compareAt)}</s>{money(signature.price)}</div>
          <p>Save 25% + Free U.S. Shipping</p>
          <Link className="btn" href="/products/bundle">Shop The Signature Collection</Link>
        </div>
      </section>

      <section className="band ink">
        <div className="center">
          <p className="kicker">Build your routine</p>
          <h2>Everything you need to look and feel your best</h2>
        </div>
        <div className="routine-grid">
          {routine.map((item) => (
            <Link key={item.title} href={item.href} className="routine-card">
              <img className="bg" src={item.image} alt="" />
              <span className="shade" />
              {item.soon && <span className="badge">Coming Soon</span>}
              <span className="meta">
                <img className="icon" src={item.icon} alt="" />
                <h3>{item.title}</h3>
                <p style={{ margin: 0 }}>{item.sub}</p>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="gifts">
        <Link href="/shop/bundles" className="gift-card">
          <img src={assets.giftComplete} alt="Complete Beard Care Kit on a rustic wood slab" />
          <span className="shade" />
          <span className="meta">
            <p className="kicker">Gifts that are ready to give</p>
            <h2>Grooming gift kits</h2>
            <p>Three ready-to-give kits, from $89.99.</p>
            <span className="btn">Shop Gift Kits</span>
          </span>
        </Link>
        <Link href="/products/ultimate-gift-set" className="gift-card" aria-label="Ultimate Gift Set">
          <img src={assets.giftUltimate} alt="Ultimate Gift Set on a rustic wood slab" />
          <span className="shade" />
        </Link>
      </section>

      <section className="story" style={{ backgroundImage: `url(${assets.story})` }}>
        <span className="shade" />
        <div className="copy">
          <p className="kicker">Our story</p>
          <h2>Built on purpose. Made for men.</h2>
          <p>Stove & Barrel started with a simple belief: men deserve better grooming products—crafted with quality ingredients, rugged character, and scents that actually last.</p>
          <p>What began as a passion for beard care has grown into a modern men&apos;s mercantile for those who take pride in how they look, how they show up, and how they live.</p>
          <p>This is more than grooming. It&apos;s a daily commitment to confidence, craftsmanship, and becoming your best.</p>
          <Link className="btn" href="/about">Learn more about our story</Link>
        </div>
      </section>

      <section className="band ink">
        <div className="center">
          <h2>Real feedback from real men</h2>
        </div>
        <div className="review-grid">
          {homeReviews.map((r) => (
            <article key={r.name} className="review-card">
              <div className="stars" aria-label="5 stars">★★★★★</div>
              <p>“{r.quote}”</p>
              <cite>- {r.name}</cite>
            </article>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 28 }}>
          <Link className="btn ghost" href="/reviews">Read more reviews</Link>
        </div>
      </section>
    </>
  );
}

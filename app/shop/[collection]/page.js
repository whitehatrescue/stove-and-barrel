import Link from "next/link";
import { notFound } from "next/navigation";
import { assets, productsIn } from "@/lib/data";
import CollectionBrowser from "@/components/CollectionBrowser";

const collections = {
  "beard-oils": {
    title: "Beard Oils",
    lede: "Nourish your beard, reduce dryness, and keep it soft, smooth, and fresh every day.",
    image: assets.oilsBanner,
    description: "Shop beard oils with jojoba seed oil and vitamin E, led by Vanilla Embers.",
  },
  "grooming-tools": {
    title: "Grooming Tools",
    lede: "Brushes, combs, shears, a precision razor, and a beard bib. Built for precision and attention to detail.",
    image: assets.catTools,
    description: "Shop beard grooming tools for men, including brushes, combs, shears, a precision razor, and a beard bib.",
  },
  lifestyle: {
    title: "Lifestyle",
    lede: "Caps, a canvas dopp kit, and the Campfire enamel mug. Carry the standard beyond the sink.",
    image: assets.catLife,
    description: "Shop Stove & Barrel lifestyle goods: embroidered caps, a canvas dopp kit, and the Campfire enamel mug.",
  },
  bundles: {
    title: "Bundles",
    lede: "More value. More routine. One disciplined setup.",
    image: assets.catBundles,
    description: "Signature bundles and ready-to-give grooming kits.",
  },
};

const filters = [
  { href: "/shop", label: "All" },
  { href: "/shop/beard-oils", label: "Beard Oils" },
  { href: "/shop/bundles", label: "Bundles" },
  { href: "/shop/grooming-tools", label: "Grooming Tools" },
  { href: "/shop/lifestyle", label: "Lifestyle" },
];

export function generateStaticParams() {
  return Object.keys(collections).map((collection) => ({ collection }));
}

export async function generateMetadata({ params }) {
  const { collection } = await params;
  const col = collections[collection];
  if (!col) return {};
  return { title: col.title, description: col.description };
}

const scentCards = [
  { slug: "rustic-smoke", name: "Rustic Smoke", copy: "Rugged and grounded. Warm tobacco and worn leather, with a hint of toasted sweetness; finishes like an old lodge and a well-worn leather jacket.", notes: "Smoked tobacco, weathered leather, warm woods, soft vanilla undertones", best: "Men who want a rugged, lodge-like scent built on tobacco and leather" },
  { slug: "urban-forge", name: "Urban Forge", copy: "Deep and confident. Smoky campfire embers with tobacco vanilla and polished mahogany; smoky without being overpowering.", notes: "Smoldering campfire, mahogany, tobacco vanilla, warm amber woods", best: "Men who want a structured, polished scent that works from the workshop to the office" },
  { slug: "vanilla-embers", name: "Vanilla Embers", hero: true, copy: "Warm vanilla with a clean, masculine edge. Creamy vanilla layered with a modern cologne accord; sophisticated and inviting, not overly sweet.", notes: "Rich vanilla, soft amber, clean masculine musk, smooth woods", best: "Men who want a smooth everyday vanilla with a refined, cologne-like finish" },
  { slug: "velvet-honey", name: "Velvet Honey", copy: "Warm and inviting. Golden honey with smooth woods and soft vanilla; sweet without being sugary, with a velvety finish.", notes: "Golden honey, warm vanilla, soft woods, light amber", best: "Men who want a softer, comforting scent led by honey and vanilla" },
];

export default async function CollectionPage({ params }) {
  const { collection } = await params;
  const col = collections[collection];
  if (!col) notFound();
  const items = productsIn(collection);
  return (
    <>
      <section className="page-banner" style={{ backgroundImage: `url(${col.image})` }}>
        <div className="banner-inner">
          <h1>{col.title}</h1>
          <p className="lede">{col.lede}</p>
        </div>
      </section>
      {collection === "beard-oils" && (
        <section className="wrap">
          <div className="center">
            <h2>Compare the scents</h2>
            <p className="muted">Four signature scents. One standard.</p>
          </div>
          <div className="compare">
            {scentCards.map((s) => (
              <article key={s.slug}>
                {s.hero && <div className="hero-pill">Hero scent</div>}
                <h3>{s.name}</h3>
                <p>{s.copy}</p>
                <p><strong style={{ color: "var(--cream)" }}>Notes. </strong>{s.notes}</p>
                <p><strong style={{ color: "var(--cream)" }}>Best for. </strong>{s.best}</p>
                <Link className="view-link" href={`/products/${s.slug}`}>View {s.name}</Link>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>Want to try all four? Shop <Link href="/products/bundle" style={{ color: "var(--gold-2)" }}>The Signature Collection</Link>.</p>
        </section>
      )}
      <section className="wrap" style={{ paddingTop: collection === "beard-oils" ? 0 : undefined }}>
        <div className="filters" style={{ marginBottom: 18 }}>
          {filters.map((f) => (
            <Link key={f.href} href={f.href} className={f.href.endsWith(collection) ? "on" : ""}>{f.label}</Link>
          ))}
        </div>
        <h2 style={{ marginBottom: 12 }}>All products</h2>
        <CollectionBrowser products={items} pageSize={12} />
        <p className="marquee">★ Handcrafted in Texas. · Premium ingredients. · No harsh fillers. · Built for men who take pride.</p>
      </section>
    </>
  );
}

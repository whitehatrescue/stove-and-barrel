import Link from "next/link";
import { notFound } from "next/navigation";
import BuyBox from "@/components/BuyBox";
import { getProduct, products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.story || product.short };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  return (
    <>
      <div className="wrap" style={{ paddingBottom: 0 }}>
        <p className="crumbs"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {product.name}</p>
      </div>
      <BuyBox product={product} />
      <article className="wrap prose">
        {product.scent && (
          <dl className="facts">
            <dt>Scent</dt><dd>{product.scent}</dd>
            {product.strength && <><dt>Strength</dt><dd>{product.strength}</dd></>}
            {product.wear && <><dt>Wear</dt><dd>{product.wear}</dd></>}
            {product.finish && <><dt>Finish</dt><dd>{product.finish}</dd></>}
            {product.size && <><dt>Size</dt><dd>{product.size}</dd></>}
            {product.ingredients && <><dt>Ingredients</dt><dd>{product.ingredients}</dd></>}
            {product.howTo && <><dt>How to use</dt><dd>{product.howTo.join(" ")}</dd></>}
          </dl>
        )}
        {product.story && <p>{product.story}</p>}
        {product.profile && (
          <>
            <p className="kicker">Scent profile</p>
            <h2>{product.name.split("–")[1] || product.short}</h2>
            <p>{product.profile}</p>
            {product.notes && <p>{product.notes}</p>}
          </>
        )}
        {product.benefits && (
          <ul className="checks">
            {product.benefits.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
        {product.category === "beard-oils" && (
          <>
            <h2>Built for men who don’t compromise.</h2>
            <p>Most beard oils are made to smell good. Stove & Barrel beard oils are made to perform.</p>
            <p>No overpowering fragrance. No artificial shine. No shortcuts.</p>
            <h2>How to use</h2>
            <ol className="steps">
              {(product.howTo || []).map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p>Consistency builds results.</p>
            <p>30-day money-back guarantee. If you&apos;re not happy for any reason, including the scent, email with your order number for a full refund. No return needed. One guarantee refund per customer.</p>
          </>
        )}
        {related.length > 0 && (
          <>
            <h2>Keep building the routine</h2>
            <ul>
              {related.map((p) => (
                <li key={p.slug}><Link href={`/products/${p.slug}`} style={{ color: "var(--gold-2)" }}>{p.name}</Link> — {p.short}</li>
              ))}
            </ul>
          </>
        )}
      </article>
    </>
  );
}

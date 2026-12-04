import Link from "next/link";
import { money } from "@/lib/data";

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link href={`/products/${product.slug}`} className="shot">
        <img src={product.images[0]} alt={product.name} />
        {product.images[1] && <img className="alt" src={product.images[1]} alt="" />}
      </Link>
      <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
      <p className="short">{product.short}</p>
      <div className="money">
        {product.compareAt && <s>{money(product.compareAt)}</s>}
        {money(product.price)}
      </div>
      <Link className="view-link" href={`/products/${product.slug}`}>View Product</Link>
    </article>
  );
}

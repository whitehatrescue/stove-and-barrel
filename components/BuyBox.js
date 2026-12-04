"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { useCart } from "./CartProvider";

export default function BuyBox({ product }) {
  const cart = useCart();
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState(0);
  const [added, setAdded] = useState(false);

  return (
    <div className="product">
      <div>
        <div className="gallery">
          <img src={product.images[image]} alt={product.name} />
        </div>
        {product.images.length > 1 && (
          <div className="thumbs">
            {product.images.map((src, i) => (
              <button key={src} className={i === image ? "on" : ""} onClick={() => setImage(i)} aria-label={`Image ${i + 1}`}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="buy">
        {product.hero && <div className="hero-pill">Hero scent</div>}
        <h1>{product.name}</h1>
        <p className="lede" style={{ fontSize: 18 }}>{product.short}</p>
        <div className="price">
          {product.compareAt && <s>{money(product.compareAt)}</s>}
          {money(product.price)}
        </div>
        <p className="fine">Free U.S. standard shipping. Optional expedited shipping on the live store.</p>
        <div className="qty">
          <button aria-label="Decrease quantity" onClick={() => setQty((n) => Math.max(1, n - 1))}>-</button>
          <span>{qty}</span>
          <button aria-label="Increase quantity" onClick={() => setQty((n) => n + 1)}>+</button>
        </div>
        <button className="btn block" onClick={() => { cart.add(product.slug, qty); setAdded(true); }}>
          Add to cart
        </button>
        {added && <p className="note">Added to the local cart. Checkout is not available in this replica.</p>}
        <div className="assure">
          <span>Free U.S. shipping</span>
          <span>{product.category === "beard-oils" || product.also?.includes("beard-oils") ? "30-day money-back guarantee on beard oils" : "Built for the daily standard"}</span>
        </div>
      </div>
    </div>
  );
}

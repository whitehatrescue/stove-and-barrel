"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "az", label: "Alphabetically, A-Z" },
  { id: "za", label: "Alphabetically, Z-A" },
  { id: "low", label: "Price, low to high" },
  { id: "high", label: "Price, high to low" },
];

export default function CollectionBrowser({ products, pageSize = 12 }) {
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const ordered = useMemo(() => {
    const list = [...products];
    if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, sort]);
  const pages = Math.max(1, Math.ceil(ordered.length / pageSize));
  const slice = ordered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <div className="toolbar">
        <p className="muted" style={{ margin: 0 }}>{ordered.length} products</p>
        <label className="sort">
          Sort by
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} aria-label="Sort products">
            {sorts.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <div className="product-grid">
        {slice.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      {pages > 1 && (
        <div className="pager">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} className={page === i + 1 ? "on" : ""} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}

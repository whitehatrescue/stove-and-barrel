"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { assets, money, nav, products } from "@/lib/data";
import { useCart } from "./CartProvider";
import { IconBag, IconFacebook, IconInstagram, IconMenu, IconSearch, IconUser } from "./Icons";

export default function Header() {
  const path = usePathname();
  const cart = useCart();
  const [query, setQuery] = useState("");
  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter((p) => `${p.name} ${p.short} ${p.category}`.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  const closeAll = () => {
    cart.setMenuOpen(false);
    cart.setSearchOpen(false);
    cart.setCartOpen(false);
    cart.setAccountOpen(false);
  };

  return (
    <>
      <a className="skip" href="#MainContent">Skip to content</a>
      <div className="announce">Free U.S. standard shipping on all retail orders</div>
      <header className="header">
        <div className="header-row">
          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={path === item.href ? "active" : ""}>
                {item.label}
              </Link>
            ))}
          </nav>
          <button className="icon-btn menu-toggle" aria-label="Open menu" onClick={() => cart.setMenuOpen(true)}>
            <IconMenu />
          </button>
          <Link href="/" className="logo" aria-label="Stove & Barrel home">
            <img src={assets.logo} alt="Stove & Barrel logo for men's grooming products" />
          </Link>
          <div className="tools">
            <button className="icon-btn" aria-label="Search" onClick={() => cart.setSearchOpen(true)}>
              <IconSearch />
            </button>
            <button className="icon-btn" aria-label="Sign in" onClick={() => cart.setAccountOpen(true)}>
              <IconUser />
            </button>
            <button className="icon-btn" aria-label={`Cart, ${cart.count} items`} onClick={() => cart.setCartOpen(true)}>
              <IconBag />
              {cart.count > 0 && <span className="cart-count">{cart.count}</span>}
            </button>
          </div>
        </div>
      </header>

      {cart.menuOpen && (
        <>
          <div className="drawer-back" onClick={closeAll} />
          <aside className="drawer left" role="dialog" aria-label="Menu">
            <div className="drawer-head">
              <h2>Menu</h2>
              <button className="close" onClick={closeAll}>Close</button>
            </div>
            <nav className="mobile-nav">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeAll}>{item.label}</Link>
              ))}
              <button className="close" style={{ textAlign: "left" }} onClick={() => { closeAll(); cart.setAccountOpen(true); }}>Sign in</button>
            </nav>
            <div className="socials">
              <a href="https://www.instagram.com/stoveandbarrel_official/" aria-label="Stove & Barrel on Instagram"><IconInstagram /></a>
              <a href="https://www.facebook.com/profile.php?id=61570048682676" aria-label="Stove & Barrel on Facebook"><IconFacebook /></a>
            </div>
          </aside>
        </>
      )}

      {cart.searchOpen && (
        <>
          <div className="modal-back" onClick={closeAll} />
          <div className="modal" role="dialog" aria-label="Search">
            <div className="modal-head">
              <h2>Search</h2>
              <button className="close" onClick={closeAll}>Close</button>
            </div>
            <input className="search-input" autoFocus placeholder="Search scents, tools, kits…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <div style={{ marginTop: 12 }}>
              {hits.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="search-hit" onClick={closeAll}>
                  <img src={p.images[0]} alt="" />
                  <span>{p.name}<br /><small>{p.short}</small></span>
                  <strong>{money(p.price)}</strong>
                </Link>
              ))}
              {hits.length === 0 && <p className="muted">No matches in this catalog.</p>}
            </div>
          </div>
        </>
      )}

      {cart.accountOpen && (
        <>
          <div className="drawer-back" onClick={closeAll} />
          <aside className="drawer" role="dialog" aria-label="Sign in">
            <div className="drawer-head">
              <h2>Sign in</h2>
              <button className="close" onClick={closeAll}>Close</button>
            </div>
            <p>Account sign-in is not part of this front-end replica. The live store handles customer accounts at stoveandbarrel.com.</p>
            <Link className="btn" href="/contact" onClick={closeAll}>Contact the mercantile</Link>
          </aside>
        </>
      )}

      {cart.cartOpen && (
        <>
          <div className="drawer-back" onClick={closeAll} />
          <aside className="drawer" role="dialog" aria-label="Your cart">
            <div className="drawer-head">
              <h2>Your cart</h2>
              <button className="close" onClick={closeAll}>Close</button>
            </div>
            {cart.lines.length === 0 && <p className="muted">Your cart is empty.</p>}
            {cart.lines.map((line) => {
              const p = products.find((item) => item.slug === line.slug);
              if (!p) return null;
              return (
                <div className="cart-line" key={line.slug}>
                  <img src={p.images[0]} alt="" />
                  <div>
                    <strong>{p.name}</strong>
                    <div className="qty" style={{ marginTop: 8 }}>
                      <button aria-label="Decrease" onClick={() => cart.setQty(line.slug, line.qty - 1)}>-</button>
                      <span>{line.qty}</span>
                      <button aria-label="Increase" onClick={() => cart.setQty(line.slug, line.qty + 1)}>+</button>
                    </div>
                  </div>
                  <div>{money(p.price * line.qty)}</div>
                </div>
              );
            })}
            {cart.lines.length > 0 && (
              <>
                <p className="cart-subtotal"><span>Subtotal</span> <strong>{money(cart.subtotal)}</strong></p>
                <p className="fine">Free U.S. standard shipping on retail orders. Checkout and payment are not available in this replica.</p>
                <button className="btn block" disabled>Checkout unavailable</button>
              </>
            )}
            <Link className="btn ghost block" href="/shop" onClick={closeAll}>Continue shopping</Link>
          </aside>
        </>
      )}
    </>
  );
}

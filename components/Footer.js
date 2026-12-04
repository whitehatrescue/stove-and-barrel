import Link from "next/link";
import { assets, footer } from "@/lib/data";
import { IconFacebook, IconInstagram } from "./Icons";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <>
      <Newsletter />
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <Link href="/" className="lockup" style={{ textAlign: "left" }}>
              <img src={assets.logo} alt="Stove & Barrel" style={{ margin: 0, width: 200 }} />
            </Link>
            <p className="tag" style={{ letterSpacing: "0.22em", color: "var(--gold-2)", fontFamily: "var(--font-display)", fontSize: 12 }}>- A MAN&apos;S MERCANTILE -</p>
            <div className="texas-line">
              <img src={assets.texas} alt="Texas state outline" />
              Handcrafted in Texas
            </div>
          </div>
          <div>
            <h3>Shop</h3>
            <ul>{footer.shop.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>{footer.company.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Help</h3>
            <ul>{footer.help.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>
        </div>
        <div className="legal">
          <div className="socials" style={{ marginBottom: 12 }}>
            <a href="https://www.instagram.com/stoveandbarrel_official/" aria-label="Stove & Barrel on Instagram"><IconInstagram /></a>
            <a href="https://www.facebook.com/profile.php?id=61570048682676" aria-label="Stove & Barrel on Facebook"><IconFacebook /></a>
          </div>
          <p>© 2026 Stove & Barrel. All rights reserved.</p>
          <p>STOVE & BARREL™ is a trademark of Stove and Barrel LLC.</p>
        </div>
      </footer>
    </>
  );
}

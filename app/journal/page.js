import Link from "next/link";
import { posts } from "@/lib/data";

export const metadata = {
  title: "Journal",
  description: "Guides from Stove & Barrel on using beard oil, building a daily routine, how much to use, and choosing a gift for men with beards.",
};

export default function JournalPage() {
  return (
    <article className="wrap">
      <p className="kicker">Journal</p>
      <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "16ch" }}>Standards. Grooming. Discipline. Leadership.</h1>
      <p className="muted">Practical insights on beard care, presence, and the principles behind Stove & Barrel.</p>
      <div className="journal-list">
        {posts.map((post) => (
          <Link key={post.slug} href={`/journal/${post.slug}`}>
            <p className="kicker">{post.tag}{post.read ? ` · ${post.read}` : ""}</p>
            <h2>{post.title}</h2>
            <p className="muted">{post.excerpt}</p>
            <span className="view-link">Read</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

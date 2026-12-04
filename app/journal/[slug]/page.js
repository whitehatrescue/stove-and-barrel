import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <article className="wrap prose" style={{ maxWidth: 820 }}>
      <p className="crumbs"><Link href="/journal">Journal</Link> / {post.tag}</p>
      <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", textTransform: "none", letterSpacing: "0.01em", lineHeight: 1.05 }}>{post.title}</h1>
      {post.body.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
    </article>
  );
}

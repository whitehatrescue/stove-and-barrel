import { notFound } from "next/navigation";
import { policies } from "@/lib/data";

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) return {};
  return { title: policy.title };
}

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();
  return (
    <article className="wrap prose" style={{ maxWidth: 820 }}>
      <h1 style={{ fontSize: "clamp(40px, 5vw, 60px)" }}>{policy.title}</h1>
      {policy.body.map((para) => <p key={para.slice(0, 32)}>{para}</p>)}
    </article>
  );
}

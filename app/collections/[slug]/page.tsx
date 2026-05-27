import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import CollectionDetail from "@/components/CollectionDetail";
import { collections, getCollectionBySlug, business } from "@/lib/data";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const c = getCollectionBySlug(params.slug);
  if (!c) return { title: `${business.name} — Collection not found` };
  return {
    title: `${c.title} — ${business.name}`,
    description: c.blurb,
    openGraph: {
      title: `${c.title} — ${business.name}`,
      description: c.blurb,
      images: [c.hero],
    },
  };
}

export default function CollectionPage({
  params,
}: {
  params: { slug: string };
}) {
  const c = getCollectionBySlug(params.slug);
  if (!c) notFound();

  return (
    <main className="relative">
      <Navbar />
      <CollectionDetail collection={c} />
      <Footer />
      <FloatingActions collectionTitle={c.title} />
    </main>
  );
}

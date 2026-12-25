import { PageHeader } from "@/components/shared/PageHeader";
import type { Metadata } from "next";
import Link from "next/link";
import { ProgrammeHighlights } from "@/components/shared/ProgrammeHighlights";

export const metadata: Metadata = {
  title: "Programmes & Events | SDCI",
  description: "Explore SDCI’s three core programmes: Civic Dialogue, Ideas to Impact inter-school debate, and Thinkspace.",
};

export default function ProgrammesPage() {
  return (
    <div className="font-sans text-petrol-950 dark:text-neutral-200 bg-white dark:bg-petrol-950 min-h-screen">
      <PageHeader label="Our core programmes" title="Programmes & Events" description="Our three core programmes: Civic Dialogue, Ideas to Impact and Thinkspace." />
      <ProgrammeHighlights />
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2"><h2 className="text-2xl font-serif font-bold">Our work in pictures</h2><p className="text-sm text-neutral-600 dark:text-neutral-400">Photos from our programmes, outreach and other activities are collected in the Media gallery.</p></div>
        <Link href="/media?tab=gallery" className="shrink-0 text-sm font-bold underline underline-offset-4">Explore the gallery &rarr;</Link>
      </section>
      <div id="commission" className="max-w-7xl mx-auto px-6 md:px-8 pb-12 text-sm"><Link href="/contact" className="underline underline-offset-4">Contact us about partnerships or enquiries &rarr;</Link></div>
    </div>
  );
}

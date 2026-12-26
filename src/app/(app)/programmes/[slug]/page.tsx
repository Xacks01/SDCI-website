import { ThinkspacePhotoGallery } from "@/components/shared/ThinkspacePhotoGallery";
import { LaunchPhotoGallery } from "@/components/shared/LaunchPhotoGallery";
import { DebatePhotoGallery } from "@/components/shared/DebatePhotoGallery";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programmes } from "@/lib/programmes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programmes.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const programme = programmes.find(({ id }) => id === slug);
  return programme ? { title: `${programme.title} | SDCI`, description: programme.description } : {};
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const programme = programmes.find(({ id }) => id === slug);
  if (!programme) notFound();

  return (
    <article className="bg-white dark:bg-petrol-950 text-petrol-950 dark:text-white">
      <header className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-6">
          <Link href="/programmes" className="text-sm underline underline-offset-4 text-neutral-600 dark:text-neutral-400">&larr; Programmes & Events</Link>
          <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">{programme.cadence}</p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold">{programme.title}</h1>
          <p className="text-xl font-serif">{programme.subtitle}</p>
          <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300">{programme.intro}</p>
          <Link href={`/contact?programme=${programme.id}`} className="inline-block bg-petrol-950 dark:bg-white text-white dark:text-petrol-950 font-bold text-sm px-6 py-3">{programme.cta} &rarr;</Link>
        </div>
        <img src={`/assets/programmes/${programme.image}`} alt={programme.title} width={1280} height={720} className="block w-full h-auto aspect-video object-contain" />
      </header>
      <section className="max-w-3xl mx-auto px-6 pb-16 md:pb-24 space-y-6">
        <h2 className="text-2xl md:text-3xl font-serif font-bold">About the programme</h2>
        {programme.paragraphs.map((paragraph) => <p key={paragraph} className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300">{paragraph}</p>)}
        <div className="border-t border-neutral-200 dark:border-petrol-800 pt-6 flex flex-wrap gap-6 text-sm font-bold">
          {programme.id === "civic-dialogue" && <Link href="/events" className="underline underline-offset-4">View the inaugural launch event &rarr;</Link>}
          <Link href={programme.id === "ideas-to-impact" ? "/media?tab=gallery&filter=pictures&album=ideas-to-impact#gallery-album" : programme.id === "civic-dialogue" ? "/media?tab=gallery&filter=pictures&album=civic-dialogue#gallery-album" : programme.id === "thinkspace" ? "/media?tab=gallery&filter=pictures#photo-albums" : "/media?tab=gallery"} className="underline underline-offset-4">Explore the Media gallery &rarr;</Link>
        </div>
      </section>
      {programme.id === "ideas-to-impact" && (
        <div className="border-t border-neutral-200 dark:border-petrol-800 bg-neutral-50 dark:bg-petrol-900/20">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20"><DebatePhotoGallery /></div>
        </div>
      )}
      {programme.id === "civic-dialogue" && (
        <div className="border-t border-neutral-200 dark:border-petrol-800 bg-neutral-50 dark:bg-petrol-900/20">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20"><LaunchPhotoGallery /></div>
        </div>
      )}
      {programme.id === "thinkspace" && (
        <div className="border-t border-neutral-200 dark:border-petrol-800 bg-neutral-50 dark:bg-petrol-900/20">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20"><ThinkspacePhotoGallery /></div>
        </div>
      )}
    </article>
  );
}

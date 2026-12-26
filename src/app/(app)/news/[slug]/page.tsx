import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { newsStories } from "@/lib/news";
import { NewsMetadata } from "@/components/shared/NewsMetadata";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return newsStories.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = newsStories.find((item) => item.slug === slug);
  return story ? { title: `${story.title} | SDCI News`, description: story.summary, openGraph: { type: "article", title: story.title, description: story.summary, images: [story.image] } } : {};
}
export default async function NewsStoryPage({ params }: Props) {
  const { slug } = await params;
  const story = newsStories.find((item) => item.slug === slug);
  if (!story) notFound();
  return (
    <article className="bg-white dark:bg-petrol-950 text-petrol-950 dark:text-white">
      <div className="max-w-4xl mx-auto px-6 py-14 space-y-7">
        <Link href="/news" className="text-sm underline underline-offset-4">&larr; News</Link>
        <p className="text-xs uppercase tracking-widest font-bold text-petrol-700 dark:text-green-400">{story.category}</p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight">{story.title}</h1>
        <NewsMetadata story={story} full />
        <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">{story.summary}</p>
        <img src={story.image} alt={story.title} width={1280} height={720} className="w-full h-auto" />
        <div className="max-w-3xl space-y-5">{story.body.map((paragraph) => <p key={paragraph} className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300">{paragraph}</p>)}</div>
        <div className="flex flex-wrap gap-6 border-t border-neutral-200 dark:border-petrol-800 pt-7 text-sm font-bold">
          {story.relatedProgramme && <Link href={story.relatedProgramme} className="underline underline-offset-4">{story.relatedProgrammeLabel || "Explore the programme"} &rarr;</Link>}
          <Link href={`/media?tab=gallery&filter=pictures&album=${story.album}#gallery-album`} className="underline underline-offset-4">View the event photos &rarr;</Link>
        </div>
      </div>
    </article>
  );
}

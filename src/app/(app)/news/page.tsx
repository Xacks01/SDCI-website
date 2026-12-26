import { NewsMetadata } from "@/components/shared/NewsMetadata";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { newsStories } from "@/lib/news";

export const metadata: Metadata = { title: "News | SDCI", description: "News and updates from SDCI’s programmes, events and community." };
export default function NewsPage() {
  return <div className="bg-white dark:bg-petrol-950 text-petrol-950 dark:text-white min-h-screen"><PageHeader label="From the SDCI community" title="News" description="Updates from our programmes, events and the conversations bringing people together." /><section className="max-w-7xl mx-auto px-6 md:px-8 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-8">{newsStories.map((story) => <article key={story.slug} className="space-y-4"><Link href={`/news/${story.slug}`}><img src={story.image} alt={story.title} width={1280} height={720} className="w-full h-auto aspect-video object-contain" /></Link><p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">{story.category}</p><h2 className="text-2xl font-serif font-bold"><Link href={`/news/${story.slug}`} className="hover:underline">{story.title}</Link></h2><NewsMetadata story={story} /><p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{story.summary}</p><Link href={`/news/${story.slug}`} className="inline-block text-sm font-bold underline underline-offset-4">Read the story &rarr;</Link></article>)}</section></div>;
}

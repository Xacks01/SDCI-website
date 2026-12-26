import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { PodcastLibrary } from "@/components/shared/PodcastLibrary";
import { webinarVideos } from "@/lib/webinarVideos";

export const metadata: Metadata = { title: "Sustainable Conversations | SDCI", description: "Podcasts and webinars exploring evidence, policy and the questions shaping our communities." };

export default async function ConversationsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const params = await searchParams;
  const active = params.tab === "webinars" ? "webinars" : "podcast";
  return (
    <div className="bg-white dark:bg-petrol-950 text-petrol-950 dark:text-white min-h-screen">
      <PageHeader label="The SDCI conversation series" title="Sustainable Conversations" description="Listen, watch and think with us. Podcasts and webinars bringing evidence into conversation with the issues that shape our communities." />
      <nav aria-label="Sustainable Conversations formats" className="max-w-7xl mx-auto px-6 md:px-8 flex gap-6 border-b border-neutral-200 dark:border-petrol-800">
        {[{ id: "podcast", label: "Podcast" }, { id: "webinars", label: "Webinars" }].map((tab) => <Link key={tab.id} href={`/sustainable-conversations?tab=${tab.id}`} aria-current={active === tab.id ? "page" : undefined} className={`py-5 text-sm font-bold border-b-2 ${active === tab.id ? "border-green-700 text-petrol-950 dark:text-white" : "border-transparent text-neutral-500"}`}>{tab.label}</Link>)}
      </nav>
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        {active === "podcast" ? <PodcastLibrary /> : webinarVideos.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{webinarVideos.map((video) => <a key={video.id} href={video.url} target="_blank" rel="noopener noreferrer" className="group space-y-3"><div className="relative aspect-video bg-petrol-950"><img src={video.thumbnail} alt={video.title} width={1280} height={720} className="w-full h-full object-cover" /><span className="absolute inset-0 flex items-center justify-center text-white text-4xl" aria-hidden="true">▶</span></div><h2 className="font-serif font-bold text-xl group-hover:underline">{video.title}</h2>{video.description && <p className="text-sm text-neutral-600 dark:text-neutral-300">{video.description}</p>}<p className="text-sm font-bold underline">Watch webinar ↗</p></a>)}</div>
        ) : (
          <div className="max-w-2xl py-8 space-y-5"><p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">Sustainable Conversations · Webinars</p><h2 className="text-3xl font-serif font-bold">More room for the conversation.</h2><p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">Webinar recordings will be available here when published. Explore the podcast in the meantime, or subscribe to Ground Work for updates.</p><div className="flex flex-wrap gap-5 text-sm font-bold"><Link href="/sustainable-conversations?tab=podcast" className="underline underline-offset-4">Explore the podcast &rarr;</Link><Link href="/ground-work#subscribe" className="underline underline-offset-4">Subscribe to Ground Work &rarr;</Link></div></div>
        )}
      </section>
    </div>
  );
}

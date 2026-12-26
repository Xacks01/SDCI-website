import { redirect } from "next/navigation";
import { PhotoAlbumBrowser } from "@/components/shared/PhotoAlbumBrowser";
import { galleryVideos } from "@/lib/galleryVideos";
import { PageHeader } from "@/components/shared/PageHeader";
import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export const revalidate = 60;

interface MediaPageProps {
  searchParams: Promise<{
    tab?: string;
    filter?: string;
    album?: string;
  }>;
}

import { getSafePayload } from "@/lib/payload";

export default async function MediaPage({ searchParams }: MediaPageProps) {
  const params = await searchParams;
  if (params.tab === "podcast") redirect("/sustainable-conversations?tab=podcast");
  const activeTab = params.tab || "gallery";
  const activeFilter = params.filter || "all";

  const payload = await getSafePayload();

  // 2. Fetch Documentaries
  const docsResult = payload
    ? await payload.find({
        collection: "documentaries",
        sort: "-year",
        limit: 20,
      }).catch(() => ({ docs: [] }))
    : { docs: [] };

  const docs = docsResult.docs;

  const galleryFilters = ["all", "videos", "pictures"];

  const tabItems = [
    { id: "news", label: "News", href: "/news" },
    { id: "pictures", label: "Pictures", href: "/media?tab=gallery&filter=pictures" },
    { id: "videos", label: "Videos", href: "/media?tab=gallery&filter=videos" },
    { id: "conversations", label: "Sustainable Conversations", href: "/sustainable-conversations" },
  ];

  return (
    <div className="font-sans text-petrol-950 dark:text-neutral-200 bg-white dark:bg-petrol-950/20 min-h-screen">
      <PageHeader label="Stories, pictures & conversations" title="News & Media" />

      {/* Tabs Control */}
      <section className="max-w-7xl mx-auto pt-10 px-6 md:px-8 border-b border-neutral-200 dark:border-petrol-800">
        <div className="flex overflow-x-auto gap-2">
          {tabItems.map((tab) => {
            const isActive = activeTab === "gallery" && (activeFilter === tab.id || (activeFilter === "all" && tab.id === "pictures"));
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`whitespace-nowrap pb-4 px-6 border-b-2 font-semibold text-sm transition-all focus:outline-none ${
                  isActive
                    ? "border-green-800 text-green-800 dark:border-green-500 dark:text-green-500"
                    : "border-transparent text-neutral-500 dark:text-neutral-400 hover:text-petrol-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-petrol-800"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Tab Panels */}
      <section className="max-w-7xl mx-auto py-10 px-6 md:px-8">
        {/* PODCAST TAB */}
        {/* DOCUMENTARIES TAB */}
        {activeTab === "docs" && (
          <div className="space-y-8">
            {docs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {docs.map((d: any) => (
                  <Card key={d.id} variant="default" className="p-6 flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-3">
                      <div className="aspect-video w-full bg-neutral-950 rounded-none flex items-center justify-center text-xs text-neutral-400 font-semibold border border-neutral-800">
                        Documentary
                      </div>
                      <div className="flex items-center space-x-2 text-[10px] font-semibold text-neutral-400">
                        <span>{d.length || ""}</span>
                        <span>&bull;</span>
                        <span>Year: {d.year}</span>
                      </div>
                      <h3 className="text-lg font-bold font-serif text-petrol-950 dark:text-white hover:text-green-800 dark:hover:text-green-400 transition-colors">
                        <Link href={`/media/doc/${d.id}`}>{d.title}</Link>
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-3">
                        {d.about}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-neutral-100 dark:border-petrol-800/60">
                      <Link href={`/media/doc/${d.id}`} className="text-xs font-semibold text-green-800 dark:text-green-400 hover:underline">
                        Watch Documentary &rarr;
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="py-12 border border-neutral-200 dark:border-petrol-800 rounded-none text-center bg-white dark:bg-petrol-900/40 text-neutral-500 dark:text-neutral-400">
                No documentaries are currently available. Check back soon.
              </div>
            )}
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === "gallery" && (
          <div className="space-y-8">
            {/* Gallery Sub-filters */}
            <div className="flex gap-3 mb-6">
              {galleryFilters.map((f) => {
                const isActive = activeFilter === f;
                return (
                  <Link
                    key={f}
                    href={`/media?tab=gallery&filter=${f}`}
                    className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-none border transition-all ${
                      isActive
                        ? "bg-petrol-950 text-white border-petrol-950 dark:bg-white dark:text-petrol-950 dark:border-white"
                        : "bg-white text-neutral-600 border-neutral-300 hover:bg-neutral-50 dark:bg-petrol-900/40 dark:text-neutral-300 dark:border-petrol-800 dark:hover:bg-petrol-800"
                    }`}
                  >
                    {f}
                  </Link>
                );
              })}
            </div>

            {activeFilter !== "pictures" && galleryVideos.length > 0 && (
              <section aria-labelledby="gallery-videos-title" className="space-y-6">
                <h2 id="gallery-videos-title" className="text-2xl font-serif font-bold">Videos</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {galleryVideos.map((video) => (
                    <a key={video.id} href={video.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${video.title} on YouTube (opens in a new tab)`} className="group block space-y-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
                      <div className="relative aspect-video overflow-hidden bg-petrol-950">
                        <img src={video.thumbnail} alt={video.title} width={480} height={360} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/30 transition-colors">
                          <span className="w-14 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center shadow-lg"><svg aria-hidden="true" className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
                        </div>
                      </div>
                      <h3 className="text-base font-serif font-bold text-petrol-950 dark:text-white group-hover:underline">{video.title}</h3>
                      <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Watch on YouTube ↗</p>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {activeFilter !== "videos" && <PhotoAlbumBrowser selectedId={params.album} />}

          </div>
        )}
      </section>
    </div>
  );
}

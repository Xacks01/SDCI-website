import { podcastVideos } from "@/lib/podcastVideos";

export function PodcastLibrary() {
  return (
    <div className="space-y-10">
      <div className="max-w-2xl mx-auto"><img src="/assets/programmes/podcast.png" alt="Sustainable Conversations podcast" width={1280} height={720} className="block w-full h-auto aspect-video object-contain" /></div>
      <section aria-labelledby="podcast-video-title" className="space-y-6">
        <h2 id="podcast-video-title" className="text-2xl font-serif font-bold">Watch the podcast</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {podcastVideos.map((video) => (
            <a key={video.id} href={video.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${video.title} on YouTube (opens in a new tab)`} className="group block space-y-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
              <div className="relative aspect-video overflow-hidden bg-petrol-950">
                <img src={video.thumbnail} alt={video.title} width={480} height={360} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/30 transition-colors"><span className="w-14 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center shadow-lg"><svg aria-hidden="true" className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span></div>
              </div>
              <h3 className="text-lg font-serif font-bold text-petrol-950 dark:text-white group-hover:underline">{video.title}</h3>
              <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Watch on YouTube ↗</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

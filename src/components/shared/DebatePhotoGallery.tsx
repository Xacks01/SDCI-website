import Link from "next/link";
import { debatePhotos } from "@/lib/debatePhotos";

export function DebatePhotoGallery({ inMedia = false }: { inMedia?: boolean }) {
  return (
    <section id="ideas-to-impact-photos" aria-labelledby="debate-photo-title" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">Ideas to Impact 1.0 · Photo highlights</p>
          <h2 id="debate-photo-title" className="text-3xl md:text-4xl font-serif font-bold">Young voices. Local questions. Shared ideas.</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">Moments from SDCI’s Inter-School Debate & Education Dialogue, bringing together senior secondary school students in Bauchi to listen, question and contribute ideas about the issues around them.</p>
        </div>
        <Link href={inMedia ? "/programmes/ideas-to-impact" : "/media?tab=gallery&filter=pictures&album=ideas-to-impact#gallery-album"} className="shrink-0 text-sm font-bold underline underline-offset-4">{inMedia ? "About the programme" : "Explore the gallery"} &rarr;</Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
        {debatePhotos.map((photo) => (
          <figure key={photo.src} className="space-y-4">
            <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${photo.title} (opens in a new tab)`} className="group block bg-neutral-100 dark:bg-petrol-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="block w-full aspect-[3/2] object-contain transition-opacity group-hover:opacity-90" />
            </a>
            <figcaption className="space-y-2">
              <h3 className="font-serif font-bold text-lg">{photo.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

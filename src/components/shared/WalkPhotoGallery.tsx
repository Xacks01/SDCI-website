import { walkPhotos } from "@/lib/walkPhotos";

export function WalkPhotoGallery() {
  return (
    <section id="sickle-cell-walk-photos" aria-labelledby="walk-photos-title" className="scroll-mt-24 space-y-8 border-t border-neutral-200 dark:border-petrol-800 pt-10">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">SDCI × DWA · Outreach & advocacy</p>
        <h2 id="walk-photos-title" className="text-3xl md:text-4xl font-serif font-bold">Sickle Cell Awareness & Advocacy Walk</h2>
        <p className="text-sm md:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">Ten moments from the walk: preparing the message, coming together and taking awareness into the community.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
        {walkPhotos.map((photo) => (
          <figure key={photo.src} className="space-y-4">
            <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${photo.title} (opens in a new tab)`} className="group block bg-neutral-100 dark:bg-petrol-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="block w-full aspect-[3/2] object-contain transition-opacity group-hover:opacity-90" />
            </a>
            <figcaption className="space-y-2"><h3 className="font-serif font-bold text-lg">{photo.title}</h3><p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{photo.caption}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

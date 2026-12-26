import Link from "next/link";
import { photoAlbums } from "@/lib/photoAlbums";

const pictureUrl = "/media?tab=gallery&filter=pictures";

export function PhotoAlbumBrowser({ selectedId }: { selectedId?: string }) {
  const album = photoAlbums.find((item) => item.id === selectedId);
  if (album) {
    return (
      <section id="gallery-album" aria-labelledby="gallery-album-title" className="scroll-mt-24 space-y-8">
        <Link href={pictureUrl} className="inline-block text-sm font-bold underline underline-offset-4">&larr; All photo albums</Link>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">{album.group} · {album.photos.length} photos</p>
            <h2 id="gallery-album-title" className="text-3xl md:text-4xl font-serif font-bold">{album.title}</h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">{album.description}</p>
          </div>
          {album.programme && <Link href={album.programme} className="shrink-0 text-sm font-bold underline underline-offset-4">About the programme &rarr;</Link>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {album.photos.map((photo) => (
            <figure key={photo.src} className="space-y-3">
              <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${photo.title} (opens in a new tab)`} className="group block bg-neutral-100 dark:bg-petrol-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="block w-full aspect-[3/2] object-contain transition-opacity group-hover:opacity-90" />
              </a>
              <figcaption className="space-y-2"><h3 className="text-lg font-serif font-bold">{photo.title}</h3>{photo.caption && <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{photo.caption}</p>}</figcaption>
            </figure>
          ))}
        </div>
        <Link href={pictureUrl} className="inline-block text-sm font-bold underline underline-offset-4">&larr; Back to photo albums</Link>
      </section>
    );
  }
  return (
    <section id="photo-albums" aria-labelledby="photo-albums-title" className="scroll-mt-24 space-y-10">
      <div className="space-y-3"><h2 id="photo-albums-title" className="text-3xl md:text-4xl font-serif font-bold">Photo albums</h2><p className="text-sm md:text-base text-neutral-600 dark:text-neutral-300">Choose an album to explore its photos.</p></div>
      {selectedId && <p role="status" className="text-sm">That album could not be found. Choose one below.</p>}
      {[...new Set(photoAlbums.map((item) => item.group))].map((group) => (
        <section key={group} aria-label={group} className="space-y-5">
          <h3 className="text-xl font-serif font-bold border-b border-neutral-200 dark:border-petrol-800 pb-3">{group}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {photoAlbums.filter((item) => item.group === group).map((item) => (
              <Link key={item.id} href={`${pictureUrl}&album=${item.id}#gallery-album`} className="group block border border-neutral-200 dark:border-petrol-800 bg-white dark:bg-petrol-900/30 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
                <div className="relative aspect-video bg-neutral-100 dark:bg-petrol-900">
                  <img src={item.cover} alt={`${item.title} album cover`} width={1280} height={720} loading="lazy" className="block w-full h-full object-contain" />
                  <span className="absolute bottom-3 right-3 bg-petrol-950/90 text-white px-3 py-1 text-xs font-bold">{item.photos.length} photos</span>
                </div>
                <div className="p-5 space-y-3"><h4 className="text-lg font-serif font-bold group-hover:underline">{item.title}</h4><p className="text-xs font-bold text-petrol-700 dark:text-green-400">Open album &rarr;</p></div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}

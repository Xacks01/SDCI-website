"use client";

import { useState } from "react";
import { coordinationAlbums } from "@/lib/coordinationPhotos";

export function CoordinationPhotoGallery() {
  const [selected, setSelected] = useState(0);
  const album = coordinationAlbums[selected];
  return (
    <section id="coordination-photos" aria-labelledby="coordination-photos-title" className="scroll-mt-24 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">Education coordination · Photo albums</p>
        <h2 id="coordination-photos-title" className="text-3xl md:text-4xl font-serif font-bold">Quarterly Coordination Meetings</h2>
        <p className="text-sm md:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">Presentations, discussion and shared working moments from the third and fourth quarter meetings. Choose a quarter to browse its 10-photo album.</p>
      </div>
      <div role="group" aria-label="Choose a coordination meeting quarter" className="grid grid-cols-2 gap-3">
        {coordinationAlbums.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={selected === index} aria-controls="coordination-quarter-album" onClick={() => setSelected(index)} className={`text-left px-4 sm:px-6 py-4 border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${selected === index ? "bg-petrol-950 text-white border-petrol-950 dark:bg-white dark:text-petrol-950 dark:border-white" : "bg-white text-petrol-950 border-neutral-300 hover:bg-neutral-50 dark:bg-petrol-900 dark:text-white dark:border-petrol-700"}`}>
            <span className="block text-sm sm:text-base font-bold">{item.title}</span>
            <span className="block mt-1 text-xs opacity-80">{item.photos.length} photos</span>
          </button>
        ))}
      </div>
      <div id="coordination-quarter-album" className="space-y-7">
        <div aria-live="polite" aria-atomic="true" className="space-y-2">
          <h3 className="text-2xl font-serif font-bold">{album.title} Coordination Meeting</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">{album.description}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
          {album.photos.map((photo) => (
            <figure key={photo.src} className="space-y-3">
              <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${album.title}, ${photo.title} (opens in a new tab)`} className="group block bg-neutral-100 dark:bg-petrol-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="block w-full aspect-[3/2] object-contain transition-opacity group-hover:opacity-90" />
              </a>
              <figcaption className="font-serif font-bold text-base">{photo.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

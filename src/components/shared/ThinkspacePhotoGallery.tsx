"use client";

import { useState } from "react";
import Link from "next/link";
import { thinkspaceSessions } from "@/lib/thinkspacePhotos";

export function ThinkspacePhotoGallery({ inMedia = false }: { inMedia?: boolean }) {
  const [selected, setSelected] = useState(0);
  const session = thinkspaceSessions[selected];

  return (
    <section id="thinkspace-photos" aria-labelledby="thinkspace-photos-title" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">Thinkspace · Three sessions in pictures</p>
          <h2 id="thinkspace-photos-title" className="text-3xl md:text-4xl font-serif font-bold">Read. Reflect. Connect.</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">Three gatherings of the SDCI reading community, each with its own conversations and shared moments. Choose a session to explore its photo album.</p>
        </div>
        <Link href={inMedia ? "/programmes/thinkspace" : `/media?tab=gallery&filter=pictures&album=thinkspace-${session.id}#gallery-album`} className="shrink-0 text-sm font-bold underline underline-offset-4">{inMedia ? "About Thinkspace" : "Explore the gallery"} &rarr;</Link>
      </div>
      <div role="group" aria-label="Choose a Thinkspace photo session" className="grid grid-cols-3 gap-2 sm:gap-4">
        {thinkspaceSessions.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={selected === index} aria-controls="thinkspace-session-album" onClick={() => setSelected(index)} className={`text-left px-3 sm:px-5 py-4 border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${selected === index ? "bg-petrol-950 text-white border-petrol-950 dark:bg-white dark:text-petrol-950 dark:border-white" : "bg-white text-petrol-950 border-neutral-300 hover:bg-neutral-50 dark:bg-petrol-900 dark:text-white dark:border-petrol-700"}`}>
            <span className="block text-sm sm:text-base font-bold">{item.title}</span>
            <span className={`block mt-1 text-xs ${selected === index ? "opacity-80" : "text-neutral-500 dark:text-neutral-400"}`}>{item.photos.length} photos</span>
          </button>
        ))}
      </div>
      <div id="thinkspace-session-album" className="space-y-7">
        <div aria-live="polite" aria-atomic="true" className="space-y-2">
          <h3 className="text-2xl font-serif font-bold">Thinkspace — {session.title}</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">{session.description}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
          {session.photos.map((photo) => (
            <figure key={photo.src} className="space-y-3">
              <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${session.title}, ${photo.title} (opens in a new tab)`} className="group block bg-neutral-100 dark:bg-petrol-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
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

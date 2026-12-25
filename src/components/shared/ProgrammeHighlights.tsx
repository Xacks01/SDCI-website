import Link from "next/link";

import { programmes } from "@/lib/programmes";

export function ProgrammeHighlights({ home = false }: { home?: boolean }) {
  return (
    <section id={home ? "programmes" : "programme-highlights"} aria-labelledby={home ? "home-programmes-title" : "programme-highlights-title"} className="border-y border-neutral-200/60 dark:border-petrol-800 bg-neutral-50 dark:bg-petrol-900/20">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-petrol-700 dark:text-green-400">Our core programmes</p>
            <h2 id={home ? "home-programmes-title" : "programme-highlights-title"} className="text-3xl md:text-4xl font-serif font-bold text-petrol-950 dark:text-white">Programmes & Events</h2>
          </div>
          {home && <Link href="/programmes" className="text-sm font-bold underline underline-offset-4 text-petrol-950 dark:text-white">Explore programmes & events &rarr;</Link>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {programmes.map((programme) => (
            <article key={programme.id} id={home ? undefined : programme.anchor} className="flex flex-col gap-4 scroll-mt-24">
              <Link href={`/programmes/${programme.id}`} className="block focus-visible:outline-2 focus-visible:outline-green-700 focus-visible:outline-offset-4" aria-label={`Explore ${programme.title}`}>
                <img src={`/assets/programmes/${programme.image}`} alt={programme.subtitle ? `${programme.title} — ${programme.subtitle}` : programme.title} width={1280} height={720} loading="lazy" className="block w-full h-auto aspect-video object-contain" />
              </Link>
              <h3 className="font-serif text-xl font-bold text-petrol-950 dark:text-white">{programme.title}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700 dark:text-green-400">{programme.cadence}</p>
              <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{programme.description}</p>
              <Link href={`/programmes/${programme.id}`} className="mt-auto inline-flex items-center justify-between gap-3 border-t border-neutral-300 dark:border-petrol-700 pt-4 text-sm font-bold text-petrol-950 dark:text-white hover:underline underline-offset-4">{programme.detailCta}<span aria-hidden="true">&rarr;</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

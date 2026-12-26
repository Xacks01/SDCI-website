"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NewsMediaNavigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const active = ["/news", "/media", "/sustainable-conversations"].some((path) => pathname.startsWith(path));
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  const close = () => { setOpen(false); onNavigate?.(); };
  const links = [{ label: "News", href: "/news" }, { label: "Pictures", href: "/media?tab=gallery&filter=pictures" }, { label: "Videos", href: "/media?tab=gallery&filter=videos" }];
  const id = mobile ? "mobile-news-media-links" : "desktop-news-media-links";
  return (
    <div ref={root} className={mobile ? "w-full" : "relative h-full flex items-center"} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false); }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={`flex items-center gap-2 cursor-pointer ${mobile ? "w-full justify-between text-base font-semibold" : "h-16 text-sm font-medium px-1"} ${active ? "text-petrol-950 dark:text-white" : "text-neutral-500 dark:text-neutral-400"}`}>
        <span className={active && !mobile ? "border-b-2 border-green-700 pb-1" : ""}>News &amp; Media</span><svg aria-hidden="true" viewBox="0 0 16 16" className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 6 5 5 5-5" /></svg>
      </button>
      {open && <nav id={id} aria-label="News and media sections" className={mobile ? "mt-4 border-l border-neutral-200 dark:border-petrol-700 pl-4 space-y-1" : "absolute top-full left-0 w-72 bg-white dark:bg-petrol-950 border border-neutral-200 dark:border-petrol-700 shadow-xl p-3 space-y-1"}>
        {links.map((link) => <Link key={link.href} href={link.href} onClick={close} className="block px-3 py-2.5 text-sm font-semibold text-petrol-950 dark:text-white hover:bg-neutral-100 dark:hover:bg-petrol-800 focus-visible:outline-2 focus-visible:outline-green-700">{link.label}</Link>)}
        <div className="border-t border-neutral-200 dark:border-petrol-700 pt-2 mt-2">
          <Link href="/sustainable-conversations" onClick={close} className="block px-3 py-2.5 text-sm font-bold text-petrol-950 dark:text-white hover:bg-neutral-100 dark:hover:bg-petrol-800">Sustainable Conversations</Link>
          <Link href="/sustainable-conversations?tab=podcast" onClick={close} className="block pl-6 pr-3 py-2 text-sm text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-petrol-800">Podcast</Link>
          <Link href="/sustainable-conversations?tab=webinars" onClick={close} className="block pl-6 pr-3 py-2 text-sm text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-petrol-800">Webinars</Link>
        </div>
      </nav>}
    </div>
  );
}

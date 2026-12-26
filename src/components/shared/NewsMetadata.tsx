import { formatNewsDate, newsReadTime, type NewsStory } from "@/lib/news";

export function NewsMetadata({ story, full = false }: { story: NewsStory; full?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-neutral-600 dark:text-neutral-400">
      <span>Event date: <time dateTime={story.eventDate}>{formatNewsDate(story.eventDate)}</time></span>
      <span>{story.location}</span>
      <span>{newsReadTime(story)}</span>
      {full && <span>By SDCI</span>}
    </div>
  );
}

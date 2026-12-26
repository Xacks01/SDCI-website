export type NewsStory = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  eventDate: string;
  dateSource: "event-materials" | "photo-records";
  location: string;
  body: string[];
  album: string;
  relatedProgramme?: string;
  relatedProgrammeLabel?: string;
};

// Event dates are separate from publication dates. Photo-record dates use the
// original capture timestamps, not file modification/export timestamps.
// Evidence summary is retained in work/news-date-audit.json.
export const newsStories: NewsStory[] = [
  {
    slug: "fourth-quarter-education-coordination-meeting",
    category: "Education & partnerships",
    title: "SDCI takes part in the fourth-quarter education coordination meeting",
    summary: "Presentations and working discussions brought participants together for the Ministry of Education’s fourth-quarter coordination meeting.",
    image: "/assets/gallery/coordination-meeting.png",
    eventDate: "2026-12-02",
    dateSource: "photo-records",
    location: "Bauchi State, Nigeria",
    body: [
      "SDCI participated in the fourth-quarter Ministry of Education coordination meeting, joining the discussion around the meeting table.",
      "The supplied photographs record presentations, participants working through papers and laptops, and exchanges across the room. Together they document the meeting as a space for shared attention to education coordination.",
      "The fourth-quarter photo album is available in the gallery, grouped separately from the third-quarter meeting so visitors can follow each occasion in its own context.",
    ],
    album: "coordination-q4",
  },
  {
    slug: "girl-child-day-school-outreach",
    category: "Education & outreach",
    title: "Taking the conversation into the classroom for Girl-Child Day",
    summary: "SDCI’s International Day of the Girl-Child outreach brought classroom talks, student participation and shared conversation together.",
    image: "/assets/programmes/girl-child-outreach.png",
    eventDate: "2026-10-12",
    dateSource: "photo-records",
    location: "Bauchi State, Nigeria",
    body: [
      "SDCI marked the International Day of the Girl-Child with a school outreach and coaching session, bringing its conversation into the classroom.",
      "The session created space for students to listen and take part. Photographs capture speakers addressing the room, students raising their hands and participants gathering together beyond the classroom.",
      "The outreach album brings these moments together as a record of the activity and the students’ participation. The date shown here is the outreach date recorded in the photographs, rather than the annual observance date.",
    ],
    album: "girl-child-day",
  },
  {
    slug: "third-quarter-education-coordination-meeting",
    category: "Education & partnerships",
    title: "Education coordination brings SDCI, the Ministry and UNICEF together",
    summary: "The third-quarter coordination meeting brought Bauchi State Ministry of Education, SDCI and UNICEF into a shared working discussion.",
    image: "/assets/gallery/coordination/q3/01.webp",
    eventDate: "2026-10-02",
    dateSource: "photo-records",
    location: "Bauchi State, Nigeria",
    body: [
      "SDCI joined the third-quarter education coordination meeting with Bauchi State Ministry of Education and UNICEF.",
      "The occasion combined presentations and contributions around the meeting table. The event photographs document participants speaking, following projected material, reviewing notes and sharing perspectives.",
      "A dedicated third-quarter album preserves the meeting’s visual record, including the presentations, table discussions and group photograph.",
    ],
    album: "coordination-q3",
  },
  {
    slug: "sickle-cell-awareness-advocacy-walk",
    category: "Community & advocacy",
    title: "Walking together for sickle cell awareness and advocacy",
    summary: "SDCI and DWA joined participants carrying awareness messages into the community through the Sickle Cell Awareness & Advocacy Walk.",
    image: "/assets/programmes/sickle-cell-walk.png",
    eventDate: "2026-09-19",
    dateSource: "photo-records",
    location: "Bauchi State, Nigeria",
    body: [
      "SDCI took part in the Sickle Cell Awareness & Advocacy Walk alongside DWA and other participants, bringing awareness messages into a shared public space.",
      "Placards and conversations formed part of the activity as participants gathered and moved through the community. The photographs capture preparation, a contribution through a megaphone, the wider walk and the people taking part.",
      "The walk’s photo album offers a record of the occasion, connecting the public-facing messages with the collective effort behind the activity.",
    ],
    album: "sickle-cell-walk",
  },
  {
    slug: "official-launch-and-civic-dialogue",
    category: "Programme news",
    title: "SDCI opens Civic Dialogue with its official launch",
    summary: "Lectures and civic conversation marked SDCI’s official launch in Bauchi, opening a recurring platform for public dialogue.",
    image: "/assets/programmes/launch.png",
    eventDate: "2026-08-15",
    dateSource: "event-materials",
    location: "Bauchi State, Nigeria",
    body: [
      "SDCI’s official launch brought lectures and civic dialogue together in Bauchi, marking the beginning of its public journey.",
      "The gathering was also the inaugural event in Civic Dialogue, a recurring programme that creates space to examine local questions, share perspectives and explore practical ideas.",
      "Photographs from the occasion are collected in the launch album, alongside information about the continuing Civic Dialogue programme.",
    ],
    relatedProgramme: "/programmes/civic-dialogue",
    relatedProgrammeLabel: "Explore Civic Dialogue",
    album: "civic-dialogue",
  },
];

newsStories.sort((a, b) => b.eventDate.localeCompare(a.eventDate));

// Retain the launch recap as the homepage feature until another story is selected.
export const featuredNews = newsStories.find((story) => story.slug === "official-launch-and-civic-dialogue");

export function formatNewsDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

export function newsReadTime(story: NewsStory): string {
  const words = [story.summary, ...story.body].join(" ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

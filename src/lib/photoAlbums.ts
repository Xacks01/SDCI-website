import { launchPhotos } from "./launchPhotos";
import { debatePhotos } from "./debatePhotos";
import { thinkspaceSessions } from "./thinkspacePhotos";
import { coordinationAlbums } from "./coordinationPhotos";
import { walkPhotos } from "./walkPhotos";
import { girlChildPhotos } from "./girlChildPhotos";

export type AlbumPhoto = { src: string; width: number; height: number; title: string; alt: string; caption?: string };
export type PhotoAlbum = { id: string; group: string; title: string; cover: string; description: string; programme?: string; photos: AlbumPhoto[] };

export const photoAlbums: PhotoAlbum[] = [
  { id: "civic-dialogue", group: "Programmes & Events", title: "Official Launch & Civic Dialogue", cover: "/assets/programmes/launch.png", description: "Lectures, civic conversation and a shared milestone for SDCI.", programme: "/programmes/civic-dialogue", photos: launchPhotos },
  { id: "ideas-to-impact", group: "Programmes & Events", title: "Ideas to Impact 1.0", cover: "/assets/programmes/interschool-debate.png", description: "Inter-School Debate & Education Dialogue with senior secondary school students in Bauchi.", programme: "/programmes/ideas-to-impact", photos: debatePhotos },
  ...thinkspaceSessions.map((session) => ({ id: `thinkspace-${session.id}`, group: "Thinkspace", title: `Thinkspace — ${session.title}`, cover: session.photos[0].src, description: session.description, programme: "/programmes/thinkspace", photos: session.photos })),
  ...coordinationAlbums.map((album) => ({ id: `coordination-${album.id}`, group: "Quarterly Coordination Meetings", title: `${album.title} Coordination Meeting`, cover: album.id === "q4" ? "/assets/gallery/coordination-meeting.png" : album.photos[0].src, description: album.description, photos: album.photos })),
  { id: "sickle-cell-walk", group: "Outreach & activities", title: "Sickle Cell Awareness & Advocacy Walk", cover: "/assets/programmes/sickle-cell-walk.png", description: "Community awareness and advocacy with SDCI × DWA.", photos: walkPhotos },
  { id: "girl-child-day", group: "Outreach & activities", title: "International Day of the Girl-Child", cover: "/assets/programmes/girl-child-outreach.png", description: "School outreach, classroom conversation and student participation.", photos: girlChildPhotos },
];

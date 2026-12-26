import { redirect } from "next/navigation";

// Retired audio-only episode URLs lead to the current video podcast library.
export default function RetiredAudioEpisodePage() {
  redirect("/sustainable-conversations?tab=podcast");
}

// Editorial thumbnails for the identified briefs; retain other publications’ own covers.
export function policyBriefCover(slug?: string): string | undefined {
  if (slug === "governing-the-ground-bmcc-case-and-land-framework") return "/assets/policy-briefs/governing-the-ground.png";
  if (slug === "building-in-not-bolting-on-minerals-security") return "/assets/policy-briefs/minerals-security.png";
  return undefined;
}

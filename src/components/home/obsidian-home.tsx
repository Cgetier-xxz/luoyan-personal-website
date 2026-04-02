import { HomeProjectGrid } from "@/components/home/home-project-grid";
import { ObsidianHomeHero } from "@/components/home/obsidian-home-hero";

export function ObsidianHome() {
  return (
    <div className="obsidian-page">
      <ObsidianHomeHero />
      <HomeProjectGrid />
    </div>
  );
}

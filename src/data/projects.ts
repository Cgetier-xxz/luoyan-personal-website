import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "globe-game-jam-2025",
    title: "Globe Game Jam 2025",
    year: "2025",
    role: "Visual Identity / Event Design",
    summary:
      "Crafted the visual identity, event materials, and on-site experience system for Globe Game Jam 2025 Shenzhen Nanshan Station.",
    cover: "/images/home-showcase/globe-game-jam-2025.png",
    challenge:
      "The system needed to feel energetic and game-native while still scaling across identity cards, stickers, signage, handheld materials, and on-site documentation.",
    process:
      "I translated the Game Jam theme into a dot-matrix visual language, then extended it consistently across participant touchpoints, print collateral, and the spatial event experience.",
    outcome:
      "The final result connected event branding, practical materials, and on-site atmosphere into one recognisable visual world for participants and organisers.",
  },
  {
    slug: "adventurex-2025",
    title: "AdventureX 2025",
    year: "2025",
    role: "Visual System / Website Design",
    summary:
      "Built the visual-system-led portal and event experience for AdventureX 2025, extending one brand language across 18 web screens and on-site touchpoints.",
    cover: "/images/projects/adventurex-2025.svg",
    challenge:
      "The challenge was to make sign-up, login, live updates, and event communications feel like one coherent experience while keeping the interface readable across high-density flows and multiple devices.",
    process:
      "I worked with the visual direction and translated it into reusable interface building blocks, responsive layout patterns, and consistent interaction states for the full event web system.",
    outcome:
      "The final result connected portal pages, live information, and event-facing touchpoints into a single dark visual system that felt recognisable from first visit to on-site participation.",
  },
  {
    slug: "studio-verse",
    title: "Studio Verse",
    year: "2024",
    role: "Brand and Web Designer",
    summary:
      "A portfolio-led website and visual system for a consultancy repositioning its editorial voice.",
    cover: "/images/projects/studio-verse.svg",
    challenge:
      "The old site looked competent but generic, with no strong structure for perspective, proof, or storytelling.",
    process:
      "I built a more type-led web system, reworked project narrative modules, and established a visual rhythm that felt editorial rather than agency-standard.",
    outcome:
      "The new direction created a more distinctive presence and made the firm’s case studies easier to browse, trust, and remember.",
  },
  {
    slug: "nami-living",
    title: "Nami Living",
    year: "2023",
    role: "E-commerce UX Designer",
    summary:
      "A commerce refresh that aligned product storytelling, collection browsing, and mobile checkout clarity.",
    cover: "/images/projects/nami-living.svg",
    challenge:
      "Collection pages and product details were overloaded with secondary information, which made browsing feel heavier than it needed to be.",
    process:
      "I restructured navigation around user intent, reduced visual noise on product pages, and tightened the mobile purchase flow.",
    outcome:
      "The storefront gained stronger focus, clearer browsing paths, and a more confident mobile experience from collection to checkout.",
  },
];

export const projectsBySlug: Record<string, Project> = Object.fromEntries(
  projects.map((project) => [project.slug, project]),
);

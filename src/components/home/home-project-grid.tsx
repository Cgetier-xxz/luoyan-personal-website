import Image from "next/image";
import Link from "next/link";

import LogoMarquee from "@/components/LogoMarquee";
import { homeShowcaseRows, type HomeShowcaseItem } from "@/data/home-showcase";

type ShowcaseCardProps = {
  item: HomeShowcaseItem;
};

function ShowcaseCard({ item }: ShowcaseCardProps) {
  const content = (
    <>
      <div
        className={`obsidian-project-media obsidian-project-media-${item.size}`}
      >
        <Image
          alt={item.title}
          className={`obsidian-project-image${item.imageClassName ? ` ${item.imageClassName}` : ""}`}
          src={item.cover}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          unoptimized
        />
        <span aria-hidden className="obsidian-project-scrim" />
      </div>

      <div
        className={`obsidian-project-copy obsidian-project-copy-${item.size}`}
      >
        <h3 className="obsidian-project-title">{item.title}</h3>
        <p className="obsidian-project-role">{item.subtitle}</p>
      </div>
    </>
  );

  if (!item.href) {
    return <article className={`obsidian-project-card obsidian-project-card-${item.size}`}>{content}</article>;
  }

  return (
    <Link
      className={`obsidian-project-card obsidian-project-card-${item.size}`}
      href={item.href}
    >
      {content}
    </Link>
  );
}

export function HomeProjectGrid() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="obsidian-projects"
      id="projects"
    >
      <h2 className="sr-only" id="projects-heading">
        Selected work
      </h2>
      <LogoMarquee />

      <div className="obsidian-projects-meta">
        <div className="obsidian-projects-meta-block">
          <p className="obsidian-projects-meta-label">Role:</p>
          <p className="obsidian-projects-meta-value">
            Event design, Visual design, Product design, UX/UI, 3D design,
            Spatial computing
          </p>
        </div>

        <div className="obsidian-projects-meta-block obsidian-projects-meta-block-end">
          <p className="obsidian-projects-meta-label">Work</p>
          <p className="obsidian-projects-meta-value">2024 - Present</p>
        </div>
      </div>

      <div className="obsidian-projects-grid">
        {homeShowcaseRows.map((row, rowIndex) => (
          <div
            className={`obsidian-project-row obsidian-project-row-${rowIndex + 1}`}
            key={`showcase-row-${rowIndex}`}
          >
            {row.map((item) => (
              <ShowcaseCard item={item} key={item.title} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

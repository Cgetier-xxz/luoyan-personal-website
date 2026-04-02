import type { ReactNode } from "react";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";
import type { ProjectCaseStudy } from "@/types/project-case-study";

type ProjectCaseStudyProps = {
  detail: ProjectCaseStudy;
  project: Project;
};

type Artboard = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const assets = {
  hero: "/images/projects/adventurex-2025/hero-bg.png",
  intro: "/images/projects/adventurex-2025/intro-image.png",
  mark: "/images/projects/adventurex-2025/logo-mark.png",
  wordmark: "/images/projects/adventurex-2025/wordmark.svg",
  visualSystemBuild: "/images/projects/adventurex-2025/visual-system-build.png",
  typeCardSpec: "/images/projects/adventurex-2025/type-card-spec.png",
};

const canvasClassName = "max-w-[1200px] px-4 sm:px-6 lg:px-10";

const typographyColumns = [
  [
    {
      sample: "Heading 1",
      meta: "Patika / Medium / Size 2em / Line Height 2.25em",
      className: "font-patika text-[32px] leading-[48px] font-normal",
    },
    {
      sample: "Heading 2",
      meta: "Patika /Blod / Size 1.5em / Line Height 2em",
      className: "font-patika text-[24px] font-bold leading-[32px]",
    },
    {
      sample: "Heading 2",
      meta: "Patika /Medium / Size 1.5em / Line Height 2em",
      className: "font-patika text-[24px] font-medium leading-[32px]",
    },
    {
      sample: "Heading 2",
      meta: "Patika / Regular / Size 1.5em / Line Height 2em",
      className: "font-patika text-[24px] leading-[32px]",
    },
    {
      sample: "Heading 3",
      meta: "Patika / Medium / Size 1.25em / Line Height 1.5em",
      className: "font-patika text-[20px] font-medium leading-[24px]",
    },
    {
      sample: "Paragraph",
      meta: "Patika / Regular / Size 1.25em / Line Height 1.75em",
      className: "font-patika text-[20px] leading-[28px]",
    },
  ],
  [
    {
      sample: "Body",
      meta: "Patika / Regular / Size 1em / Line Height 1.5em",
      className: "font-patika text-[16px] leading-[24px]",
    },
    {
      sample: "Body (Emphasized)",
      meta: "Patika / Medium / Size 1em / Line Height 1.5em",
      className: "font-abeezee text-[16px] leading-[24px]",
    },
    {
      sample: "Note",
      meta: "Patika / Regular / Size 0.875em / Line Height 1em",
      className: "font-patika text-[14px] leading-[20px]",
    },
    {
      sample: "Note",
      meta: "Patika / Regular / Size 0.875em / Line Height 1em",
      className: "font-patika text-[14px] font-bold leading-[20px]",
    },
    {
      sample: "Note",
      meta: "Patika / Light/ Size 0.875em / Line Height 1em",
      className: "font-patika text-[14px] font-light leading-[20px]",
    },
    {
      sample: "CAPTION",
      meta: "Orbix / Regular /  Size 1em / Line Height 1.25em / All Caps",
      className: "font-orbix text-[16px] uppercase tracking-[0.02em] leading-[20px]",
    },
  ],
] as const;

const visualCardsA = [
  {
    src: "/images/projects/adventurex-2025/card-grid-a-01.png",
    alt: "AdventureX visual system card example 1",
    width: 451,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-02.png",
    alt: "AdventureX visual system card example 2",
    width: 452,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-03.png",
    alt: "AdventureX visual system card example 3",
    width: 215,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-04.png",
    alt: "AdventureX visual system card example 4",
    width: 215,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-05.png",
    alt: "AdventureX visual system card example 5",
    width: 215,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-06.png",
    alt: "AdventureX visual system card example 6",
    width: 215,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-07.png",
    alt: "AdventureX visual system card example 7",
    width: 215,
    height: 241,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-a-08.png",
    alt: "AdventureX visual system card example 8",
    width: 215,
    height: 241,
  },
] satisfies Artboard[];

const visualCardsB = [
  {
    src: "/images/projects/adventurex-2025/card-grid-b-01.png",
    alt: "AdventureX visual system card set 9",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-02.png",
    alt: "AdventureX visual system card set 10",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-03.png",
    alt: "AdventureX visual system card set 11",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-04.png",
    alt: "AdventureX visual system card set 12",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-05.png",
    alt: "AdventureX visual system card set 13",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-06.png",
    alt: "AdventureX visual system card set 14",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-07.png",
    alt: "AdventureX visual system card set 15",
    width: 232,
    height: 260,
  },
  {
    src: "/images/projects/adventurex-2025/card-grid-b-08.png",
    alt: "AdventureX visual system card set 16",
    width: 232,
    height: 260,
  },
] satisfies Artboard[];

const emailVerifyBoards = [
  {
    src: "/images/projects/adventurex-2025/email-verify-01.png",
    alt: "AdventureX email verification screen 1",
    width: 553,
    height: 332,
  },
  {
    src: "/images/projects/adventurex-2025/email-verify-02.png",
    alt: "AdventureX email verification screen 2",
    width: 553,
    height: 332,
  },
] satisfies Artboard[];

const invitationBoards = [
  {
    src: "/images/projects/adventurex-2025/email-invitation-01.png",
    alt: "AdventureX invitation email screen 1",
    width: 210,
    height: 560,
  },
  {
    src: "/images/projects/adventurex-2025/email-invitation-02.png",
    alt: "AdventureX invitation email screen 2",
    width: 250,
    height: 560,
  },
] satisfies Artboard[];

const visaBoards = [
  {
    src: "/images/projects/adventurex-2025/visa-01.png",
    alt: "AdventureX visa page view 1",
    width: 404,
    height: 637,
  },
  {
    src: "/images/projects/adventurex-2025/visa-02.png",
    alt: "AdventureX visa page view 2",
    width: 404,
    height: 637,
  },
] satisfies Artboard[];

const responsiveBoards = {
  desktop: [
    {
      src: "/images/projects/adventurex-2025/responsive-desktop-01.png",
      alt: "AdventureX responsive desktop layout 1",
      width: 385,
      height: 270,
    },
    {
      src: "/images/projects/adventurex-2025/responsive-desktop-02.png",
      alt: "AdventureX responsive desktop layout 2",
      width: 385,
      height: 270,
    },
  ] satisfies Artboard[],
  mobile: [
    {
      src: "/images/projects/adventurex-2025/responsive-mobile-01.png",
      alt: "AdventureX responsive mobile layout 1",
      width: 125,
      height: 270,
    },
    {
      src: "/images/projects/adventurex-2025/responsive-mobile-02.png",
      alt: "AdventureX responsive mobile layout 2",
      width: 125,
      height: 270,
    },
  ] satisfies Artboard[],
};

const unitedPortalBoards = [
  {
    src: "/images/projects/adventurex-2025/united-portal-01.png",
    alt: "AdventureX united portal screen 1",
    width: 787,
    height: 552,
  },
  {
    src: "/images/projects/adventurex-2025/united-portal-02.png",
    alt: "AdventureX united portal screen 2",
    width: 787,
    height: 552,
  },
] satisfies Artboard[];

const liveBoards = [
  {
    src: "/images/projects/adventurex-2025/live-01.png",
    alt: "AdventureX live screen 1",
    width: 787,
    height: 552,
  },
  {
    src: "/images/projects/adventurex-2025/live-02.png",
    alt: "AdventureX live screen 2",
    width: 787,
    height: 552,
  },
] satisfies Artboard[];

const evenMoreColumns = [
  [
    {
      src: "/images/projects/adventurex-2025/evenmore-01.png",
      alt: "AdventureX extended touchpoint 1",
      width: 207,
      height: 308,
    },
    {
      src: "/images/projects/adventurex-2025/evenmore-04.png",
      alt: "AdventureX extended touchpoint 4",
      width: 207,
      height: 209,
    },
  ],
  [
    {
      src: "/images/projects/adventurex-2025/evenmore-02.png",
      alt: "AdventureX extended touchpoint 2",
      width: 207,
      height: 328,
    },
    {
      src: "/images/projects/adventurex-2025/evenmore-08.png",
      alt: "AdventureX extended touchpoint 8",
      width: 207,
      height: 280,
    },
  ],
  [
    {
      src: "/images/projects/adventurex-2025/evenmore-03.png",
      alt: "AdventureX extended touchpoint 3",
      width: 206,
      height: 346,
    },
    {
      src: "/images/projects/adventurex-2025/evenmore-07.png",
      alt: "AdventureX extended touchpoint 7",
      width: 206,
      height: 177,
    },
  ],
  [
    {
      src: "/images/projects/adventurex-2025/evenmore-05.png",
      alt: "AdventureX extended touchpoint 5",
      width: 207,
      height: 239,
    },
    {
      src: "/images/projects/adventurex-2025/evenmore-10.png",
      alt: "AdventureX extended touchpoint 10",
      width: 207,
      height: 354,
    },
  ],
  [
    {
      src: "/images/projects/adventurex-2025/evenmore-06.png",
      alt: "AdventureX extended touchpoint 6",
      width: 207,
      height: 355,
    },
    {
      src: "/images/projects/adventurex-2025/evenmore-09.png",
      alt: "AdventureX extended touchpoint 9",
      width: 207,
      height: 264,
    },
  ],
] satisfies Artboard[][];

const evenMoreStack = evenMoreColumns.flat();

const eventBoardsA = [
  {
    src: "/images/projects/adventurex-2025/event-01.png",
    alt: "AdventureX event-site composition 1",
    width: 363,
    height: 540,
  },
  {
    src: "/images/projects/adventurex-2025/event-02.png",
    alt: "AdventureX event-site composition 2",
    width: 363,
    height: 540,
  },
  {
    src: "/images/projects/adventurex-2025/event-03-portrait.png",
    alt: "AdventureX event-site composition 3",
    width: 1556,
    height: 2304,
  },
] satisfies Artboard[];

const eventBoardsB = [
  {
    src: "/images/projects/adventurex-2025/event-04.png",
    alt: "AdventureX event-site composition 4",
    width: 365,
    height: 540,
  },
  {
    src: "/images/projects/adventurex-2025/event-05.png",
    alt: "AdventureX event-site composition 5",
    width: 365,
    height: 540,
  },
  {
    src: "/images/projects/adventurex-2025/event-06.png",
    alt: "AdventureX event-site composition 6",
    width: 365,
    height: 540,
  },
] satisfies Artboard[];

const eventWideBoard = {
  src: "/images/projects/adventurex-2025/event-wide.png",
  alt: "AdventureX event-site wide composition",
  width: 1120,
  height: 558,
} satisfies Artboard;

export function ProjectCaseStudyView({
  detail,
  project,
}: ProjectCaseStudyProps) {
  return (
    <div className="font-pingfang overflow-x-hidden bg-[#060606] px-0 pb-3 pt-3 sm:pb-4 sm:pt-4">
      <div className="story-stack flex flex-col gap-3 sm:gap-4">
      <section className="hero-stage relative h-[72vw] min-h-[18rem] max-h-[42rem] overflow-hidden border-b border-line bg-[#0b0b0b] sm:h-[64vw] sm:min-h-[22rem] md:h-[58vw] lg:h-[720px] lg:max-h-none">
        <div className="absolute inset-0">
          <Image
            alt={project.title}
            className="object-cover object-center opacity-92"
            fill
            priority
            sizes="100vw"
            src={assets.hero}
          />
        </div>
        <div className="hero-scrim absolute inset-0 bg-black/24" />

        <Container className={cn(canvasClassName, "relative h-full")}>
          <div className="font-pingfang absolute right-4 top-6 text-right text-sm leading-6 text-white sm:right-6 sm:top-8 sm:text-base sm:leading-7 lg:right-10 lg:top-10 lg:text-[1.25rem] lg:leading-[1.8]">
            <p className="font-medium">{detail.heroCategory}</p>
            <p className="text-white/[0.6]">{detail.heroYear}</p>
          </div>

          <div className="hero-wordmark absolute left-1/2 top-1/2 w-[min(74vw,32.7rem)] -translate-x-1/2 -translate-y-1/2 sm:w-[min(66vw,32.7rem)] md:w-[min(58vw,32.7rem)] lg:w-[523px]">
            <Image
              alt={`${project.title} wordmark`}
              className="hero-wordmark-image h-auto w-full"
              priority
              src={assets.wordmark}
              width={523}
              height={81}
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-[#101010]">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-0">
          <div className="xl:grid xl:min-h-[720px] xl:grid-cols-[580px_540px] xl:gap-[40px] xl:pl-[40px]">
            <div className="font-pingfang py-10 sm:py-12 lg:py-14 xl:flex xl:min-h-[720px] xl:items-center xl:py-0">
              <div className="grid w-full gap-8 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-8 xl:grid-cols-[231px_329px] xl:gap-[20px]">
                <div className="xl:flex xl:min-h-[656px] xl:w-[231px] xl:flex-col xl:justify-start xl:gap-[52px]">
                  <p className="text-[1.85rem] font-semibold leading-9 text-white sm:text-[2rem] sm:leading-10 xl:text-[24px] xl:leading-[36px]">
                    {project.title}
                  </p>

                  <div className="mt-8 sm:mt-10 xl:mt-0 xl:w-[131px]">
                    <p className="text-[1.2rem] font-medium leading-8 text-white sm:text-[1.25rem] xl:text-[20px] xl:leading-[30px]">
                      Roles
                    </p>
                    <ul className="mt-3 space-y-1 text-[1.05rem] font-normal leading-[1.75] text-[#9a9a9a] sm:text-[1.125rem] sm:leading-[1.7] xl:mt-[8px] xl:space-y-[7px] xl:text-[18px] xl:leading-[27px]">
                      {detail.roles.map((role) => (
                        <li key={role}>{role}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="text-[#a9a9a9] xl:min-h-[656px] xl:w-[329px]">
                  <div className="space-y-7 sm:space-y-8 xl:space-y-[30px]">
                    {detail.intro.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[0.98rem] leading-[1.9rem] sm:text-[1.02rem] sm:leading-[2rem] lg:text-[1.06rem] lg:leading-[2.05rem] xl:text-[16px] xl:leading-[30px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="story-media relative mt-2 aspect-[3/4] min-h-[20rem] overflow-hidden sm:min-h-[24rem] xl:mt-0 xl:h-[720px] xl:w-[540px] xl:min-h-0">
              <Image
                alt={`${project.title} introduction visual`}
                fill
                className="object-cover object-center"
                src={assets.intro}
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) calc(100vw - 80px), 100vw"
              />
              <div className="absolute inset-0 bg-black/50" />
              <div className="absolute left-1/2 top-1/2 h-[132px] w-[156px] -translate-x-1/2 -translate-y-1/2 sm:h-[172px] sm:w-[202px] xl:left-[164px] xl:top-[241px] xl:h-[198px] xl:w-[232px] xl:translate-x-0 xl:translate-y-0">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-contain"
                  src={assets.mark}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-[#101010]">
        <Container className={cn(canvasClassName, "py-8 sm:py-10 xl:py-[32px]")}>
          <div className="flex flex-col gap-10 xl:gap-[52px]">
            <div className="flex w-full items-start justify-between">
              <div className="relative h-10 w-[47px] shrink-0">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]">
                <p className="m-0 leading-[24px] text-white">
                  Visual system
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]">
                  Build
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-9 xl:gap-[36px]">
              <div className="font-pingfang flex flex-col gap-4 sm:gap-5 xl:gap-[20px]">
                <p className="text-[20px] leading-[32px] text-[#f48529] sm:text-[21px] sm:leading-[34px] xl:text-[22px] xl:leading-[36px]">
                  {detail.visualSystem.label}
                </p>
                <p className="max-w-[914px] text-[16px] leading-[30px] text-[#a9a9a9] sm:text-[18px] sm:leading-[32px] xl:text-[20px] xl:leading-[36px]">
                  {detail.visualSystem.description}
                </p>
              </div>

              <VisualSystemBuildBoard />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-[#101010]">
        <Container className={cn(canvasClassName, "py-8 sm:py-10 xl:py-[32px]")}>
          <div className="flex flex-col gap-10 xl:gap-[52px]">
            <div className="flex w-full items-start justify-between">
              <div className="relative h-10 w-[47px] shrink-0">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]">
                <p className="m-0 leading-[24px] text-white">Visual system</p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]">Build</p>
              </div>
            </div>

            <div className="grid gap-10 xl:grid-cols-[658px_minmax(0,1fr)] xl:gap-[52px]">
              <div className="min-w-0">
                <p className="font-pingfang text-[22px] leading-[1.35] text-[#909090]">
                  字体系统
                </p>

                <div className="mt-6 grid gap-10 md:grid-cols-2 xl:mt-[24px] xl:gap-[20px]">
                  {typographyColumns.map((column, index) => (
                    <div
                      key={`column-${index}`}
                      className={cn(
                        "min-w-0",
                        index === 0 ? "space-y-5" : "space-y-[37px]",
                      )}
                    >
                      {column.map((item) => (
                        <div
                          key={`${item.sample}-${item.meta}`}
                          className="w-full max-w-[319px]"
                        >
                          <p className={cn("text-white", item.className)}>
                            {item.sample}
                          </p>
                          <p
                            className={cn(
                              "mt-2 text-[14px] leading-[1.4] text-white/50",
                              item.sample === "CAPTION" && "max-w-[280px]",
                            )}
                          >
                            {item.meta}
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-pingfang text-[22px] leading-[1.35] text-[#909090]">
                  Card 设计规范
                </p>

                <div className="story-media mt-6 flex min-h-[20rem] items-center justify-center rounded-[16px] bg-[#181818] px-6 py-8 sm:px-8 xl:mt-[24px] xl:h-[508px] xl:p-0">
                  <Image
                    alt="AdventureX card specification board"
                    className="h-auto w-full max-w-[342px]"
                    src={assets.typeCardSpec}
                    width={342}
                    height={388}
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="absolute inset-0">
          <Image
            alt=""
            fill
            aria-hidden="true"
            className="pointer-events-none object-cover opacity-20"
            src={assets.hero}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:px-[40px] xl:pb-[24px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[56px]">
            <div className="flex w-full items-start justify-between">
              <div className="relative h-10 w-[47px] shrink-0">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]">
                <p className="m-0 leading-[24px] text-white">Visual system</p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]">Card</p>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-[451px_minmax(0,669px)] xl:gap-x-[8px] xl:gap-y-0">
              <div className="grid gap-8 xl:gap-[52px]">
                {visualCardsA.slice(0, 2).map((artboard) => (
                  <Image
                    key={artboard.src}
                    alt={artboard.alt}
                    className="story-image h-auto w-full"
                    src={artboard.src}
                    width={artboard.width}
                    height={artboard.height}
                  />
                ))}
              </div>

              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-[8px] xl:gap-y-[52px]">
                {visualCardsA.slice(2).map((artboard) => (
                  <Image
                    key={artboard.src}
                    alt={artboard.alt}
                    className="story-image h-auto w-full"
                    src={artboard.src}
                    width={artboard.width}
                    height={artboard.height}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="absolute inset-0">
          <Image
            alt=""
            fill
            aria-hidden="true"
            className="pointer-events-none object-cover opacity-20"
            src={assets.hero}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[39px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[52px]" data-node-id="75:1332">
            <div
              className="flex w-full items-start justify-between xl:h-[44px] xl:w-[1120px]"
              data-node-id="75:1333"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="75:1334">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[128px]"
                data-node-id="75:1335"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="75:1336">
                  Visual system
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="75:1337">
                  Card
                </p>
              </div>
            </div>

            <div className="w-full xl:w-[1120px]" data-node-id="75:1338">
              <div
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[232px_232px_232px_232px] xl:gap-x-[64px] xl:gap-y-[33px]"
                data-node-id="75:1346"
              >
                {visualCardsB.map((artboard, index) => (
                  <Image
                    key={artboard.src}
                    alt={artboard.alt}
                    className="story-image h-auto w-full xl:w-[232px]"
                    data-node-id={
                      ["75:1349", "75:1350", "75:1351", "75:1359", "75:1352", "75:1353", "75:1354", "75:1363"][
                        index
                      ]
                    }
                    src={artboard.src}
                    width={artboard.width}
                    height={artboard.height}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[41px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[52px]" data-node-id="11:57">
            <div
              className="flex w-full items-start justify-between xl:h-[44px] xl:w-[1120px]"
              data-node-id="11:58"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="11:59">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[110px]"
                data-node-id="11:60"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="11:61">
                  Email
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="11:62">
                  Verify Code
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-8 xl:w-[1120px] xl:gap-[32px]" data-node-id="13:79">
              <div
                className="font-pingfang flex max-w-[673px] flex-col gap-6 text-[22px] leading-[36px]"
                data-node-id="11:64"
              >
                <p className="m-0 text-[#f48529]" data-node-id="11:65">
                  体验设计
                </p>
                <p className="m-0 text-[#a9a9a9]" data-node-id="11:66">
                  由于 AdventureX 2025 面向全球开放的战略定位，我在系统设计之初便引入了国际化视野。为了确保海内外申请者均能获得无缝、一致的交互体验，我针对中英文字体在排版、字距及阅读节奏上的本质差异进行了精细化适配，最终实现了中英双语系统的高质量同步交付。
                </p>
              </div>

              <div
                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[553px_553px] xl:gap-[14px]"
                data-node-id="13:82"
              >
                {emailVerifyBoards.map((artboard, index) => (
                  <div
                    key={artboard.src}
                    className="story-media overflow-hidden rounded-[12px] border-2 border-[#303030]"
                    data-node-id={index === 0 ? "13:77" : "13:80"}
                  >
                    <Image
                      alt={artboard.alt}
                      className="h-auto w-full"
                      src={artboard.src}
                      width={artboard.width}
                      height={artboard.height}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[32px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:h-[656px] xl:gap-[52px]" data-node-id="15:94">
            <div
              className="flex w-full items-start justify-between xl:h-[44px] xl:w-[1120px]"
              data-node-id="15:95"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="15:96">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[85px]"
                data-node-id="15:97"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="15:98">
                  Email
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="15:99">
                  Invitation
                </p>
              </div>
            </div>

            <div
              className="flex flex-col gap-8 xl:h-[560px] xl:w-[1120px] xl:flex-row xl:items-start xl:justify-between xl:gap-0"
              data-node-id="15:100"
            >
              <div
                className="font-pingfang flex flex-col gap-8 xl:h-[560px] xl:w-[465px] xl:justify-between"
                data-node-id="17:107"
              >
                <p
                  className="m-0 text-[22px] leading-[30px] text-white"
                  data-node-id="17:108"
                >
                  Invitation letter Email
                </p>

                <div
                  className="space-y-0 text-[20px] leading-[32px] text-[#a9a9a9]"
                  data-node-id="17:109"
                >
                  <p className="m-0">
                    作为申请者通过筛选后的首个官方数字触点，录取邮件的设计承载着“传递仪式感”与“促成席位确认”的双重使命。
                  </p>
                  <p className="m-0">
                    邮件中的按钮、卡片容器以及分割线等元素，均复用了前期构建的“组件库”，保证了用户从收到邮件、点击链接，再到进入 United Portal 确认席位，整个链路的视觉体验无缝衔接。
                  </p>
                  <p className="m-0">同时为通知邮件设计中英双语版本。</p>
                </div>
              </div>

              <div
                className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-[40px] xl:h-[560px] xl:w-[500px]"
                data-node-id="20:117"
              >
                {invitationBoards.map((artboard, index) => (
                  <div
                    key={artboard.src}
                    className={cn(
                      "story-media relative shrink-0 overflow-hidden rounded-[8px] border-2 border-[#303030]",
                      index === 0
                        ? "min-h-[420px] sm:w-[210px] xl:h-[560px]"
                        : "min-h-[420px] sm:w-[250px] xl:h-[560px]",
                    )}
                    data-node-id={index === 0 ? "20:119" : "20:115"}
                  >
                    <Image
                      alt={artboard.alt}
                      fill
                      className="object-cover"
                      src={artboard.src}
                      sizes={index === 0 ? "(min-width: 1280px) 210px, 100vw" : "(min-width: 1280px) 250px, 100vw"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[180%] max-w-none object-cover opacity-10 sm:w-[150%] xl:absolute xl:left-[-291px] xl:top-[-1066px] xl:w-[2048px]"
            src={assets.hero}
            width={2048}
            height={2048}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[31px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="33:92"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="33:93">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]"
                data-node-id="33:94"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="33:95">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="33:96">
                  Visa
                </p>
              </div>
            </div>

            <div className="flex justify-center xl:w-[1120px]">
              <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[404px_404px] xl:gap-[24px]">
                <div
                  className="story-media relative overflow-hidden rounded-[6px] border border-[#303030] xl:h-[637px] xl:w-[404px]"
                  data-node-id="41:202"
                >
                  <Image
                    alt={visaBoards[0].alt}
                    fill
                    className="object-cover object-top"
                    src={visaBoards[0].src}
                    sizes="(min-width: 1280px) 404px, (min-width: 1024px) 40vw, 100vw"
                  />
                </div>

                <div
                  className="story-media relative overflow-hidden rounded-[6px] border border-[#303030] xl:h-[637px] xl:w-[404px]"
                  data-node-id="33:108"
                >
                  <Image
                    alt={visaBoards[1].alt}
                    fill
                    className="object-cover"
                    src={visaBoards[1].src}
                    sizes="(min-width: 1280px) 404px, (min-width: 1024px) 40vw, 100vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[32px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:h-[656px] xl:gap-[52px]" data-node-id="21:128">
            <div
              className="flex w-full items-start justify-between xl:h-[44px] xl:w-[1120px]"
              data-node-id="21:129"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="21:130">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[75px]"
                data-node-id="21:131"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="21:132">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="21:133">
                  Login
                </p>
              </div>
            </div>

            <div
              className="flex flex-col gap-10 xl:h-[560px] xl:w-[1120px] xl:flex-row xl:items-start xl:justify-between xl:gap-0"
              data-node-id="21:134"
            >
              <div
                className="font-pingfang flex max-w-[422px] flex-col gap-5 xl:w-[422px]"
                data-node-id="21:135"
              >
                <p
                  className="m-0 text-[22px] leading-[30px] text-[#f48529]"
                  data-node-id="21:136"
                >
                  {detail.responsive.label}
                </p>
                <p
                  className="m-0 text-[20px] leading-[40px] text-[#a9a9a9]"
                  data-node-id="21:137"
                >
                  {detail.responsive.description}
                </p>
              </div>

              <div
                className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-5 xl:h-[560px] xl:w-[530px]"
                data-node-id="30:26"
              >
                <div className="grid gap-5 xl:w-[385px]" data-node-id="30:22">
                  {responsiveBoards.desktop.map((artboard, index) => (
                    <div
                      key={artboard.src}
                      className="story-media relative overflow-hidden rounded-[6px] border border-[#303030] xl:h-[270px] xl:w-[385px]"
                      data-node-id={index === 0 ? "30:21" : "30:20"}
                    >
                      <Image
                        alt={artboard.alt}
                        fill
                        className="object-cover"
                        src={artboard.src}
                        sizes="(min-width: 1280px) 385px, (min-width: 640px) 60vw, 100vw"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid gap-5 xl:w-[125px]" data-node-id="30:25">
                  {responsiveBoards.mobile.map((artboard, index) => (
                    <div
                      key={artboard.src}
                      className="story-media relative overflow-hidden rounded-[18px] border border-[#303030] xl:h-[270px] xl:w-[125px]"
                      data-node-id={index === 0 ? "30:23" : "30:24"}
                    >
                      <Image
                        alt={artboard.alt}
                        fill
                        className="object-cover"
                        src={artboard.src}
                        sizes="(min-width: 1280px) 125px, 40vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[52px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="30:29"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="30:30">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]"
                data-node-id="30:31"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="30:32">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="30:33">
                  United Portal
                </p>
              </div>
            </div>

            <div className="flex justify-center xl:w-[1120px]">
              <div
                className="story-media relative overflow-hidden rounded-[10px] border-2 border-[#303030] xl:h-[552px] xl:w-[787px]"
                data-node-id="31:50"
              >
                <Image
                  alt={unitedPortalBoards[0].alt}
                  fill
                  className="object-cover"
                  src={unitedPortalBoards[0].src}
                  sizes="(min-width: 1280px) 787px, (min-width: 768px) 75vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[52px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="31:55"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="31:56">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]"
                data-node-id="31:57"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="31:58">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="31:59">
                  United Portal
                </p>
              </div>
            </div>

            <div className="flex justify-center xl:w-[1120px]">
              <div
                className="story-media relative overflow-hidden rounded-[10px] border-2 border-[#303030] xl:h-[552px] xl:w-[787px]"
                data-node-id="31:60"
              >
                <Image
                  alt={unitedPortalBoards[1].alt}
                  fill
                  className="object-cover"
                  src={unitedPortalBoards[1].src}
                  sizes="(min-width: 1280px) 787px, (min-width: 768px) 75vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[52px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="33:71"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="33:72">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[75px]"
                data-node-id="33:73"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="33:74">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="33:75">
                  Live
                </p>
              </div>
            </div>

            <div className="flex justify-center xl:w-[1120px]">
              <div
                className="story-media relative overflow-hidden rounded-[10px] border-2 border-[#303030] xl:h-[552px] xl:w-[787px]"
                data-node-id="33:80"
              >
                <div className="absolute inset-0 overflow-hidden rounded-[10px]">
                  <Image
                    alt={liveBoards[0].alt}
                    src={liveBoards[0].src}
                    width={liveBoards[0].width}
                    height={liveBoards[0].height}
                    sizes="(min-width: 1280px) 787px, (min-width: 768px) 75vw, 100vw"
                    className="absolute left-0 top-[-0.05%] h-[103.18%] w-full max-w-none"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[52px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="33:84"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="33:85">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[75px]"
                data-node-id="33:86"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="33:87">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="33:88">
                  Live
                </p>
              </div>
            </div>

            <div className="flex justify-center xl:w-[1120px]">
              <div
                className="story-media relative overflow-hidden rounded-[10px] border-2 border-[#303030] xl:h-[552px] xl:w-[787px]"
                data-node-id="33:89"
              >
                <div className="absolute inset-0 overflow-hidden rounded-[10px]">
                  <Image
                    alt={liveBoards[1].alt}
                    src={liveBoards[1].src}
                    width={liveBoards[1].width}
                    height={liveBoards[1].height}
                    sizes="(min-width: 1280px) 787px, (min-width: 768px) 75vw, 100vw"
                    className="absolute left-[-0.05%] top-[-0.05%] h-[103.18%] w-full max-w-none"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:px-[40px] xl:pb-[36px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="39:167"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="39:168">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]"
                data-node-id="39:169"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="39:170">
                  Website
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="39:171">
                  Even More
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
              {evenMoreStack.map((artboard) => (
                <div
                  key={artboard.src}
                  className="story-media relative overflow-hidden rounded-[6px] border border-[#303030]"
                >
                  <Image
                    alt={artboard.alt}
                    className="h-auto w-full"
                    src={artboard.src}
                    width={artboard.width}
                    height={artboard.height}
                  />
                </div>
              ))}
            </div>

            <div className="hidden xl:flex xl:w-[1120px] xl:items-start xl:gap-0">
              <div className="flex w-[207px] flex-col gap-[24px]">
                <Figure artboard={evenMoreColumns[0][0]} nodeId="39:175" />
                <Figure artboard={evenMoreColumns[0][1]} nodeId="39:182" />
              </div>

              <div className="ml-[21px] flex w-[207px] flex-col gap-[23px]">
                <Figure artboard={evenMoreColumns[1][0]} nodeId="39:177" />
                <Figure artboard={evenMoreColumns[1][1]} nodeId="39:194" />
              </div>

              <div className="ml-[22px] flex w-[206px] flex-col gap-[24px]">
                <Figure artboard={evenMoreColumns[2][0]} nodeId="39:179" />
                <Figure artboard={evenMoreColumns[2][1]} nodeId="39:191" />
              </div>

              <div className="ml-[22px] flex w-[207px] flex-col gap-[24px]">
                <Figure artboard={evenMoreColumns[3][0]} nodeId="39:185" />
                <Figure artboard={evenMoreColumns[3][1]} nodeId="39:200" />
              </div>

              <div className="ml-[21px] flex w-[207px] flex-col gap-[24px]">
                <Figure artboard={evenMoreColumns[4][0]} nodeId="39:188" />
                <Figure artboard={evenMoreColumns[4][1]} nodeId="39:197" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[180%] max-w-none object-cover opacity-10 sm:w-[150%] xl:absolute xl:left-[-291px] xl:top-[-1066px] xl:w-[2048px]"
            src={assets.hero}
            width={2048}
            height={2048}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[56px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[48px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="37:121"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="37:122">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]"
                data-node-id="37:123"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="37:124">
                  Events Site
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="37:125">
                  Hackathon
                </p>
              </div>
            </div>

            <div
              className="story-gallery focus-gallery grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-[16px]"
              data-node-id="38:133"
            >
              {eventBoardsA.map((artboard, index) => (
                <div
                  key={artboard.src}
                  className="story-media relative overflow-hidden xl:h-[540px]"
                  data-node-id={index === 0 ? "38:132" : index === 1 ? "38:129" : "38:131"}
                >
                  <Image
                    alt={artboard.alt}
                    fill
                    className={cn("object-cover", index === 0 && "object-[17%_30%]")}
                    src={artboard.src}
                    sizes="(min-width: 1280px) 363px, (min-width: 768px) 50vw, 100vw"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[180%] max-w-none object-cover opacity-10 sm:w-[150%] xl:absolute xl:left-[-291px] xl:top-[-1066px] xl:w-[2048px]"
            src={assets.hero}
            width={2048}
            height={2048}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[56px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[48px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1124px]"
              data-node-id="38:140"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="38:141">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]"
                data-node-id="38:142"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="38:143">
                  Events Site
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="38:144">
                  Hackathon
                </p>
              </div>
            </div>

            <div
              className="story-gallery focus-gallery grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-[12px]"
              data-node-id="38:145"
            >
              {eventBoardsB.map((artboard, index) => (
                <div
                  key={artboard.src}
                  className="story-media relative overflow-hidden xl:h-[540px]"
                  data-node-id={index === 0 ? "38:147" : index === 1 ? "38:146" : "38:148"}
                >
                  <Image
                    alt={artboard.alt}
                    fill
                    className={cn(
                      "object-cover",
                      index === 0 && "object-[66%_50%]",
                      index === 1 && "object-[29.5%_50%]",
                      index === 2 && "object-[39.5%_50%]",
                    )}
                    src={artboard.src}
                    sizes="(min-width: 1280px) 365px, (min-width: 768px) 50vw, 100vw"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line bg-[#101010]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[180%] max-w-none object-cover opacity-10 sm:w-[150%] xl:absolute xl:left-[-291px] xl:top-[-1066px] xl:w-[2048px]"
            src={assets.hero}
            width={2048}
            height={2048}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-10 xl:h-[720px] xl:px-[40px] xl:pb-[46px] xl:pt-[32px]">
          <div className="flex flex-col gap-10 xl:gap-[40px]">
            <div
              className="flex w-full items-start justify-between xl:w-[1120px]"
              data-node-id="38:152"
            >
              <div className="relative h-10 w-[47px] shrink-0" data-node-id="38:153">
                <Image
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover"
                  src={assets.mark}
                />
              </div>

              <div
                className="font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px] xl:w-[105px]"
                data-node-id="38:154"
              >
                <p className="m-0 leading-[24px] text-white" data-node-id="38:155">
                  Events Site
                </p>
                <p className="m-0 leading-[24px] text-[#9a9a9a]" data-node-id="38:156">
                  Hackathon
                </p>
              </div>
            </div>

            <div
              className="story-media relative aspect-[1120/558] w-full overflow-hidden xl:h-[558px] xl:w-[1120px] xl:aspect-auto"
              data-node-id="38:162"
            >
              <Image
                alt={eventWideBoard.alt}
                className="absolute inset-0 h-full w-full object-cover xl:inset-auto xl:left-[-3.7%] xl:top-[-36.37%] xl:h-[138.76%] xl:w-[103.7%] xl:max-w-none"
                src={eventWideBoard.src}
                width={eventWideBoard.width}
                height={eventWideBoard.height}
                sizes="(min-width: 1280px) 1120px, 100vw"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}

type BuildFieldProps = {
  label: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  labelClassName?: string;
};

function BuildField({
  label,
  children,
  footer,
  className,
  labelClassName,
}: BuildFieldProps) {
  return (
    <div className={cn("font-patika", className)}>
      <p
        className={cn(
          "mb-[8px] text-[14px] leading-[20px] text-[#fafafa]",
          labelClassName,
        )}
      >
        {label}
      </p>
      {children}
      {footer ? <div className="mt-[8px]">{footer}</div> : null}
    </div>
  );
}

type BuildButtonVariant =
  | "primary"
  | "primaryFocus"
  | "primaryDisabled"
  | "primaryBlack"
  | "danger"
  | "dangerFocus"
  | "neutral"
  | "neutralFocus";

type BuildButtonProps = {
  variant: BuildButtonVariant;
};

function BuildButton({ variant }: BuildButtonProps) {
  const isDanger = variant === "danger" || variant === "dangerFocus";
  const isFocus =
    variant === "primaryFocus" ||
    variant === "dangerFocus" ||
    variant === "neutralFocus";
  const classes = {
    primary:
      "border border-[#ffd2ad] bg-[#f48529] text-white/90",
    primaryFocus:
      "bg-[radial-gradient(circle_at_50%_110%,#efc7a5_0%,#f2a667_50%,#f39548_75%,#f48529_100%)] border border-[#ffd2ad] text-white/90",
    primaryDisabled: "bg-[#9a5e34] text-white/80",
    primaryBlack: "bg-[#371d09] text-[#ffd2ad]",
    danger: "bg-[#6a1919] text-white/90",
    dangerFocus:
      "bg-[radial-gradient(circle_at_50%_110%,#d43333_0%,#a92828_50%,#7f1d1d_100%)] text-white/90",
    neutral: "border border-[#4b4b4e] bg-transparent text-white/90",
    neutralFocus: "border border-[#4b4b4e] bg-[#18181b] text-white/90",
  } satisfies Record<BuildButtonVariant, string>;

  return (
    <div
      className={cn(
        "font-patika flex h-[40px] min-w-[91px] flex-none items-center gap-[4px] rounded-[6px] px-[16px] py-[8px] text-[16px] leading-[24px]",
        classes[variant],
      )}
    >
      {isDanger ? (
        <TrashIcon
          className={cn("h-[16px] w-[16px]", !isFocus && "opacity-60")}
        />
      ) : (
        <PlayIcon
          className={cn(
            "h-[16px] w-[16px]",
            variant === "primaryBlack"
              ? "text-[rgba(255,210,173,0.6)]"
              : !isFocus && "opacity-60",
          )}
        />
      )}
      <span>Label</span>
    </div>
  );
}

function VisualSystemBuildBoard() {
  return (
    <div className="relative rounded-[12px] p-4 sm:p-5 xl:h-[341px] xl:p-0">
      <div className="absolute inset-0">
        <Image
          alt=""
          fill
          aria-hidden="true"
          className="pointer-events-none object-cover opacity-20"
          src={assets.visualSystemBuild}
        />
      </div>

      <div className="relative xl:hidden">
        <div className="grid gap-6">
          <BuildField label="邮箱/Email">
            <div className="flex h-[40px] items-center justify-between rounded-[6px] border border-[#4b4b4e] bg-[#020202] px-[12px]">
              <p className="font-patika text-[16px] leading-[24px] text-[#9f9fa9]">
                Wecome Adventure2025@gmail.com
              </p>
              <ChevronDownIcon className="h-[16px] w-[16px] text-[#9f9fa9]" />
            </div>
          </BuildField>

          <BuildField label="邮箱/Email">
            <div className="flex h-[40px] items-center rounded-[6px] border border-[#4b4b4e] bg-[#2b2b32] px-[12px]">
              <p className="font-patika text-[16px] leading-[24px] text-[#4b4b4e]">
                Wecome Adventure2025@gmail.com
              </p>
            </div>
          </BuildField>

          <BuildField label="验证码/Verify Code">
            <div className="flex gap-[6px]">
              <div className="flex h-[40px] flex-1 items-center rounded-[6px] border border-[#4b4b4e] bg-[#020202] px-[12px] xl:w-[242px] xl:flex-none">
                <p className="font-patika text-[14px] leading-[20px] text-[#9f9fa9]">
                  131 2345 6789
                </p>
              </div>
              <div className="flex h-[40px] flex-1 items-center justify-center gap-[8px] rounded-[6px] border border-[#4b4b4e] bg-[#2b2b32] px-[16px] xl:w-[102px] xl:flex-none">
                <RefreshIcon className="h-[16px] w-[16px] text-[#9f9fa9]" />
                <p className="font-patika text-[14px] leading-[20px] text-[#9f9fa9]">
                  60s
                </p>
              </div>
            </div>
          </BuildField>

          <BuildField
            label="密码/Password"
            footer={
              <div className="flex items-center justify-between text-[14px] leading-[20px]">
                <p className="font-patika font-light text-[#d70f0f]">
                  请输入正确的邮箱
                </p>
                <p className="font-patika text-white">忘记密码？</p>
              </div>
            }
          >
            <div className="rounded-[6px] bg-[#5d320f] p-[8px]">
              <div className="flex h-[40px] items-center justify-between rounded-[6px] border border-[#f48529] bg-[#020202] px-[12px]">
                <p className="font-patika text-[16px] leading-[24px] text-[#fafafa]">
                  |
                </p>
                <EyeOffIcon className="h-[20px] w-[20px] text-[#9f9fa9]" />
              </div>
            </div>
          </BuildField>

          <BuildField label="电话/Phone">
            <div className="flex h-[40px] overflow-hidden rounded-[6px] border border-[#4b4b4e]">
              <div className="flex items-center gap-[4px] bg-[#2b2b32] px-[12px]">
                <p className="font-patika text-[16px] leading-[24px] text-[#9f9fa9]">
                  +86
                </p>
                <ChevronDownIcon className="h-[16px] w-[16px] text-[#9f9fa9]" />
              </div>
              <div className="flex flex-1 items-center bg-[#020202] px-[16px]">
                <p className="font-patika text-[16px] leading-[24px] text-[#9f9fa9]">
                  131 2345 6789
                </p>
              </div>
            </div>
          </BuildField>

          <BuildField label="您的信息">
            <div className="flex h-[80px] flex-col justify-between rounded-[6px] border border-[#4b4b4e] bg-[#020202] px-[12px] py-[8px]">
              <p className="font-patika text-[14px] leading-[20px] text-[#9f9fa9]">
                邮箱/Email
              </p>
              <p className="font-patika self-end text-[11px] leading-[18px] text-[#9f9fa9]">
                0/100
              </p>
            </div>
          </BuildField>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4 xl:mt-[24px] xl:gap-x-[52px]">
          <BuildButton variant="primary" />
          <BuildButton variant="primaryFocus" />
          <BuildButton variant="primaryDisabled" />
          <BuildButton variant="primaryBlack" />
          <BuildButton variant="dangerFocus" />
          <BuildButton variant="danger" />
          <BuildButton variant="neutralFocus" />
          <BuildButton variant="neutral" />
        </div>
      </div>

      <div className="relative hidden h-full xl:block">
        <BuildField label="邮箱/Email" className="absolute left-[14px] top-[14px] w-[350px]">
          <div className="flex h-[40px] items-center justify-between rounded-[6px] border border-[#4b4b4e] bg-[#020202] px-[12px]">
            <p className="font-patika text-[16px] leading-[24px] text-[#9f9fa9]">
              Wecome Adventure2025@gmail.com
            </p>
            <ChevronDownIcon className="h-[16px] w-[16px] text-[#9f9fa9]" />
          </div>
        </BuildField>

        <BuildField
          label="邮箱/Email"
          className="absolute left-[385px] top-[14px] w-[349px]"
          labelClassName="text-[#b0b0b0]"
        >
          <div className="flex h-[40px] items-center rounded-[6px] border border-[#4b4b4e] bg-[#2b2b32] px-[12px]">
            <p className="font-patika text-[16px] leading-[24px] text-[#4b4b4e]">
              Wecome Adventure2025@gmail.com
            </p>
          </div>
        </BuildField>

        <BuildField
          label="验证码/Verify Code"
          className="absolute left-[756px] top-[14px] w-[350px]"
        >
          <div className="flex gap-[6px]">
            <div className="flex h-[40px] w-[242px] items-center rounded-[6px] border border-[#4b4b4e] bg-[#020202] px-[12px]">
              <p className="font-patika text-[14px] font-light leading-[20px] text-[#9f9fa9]">
                131 2345 6789
              </p>
            </div>
            <div className="flex h-[40px] w-[102px] items-center justify-center gap-[8px] rounded-[6px] border border-[#4b4b4e] bg-[#2b2b32] px-[16px]">
              <RefreshIcon className="h-[16px] w-[16px] text-[#9f9fa9]" />
              <p className="font-patika text-[14px] leading-[20px] text-[#9f9fa9]">
                60s
              </p>
            </div>
          </div>
        </BuildField>

        <BuildField
          label="密码/Password"
          className="absolute left-[14px] top-[126px] w-[350px]"
          footer={
            <div className="flex items-center justify-between text-[14px] leading-[20px]">
              <p className="font-patika font-light text-[#d70f0f]">
                请输入正确的邮箱
              </p>
              <p className="font-patika text-white">忘记密码？</p>
            </div>
          }
        >
          <div className="rounded-[6px] bg-[#5d320f] p-[8px]">
            <div className="flex h-[40px] items-center justify-between rounded-[6px] border border-[#f48529] bg-[#020202] px-[12px]">
              <p className="font-patika text-[16px] leading-[24px] text-[#fafafa]">
                |
              </p>
              <EyeOffIcon className="h-[20px] w-[20px] text-[#9f9fa9]" />
            </div>
          </div>
        </BuildField>

        <BuildField label="电话/Phone" className="absolute left-[384px] top-[126px] w-[350px]">
          <div className="flex h-[40px] overflow-hidden rounded-[6px] border-2 border-[#4b4b4e]">
            <div className="flex items-center gap-[4px] bg-[#2b2b32] px-[12px]">
              <p className="font-patika text-[16px] leading-[24px] text-[#9f9fa9]">
                +86
              </p>
              <ChevronDownIcon className="h-[16px] w-[16px] text-[#9f9fa9]" />
            </div>
            <div className="flex flex-1 items-center bg-[#020202] px-[16px]">
              <p className="font-patika text-[16px] leading-[24px] text-[#9f9fa9]">
                131 2345 6789
              </p>
            </div>
          </div>
        </BuildField>

        <BuildField label="您的信息" className="absolute left-[754px] top-[126px] w-[352px]">
          <div className="flex h-[80px] flex-col justify-between rounded-[6px] border border-[#4b4b4e] bg-[#020202] px-[12px] py-[8px]">
            <p className="font-patika text-[14px] leading-[20px] text-[#9f9fa9]">
              邮箱/Email
            </p>
            <p className="font-patika self-end text-[11px] leading-[18px] text-[#9f9fa9]">
              0/100
            </p>
          </div>
        </BuildField>

        <div className="absolute left-[14px] top-[277px] flex items-center gap-[52px]">
          <BuildButton variant="primary" />
          <BuildButton variant="primaryFocus" />
          <BuildButton variant="primaryDisabled" />
          <BuildButton variant="primaryBlack" />
          <BuildButton variant="dangerFocus" />
          <BuildButton variant="danger" />
          <BuildButton variant="neutralFocus" />
          <BuildButton variant="neutral" />
        </div>
      </div>
    </div>
  );
}

type IconProps = {
  className?: string;
};

function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6.5L8 10.5L12 6.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RefreshIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.6 6.2A4.4 4.4 0 1 0 12.2 10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M10.6 3.9H12.5V5.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeOffIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.5 3L17.5 17"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.65 8.5A2.1 2.1 0 0 0 11.5 11.35"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M4.25 6.85C5.8 5.1 7.8 4.17 10 4.17C13.17 4.17 15.9 6.13 17.08 10C16.63 11.5 15.88 12.72 14.93 13.63"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.1 15.45C11.42 15.69 10.72 15.83 10 15.83C6.83 15.83 4.1 13.87 2.92 10C3.26 8.86 3.78 7.86 4.43 7.02"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 4.75L11 8L6 11.25V4.75Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.5 4.5H10.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M6.25 3H9.75"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M4.5 4.5L5 12.25C5.04 12.88 5.57 13.37 6.2 13.37H9.8C10.43 13.37 10.96 12.88 11 12.25L11.5 4.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.75 7V10.75"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M9.25 7V10.75"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

type FigureProps = {
  artboard: Artboard;
  nodeId?: string;
  className?: string;
};

function Figure({ artboard, nodeId, className }: FigureProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[6px] border border-[#303030] bg-[#0b0b0b]",
        className,
      )}
      data-node-id={nodeId}
    >
      <Image
        alt={artboard.alt}
        className="h-auto w-full"
        src={artboard.src}
        width={artboard.width}
        height={artboard.height}
      />
    </figure>
  );
}

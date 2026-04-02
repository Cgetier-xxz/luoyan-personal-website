/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

const heroBackgroundBase = "/images/projects/globe-game-jam-2025/hero-background-base.png";
const heroBackgroundOverlay = "/images/projects/globe-game-jam-2025/hero-background-overlay.png";
const introVisual = "/images/projects/globe-game-jam-2025/intro-visual.png";

const idCardImages = [
  "/images/projects/globe-game-jam-2025/id-card-01.png",
  "/images/projects/globe-game-jam-2025/id-card-02.png",
  "/images/projects/globe-game-jam-2025/id-card-03.png",
  "/images/projects/globe-game-jam-2025/id-card-04.png",
  "/images/projects/globe-game-jam-2025/id-card-05.png",
  "/images/projects/globe-game-jam-2025/id-card-06.png",
  "/images/projects/globe-game-jam-2025/id-card-07.png",
] as const;

const handheldPairImages = [
  ["/images/projects/globe-game-jam-2025/handheld-01-left.png", "/images/projects/globe-game-jam-2025/handheld-01-right.png"],
  ["/images/projects/globe-game-jam-2025/handheld-02-left.png", "/images/projects/globe-game-jam-2025/handheld-02-right.png"],
  ["/images/projects/globe-game-jam-2025/handheld-03-left.png", "/images/projects/globe-game-jam-2025/handheld-03-right.png"],
  ["/images/projects/globe-game-jam-2025/handheld-04-left.png", "/images/projects/globe-game-jam-2025/handheld-04-right.png"],
  ["/images/projects/globe-game-jam-2025/handheld-05-left.png", "/images/projects/globe-game-jam-2025/handheld-05-right.png"],
  ["/images/projects/globe-game-jam-2025/handheld-06-left.png", "/images/projects/globe-game-jam-2025/handheld-06-right.png"],
] as const;

const stickerImages = [
  "/images/projects/globe-game-jam-2025/sticker-01.png",
  "/images/projects/globe-game-jam-2025/sticker-02.png",
] as const;
const signInWall = "/images/projects/globe-game-jam-2025/sign-in-wall.png";

const graphicDesignImages = [
  "/images/projects/globe-game-jam-2025/graphic-design-01-figma.png",
  "/images/projects/globe-game-jam-2025/graphic-design-02-figma.png",
  "/images/projects/globe-game-jam-2025/graphic-design-03-figma.png",
] as const;
const materialCollageImages = [
  "/images/projects/globe-game-jam-2025/material-01-figma.png",
  "/images/projects/globe-game-jam-2025/material-02-figma.png",
  "/images/projects/globe-game-jam-2025/material-03-figma.png",
  "/images/projects/globe-game-jam-2025/material-04-figma.png",
  "/images/projects/globe-game-jam-2025/material-05-figma.png",
  "/images/projects/globe-game-jam-2025/material-06-figma.png",
  "/images/projects/globe-game-jam-2025/material-07-figma.png",
] as const;

const eventWide = "/images/projects/globe-game-jam-2025/event-wide.png";

const eventGridImages = [
  "/images/projects/globe-game-jam-2025/event-grid-01-figma.png",
  "/images/projects/globe-game-jam-2025/event-grid-02-figma.png",
  "/images/projects/globe-game-jam-2025/event-grid-03-figma.png",
  "/images/projects/globe-game-jam-2025/event-grid-04-figma.png",
  "/images/projects/globe-game-jam-2025/event-grid-05-figma.png",
  "/images/projects/globe-game-jam-2025/event-grid-06-figma.png",
] as const;

const closingGroup = "/images/projects/globe-game-jam-2025/closing-group.png";

type Props = {
  project: Project;
};

function Screen({
  children,
  className,
  nodeId,
}: {
  children: ReactNode;
  className?: string;
  nodeId?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line bg-[#151515]",
        className,
      )}
      data-node-id={nodeId}
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: "720px",
      }}
    >
      {children}
    </section>
  );
}

function Media({
  src,
  alt,
  className,
  imgClassName,
  nodeId,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  nodeId?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div
      className={cn("story-media relative overflow-hidden", className)}
      data-node-id={nodeId}
    >
      <img
        alt={alt}
        className={cn("h-full w-full object-cover", imgClassName)}
        decoding="async"
        loading={loading}
        src={src}
      />
    </div>
  );
}

function DesktopCanvas({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative mx-auto hidden h-[720px] w-[1200px] xl:block", className)}>
      {children}
    </div>
  );
}

function EllipseGlow({
  className,
  color,
}: {
  className?: string;
  color: string;
}) {
  return (
    <div className={cn("absolute flex items-center justify-center", className)} aria-hidden="true">
      <div className="-rotate-[15deg]">
        <div
          className="h-[425.913px] w-[819px] rounded-[999px]"
          style={{
            background: `radial-gradient(ellipse at center, ${color} 0%, rgba(0,0,0,0) 70%)`,
            filter: "blur(95px)",
            opacity: 0.95,
          }}
        />
      </div>
    </div>
  );
}

function Eyebrow({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "font-pingfang flex shrink-0 flex-col items-end gap-[10px] whitespace-nowrap text-right text-[20px] leading-[24px]",
        className,
      )}
    >
      <p className="m-0 text-white">{title}</p>
      <p className="m-0 text-[#9a9a9a]">{subtitle}</p>
    </div>
  );
}

export function GlobeGameJamCaseStudyView({ project }: Props) {
  return (
    <div className="font-pingfang overflow-x-hidden bg-[#060606] px-0 pb-3 pt-3 sm:pb-4 sm:pt-4">
      <div className="story-stack flex flex-col gap-3 sm:gap-4">
        <Screen className="hero-stage bg-[#0b0b0b]" nodeId="344:793">
          <div className="relative min-h-[22rem] overflow-hidden bg-[#0b0b0b] xl:mx-auto xl:h-[720px] xl:w-[1200px]">
            <div className="absolute inset-0 bg-[#0b0b0b]" />

            <img
              alt=""
              aria-hidden="true"
              className="absolute left-0 top-0 z-[1] hidden h-[720px] w-[1200px] max-w-none pointer-events-none xl:block"
              decoding="async"
              fetchPriority="high"
              src={heroBackgroundBase}
            />

            <img
              alt=""
              aria-hidden="true"
              className="absolute left-0 top-[-12px] z-[2] hidden h-[720px] w-[1160.5px] max-w-none pointer-events-none xl:block"
              decoding="async"
              fetchPriority="high"
              src={heroBackgroundOverlay}
            />

            <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_48%,rgba(206,197,112,0.12),rgba(11,11,11,0)_30%),linear-gradient(180deg,#0b0b0b_0%,#0b0b0b_100%)] xl:hidden" />

            <div className="absolute right-4 top-6 z-10 text-right sm:right-8 sm:top-8 xl:right-[43px] xl:top-[32px]">
              <p className="font-pingfang text-[1rem] font-medium leading-[1.4] text-white sm:text-[1.125rem] xl:text-[20px] xl:leading-[36px]">Event Design</p>
              <p className="font-pingfang text-[1rem] leading-[1.4] text-[#9a9a9a] sm:text-[1.125rem] xl:text-[20px] xl:leading-[36px]">2025</p>
            </div>
          </div>
        </Screen>

        <Screen className="bg-[#101010]" nodeId="55:451">
          <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-[40px]">
            <div className="xl:grid xl:min-h-[720px] xl:grid-cols-[580px_540px] xl:gap-[40px]">
              <div className="py-10 sm:py-12 xl:flex xl:min-h-[656px] xl:items-center xl:py-0">
                <div className="grid gap-8 sm:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[231px_329px] xl:gap-[20px]">
                  <div className="xl:flex xl:h-[656px] xl:flex-col xl:justify-start xl:gap-[52px]">
                    <p className="text-[1.9rem] font-semibold leading-[1.35] text-white xl:text-[24px] xl:leading-[36px]">
                      Globe Game Jam
                      <br />
                      2025 深圳南山站
                    </p>

                    <div className="xl:w-[131px]">
                      <p className="mt-8 text-[1.25rem] font-medium leading-[1.5] text-white xl:mt-0 xl:text-[20px] xl:leading-[30px]">
                        Roles
                      </p>
                      <div className="mt-3 space-y-1 text-[1.05rem] leading-[1.7] text-[#9a9a9a] xl:mt-[8px] xl:space-y-[7px] xl:text-[18px] xl:leading-[27px]">
                        <p>主视觉设计</p>
                        <p>周边物料设计</p>
                        <p>现场活动执行</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-7 text-[1rem] leading-[1.95] text-[#a9a9a9] xl:space-y-[30px] xl:text-[16px] xl:leading-[30px]">
                    <p>Globe Game Jam 2025 是中国游戏开发者一年一度的限时游戏创作盛典。全球参与者需在活动站点现场等待主题统一公开后，在 48 小时内现场组队从零开始完成一款具备核心玩法且符合主题的游戏 Demo。</p>
                    <p>这是一场与时间赛跑的脑力挑战，更是一个属于热爱游戏的创作者们的狂欢节日。</p>
                    <p>从历年的优秀游戏视觉风格中汲取灵感，最后产出活动身份牌、贴纸、帽子等相关周边，同时筹备优良的活动体验的整体设计方案。</p>
                    <p>同时围绕 Game Jam 核心设计出具有光效与游戏的视觉风格</p>
                  </div>
                </div>
              </div>

              <Media
                alt={`${project.title} introduction visual`}
                className="mt-2 aspect-[3/4] min-h-[20rem] xl:mt-0 xl:h-[720px] xl:min-h-0 xl:w-[540px] rounded-none border-0"
                imgClassName="object-cover"
                loading="eager"
                src={introVisual}
                nodeId="1:54"
              />
            </div>
          </div>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:32">
          <div className="absolute inset-0 xl:hidden">
            <div
              className="absolute inset-[16%_8%_14%_8%] rounded-[999px]"
              style={{
                background: "radial-gradient(ellipse at center, rgba(80,219,0,0.12) 0%, rgba(0,0,0,0) 72%)",
                filter: "blur(72px)",
              }}
            />
          </div>
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:hidden">
            <div className="relative flex flex-col gap-10">
              <div className="grid gap-6 sm:grid-cols-2">
                {idCardImages.slice(0, 4).map((src, index) => (
                  <Media key={src} alt={`Globe Game Jam ID card ${index + 1}`} className="aspect-[206/292] rounded-[8px] border border-white/5" src={src} />
                ))}
                {idCardImages.slice(4).map((src, index) => (
                  <Media key={src} alt={`Globe Game Jam ID card ${index + 5}`} className="aspect-[206/292] rounded-[8px] border border-white/5" src={src} />
                ))}
              </div>
              <div className="flex justify-end">
                <Eyebrow title="Material Design" subtitle="ID Card" />
              </div>
            </div>
          </div>

          <DesktopCanvas>
            <EllipseGlow className="left-[148px] top-[32px] h-[623.373px] w-[901.328px]" color="rgba(80,219,0,0.16)" />
            <div className="absolute left-[52px] top-[40px] h-[640px] w-[1096px]">
              <div className="absolute left-[100px] top-0 flex h-[292px] w-[896px] items-center gap-[24px]">
                {idCardImages.slice(0, 4).map((src, index) => (
                  <div
                    key={src}
                    className="relative h-[292px] w-[206px] shrink-0 overflow-hidden rounded-[8px]"
                    data-node-id={index === 0 ? "56:52" : index === 1 ? "56:51" : index === 2 ? "56:74" : "56:50"}
                  >
                    <img
                      alt={`Globe Game Jam ID card ${index + 1}`}
                      className="h-full w-full object-cover"
                      src={src}
                    />
                  </div>
                ))}
              </div>

              <div className="absolute left-[215px] top-[348px] flex h-[292px] w-[666px] items-center gap-[24px]">
                {idCardImages.slice(4).map((src, index) => (
                  <div
                    key={src}
                    className="relative h-[292px] w-[206px] shrink-0 overflow-hidden rounded-[8px]"
                    data-node-id={index === 0 ? "56:49" : index === 1 ? "56:47" : "56:72"}
                  >
                    <img
                      alt={`Globe Game Jam ID card ${index + 5}`}
                      className="h-full w-full object-cover"
                      src={src}
                    />
                  </div>
                ))}
              </div>

              <Eyebrow className="absolute left-[950px] top-[596px]" title="Material Design" subtitle="ID Card" />
            </div>
          </DesktopCanvas>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:76">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[40px]">
            <div className="flex flex-col gap-[34px]">
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-[562px_562px] xl:gap-x-[34px] xl:gap-y-[58px]">
                {handheldPairImages.map(([left, right], index) => (
                  <div key={`${left}-${right}`} className="grid grid-cols-[46%_54%] gap-4 xl:gap-[18px]">
                    <Media alt={`Handheld card left ${index + 1}`} className="aspect-[264/99] rounded-none border-0 bg-transparent" src={left} />
                    <Media alt={`Handheld card right ${index + 1}`} className="aspect-[315/100] rounded-none border-0 bg-transparent" src={right} />
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Eyebrow title="Material Design" subtitle="Handheld Card" />
              </div>
            </div>
          </div>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:192">
          <div className="absolute inset-0 xl:hidden">
            <div
              className="absolute inset-[16%_8%_14%_8%] rounded-[999px]"
              style={{
                background: "radial-gradient(ellipse at center, rgba(80,219,0,0.1) 0%, rgba(0,0,0,0) 72%)",
                filter: "blur(72px)",
              }}
            />
          </div>
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[40px]">
            <div className="flex flex-col gap-[32px]">
              <div className="grid gap-6 sm:grid-cols-[minmax(0,410fr)_minmax(0,398fr)] xl:hidden">
                <Media alt="Sticker poster 1" className="aspect-[410/564] border-0 bg-transparent" src={stickerImages[0]} />
                <Media alt="Sticker poster 2" className="aspect-[398/564] border-0 bg-transparent" src={stickerImages[1]} />
              </div>

              <div className="flex justify-end">
                <Eyebrow title="Visual" subtitle="Sticker" />
              </div>
            </div>
          </div>

          <DesktopCanvas>
            <EllipseGlow className="left-[148px] top-[32px] h-[623.373px] w-[901.328px]" color="rgba(80,219,0,0.14)" />

            <div className="absolute left-[52px] top-[40px] flex w-[1096px] flex-col items-center gap-[32px]">
              <div className="flex w-full items-start justify-center gap-[32px]">
                <Media alt="Sticker poster 1" className="h-[564px] w-[410px] border-0 bg-transparent" src={stickerImages[0]} />
                <Media alt="Sticker poster 2" className="h-[564px] w-[398px] border-0 bg-transparent" src={stickerImages[1]} />
              </div>

              <div className="flex w-full justify-end">
                <Eyebrow title="Visual" subtitle="Sticker" />
              </div>
            </div>
          </DesktopCanvas>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:226">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(194,255,104,0.08),rgba(21,21,21,0)_38%)]" />
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[40px]">
            <div className="flex flex-col gap-[32px]">
              <Media alt="Globe Game Jam sign-in wall" className="mx-auto aspect-[902/564] w-full max-w-[902px] border-0 bg-transparent" src={signInWall} />

              <div className="flex justify-end">
                <Eyebrow title="Visual" subtitle="Sign-in wall" />
              </div>
            </div>
          </div>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="63:312">
          <div className="absolute inset-0 xl:hidden">
            <div
              className="absolute inset-[16%_8%_14%_8%] rounded-[999px]"
              style={{
                background: "radial-gradient(ellipse at center, rgba(80,219,0,0.1) 0%, rgba(0,0,0,0) 72%)",
                filter: "blur(72px)",
              }}
            />
          </div>
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:hidden">
            <div className="flex flex-col gap-[32px]">
              <div className="grid gap-6 md:grid-cols-3">
                <Media alt="Graphic design poster 1" className="aspect-[250/564] border-0 bg-transparent" src={graphicDesignImages[0]} />
                <Media alt="Graphic design poster 2" className="aspect-[340/500] border-0 bg-transparent" src={graphicDesignImages[1]} />
                <Media alt="Graphic design poster 3" className="aspect-[334/500] border-0 bg-transparent" src={graphicDesignImages[2]} />
              </div>

              <div className="flex justify-end">
                <Eyebrow title="Visual" subtitle="Graphic Design" />
              </div>
            </div>
          </div>

          <DesktopCanvas>
            <EllipseGlow className="left-[148px] top-[32px] h-[623.373px] w-[901.328px]" color="rgba(80,219,0,0.14)" />

            <div className="absolute left-[52px] top-[40px] flex h-[640px] w-[1096px] flex-col items-center gap-[32px]">
              <div className="flex w-full items-start justify-center gap-[32px]">
                <Media alt="Graphic design poster 1" className="h-[564px] w-[250px] border-0 bg-transparent" src={graphicDesignImages[0]} />
                <Media alt="Graphic design poster 2" className="mt-0 h-[500px] w-[340px] border-0 bg-transparent" src={graphicDesignImages[1]} />
                <Media alt="Graphic design poster 3" className="mt-0 h-[500px] w-[334px] border-0 bg-transparent" src={graphicDesignImages[2]} />
              </div>

              <div className="flex w-full justify-end">
                <Eyebrow title="Visual" subtitle="Graphic Design" />
              </div>
            </div>
          </DesktopCanvas>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:214">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[54px]">
            <div className="mx-auto flex w-full max-w-[1113px] flex-col gap-[32px]">
              <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-[287px_minmax(0,1fr)] xl:hidden" data-node-id="56:218">
                <div className="flex flex-col gap-5">
                  <Media
                    alt="Black beanie"
                    className="aspect-[287/278] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[0]}
                  />
                  <Media
                    alt="White beanie"
                    className="aspect-[287/278] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[4]}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,254px)_minmax(0,254px)] xl:grid-cols-none">
                  <Media
                    alt="Black tote bag"
                    className="aspect-[254/340] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[1]}
                  />
                  <Media
                    alt="Black tote on shoulder"
                    className="aspect-[254/340] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[2]}
                  />
                  <Media
                    alt="Red envelope vertical"
                    className="aspect-[211/340] rounded-none border-0 bg-transparent sm:col-span-2 xl:col-span-1"
                    src={materialCollageImages[3]}
                  />
                  <Media
                    alt="Red envelope horizontal one"
                    className="aspect-[373/208] rounded-none border-0 bg-transparent sm:col-span-2"
                    src={materialCollageImages[5]}
                  />
                  <Media
                    alt="Red envelope horizontal two"
                    className="aspect-[373/208] rounded-none border-0 bg-transparent sm:col-span-2"
                    src={materialCollageImages[6]}
                  />
                </div>
              </div>

              <DesktopCanvas className="h-[650px] w-[1200px]">
                <div className="absolute left-[44px] top-0 h-[564px] w-[1113px]" data-node-id="56:218">
                  <Media
                    alt="Black beanie"
                    className="absolute left-0 top-0 h-[278px] w-[287px] rounded-[2px] border-0 bg-transparent"
                    src={materialCollageImages[0]}
                    nodeId="56:233"
                  />
                  <Media
                    alt="White beanie"
                    className="absolute left-0 top-[302px] h-[278px] w-[287px] rounded-[2px] border-0 bg-transparent"
                    src={materialCollageImages[4]}
                    nodeId="56:234"
                  />
                  <Media
                    alt="Black tote bag"
                    className="absolute left-[318px] top-[1px] h-[340px] w-[254px] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[1]}
                    nodeId="61:293"
                  />
                  <Media
                    alt="Black tote on shoulder"
                    className="absolute left-[613px] top-[1px] h-[340px] w-[254px] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[2]}
                    nodeId="61:297"
                  />
                  <Media
                    alt="Red envelope vertical"
                    className="absolute left-[902px] top-[1px] h-[340px] w-[211px] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[3]}
                    nodeId="63:307"
                  />
                  <Media
                    alt="Red envelope horizontal one"
                    className="absolute left-[318px] top-[356px] h-[208px] w-[373px] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[5]}
                    nodeId="62:303"
                  />
                  <Media
                    alt="Red envelope horizontal two"
                    className="absolute left-[740px] top-[356px] h-[208px] w-[373px] rounded-none border-0 bg-transparent"
                    src={materialCollageImages[6]}
                    nodeId="63:309"
                  />
                </div>
              </DesktopCanvas>

              <div className="flex w-full justify-end" data-node-id="56:215">
                <Eyebrow title="Material Design" subtitle="Hat & Canvas bag & Red envelope" />
              </div>
            </div>
          </div>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:235">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[43px]">
            <Media alt="Globe Game Jam on-site view" className="aspect-[1096/633] border-0 bg-transparent" src={eventWide} />
          </div>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:256">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[54px]">
            <div
              className="mx-auto grid w-full max-w-[1096px] grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[238px_409px_409px] xl:grid-rows-[286px_286px] xl:gap-x-[20px] xl:gap-y-[20px]"
              data-node-id="56:256"
            >
              <Media
                alt="Event grid signboard"
                className="h-[286px] rounded-none border-0 bg-transparent xl:col-[1] xl:row-[1]"
                imgClassName="object-cover"
                src={eventGridImages[0]}
              />
              <Media
                alt="Event grid hanging banner"
                className="h-[286px] rounded-none border-0 bg-transparent xl:col-[2] xl:row-[1]"
                imgClassName="object-cover"
                src={eventGridImages[1]}
              />
              <Media
                alt="Event grid badges"
                className="h-[286px] rounded-none border-0 bg-transparent xl:col-[3] xl:row-[1]"
                imgClassName="object-cover"
                src={eventGridImages[2]}
              />
              <Media
                alt="Event grid workshop"
                className="h-[286px] rounded-none border-0 bg-transparent xl:col-[1] xl:row-[2]"
                imgClassName="object-cover"
                src={eventGridImages[3]}
              />
              <Media
                alt="Event grid cat poster"
                className="h-[286px] rounded-none border-0 bg-transparent xl:col-[2] xl:row-[2]"
                imgClassName="object-cover"
                src={eventGridImages[4]}
              />
              <Media
                alt="Event grid tote and hat"
                className="h-[286px] rounded-none border-0 bg-transparent xl:col-[3] xl:row-[2]"
                imgClassName="object-cover"
                src={eventGridImages[5]}
              />
            </div>
          </div>
        </Screen>

        <Screen className="bg-[#151515]" nodeId="56:290">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-[52px] xl:py-[43px]">
            <Media alt={`${project.title} group photo`} className="aspect-[1096/633] border-0 bg-transparent" src={closingGroup} />
          </div>
        </Screen>
      </div>
    </div>
  );
}

export type HomeShowcaseItem = {
  title: string;
  subtitle: string;
  cover: string;
  href?: string;
  imageClassName?: string;
  size: "large" | "small";
};

export const homeShowcaseRows: HomeShowcaseItem[][] = [
  [
    {
      title: "AdventureX 2025",
      subtitle: "单梦终为梦，群梦可成真",
      cover: "/images/home-showcase/adventurex-2025.png",
      href: "/projects/adventurex-2025",
      size: "large",
    },
    {
      title: "Dreamoo",
      subtitle: "记录被你遗忘的三分之一",
      cover: "/images/home-showcase/dreamoo-node-321-224.png",
      size: "small",
    },
    {
      title: "CYTE.Ai",
      subtitle: "一站式图像生成工作流",
      cover: "/images/home-showcase/cyte-ai-node-322-574.png",
      size: "small",
    },
  ],
  [
    {
      title: "桥介数物",
      subtitle: "通用机器人“小脑”研发",
      cover: "/images/home-showcase/qiao-jie-shu-wu-node-322-598.png",
      imageClassName: "obsidian-project-image-qiao-top",
      size: "small",
    },
    {
      title: "Globe Game Jam 2025",
      subtitle: "一年一度全球游戏创作大赛",
      cover: "/images/home-showcase/globe-game-jam-2025.png",
      href: "/projects/globe-game-jam-2025",
      size: "large",
    },
  ],
  [
    {
      title: "WorkWork",
      subtitle: "随时随地工作-数字游民",
      cover: "/images/home-showcase/workwork-node-323-686.png",
      size: "small",
    },
    {
      title: "科荔智能",
      subtitle: "开启Ai的无限可能",
      cover: "/images/home-showcase/keli-intelligence-node-323-661.png",
      imageClassName: "obsidian-project-image-keli-top",
      size: "small",
    },
  ],
];

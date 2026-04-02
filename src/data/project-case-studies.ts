import type { ProjectCaseStudy } from "@/types/project-case-study";

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  "adventurex-2025": {
    slug: "adventurex-2025",
    heroCategory: "Event Design",
    heroYear: "2025",
    roles: [
      "视觉系统负责人",
      "现场活动执行",
      "UI UX Deisgn",
      "Website Design",
    ],
    intro: [
      "作为中国年轻人的第一场黑客松，AdventureX真正扎根中国土壤，不断传播创客文化影响力。",
      "2025年为 AdventureX 举办的第二年，共累计收到近7000份的选手申请报名，最终，八百位申请者脱颖而出，在杭州的五天里，一共完成了一百多个产品的创作与开发。",
      "「单梦中为梦，群梦可成真」",
      "作为AdventureX2025设计团队的一部分视觉设计、网页设计、相关物料设计和现场活动执行，以及与UDL合作重构AdventureX品牌视觉系统。",
    ],
    metrics: [
      {
        value: "18",
        label: "Implemented screens",
      },
      {
        value: "7000+",
        label: "Applications received",
      },
      {
        value: "100+",
        label: "Projects built on site",
      },
    ],
    visualSystem: {
      label: "系统构建",
      description:
        "在 AdventureX 2025 设计团队的核心目标是保障活动在预热、报名、正式启动等全生命周期的用户体验与系统高可用性。为了将活动理念与设计高度融合，我与活动主理人及主视觉设计师深度协同定义设计系统整体视觉语言与调性。基于此，我推行了以“组件化设计系统”为基座的构建策略，确保了产出的一系列网页矩阵在视觉和交互体验上的高度统一。",
      cards: [
        {
          label: "Foundations",
          title: "Token mapping",
          description:
            "把橙色高光、深色层级、边框与文字对比关系整理成统一规则。",
          pattern: "tokens",
          tone: "warm",
        },
        {
          label: "Components",
          title: "Form and entry points",
          description:
            "输入框、按钮、标签与状态信息采用统一反馈逻辑，减少多页面切换的认知成本。",
          pattern: "form",
          tone: "soft",
        },
        {
          label: "Layouts",
          title: "Portal building blocks",
          description:
            "把复杂页面拆成导航、内容区、通知区和信息卡片，便于快速组合与落地。",
          pattern: "dashboard",
          tone: "neutral",
        },
        {
          label: "Delivery",
          title: "Design to implementation",
          description:
            "页面结构从设计稿直接映射到前端组件，方便后续维护与迭代。",
          pattern: "browser",
          tone: "warm",
        },
      ],
    },
    responsive: {
      label: "响应式适配",
      description:
        "考虑到参与者既可能在移动端首次接触活动，也会在桌面端深度使用门户系统，我在设计初期就确立了统一的响应式策略，而不是为不同设备分别制作割裂的页面版本。",
      cards: [
        {
          label: "Desktop",
          title: "Entry and onboarding",
          description:
            "桌面端保留完整的信息层级，让报名、确认和指南浏览更高效。",
          pattern: "browser",
          tone: "neutral",
        },
        {
          label: "Desktop",
          title: "Portal flow",
          description: "复杂流程页通过稳定的导航、模块化卡片和清晰的主次关系承载。",
          pattern: "dashboard",
          tone: "warm",
        },
        {
          label: "Mobile",
          title: "Registration on the go",
          description:
            "在移动端压缩层级与控件密度，优先保障表单与状态信息的可读性。",
          pattern: "mobile",
          tone: "soft",
        },
        {
          label: "Mobile",
          title: "Live updates",
          description:
            "活动进行中，关键信息能以更短路径呈现给到场参与者与远程观众。",
          pattern: "mobile",
          tone: "warm",
        },
      ],
    },
    portalSections: [
      {
        eyebrow: "Website",
        title: "United Portal",
        description:
          "把报名、身份确认、活动资料与后续入口整合进统一门户，视觉与信息结构都围绕“同一个体验入口”来搭建。",
        layout: "feature",
        cards: [
          {
            label: "Core screen",
            title: "Unified access layer",
            description:
              "入口页通过固定导航、阶段信息和重点任务区，帮助参与者快速定位下一步操作。",
            pattern: "dashboard",
            tone: "warm",
          },
          {
            label: "Flow",
            title: "Clear progression",
            description: "状态提示、待办任务和资料入口被压缩到同一视觉节奏里。",
            pattern: "form",
            tone: "neutral",
          },
          {
            label: "System",
            title: "Consistent panels",
            description: "页面中的面板与卡片保持相同边界与高光语言，提升整体一致性。",
            pattern: "browser",
            tone: "soft",
          },
        ],
      },
      {
        eyebrow: "Website",
        title: "Live",
        description:
          "活动直播页延续同一套黑橙视觉语言，在高密度信息和实时状态之间保持克制的层级关系。",
        layout: "feature",
        cards: [
          {
            label: "Live page",
            title: "Broadcast and updates",
            description:
              "直播区、赛程与活动提醒在同一屏中并置，减少参与者跨页面跳转。",
            pattern: "browser",
            tone: "warm",
          },
          {
            label: "Support",
            title: "Navigation and metadata",
            description: "把信息密度控制在可扫描范围内，让状态信息一眼可读。",
            pattern: "tokens",
            tone: "soft",
          },
          {
            label: "Extension",
            title: "Reusable live modules",
            description: "同一批模块还能继续扩展到结果页、通知页与活动资讯页面。",
            pattern: "dashboard",
            tone: "neutral",
          },
        ],
      },
      {
        eyebrow: "Website",
        title: "Even More",
        description:
          "问卷、奖励页、报销页和社媒延展物料都沿用同一套视觉系统，让品牌从门户继续延伸到更多触点。",
        layout: "grid",
        cards: [
          {
            title: "Questionnaire",
            description: "报名后的额外收集流程延续统一输入与反馈样式。",
            pattern: "form",
            tone: "warm",
          },
          {
            title: "Result state",
            description: "成功页和状态页使用相同的模块与情绪色彩，维持一致的预期。",
            pattern: "social",
            tone: "soft",
          },
          {
            title: "Award cards",
            description: "奖励内容和结果展示被整理成更适合传播的版式模块。",
            pattern: "social",
            tone: "neutral",
          },
          {
            title: "Reimbursement",
            description: "流程说明型页面保持高可读性，减少信息噪声。",
            pattern: "browser",
            tone: "soft",
          },
          {
            title: "Social snippets",
            description: "活动传播素材继承相同的边框、色彩与排版逻辑。",
            pattern: "social",
            tone: "warm",
          },
          {
            title: "Poster variations",
            description: "多种比例与渠道下都维持统一辨识度。",
            pattern: "social",
            tone: "neutral",
          },
          {
            title: "Status panels",
            description: "反馈型页面通过统一的反馈层级降低理解成本。",
            pattern: "tokens",
            tone: "soft",
          },
          {
            title: "More touchpoints",
            description: "从问卷到宣发，所有页面都围绕同一套系统扩展。",
            pattern: "browser",
            tone: "warm",
          },
        ],
      },
    ],
    eventSection: {
      eyebrow: "Event Site",
      title: "Hackathon",
      description:
        "现场活动视觉、导视与活动页同样沿用统一语言，让参赛者从线上体验切换到线下场景时不需要重新学习新的表达方式。",
      layout: "triptych",
      cards: [
        {
          title: "Stage visual",
          description: "主舞台与内容展示延续黑橙对比和高能量的线性光感。",
          pattern: "photo",
          tone: "warm",
        },
        {
          title: "Session coverage",
          description: "讲座、分享与现场记录都被纳入同一品牌叙事里。",
          pattern: "photo",
          tone: "neutral",
        },
        {
          title: "Team activity",
          description: "活动现场与网页入口互相呼应，形成完整的参与体验。",
          pattern: "photo",
          tone: "soft",
        },
      ],
    },
    closingGallery: [
      {
        label: "Outcome",
        title: "Stage and keynote",
        description: "品牌语言从屏幕延伸到舞台与活动主视觉，形成统一感知。",
        pattern: "photo",
        tone: "warm",
      },
      {
        label: "Outcome",
        title: "Mentorship and teams",
        description: "现场执行和网页信息系统共同支撑了复杂但清晰的活动节奏。",
        pattern: "photo",
        tone: "neutral",
      },
      {
        label: "Outcome",
        title: "Late-night build energy",
        description: "系统化设计让页面、物料与现场氛围保持在同一故事线里。",
        pattern: "photo",
        tone: "soft",
      },
    ],
    outro:
      "AdventureX 2025 从视觉系统、门户体验到现场活动，最终形成了一套能够贯穿线上与线下的统一设计语言。",
  },
};

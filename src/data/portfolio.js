import {
  BriefcaseBusiness,
  Clapperboard,
  Film,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";

export const navItems = [
  { label: "首页", href: "#hero" },
  { label: "经历", href: "#about" },
  { label: "项目", href: "#projects" },
  { label: "优势", href: "#strengths" },
  { label: "联系", href: "#contact" },
];

export const metrics = [
  { value: "10+", label: "AIGC 项目与试稿经验" },
  { value: "6", label: "AI 短剧 / 复刻项目交付" },
  { value: "1年", label: "合作项目推动成果" },
  { value: "全流程", label: "剧本到成片制作能力" },
];

export const experiences = [
  {
    company: "厦门启元智纪科技服务有限公司",
    role: "AIGC 项目组组长",
    period: "2026.03 - 2026.06",
    detail:
      "负责 AI 视频项目制作统筹、流程规划、任务分配、交付节奏把控及组员技术支持，覆盖短剧、复刻、商业试稿与新人培训。",
  },
  {
    company: "厦门泰北洋博网络有限公司",
    role: "AIGC 视频生成师",
    period: "2026.01 - 2026.03",
    detail:
      "参与 AIGC 解说漫项目制作，负责剧本资产提取、角色与场景资产制作、视频生成、基础剪辑及成片交付。",
  },
];

export const projects = [
  {
    title: "海外 TikTok AI 短剧",
    type: "海外短剧 / 竖屏内容 / AI 视频",
    summary:
      "参与 2 部海外 TikTok AI 短剧制作与交付，负责画面风格适配、镜头内容制作与视频生成。",
    stat: "2 部交付",
    tone: "cyan",
    video: "/media/projects/project-tiktok-short.mp4",
  },
  {
    title: "真人短剧 AI 复刻",
    type: "真人短剧复刻 / 镜头拆解",
    summary:
      "完成真人影像风格复刻、人物与场景一致性控制、镜头拆解及 AI 生成稳定性优化。",
    stat: "2 部复刻",
    tone: "violet",
    video: "/media/projects/project-live-action-replica.mp4",
  },
  {
    title: "奇迹山 AI 承制方评级试稿",
    type: "商业评级试稿 / 独立交付",
    summary:
      "独立完成内容理解、画面规划、提示词设计、视频生成与最终交付，推动公司达成一年期合作。",
    stat: "合作落地",
    tone: "gold",
    video: "/media/projects/project-qijishan-rating.mp4",
    poster: "/media/hero-showcase.jpg",
  },
  {
    title: "AI 音乐 MV",
    type: "AI 音乐视觉 / MV 视频生成",
    summary:
      "参与制作规划、画面风格控制、视频生成与团队协作，探索音乐节奏与 AI 影像氛围结合。",
    stat: "MV 交付",
    tone: "blue",
    video: "/media/projects/project-music-mv.mp4",
  },
  {
    title: "AI 解说漫剧",
    type: "AI 解说漫 / 漫剧视频 / 2D 风格内容",
    summary:
      "完成剧本拆解、资产提取、画面提示词设计、视频生成及成片交付，具备 AI 解说漫剧独立制作能力。",
    stat: "3 部独立完成",
    tone: "green",
    video: "/media/projects/project-ai-narrative-comic.mp4",
  },
  {
    title: "AI 真人短剧",
    type: "AI 真人短剧 / 短剧内容制作",
    summary:
      "参与 AI 真人短剧制作与交付，负责剧本资产提取、画面提示词优化、视频生成与成片交付。",
    stat: "真人短剧",
    tone: "red",
    video: "/media/projects/project-ai-live-short.mp4",
  },
];

export const strengths = [
  {
    icon: Clapperboard,
    title: "AI 视频全流程制作",
    text: "能独立完成剧本拆解、资产提取、分镜规划、提示词设计、视频生成、基础剪辑与交付。",
  },
  {
    icon: Film,
    title: "AI 短剧与真人复刻",
    text: "熟悉短剧节奏、人物一致性、画面风格控制、镜头拆解和真人短剧 AI 复刻流程。",
  },
  {
    icon: Sparkles,
    title: "提示词优化与问题解决",
    text: "针对人物跑偏、服装不一致、场景断层、风格偏差、动作不稳定等生成问题进行优化。",
  },
  {
    icon: UsersRound,
    title: "项目统筹与团队带教",
    text: "具备组长经验，可进行任务分配、进度规划、新人培训、交付节奏把控和技术支持。",
  },
  {
    icon: Target,
    title: "商业试稿与项目交付",
    text: "独立完成多类型 AIGC 商业试稿，能够根据客户需求快速建立风格、资产逻辑与生成方案。",
  },
  {
    icon: BriefcaseBusiness,
    title: "多类型项目适配",
    text: "覆盖 AI 短剧、2D 漫、音乐 MV、裸眼 3D、电商视频、科普视频、真人修仙等方向。",
  },
];

export const MUSIC_VOLUME = 0.11;
export const MODAL_MUSIC_VOLUME = 0.015;

export const tags = [
  "AIGC 视频生成",
  "AI 短剧制作",
  "真人短剧 AI 复刻",
  "剧本拆解",
  "资产提取",
  "提示词优化",
  "分镜规划",
  "图生视频",
  "文生视频",
  "项目统筹",
  "新人培训",
  "商业试稿",
];
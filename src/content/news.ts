/* ---------------------------------------------------------------------------
 * NEWS
 *
 * Sorted by date automatically, newest first. Keep dates in ISO form
 * (YYYY-MM-DD) so the sort is reliable.
 * ------------------------------------------------------------------------- */

export type NewsTag = "publication" | "award" | "talk" | "people" | "grant" | "general";

export type NewsItem = {
  date: string;
  title: string;
  body?: string;
  tag?: NewsTag;
  link?: { href: string; label: string };
};

export const newsTagLabels: Record<NewsTag, string> = {
  publication: "Publication",
  award: "Award",
  talk: "Talk",
  people: "People",
  grant: "Grant",
  general: "News",
};

const entries: NewsItem[] = [
  {
    date: "2026-12-29",
    title: "Hoonjong Jung and Taebeom Cho join the lab",
    body: "Hoonjong Jung (Department of Software) and Taebeom Cho (Department of Mechanical Engineering) join as research interns, starting this winter break.",
    tag: "people",
    link: { href: "/members/", label: "See members" },
  },
  {
    date: "2026-12-17",
    title: "Two papers accepted to ICLR 2027",
    body: "ConAct learns multi-fingered robot hand policies from human videos by treating contact as the action, and FORGE3D generates 3D meshes that stay faithful to partial observations. Both papers will appear at ICLR 2027.",
    tag: "publication",
    link: { href: "/publications/", label: "See publications" },
  },
  {
    date: "2026-12-03",
    title: "Seminar by Rafal Wojdyla on pretraining Marin, an open-source LLM",
    body: "Rafal Wojdyla (Member of Technical Staff, Open Athena) visited Ajou and gave a talk titled \"Marin: Pretraining an Open-Source LLM\". Marin opens up its whole development process, from code and training configs to experiment logs and failed attempts, and in November 2026 finished pretraining Mochi, a 535B-parameter mixture-of-experts model, on 18T tokens. Rafal works on the training infrastructure and data behind that run.",
    tag: "talk",
    link: { href: "https://github.com/marin-community/marin", label: "Marin on GitHub" },
  },
  {
    date: "2026-12-01",
    title: "New members joining in spring 2027",
    body: "Junhyuk Jeon will join the lab as an M.S. student, and Gyeongmun Go and Ju Ho Lee as research interns, starting in spring 2027.",
    tag: "people",
    link: { href: "/members/", label: "See members" },
  },
  {
    date: "2026-09-26",
    title: "Pose6DAug accepted to NeurIPS 2026",
    body: "Our paper on physically plausible multi-view object swapping for robot data augmentation will appear at NeurIPS 2026.",
    tag: "publication",
    link: { href: "/publications/", label: "See publication" },
  },
  {
    date: "2026-09-16",
    title: "Now recruiting graduate and undergraduate students",
    body: "Positions are open for M.S., Ph.D., and integrated students, and for Ajou undergraduates looking for a semester-long research project.",
    tag: "people",
    link: { href: "/join/", label: "See open positions" },
  },
  {
    date: "2026-09-01",
    title: "Body, Object, and Motion Lab opens at Ajou University",
    body: "The lab joins the Department of Software, working on robot learning and high-dimensional computer vision.",
    tag: "general",
  },
];

export const news: NewsItem[] = [...entries].sort((a, b) => b.date.localeCompare(a.date));

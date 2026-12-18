/* ---------------------------------------------------------------------------
 * RESEARCH AREAS
 *
 * The three areas are the three letters of the lab's name. Order here is the
 * order shown on /research; `featured` areas also appear on the home page.
 * Each area lists its papers by id from `publications.json`, newest first;
 * /research shows them under the area, and an unknown id fails the build.
 * ------------------------------------------------------------------------- */

export type ResearchArea = {
  slug: string;
  /** The B, O, or M of BOM — rendered as the large marker on the card. */
  letter: string;
  title: string;
  /** One or two sentences — used on cards, the home page, and /research. */
  summary: string;
  /** Ids from `publications.json`, in the order shown on /research. */
  publications: string[];
  /** Used on home cards. Stored in /public/media/research/, named after the slug. */
  image?: { src: string; alt: string };
  featured?: boolean;
};

export const researchAreas: ResearchArea[] = [
  {
    slug: "body",
    letter: "B",
    title: "Body — Dexterous Manipulation and Robot Learning",
    summary:
      "Policies for multi-fingered robot hands learned from human demonstrations, and the data and progress signals that make them learn well.",
    publications: ["conact-2026", "ape-2026", "dexterous-point-policy-2026", "pose6daug-2026"],
    image: {
      src: "/media/research/body.webp",
      alt: "A multi-fingered robotic hand holding a yellow cube on a lab bench, beside a depth camera and a monitor showing a simulated grasp.",
    },
    featured: true,
  },
  {
    slug: "object",
    letter: "O",
    title: "Object — 3D and 4D Reconstruction",
    summary:
      "Recovering and generating the 3D shape of objects and scenes, and how it changes over time, from ordinary images and video.",
    publications: ["forge3d-2026", "track3r-2025", "mc2-2024"],
    image: {
      src: "/media/research/object.webp",
      alt: "A clay pitcher on a turntable in front of a camera and a calibration checkerboard, with its reconstructed 3D model on a monitor.",
    },
    featured: true,
  },
  {
    slug: "motion",
    letter: "M",
    title: "Motion — Tracking and Forecasting",
    summary:
      "Following where every point in a scene goes, and predicting where moving agents will go next.",
    publications: ["trackime-2024", "k-centered-2022", "lapred-2021", "diverse-admissible-2020", "seq2seq-2018"],
    image: {
      src: "/media/research/motion.webp",
      alt: "A monitor showing point tracks following a hand as it moves a blue cube, recorded by a camera on a tripod.",
    },
    featured: true,
  },
];

export const featuredResearch = researchAreas.filter((area) => area.featured);

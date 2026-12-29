/* ---------------------------------------------------------------------------
 * SITE CONFIGURATION
 *
 * Every value here is live on the site. `contact.office` and `contact.phone`
 * are optional — leave either blank and that line is dropped from the address
 * block rather than rendering empty.
 * ------------------------------------------------------------------------- */

export const site = {
  /** Shows a "draft content" banner site-wide. */
  draft: false,

  /** Short name used in the header wordmark and page titles. */
  name: "BOM Lab",

  /** The lab's expanded name. */
  fullName: "Body, Object, and Motion Lab",

  /** One line that answers "what does this lab do?" — shown in the hero. */
  tagline: "Machines that understand bodies, objects, and the motion between them.",

  /** Used for <meta name="description"> and social previews. */
  description:
    "The Body, Object, and Motion Lab at Ajou University builds efficient algorithms for robot learning and high-dimensional computer vision — dexterous hand policies, 3D and 4D reconstruction, and video motion estimation.",

  university: "Ajou University",
  department: "Department of Software",

  url: "https://bom.ajou.ac.kr",

  /** The group of AI labs at Ajou that BOM Lab belongs to; linked from the hero and footer. */
  group: {
    name: "Ajou AI Group",
    short: "AAIG",
    url: "https://ajouaigroup.github.io/",
  },

  /** Shown in the hero and on the join page while the lab is forming. */
  recruiting: {
    active: true,
    label: "Now recruiting graduate and undergraduate students",
  },

  contact: {
    email: "seonghyp@ajou.ac.kr",
    /**
     * The lab room, written the way Ajou's English pages name the building
     * (산학원 in Korean). Optional; prepended to the address block in the
     * footer and on /join.
     */
    office: "Industry-University Cooperation Building 436",
    /** Optional; omitted from the site entirely when blank. */
    phone: "",
    /** Street address only — the department and university are printed separately. */
    address: [
      "Ajou University, 206 World cup-ro",
      "Yeongtong-gu, Suwon 16499, Republic of Korea",
    ],
    mapUrl: "https://maps.google.com/?q=Ajou+University",
  },

  links: {
    scholar: "https://scholar.google.com/citations?user=ZRKX9B0AAAAJ",
    github: "",
    linkedin: "https://www.linkedin.com/in/seonghyp",
  },

  /**
   * Author strings that belong to this lab. Any author in `publications.ts`
   * matching one of these is emphasized in the publication list. Add each
   * student's name here as they join and publish.
   */
  labAuthors: [
    "Seong Hyeon Park",
    "Junhyuk Jeon",
    "Kyungmoon Ko",
    "Ju Ho Lee",
    "Hoonjong Jung",
    "Taebeom Cho",
  ],
} as const;

export type Site = typeof site;

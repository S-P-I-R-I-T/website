export const teamName = "S.P.I.R.I.T";
export const school = {
  name: "Dongtan High School",
  nameKo: "동탄고등학교",
  region: "Hwaseong, Gyeonggi-do, South Korea",
  regionKo: "경기도 화성시",
};

export const contactEmail = "ftc.spirit@gmail.com";

/**
 * Winter look: snow over the site and the emblem in a Santa hat. "winter" turns it on from
 * December to February (Korea time); "on" / "off" force it.
 */
export const snow: "winter" | "on" | "off" = "winter";

/** Shortcut bar above the cards on the home page. Set to null to hide it. */
export const announcement: { label: string; href: string } | null = {
  label: "Biobuzz Tacticsim",
  href: "https://biobuzz.tacticsim.app/",
};

export type HeroPhoto = {
  src: string;
  alt: string;
  /** CSS object-position, to keep the subject in frame. Defaults to center. */
  position?: string;
};

/** Photos that rotate behind the Home hero, in order. Add more here. */
export const heroPhotos: HeroPhoto[] = [
  {
    src: "/images/hero/KLAbiobuzzHERO.jpg",
    alt: "S.P.I.R.I.T with both robots at the Advance Insights Challenge",
    position: "50% 58%",
  },
  {
    src: "/images/hero/KLA25324HERO.jpg",
    alt: "Team 25324 on stage after placing 2nd at the Advance Insights Challenge",
    position: "54% 62%",
  },
  {
    src: "/images/hero/KRCdecodeHERO.jpg",
    alt: "Team 25324 receiving the Finalist Alliance Award at the 2025–2026 Korea Robot Championship",
    position: "42% 88%",
  },
  {
    src: "/images/hero/KRCdecodeHERO2.jpg",
    alt: "S.P.I.R.I.T in the pits at the Korea Robot Championship",
    position: "42% 42%",
  },
  {
    src: "/images/hero/SHTmeetHERO.jpg",
    alt: "S.P.I.R.I.T members gathered around a laptop",
    position: "52% 38%",
  },
];

export type Application = {
  id: string;
  title: string;
  /** Korean title. Falls back to the English one when left out. */
  titleKo?: string;
  /** Which team(s) this call is for, e.g. "25324" or "25323 · 25324". */
  team?: string;
  /** A sentence or two about who should apply. */
  description?: string;
  descriptionKo?: string;
  /** Fields being recruited, shown as chips, e.g. ["Hardware", "Software"]. */
  roles?: string[];
  rolesKo?: string[];
  /** "YYYY-MM-DD". After this date the call moves to "Closed" on its own. */
  deadline?: string;
  /** Set to true to close a call early, before (or without) a deadline. */
  closed?: boolean;
  formUrl: string;
};

/**
 * Recruitment calls shown on /apply. To open a new one, add an entry at the top
 * with its Google Form link; to close one, set a deadline or `closed: true`.
 */
export const applications: Application[] = [];

export const navigationLinks = [
  { href: "/", label: "Home", labelKo: "홈" },
  { href: "/about", label: "About", labelKo: "소개" },
  { href: "/awards", label: "Awards", labelKo: "수상" },
  { href: "/contact", label: "Contact", labelKo: "연락처" },
] as const;

export const firstTeams = [
  { number: "25324", href: "https://ftc-events.firstinspires.org/team/25324" },
  { number: "25323", href: "https://ftc-events.firstinspires.org/team/25323" },
] as const;

export const socialLinks = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ftc_spirit",
    href: "https://www.instagram.com/ftc_spirit/",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@team25324",
    href: "https://www.youtube.com/@team25324",
  },
] as const;

export type Member = {
  nameKo: string;
  nameEn: string;
  roleKo: string;
  roleEn: string;
  /** Path under /public. Leave undefined when there is no photo yet. */
  image?: string;
};

export type TeamSection = {
  id: string;
  title: string;
  titleKo: string;
  caption: string;
  captionKo: string;
  members: Member[];
};

export const teamSections: TeamSection[] = [
  {
    id: "mentors",
    title: "Coach & Mentors",
    titleKo: "코치 · 멘토",
    caption: "Support",
    captionKo: "지도",
    members: [
      {
        nameKo: "최성원",
        nameEn: "Sungwon Choi",
        roleKo: "코치",
        roleEn: "Coach",
        image: "/images/face/S.W Choi.png",
      },
      {
        nameKo: "유준선",
        nameEn: "Junseon Yu",
        roleKo: "코치",
        roleEn: "Coach",
        image: "/images/face/J.S Yu.png",
      },
    ],
  },
  {
    id: "25324",
    title: "S.P.I.R.I.T 25324",
    titleKo: "S.P.I.R.I.T 25324",
    caption: "FTC Team 25324",
    captionKo: "FTC 팀 25324",
    members: [
      {
        nameKo: "한은율",
        nameEn: "Eunyul Han",
        roleKo: "팀장 · 하드웨어",
        roleEn: "Leader · Hardware",
        image: "/images/face/E.Y Han.png",
      },
      {
        nameKo: "송하은",
        nameEn: "Haeun Song",
        roleKo: "하드웨어",
        roleEn: "Hardware",
        image: "/images/face/H.E Song.png",
      },
      {
        nameKo: "박서우",
        nameEn: "Seowoo Park",
        roleKo: "소프트웨어",
        roleEn: "Software",
        image: "/images/face/S.W Park.png",
      },
      {
        nameKo: "정현준",
        nameEn: "Hyunjun Jeong",
        roleKo: "하드웨어",
        roleEn: "Hardware",
      },
      {
        nameKo: "최우성",
        nameEn: "Woosung Choi",
        roleKo: "하드웨어",
        roleEn: "Hardware",
      },
      {
        nameKo: "이유찬",
        nameEn: "Yuchan Lee",
        roleKo: "하드웨어",
        roleEn: "Hardware",
      },
      {
        nameKo: "최서진",
        nameEn: "Seojin Choi",
        roleKo: "하드웨어",
        roleEn: "Hardware",
      },
    ],
  },
  {
    id: "25323",
    title: "S.P.I.R.I.T 25323",
    titleKo: "S.P.I.R.I.T 25323",
    caption: "FTC Team 25323",
    captionKo: "FTC 팀 25323",
    members: [
      {
        nameKo: "지민건",
        nameEn: "Mingeon Ji",
        roleKo: "팀장 · 하드웨어",
        roleEn: "Leader · Hardware",
        image: "/images/face/M.G Ji.jpg",
      },
      {
        nameKo: "정성원",
        nameEn: "Sungwon Jeong",
        roleKo: "하드웨어",
        roleEn: "Hardware",
        image: "/images/face/S.W Jeong.png",
      },
      {
        nameKo: "김하늘",
        nameEn: "Haneul Kim",
        roleKo: "소프트웨어",
        roleEn: "Software",
      },
      {
        nameKo: "이다훈",
        nameEn: "Dahoon Lee",
        roleKo: "하드웨어",
        roleEn: "Hardware",
        image: "/images/face/D.H Lee.png",
      },
      {
        nameKo: "서민규",
        nameEn: "Mingyu Seo",
        roleKo: "하드웨어",
        roleEn: "Hardware",
        image: "/images/face/M.G Seo.png",
      },
      {
        nameKo: "이명재",
        nameEn: "Myungjae Lee",
        roleKo: "하드웨어",
        roleEn: "Hardware",
        image: "/images/face/M.J Lee.png",
      },
      {
        nameKo: "성우현",
        nameEn: "Woohyun Sung",
        roleKo: "소프트웨어",
        roleEn: "Software",
        image: "/images/face/W.H Sung.png",
      },
    ],
  },
];

export type AwardImage = { src: string; alt: string };

export type AwardSeason = {
  year: number;
  season: string;
  /** "Event — Award". */
  awards: string[];
  /** Korean versions of awards, in the same order. Missing entries fall back to English. */
  awardsKo?: string[];
  notes: { href: string; label: string; labelKo?: string }[];
  images: AwardImage[];
};

/** Newest season first. */
export const awardSeasons: AwardSeason[] = [
  {
    year: 2026,
    season: "BIOBUZZ",
    awards: ["Advance Insight Challenge — 2nd Place Ranking"],
    awardsKo: ["Advance Insight Challenge — 랭킹 2위"],
    notes: [],
    images: [
    ],
  },
  {
    year: 2025,
    season: "DECODE",
    awards: ["Advance Insight Challenge — 2nd Place Engineering Note","Korea Robot Championship — Finalist Alliance Captain"],
    awardsKo: ["Advance Insight Challenge — 엔지니어링 노트 2위", "코리아 로봇 챔피언십 — 결승 얼라이언스 캡틴"],
    notes: [],
    images: [
      { src: "/images/awards/2025/robot.png", alt: "DECODE 2025 robot" },
      { src: "/images/awards/2025/design.png", alt: "DECODE 2025 robot CAD design" },
    ],
  },
  {
    year: 2024,
    season: "INTO THE DEEP",
    awards: [
      "Korea Robot Championship — 3rd Place Inspire Award",
      "Korea Robot Championship — Finalist Alliance Captain",
      "World Championship — Qualified, Representing South Korea",
    ],
    awardsKo: [
      "코리아 로봇 챔피언십 — Inspire Award 3위",
      "코리아 로봇 챔피언십 — 결승 얼라이언스 캡틴",
      "월드 챔피언십 — 한국 대표 출전",
    ],
    notes: [{ href: "/notes/2024.pdf", label: "Engineering Notebook", labelKo: "엔지니어링 노트" }],
    images: [
      { src: "/images/awards/2024/robot.png", alt: "INTO THE DEEP 2024 robot" },
      { src: "/images/awards/2024/design.png", alt: "INTO THE DEEP 2024 robot CAD design" },
    ],
  },
  {
    year: 2023,
    season: "CENTERSTAGE",
    awards: [
      "Korea Robot Championship — Control Award",
      "Korea Robot Championship — Finalist Alliance Captain",
    ],
    awardsKo: ["코리아 로봇 챔피언십 — Control Award", "코리아 로봇 챔피언십 — 결승 얼라이언스 캡틴"],
    notes: [],
    images: [],
  },
];

export function seasonRange(year: number) {
  return `${year}–${String(year + 1).slice(2)}`;
}

export const site = {
  name: "SuDiMaKaVeLi",
  shortName: "SU DI",
  tagline: "Gospel. Ghetto. Grace.",
  url: "https://sudi-makaveli.vercel.app",
  description:
    "Sudi Makaveli (SuDiMaKaVeLi) is a Kenyan gospel & hip-hop artist turning street stories into praise.",
  email: "booking@sudimakaveli.com",
  location: "Nairobi, Kenya",
  genre: "Gospel • Hip-Hop • Urban",
  links: {
    youtube: "https://www.youtube.com/channel/UC7WuWVr_P6y3JGW2rQkFrcg",
    tiktok: "https://www.tiktok.com/@sudi_makaveli",
  },
};

export type Video = {
  id: string;
  title: string;
  feat?: string;
  date: string;
  description: string;
  featured?: boolean;
};

export const videos: Video[] = [
  {
    id: "eus9fICjDvg",
    title: "Siwachochi",
    feat: "Mr. Whosaid",
    date: "Nov 9, 2026",
    description:
      "The newest single — a defiant anthem from the city to the cross.",
    featured: true,
  },
  {
    id: "XKOY3UIZDKY",
    title: "Ghetto Gospel",
    date: "Sep 8, 2026",
    description: "Faith forged in the streets and lifted into praise.",
  },
  {
    id: "IzXnS-5sob8",
    title: "Kijana Ya God",
    date: "Aug 27, 2026",
    description: "A bold declaration of identity: a child of God, unashamed.",
  },
  {
    id: "TSIUdeqlrgU",
    title: "Light or Darkness",
    feat: "LPC BigKING",
    date: "Jul 25, 2026",
    description: "A choice laid bare, featuring LPC BigKING.",
  },
  {
    id: "EpMPHAzR-hI",
    title: "Sweet Sana",
    feat: "Biggy",
    date: "Jun 23, 2026",
    description: "A smooth collaboration with Biggy on the sweetness of grace.",
  },
  {
    id: "TvYeZ_10J_8",
    title: "In Christ Alone",
    date: "Jun 3, 2026",
    description: "A worship-rooted anthem resting on the solid rock.",
  },
  {
    id: "5_V9uEvcyZI",
    title: "Praise the Almighty",
    feat: "MABLETY",
    date: "Oct 22, 2025",
    description: "An uplifting call to worship featuring MABLETY.",
  },
  {
    id: "ptKaJfQ2MHw",
    title: "Struggling",
    date: "Aug 5, 2025",
    description: "An honest look at the grind, held together by faith.",
  },
];

export const featured = videos.find((v) => v.featured) ?? videos[0];

export const thumb = (id: string) =>
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const watchUrl = (id: string) =>
  `https://www.youtube.com/watch?v=${id}`;

export const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}`;

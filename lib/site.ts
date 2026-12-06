export const site = {
  name: "SuDiMaKaVeLi",
  shortName: "SU DI",
  tagline: "Gospel. Ghetto. Grace.",
  description:
    "Kenyan gospel & hip-hop artist turning street stories into praise.",
  email: "booking@sudimakaveli.com",
  location: "Nairobi, Kenya",
  genre: "Gospel • Hip-Hop • Urban",
  links: {
    youtube: "https://www.youtube.com/channel/UC7WuWVr_P6y3JGW2rQkFrcg",
    tiktok: "https://www.tiktok.com/@sudi_makaveli",
    instagram: "https://www.instagram.com/",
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
    id: "XKOY3UIZDKY",
    title: "Ghetto Gospel",
    date: "Sep 8, 2026",
    description:
      "The latest release — faith forged in the streets and lifted into praise.",
    featured: true,
  },
  {
    id: "IzXnS-5sob8",
    title: "Kijana Ya God",
    date: "Aug 27, 2026",
    description: "A bold declaration of identity: a child of God, unashamed.",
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
];

export const featured = videos.find((v) => v.featured) ?? videos[0];

export const thumb = (id: string) =>
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const watchUrl = (id: string) =>
  `https://www.youtube.com/watch?v=${id}`;

export const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}`;

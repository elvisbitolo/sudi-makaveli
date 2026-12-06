import { site, videos, watchUrl } from "@/lib/site";

export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: site.name,
    alternateName: ["Sudi Makaveli", site.shortName],
    description: site.description,
    url: site.url,
    image: `${site.url}/og.png`,
    genre: ["Gospel", "Hip-Hop", "Urban Gospel"],
    sameAs: [site.links.youtube, site.links.tiktok],
    track: videos.map((video) => ({
      "@type": "MusicRecording",
      name: video.feat ? `${video.title} (feat. ${video.feat})` : video.title,
      url: watchUrl(video.id),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

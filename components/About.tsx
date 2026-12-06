import Image from "next/image";
import { featured, site, thumb } from "@/lib/site";

const facts = [
  { label: "Genre", value: site.genre },
  { label: "Based in", value: site.location },
  { label: "Collaborations", value: "Biggy" },
  { label: "Latest release", value: featured.title },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <div className="relative aspect-[4/5]">
              <Image
                src={thumb(featured.id)}
                alt={`${site.name} — artist photo placeholder`}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-3xl font-bold text-white">
                  {site.shortName}
                </p>
                <p className="text-sm uppercase tracking-[0.2em] text-gold-400">
                  {site.tagline}
                </p>
              </div>
            </div>
          </div>
          <div
            aria-hidden
            className="absolute -bottom-5 -right-5 -z-10 h-40 w-40 rounded-full bg-gold-500/20 blur-2xl"
          />
        </div>

        <div>
          <p className="eyebrow">The story</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Faith from the ground up
          </h2>

          <div className="mt-6 space-y-4 text-zinc-300">
            <p>
              {site.name} is a Kenyan gospel and hip-hop artist turning street
              stories into worship. Raised on rhythm and rooted in faith, his
              sound sits where the block meets the altar — honest, raw and
              unafraid.
            </p>
            <p>
              From the gritty reflections of <span className="text-white">Ghetto Gospel</span>{" "}
              and the proud declaration of <span className="text-white">Kijana Ya God</span>,
              to the smooth <span className="text-white">Sweet Sana</span> with Biggy and
              the worship of <span className="text-white">In Christ Alone</span>, every
              release carries one message: grace reaches everywhere.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-gold-500 pl-5 font-display text-xl italic text-white">
            “Gospel. Ghetto. Grace.”
          </blockquote>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs uppercase tracking-widest text-zinc-500">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

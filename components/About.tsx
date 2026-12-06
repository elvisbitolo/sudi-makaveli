import Image from "next/image";
import { featured, site, thumb } from "@/lib/site";

const facts = [
  { label: "Genre", value: site.genre },
  { label: "Based in", value: site.location },
  { label: "Collaborations", value: "Mr. Whosaid, Biggy, LPC BigKING, MABLETY" },
  { label: "Featured release", value: featured.title },
];

const values = [
  {
    number: "01",
    title: "Real stories",
    text: "Music that speaks to everyday life, real experiences and the places that shape us.",
  },
  {
    number: "02",
    title: "Faith at the centre",
    text: "A gospel foundation expressed through contemporary hip-hop and an urban sound.",
  },
  {
    number: "03",
    title: "Grace for everyone",
    text: "A message that hope, purpose and faith are not limited by where your story begins.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <div className="relative aspect-[4/5]">
                <Image
                  src={thumb(featured.id)}
                  alt={`${site.name} — featured music artwork`}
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
            <div aria-hidden className="absolute -bottom-5 -right-5 -z-10 h-40 w-40 rounded-full bg-gold-500/20 blur-2xl" />
          </div>

          <div>
            <p className="eyebrow">The story</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Faith from the ground up
            </h2>

            <div className="mt-6 space-y-4 leading-relaxed text-zinc-300">
              <p>
                {site.name}, also known as Sudi Makaveli, is a Nairobi-based
                Kenyan gospel and hip-hop artist whose sound brings together
                urban influence and a message of faith. His creative identity is
                captured in three words: Gospel. Ghetto. Grace.
              </p>
              <p>
                The music moves across different expressions of that identity.
                <span className="text-white"> Ghetto Gospel</span> brings the
                central theme into focus, while
                <span className="text-white"> Kijana Ya God</span> speaks to
                identity and belonging. The newest single,{" "}
                <span className="text-white">Siwachochi</span>, with Mr.
                Whosaid, and{" "}
                <span className="text-white">Light or Darkness</span>, with LPC
                BigKING, add a defiant, collaborative edge, while{" "}
                <span className="text-white">Sweet Sana</span> featuring Biggy
                and <span className="text-white"> In Christ Alone</span> point
                toward worship and the foundation of faith.
              </p>
              <p>
                This is music for listeners who appreciate honest expression,
                contemporary African sounds and songs with a message. The aim
                is simple: make faith part of the conversation, without
                pretending that real life is simple.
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

        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="eyebrow">More than a sound</p>
            <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Music with a message.
            </h3>
            <p className="mt-4 leading-relaxed text-zinc-400">
              Every listener brings a different story. The music creates room
              for those stories while keeping its focus on faith, identity and
              the possibility of a new direction.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.number} className="card p-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-400">
                  {value.number}
                </p>
                <h4 className="mt-4 font-display text-xl font-bold text-white">
                  {value.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

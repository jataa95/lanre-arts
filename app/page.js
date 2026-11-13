import Link from "next/link";
import HeroCollage from "@/components/HeroCollage";
import ScrollText from "@/components/ScrollText";
import ImageReveal from "@/components/ImageReveal";
import Reveal from "@/components/Reveal";
import LazyVideo from "@/components/LazyVideo";
import JournalGrid from "@/components/JournalGrid";
import WorkSpecs from "@/components/WorkSpecs";
import { works, journal } from "@/data/site";

export default function Home() {
  const [featured, ...rest] = works;

  return (
    <>
      <HeroCollage />

      {/* Statement */}
      <section className="px-4 py-[18vh] md:px-[5%]">
        <ScrollText
          className="serif-display max-w-[16ch] text-[clamp(2.8rem,7.4vw,8.5rem)] leading-[0.98]"
          text="*Lanre* is a sculptor who shapes cultural and biblical figures into metaphors for *identity,* *transformation,* *ambition* and *becoming.*"
        />
      </section>

      {/* Featured work */}
      <section className="px-4 pb-[16vh] md:px-5" aria-labelledby="featured">
        <div className="mb-6 flex items-end justify-between border-b border-ink/15 pb-3">
          <p className="label uppercase">Selected work</p>
          <Link href="/works" className="label link-underline">All works</Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-5">
          <Link href={`/works/${featured.slug}`} className="group md:col-span-7">
            <ImageReveal
              src={featured.cover}
              alt={`${featured.title} (${featured.subtitle})`}
              width={1080}
              height={1440}
              sizes="(min-width: 768px) 58vw, 100vw"
              className="aspect-[4/5]"
              imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.03]"
            />
          </Link>
          <div className="flex flex-col justify-between gap-10 md:col-span-4 md:col-start-9">
            <Reveal>
              <h2 id="featured" className="serif-display text-[clamp(3rem,5.4vw,6rem)]">
                {featured.title}
                <span className="block italic text-ink/70">({featured.subtitle})</span>
              </h2>
              <div className="mt-8 space-y-3 font-serif text-[22px] italic leading-snug text-ink/85">
                {featured.statement.map((s) => (
                  <p key={s}>{s}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mb-6 aspect-[3/4] w-1/2 overflow-hidden">
                <LazyVideo src={featured.video.src} poster={featured.video.poster} className="h-full w-full object-cover" />
              </div>
              <WorkSpecs work={featured} />
              <Link
                href={`/works/${featured.slug}`}
                className="label mt-8 inline-flex items-center gap-3 border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone"
              >
                View the work →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink px-4 py-[14vh] text-bone md:px-5" aria-labelledby="process">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-5">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label uppercase text-bone/60">From the studio</p>
              <h2 id="process" className="serif-display mt-5 text-[clamp(3rem,6vw,7rem)]">
                A sneak peek into <em>Olanrewaju’s</em> work.
              </h2>
              <p className="mt-8 max-w-sm text-bone/75">
                Every figure begins in clay — blocked in by hand, built up coil by coil, the face found slowly
                with tools and thumbs.
              </p>
              {rest[0] && (
                <Link href={`/works/${rest[0].slug}`} className="label link-underline mt-8 inline-block">
                  {rest[0].title} →
                </Link>
              )}
            </Reveal>
          </div>
          <Reveal className="md:col-span-4 md:col-start-8" delay={0.1}>
            <video
              src="/media/elder-process.mp4"
              poster="/media/elder-process-poster.jpg"
              controls
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full bg-black object-cover"
            />
            <p className="label mt-3 text-bone/60">Studio reel — sound on</p>
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      <section className="px-4 pb-[16vh] pt-[14vh] md:px-1.5" aria-labelledby="journal">
        <h2 id="journal" className="serif-display mb-6 px-0 text-[clamp(3rem,5vw,5.5rem)] md:px-3.5">
          Journal
        </h2>
        <JournalGrid posts={journal} />
        <div className="mt-16 flex justify-center">
          <Link href="/journal" className="label bg-stone px-4 py-3 transition-colors hover:bg-ink hover:text-bone">
            All journal
          </Link>
        </div>
      </section>
    </>
  );
}

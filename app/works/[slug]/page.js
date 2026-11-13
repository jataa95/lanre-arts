import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import WorkSpecs from "@/components/WorkSpecs";
import { works, getWork, workLabel, site } from "@/data/site";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: workLabel(work),
    description: work.statement.join(" "),
    openGraph: { images: [work.cover] },
  };
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const idx = works.indexOf(work);
  const next = works[(idx + 1) % works.length];
  const [hero, ...gallery] = work.gallery;

  return (
    <article className="px-4 pb-[14vh] pt-28 md:px-5">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-5">
        <header className="md:sticky md:top-28 md:col-span-5 md:self-start">
          <Reveal>
            <p className="label uppercase text-mute">
              <Link href="/works" className="link-underline">Works</Link> / {work.year || "—"}
            </p>
            <h1 className="serif-display mt-5 text-[clamp(3.2rem,6.4vw,7.5rem)]">
              {work.title}
              {work.subtitle && <span className="block italic text-ink/65">({work.subtitle})</span>}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 max-w-md space-y-3 font-serif text-[23px] italic leading-snug">
              {work.statement.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
            <WorkSpecs work={work} className="mt-10 max-w-md" />
            <p className="label mt-8 text-mute">
              {site.fullName} — {site.role}
            </p>
            {site.email ? (
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${workLabel(work)}`)}`}
                className="label mt-6 inline-flex border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone"
              >
                Enquire about this work
              </a>
            ) : (
              <Link
                href="/contact"
                className="label mt-6 inline-flex border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone"
              >
                Enquire about this work
              </Link>
            )}
          </Reveal>
        </header>

        <div className="flex flex-col gap-1.5 md:col-span-7">
          <ImageReveal src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} sizes="(min-width: 768px) 58vw, 100vw" priority />

          {work.scripture && (
            <Reveal className="py-[12vh] text-center">
              <blockquote className="serif-display mx-auto max-w-[14ch] text-[clamp(2.4rem,4.6vw,5rem)]">
                “{work.scripture.text}”
              </blockquote>
              <p className="label mt-6 uppercase text-mute">{work.scripture.ref}</p>
            </Reveal>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            {work.video && (
              <Reveal className="col-span-2 sm:col-span-1">
                <video
                  src={work.video.src}
                  poster={work.video.poster}
                  controls={work.video.sound}
                  autoPlay={!work.video.sound}
                  muted={!work.video.sound}
                  loop={!work.video.sound}
                  playsInline
                  preload="metadata"
                  className="aspect-[3/4] w-full bg-ink object-cover"
                />
              </Reveal>
            )}
            {gallery.map((g, i) => {
              const tiles = gallery.length + (work.video ? 1 : 0);
              const wide = tiles % 2 === 1 && i === gallery.length - 1;
              return (
                <figure key={g.src} className={wide ? "col-span-2" : "col-span-2 sm:col-span-1"}>
                  <ImageReveal src={g.src} alt={g.alt} width={g.w} height={g.h} sizes={wide ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 30vw, 100vw"} className={wide ? "" : "aspect-[3/4]"} />
                  {g.caption && <figcaption className="label mt-2 text-mute">{g.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {next && next.slug !== work.slug && (
        <Link href={`/works/${next.slug}`} className="group mt-[16vh] grid grid-cols-12 items-end gap-5 border-t border-ink/15 pt-5">
          <p className="label col-span-12 uppercase text-mute md:col-span-3">Next work</p>
          <h2 className="serif-display col-span-8 text-[clamp(2.6rem,7vw,8rem)] group-hover:italic md:col-span-6">
            {next.title}
          </h2>
          <div className="col-span-4 overflow-hidden md:col-span-2 md:col-start-11">
            <Image src={next.cover} alt="" width={540} height={720} sizes="20vw" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
          </div>
        </Link>
      )}
    </article>
  );
}

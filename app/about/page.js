import Link from "next/link";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import ScrollText from "@/components/ScrollText";
import { site, themes } from "@/data/site";

export const metadata = { title: "About", description: site.description };

export default function AboutPage() {
  return (
    <div className="pb-[14vh] pt-28">
      <section className="grid grid-cols-1 gap-10 px-4 md:grid-cols-12 md:gap-5 md:px-5">
        <Reveal className="md:col-span-7">
          <p className="label uppercase text-mute">About</p>
          <h1 className="serif-display mt-5 text-[clamp(3.4rem,8vw,9rem)]">
            Olanrewaju <em>Oladapo</em>
          </h1>
          <p className="mt-6 font-serif text-[24px] italic text-ink/75">{site.role}</p>
        </Reveal>
        <div className="md:col-span-4 md:col-start-9 md:row-span-2">
          <ImageReveal
            src="/media/process-24.jpg"
            alt="Olanrewaju Oladapo at work on a clay bust in the studio"
            width={720}
            height={1080}
            sizes="(min-width: 768px) 33vw, 100vw"
            priority
            className="aspect-[2/3]"
          />
          <p className="label mt-2 text-mute">In the studio</p>
        </div>
        <Reveal className="max-w-xl space-y-5 text-[17px] leading-relaxed md:col-span-6" delay={0.1}>
          <p>
            Olanrewaju Oladapo — known as Lanre — is a contemporary African sculptor. He uses cultural and biblical
            figures as metaphors for identity, transformation, ambition and becoming.
          </p>
          <p>
            Working from clay by hand, he builds figures that carry the weight of heritage — beads, headwraps,
            closed eyes and lifted chins — and resolves them in fiberglass and patina. His recent work,{" "}
            <Link href="/works/becoming-before-being" className="underline underline-offset-4">
              Becoming Before Being (Esther)
            </Link>
            , reflects on the quiet transformation that happens before purpose becomes visible.
          </p>
        </Reveal>
      </section>

      <section className="px-4 py-[18vh] md:px-[5%]">
        <ScrollText
          className="serif-display max-w-[18ch] text-[clamp(2.6rem,6.6vw,7.5rem)]"
          text="We often mistake *preparation* for delay — but they are not the same."
        />
      </section>

      <section className="px-4 md:px-5">
        <div className="grid grid-cols-2 border-t border-ink/15 md:grid-cols-4">
          {themes.map((t, i) => (
            <Reveal key={t} delay={i * 0.08} className="border-b border-ink/15 py-6 pr-4 md:border-b-0">
              <p className="label text-mute">0{i + 1}</p>
              <p className="serif-display mt-3 text-[clamp(2rem,3.2vw,3.4rem)] capitalize italic">{t}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/works" className="label border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone">
            View works
          </Link>
          <Link href="/contact" className="label border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone">
            Commissions &amp; enquiries
          </Link>
        </div>
      </section>
    </div>
  );
}

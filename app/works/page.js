import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { works } from "@/data/site";

export const metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <div className="px-4 pb-[16vh] pt-28 md:px-5">
      <Reveal>
        <h1 className="serif-display text-[clamp(4rem,14vw,16rem)]">
          Wor<em>ks</em>
        </h1>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-x-1.5 gap-y-14 md:grid-cols-2">
        {works.map((w, i) => (
          <Reveal key={w.slug} delay={i * 0.1} className={i % 2 ? "md:mt-[20vh]" : ""}>
            <Link href={`/works/${w.slug}`} className="group block">
              <div className="overflow-hidden">
                <Image
                  src={w.cover}
                  alt={`${w.title}${w.subtitle ? ` (${w.subtitle})` : ""}`}
                  width={1080}
                  height={1440}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority={i === 0}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h2 className="serif-display text-[clamp(2rem,3.4vw,3.6rem)] group-hover:italic">
                  {w.title}
                  {w.subtitle && <span className="text-ink/60"> ({w.subtitle})</span>}
                </h2>
                <span className="label shrink-0 text-mute">{w.year}</span>
              </div>
              {w.materials.length > 0 && <p className="label mt-2 text-mute">{w.materials.join(", ")}</p>}
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

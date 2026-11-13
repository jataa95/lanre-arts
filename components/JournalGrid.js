import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";

export default function JournalGrid({ posts }) {
  return (
    <div className="grid grid-cols-1 gap-x-1.5 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
      {posts.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "md:mt-24" : ""}>
          <Link href={`/journal/${p.slug}`} className="group block">
            <div className="overflow-hidden">
              <Image
                src={p.cover}
                alt=""
                width={1080}
                height={1440}
                sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
              />
            </div>
            <p className="label mt-3 uppercase text-mute">{p.kicker}</p>
            <h3 className="mt-1.5 text-[13px] uppercase leading-snug tracking-[0.01em]">
              <span className="link-underline">{p.title}</span>
            </h3>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

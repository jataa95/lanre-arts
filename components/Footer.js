import Link from "next/link";
import { site, works } from "@/data/site";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    // Curtain reveal on desktop: the footer sits fixed behind the page and is
    // uncovered as the last section scrolls away.
    <div
      className="relative md:h-[100svh]"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="md:fixed md:bottom-0 md:h-[100svh] md:w-full">
        <FooterInner />
      </div>
    </div>
  );
}

function FooterInner() {
  const year = 2026;
  return (
    <footer className="flex h-full flex-col justify-between gap-16 bg-stone px-4 pb-4 pt-6 md:px-5">
      <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-12">
        <div className="col-span-2 font-serif text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.02] md:col-span-6">
          <p>
            <em>Lanre</em> is a sculptor.
            <br />
            <em>Lanre</em> is a storyteller.
          </p>
          <p className="mt-6">
            Figures of <em>faith</em> and <em>culture</em>,
            <br />
            shaped into <em>becoming</em>.
          </p>
        </div>

        <FooterCol title="Works" className="md:col-span-2 md:col-start-7">
          {works.map((w) => (
            <Link key={w.slug} href={`/works/${w.slug}`} className="link-underline">
              {w.title}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Explore" className="md:col-span-2">
          <Link href="/works" className="link-underline">All works</Link>
          <Link href="/journal" className="link-underline">Journal</Link>
          <Link href="/about" className="link-underline">About</Link>
        </FooterCol>
        <FooterCol title="Connect" className="md:col-span-2">
          <Link href="/contact" className="link-underline">Contact</Link>
          {site.email && (
            <a href={`mailto:${site.email}`} className="link-underline">Email</a>
          )}
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-underline">
              {s.label}
            </a>
          ))}
        </FooterCol>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <Wordmark className="-mb-[0.18em] text-[clamp(6rem,24vw,26rem)]" />
        <p className="label text-ink/70 md:pb-3">
          © {year} {site.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }) {
  return (
    <div className={className}>
      <p className="label mb-4 text-ink/60">{title}</p>
      <div className="flex flex-col items-start gap-1 text-[15px]">{children}</div>
    </div>
  );
}

import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import { site } from "@/data/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="grid min-h-[100svh] grid-cols-1 gap-10 px-4 pb-[12vh] pt-28 md:grid-cols-12 md:gap-5 md:px-5">
      <div className="md:col-span-7">
        <Reveal>
          <h1 className="serif-display text-[clamp(4rem,12vw,13rem)]">
            Let’s <em>talk.</em>
          </h1>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed">
            For acquisitions, commissions, exhibitions and press, get in touch with the studio of {site.fullName}.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 grid max-w-xl grid-cols-1 gap-8 border-t border-ink/15 pt-6 sm:grid-cols-2">
          {site.email && (
            <div>
              <p className="label uppercase text-mute">Email</p>
              <a href={`mailto:${site.email}`} className="link-underline mt-2 inline-block font-serif text-[26px]">
                {site.email}
              </a>
            </div>
          )}
          <div>
            <p className="label uppercase text-mute">Follow</p>
            <ul className="mt-2 space-y-1 font-serif text-[26px]">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label uppercase text-mute">Studio</p>
            <p className="mt-2 font-serif text-[26px]">{site.location}</p>
          </div>
        </Reveal>
      </div>

      <div className="md:col-span-4 md:col-start-9">
        <ImageReveal
          src="/media/esther-profile.jpg"
          alt="Becoming Before Being (Esther), detail"
          width={720}
          height={960}
          sizes="(min-width: 768px) 33vw, 100vw"
          priority
          className="aspect-[3/4]"
        />
        <p className="label mt-2 text-mute">Becoming Before Being (Esther), detail</p>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { site, works, workLabel } from "@/data/site";
import Plus from "./Plus";
import { lockScroll } from "./SmoothScroll";

const ease = [0.16, 1, 0.3, 1];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(0);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    lockScroll(open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <nav className="label flex items-center justify-between px-4 py-4 md:px-5" aria-label="Main">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="works-menu"
            className="pointer-events-auto flex items-center gap-3"
          >
            <Plus open={open} />
            <span>{open ? "Close" : "Works"}</span>
          </button>

          <Link href="/" className="pointer-events-auto absolute left-1/2 -translate-x-1/2 font-serif text-[17px] tracking-tight md:hidden">
            Lanre
          </Link>

          <div className="hidden items-center gap-[22vw] md:flex">
            <p className="pointer-events-auto">
              <NavLink href="/journal">Journal</NavLink> <span className="opacity-60">/</span>{" "}
              <NavLink href="/about">About</NavLink> <span className="opacity-60">/</span>{" "}
              <NavLink href="/works">All</NavLink>
            </p>
            <Link href="/contact" className="pointer-events-auto flex items-center gap-3">
              <span>Contact</span>
              <Plus />
            </Link>
          </div>
          <Link href="/contact" className="pointer-events-auto flex items-center gap-3 md:hidden">
            <span>Contact</span>
          </Link>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="works-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Works"
            className="fixed inset-0 z-40 overflow-y-auto bg-bone"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="grid min-h-full grid-cols-1 gap-10 px-4 pb-10 pt-24 md:grid-cols-12 md:px-5">
              <ul className="md:col-span-7">
                {works.map((w, i) => (
                  <motion.li
                    key={w.slug}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease }}
                    className="border-t border-ink/15 last:border-b"
                  >
                    <Link
                      href={`/works/${w.slug}`}
                      onMouseEnter={() => setHovered(i)}
                      onFocus={() => setHovered(i)}
                      className="group flex items-baseline justify-between gap-6 py-4"
                    >
                      <span className="serif-display text-[clamp(2.5rem,6vw,5.5rem)] transition-[font-style] group-hover:italic">
                        {w.title}
                      </span>
                      <span className="label shrink-0 text-mute">
                        {w.subtitle}
                        {w.year ? `, ${w.year}` : ""}
                      </span>
                    </Link>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="label flex gap-6 pt-6"
                >
                  <Link href="/works" className="link-underline">All works</Link>
                  <Link href="/journal" className="link-underline">Journal</Link>
                  <Link href="/about" className="link-underline">About</Link>
                  <Link href="/contact" className="link-underline">Contact</Link>
                </motion.li>
              </ul>

              <div className="relative hidden md:col-span-4 md:col-start-9 md:block">
                <div className="sticky top-24 aspect-[3/4] w-full overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={hovered}
                      className="absolute inset-0"
                      initial={{ clipPath: "inset(100% 0 0 0)" }}
                      animate={{ clipPath: "inset(0% 0 0 0)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease }}
                    >
                      <Image
                        src={works[hovered].cover}
                        alt={workLabel(works[hovered])}
                        fill
                        sizes="33vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="label mt-3">{site.fullName}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");
  return (
    <Link href={href} className={active ? "underline underline-offset-4" : "link-underline"}>
      {children}
    </Link>
  );
}

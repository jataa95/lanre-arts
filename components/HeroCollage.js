"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { collage, site } from "@/data/site";
import Wordmark from "./Wordmark";
import LazyVideo from "./LazyVideo";

const ease = [0.16, 1, 0.3, 1];

// Each column starts at a different height and drifts at its own speed.
const columns = [
  { top: "md:pt-[15vh]", speed: -180, hideMobile: true },
  { top: "pt-[14vw] md:pt-[33vh]", speed: -40 },
  { top: "md:pt-[24vh]", speed: -260, front: true },
  { top: "pt-[8vw] md:pt-[37vh]", speed: -90 },
  { top: "md:pt-[16vh]", speed: -220, hideMobile: true },
];

export default function HeroCollage() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  return (
    <section ref={ref} className="relative overflow-hidden pb-24 pt-14 md:pb-40" aria-label="Introduction">
      {/* Wordmark + tagline */}
      <div className="pointer-events-none relative z-10 px-4 pb-8 pt-6 md:absolute md:inset-x-0 md:top-[15vh] md:p-0">
        <div className="md:ml-[18%] md:flex md:items-start md:gap-4">
          <motion.h1
            initial={{ y: "40%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease }}
          >
            <Wordmark className="text-[30vw] md:text-[clamp(7rem,17vw,22rem)] md:-mt-[0.12em]" />
            <span className="sr-only">{site.fullName}, {site.role}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-2 max-w-[16rem] text-[15px] leading-tight md:mt-0 md:text-[17px]"
          >
            Olanrewaju Oladapo.
            <br />
            {site.tagline}
          </motion.p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 px-0 md:grid-cols-[0.62fr_1.45fr_1.45fr_1.45fr_0.62fr]">
        {columns.map((col, ci) => (
          <Column
            key={ci}
            items={collage[ci]}
            col={col}
            index={ci}
            progress={scrollYProgress}
            reduce={reduce}
          />
        ))}
      </div>
    </section>
  );
}

function Column({ items, col, index, progress, reduce }) {
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : col.speed * 2]);
  return (
    <motion.div
      style={{ y }}
      className={`flex flex-col gap-1.5 ${col.top} ${col.hideMobile ? "hidden md:flex" : ""} ${col.front ? "relative z-20" : ""}`}
    >
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.3, delay: 0.25 + index * 0.08 + i * 0.12, ease }}
        >
          <Tile item={item} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function Tile({ item }) {
  const media = item.video ? (
    <LazyVideo
      src={item.video}
      poster={item.poster}
      className="block h-auto w-full"
    />
  ) : (
    <Image
      src={item.src}
      alt={item.label || ""}
      width={item.w}
      height={item.h}
      sizes="(min-width: 768px) 25vw, 33vw"
      priority={item.priority}
      className="block h-auto w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
    />
  );

  if (!item.href) return <div className="overflow-hidden">{media}</div>;
  return (
    <Link href={item.href} className="group block">
      <div className="overflow-hidden">{media}</div>
      <p className="label mt-2 px-0.5 opacity-80 group-hover:opacity-100">{item.label}</p>
    </Link>
  );
}

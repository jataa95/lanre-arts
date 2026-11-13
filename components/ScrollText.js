"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Large statement whose words fade from faint to solid as it scrolls through
// the viewport. Wrap words in *asterisks* to set them in italic.
export default function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className} aria-label={text.replaceAll("*", "")}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const italic = children.startsWith("*");
  const clean = children.replaceAll("*", "");
  // Keep punctuation after a closing asterisk upright.
  const [, body = clean, tail = ""] = italic ? children.match(/^\*([^*]+)\*(.*)$/) || [] : [];
  return (
    <motion.span aria-hidden style={{ opacity }} className="inline-block whitespace-pre">
      {italic ? (
        <>
          <em>{body}</em>
          {tail}{" "}
        </>
      ) : (
        `${clean} `
      )}
    </motion.span>
  );
}

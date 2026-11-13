"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Image that wipes up into view, with a slow zoom-out as it lands.
export default function ImageReveal({ src, alt, width, height, sizes = "100vw", priority, className = "", imgClassName = "" }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}

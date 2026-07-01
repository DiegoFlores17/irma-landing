"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SixPack() {
  return (
    <section
      id="six-pack"
      className="relative flex min-h-[42vh] w-full items-stretch overflow-hidden bg-irma-naranja sm:min-h-[50vh] md:min-h-screen"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex w-1/2 shrink-0 items-center justify-start px-4 text-left font-display text-lg font-black text-irma-blanco uppercase sm:px-6 sm:text-4xl md:justify-start md:text-left lg:pl-12 lg:text-5xl"
      >
        La gaseosa hecha a la medida de tus contradicciones.
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative flex-1"
      >
        <Image
          src="/assets/six-packs-imagen.png"
          alt="Six pack de latas IRMA sostenido en la mano"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="flex shrink-0 items-center justify-center px-2 sm:px-5 lg:px-8">
        <span className="rotate-180 font-display text-[7vh] leading-[0.72] font-black text-irma-verde uppercase whitespace-nowrap [writing-mode:vertical-rl] sm:text-[11vh] md:text-[20vh] lg:text-[23vh]">
          Six Pack
        </span>
      </div>
    </section>
  );
}

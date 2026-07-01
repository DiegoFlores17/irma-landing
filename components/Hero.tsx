"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-[62vh] w-full items-center justify-center overflow-hidden bg-[linear-gradient(to_right,_var(--color-irma-naranja)_50%,_var(--color-irma-verde)_50%)] px-6 md:h-screen md:min-h-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-6xl"
      >
        <Image
          src="/assets/hero-composicion.png"
          alt="Me estoy cuidando. Dame una gaseosa. IRMA sabor limón."
          width={2639}
          height={888}
          priority
          className="h-auto w-full"
        />
      </motion.div>
    </section>
  );
}

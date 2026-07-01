"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Cover() {
  return (
    <section
      id="cover"
      className="flex h-screen w-full items-center justify-center bg-irma-verde px-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image
          src="/assets/logo.png"
          alt="IRMA — Más burbujas, menos drama"
          width={5022}
          height={6725}
          priority
          className="h-[25vh] w-auto sm:h-[60vh]"
        />
      </motion.div>
    </section>
  );
}

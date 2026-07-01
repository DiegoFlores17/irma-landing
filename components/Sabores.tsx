"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const FLAVORS = [
  {
    src: "/assets/lata-limon.png",
    alt: "Lata IRMA sabor limón",
    name: "Limon",
    width: 2256,
    height: 4245,
  },
  {
    src: "/assets/lata-naranja.png",
    alt: "Lata IRMA sabor naranja pomelo",
    name: "Naranja Pomelo",
    width: 2185,
    height: 4245,
  },
  {
    src: "/assets/lata-frutos-rojos.png",
    alt: "Lata IRMA sabor frutos rojos",
    name: "Frutos Rojos",
    width: 2299,
    height: 4245,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const canVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Sabores() {
  return (
    <section
      id="sabores"
      className="relative flex min-h-[62vh] w-full items-center justify-start overflow-hidden bg-[linear-gradient(to_right,_var(--color-irma-verde)_50%,_var(--color-irma-naranja)_50%)] py-10 md:min-h-screen md:justify-center"
    >
      <div className="absolute top-1/2 left-0 z-10 flex h-[14vh] -translate-y-1/2 items-center pl-1 sm:h-[48vh] sm:pl-2 lg:h-[52vh]">
        <span className="rotate-180 font-display text-[4.5vh] leading-none font-black text-irma-naranja uppercase whitespace-nowrap [writing-mode:vertical-rl] sm:text-[14vh] lg:text-[15vh]">
          Sabores
        </span>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-0 flex w-full flex-1 items-start justify-center gap-4 overflow-x-auto py-2 pr-4 pl-10 sm:justify-start sm:gap-8 sm:pr-0 sm:pl-24 md:w-fit md:flex-initial md:gap-10 md:overflow-visible md:pl-0"
      >
        {FLAVORS.map((flavor) => (
          <motion.div
            key={flavor.src}
            variants={canVariants}
            className="flex shrink-0 flex-col items-center gap-2 sm:gap-4"
          >
            <motion.div
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
            >
              <Image
                src={flavor.src}
                alt={flavor.alt}
                width={flavor.width}
                height={flavor.height}
                className="h-[14vh] w-auto sm:h-[48vh] lg:h-[52vh]"
              />
            </motion.div>
            <p className="max-w-[10ch] text-center font-display text-sm font-black text-irma-blanco uppercase sm:text-2xl lg:text-3xl">
              {flavor.name}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

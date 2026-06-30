"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const FLAVORS = [
  {
    src: "/assets/lata-limon.png",
    alt: "Lata IRMA sabor limón",
    name: "Limón",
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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[linear-gradient(to_right,_var(--color-irma-verde)_50%,_var(--color-irma-naranja)_50%)] py-10"
    >
      <div className="flex h-[40vh] shrink-0 items-center pl-1 sm:h-[48vh] sm:pl-2 lg:h-[52vh]">
        <span className="-rotate-90 font-display text-[12vh] leading-none text-irma-naranja uppercase whitespace-nowrap sm:text-[14vh] lg:text-[15vh]">
          Sabores
        </span>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 flex flex-1 items-start gap-4 overflow-x-auto px-2 sm:gap-8 md:gap-10 md:overflow-visible"
      >
        {FLAVORS.map((flavor) => (
          <motion.div
            key={flavor.src}
            variants={canVariants}
            className="flex shrink-0 flex-col items-center gap-4"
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
                className="h-[40vh] w-auto sm:h-[48vh] lg:h-[52vh]"
              />
            </motion.div>
            <p className="max-w-[10ch] text-center font-display text-xl text-irma-blanco uppercase sm:text-2xl lg:text-3xl">
              {flavor.name}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

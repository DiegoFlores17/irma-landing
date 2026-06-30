export default function Footer() {
  return (
    <footer
      id="footer"
      className="flex w-full flex-col items-center justify-center gap-2 bg-irma-verde px-6 py-16 text-center"
    >
      <p className="font-sans text-sm tracking-wide text-irma-blanco/70 uppercase">
        Más info en
      </p>
      <a
        href="https://www.irmagaseosa.com.ar"
        className="font-display text-2xl text-irma-blanco sm:text-3xl"
      >
        www.irmagaseosa.com.ar
      </a>
    </footer>
  );
}

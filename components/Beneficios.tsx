const BENEFITS = [
  "Sin azucar",
  "Sin calorias",
  "Sin octogonos",
  "Fuente de fibras",
  "Fuente de magnesio",
  "Contiene vitamina C",
];

export default function Beneficios() {
  return (
    <section
      id="beneficios"
      className="flex w-full flex-col items-center justify-center gap-2 bg-irma-naranja px-6 py-24 text-center md:min-h-screen md:py-20"
    >
      {BENEFITS.map((benefit) => (
        <h3
          key={benefit}
          className="font-display text-3xl font-black text-irma-blanco uppercase sm:text-5xl lg:text-6xl"
        >
          {benefit}
        </h3>
      ))}
    </section>
  );
}

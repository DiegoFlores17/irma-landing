const BENEFITS = [
  "Sin azúcar",
  "Sin calorías",
  "Sin octógonos",
  "Fuente de fibras",
  "Fuente de magnesio",
  "Contiene vitamina C",
];

export default function Beneficios() {
  return (
    <section
      id="beneficios"
      className="flex min-h-screen w-full flex-col items-center justify-center gap-2 bg-irma-naranja px-6 py-20 text-center"
    >
      {BENEFITS.map((benefit) => (
        <h3
          key={benefit}
          className="font-display text-3xl text-irma-blanco uppercase sm:text-5xl lg:text-6xl"
        >
          {benefit}
        </h3>
      ))}
    </section>
  );
}

const data = [
  { number: "5+", title: "Years of Passion" },
  { number: "50+", title: "Unique Fragrances" },
  { number: "20k+", title: "Happy Customers" },
  { number: "30+", title: "Countries Worldwide" },
];

export default function Statistique() {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 items-start text-white px-4 sm:px-8 lg:px-16 py-12 text-center">
      {data.map((d) => (
        <div key={d.title}>
          <p className="text-[#EFBF04] text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4">{d.number}</p>
          <p className="text-base sm:text-xl">{d.title}</p>
        </div>
      ))}
    </section>
  );
}

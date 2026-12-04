import { useCallback, useEffect, useState } from "react";
import { LuArrowRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import slide1 from "../../../../assets/images/perfume_image/header/header_luxe-img-1.png";
import slide2 from "../../../../assets/images/perfume_image/collection/slide2.jpg";
import slide3 from "../../../../assets/images/perfume_image/newsletter/newletter_luxe-img-52.jpg";

const slides = [
  {
    image: slide1,
    title: (
      <>
        Smell is a word, <br className="hidden xs:block" /> Perfume is literature.
      </>
    ),
    text: "Every drop tells a story. LUXÉ PARFUM brings refinement, elegance, and a signature presence made uniquely for you.",
    cta: "Explore now",
  },
  {
    image: slide2,
    title: (
      <>
        Discover our <br className="hidden xs:block" /> signature collections.
      </>
    ),
    text: "From woody and floral to fresh and limited editions, find the scent that speaks your name.",
    cta: "Shop collections",
  },
  {
    image: slide3,
    title: (
      <>
        The perfect gift, <br className="hidden xs:block" /> wrapped in luxury.
      </>
    ),
    text: "Give an unforgettable fragrance experience, presented in our elegant signature packaging.",
    cta: "Find a gift",
  },
];

const INTERVAL = 6000;

export default function Header() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next, current]);

  return (
    <header
      className="relative grid min-h-svh overflow-hidden bg-black text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <div
          key={i}
          aria-hidden={i !== current}
          className={`relative col-start-1 row-start-1 flex items-center transition-opacity duration-800 ease-in-out ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <img src={s.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative w-full px-4 sm:px-8 lg:px-16 pt-28 pb-24">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold py-6">{s.title}</h1>
            <p className="max-w-xl mt-4">{s.text}</p>
            <button className="mt-8 py-2 px-6 flex gap-2 items-center bg-[#EFBF04] text-black font-bold rounded-full text-base sm:text-lg">
              {s.cta} <LuArrowRight />
            </button>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        aria-label="Previous slide"
        onClick={prev}
        className="hidden sm:block absolute z-20 left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-[#EFBF04] hover:text-black transition text-2xl"
      >
        <LuChevronLeft />
      </button>
      <button
        aria-label="Next slide"
        onClick={next}
        className="hidden sm:block absolute z-20 right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-[#EFBF04] hover:text-black transition text-2xl"
      >
        <LuChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === current ? "w-8 bg-[#EFBF04]" : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </header>
  );
}

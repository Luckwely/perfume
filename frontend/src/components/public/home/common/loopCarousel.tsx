import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

type PerView = { base: number; sm?: number; lg?: number; xl?: number };

type Props<T> = {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  perView?: PerView;
  gap?: number; // px
  interval?: number; // ms
  dots?: boolean;
};

function getPerView(pv: PerView) {
  const w = window.innerWidth;
  if (w >= 1280 && pv.xl) return pv.xl;
  if (w >= 1024 && pv.lg) return pv.lg;
  if (w >= 640 && pv.sm) return pv.sm;
  return pv.base;
}

export default function LoopCarousel<T>({
  items,
  renderItem,
  perView = { base: 1, sm: 2, xl: 4 },
  gap = 24,
  interval = 4000,
  dots = false,
}: Props<T>) {
  const n = items.length;
  const [pv, setPv] = useState(() => Math.min(getPerView(perView), n));
  const [pos, setPos] = useState(pv); // index inside the extended list
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const lock = useRef(false);

  // responsive items per view
  useEffect(() => {
    const onResize = () => {
      const next = Math.min(getPerView(perView), n);
      setPv((old) => {
        if (old !== next) {
          setAnimate(false);
          setPos(next);
        }
        return next;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  // re-enable the transition after a silent jump
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true);
        lock.current = false;
      })
    );
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const move = useCallback((delta: number) => {
    if (lock.current) return;
    lock.current = true;
    setPos((p) => p + delta);
  }, []);

  const next = useCallback(() => move(1), [move]);
  const prev = useCallback(() => move(-1), [move]);

  // autoplay
  useEffect(() => {
    if (paused || n <= pv) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [paused, next, interval, n, pv]);

  const handleTransitionEnd = () => {
    if (pos >= n + pv) {
      setAnimate(false);
      setPos(pos - n);
    } else if (pos < pv) {
      setAnimate(false);
      setPos(pos + n);
    } else {
      lock.current = false;
    }
  };

  const extended = [...items.slice(-pv), ...items, ...items.slice(0, pv)];
  const active = (((pos - pv) % n) + n) % n;
  const slideWidth = `calc((100% - ${gap * (pv - 1)}px) / ${pv})`;
  const step = `calc((100% + ${gap}px) / ${pv})`;

  const goTo = (i: number) => {
    if (lock.current) return;
    lock.current = true;
    setPos(pv + i);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="overflow-hidden">
        <div
          className={`flex ${animate ? "transition-transform duration-500 ease-in-out" : ""}`}
          style={{
            gap,
            transform: `translateX(calc(${pos} * -1 * ${step}))`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extended.map((item, i) => (
            <div key={i} className="shrink-0" style={{ width: slideWidth }}>
              {renderItem(item, i)}
            </div>
          ))}
        </div>
      </div>

      {n > pv && (
        <>
          <button
            aria-label="Previous"
            onClick={prev}
            className="absolute z-10 left-1 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-[#EFBF04] hover:text-black transition text-2xl text-white"
          >
            <LuChevronLeft />
          </button>
          <button
            aria-label="Next"
            onClick={next}
            className="absolute z-10 right-1 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-[#EFBF04] hover:text-black transition text-2xl text-white"
          >
            <LuChevronRight />
          </button>
        </>
      )}

      {dots && n > 1 && (
        <div className="flex justify-center gap-3 mt-6">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === active ? "w-8 bg-[#EFBF04]" : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

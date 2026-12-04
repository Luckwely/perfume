import { LuArrowRight, LuCalendarCheck } from "react-icons/lu";
import image from "../../../assets/images/perfume_image/shop/contact_prs_optimized.jpg";

export default function ContactHero({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white px-4 sm:px-8 lg:px-16 pt-28 pb-16 lg:pt-36 lg:pb-24">
   
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 -top-32 -right-32 size-[28rem] rounded-full bg-[#EFBF04]/15 blur-3xl"
      />

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

        <div className="order-2 lg:order-1">
          <p className="flex items-center gap-3 text-[#EFBF04]">
            GET IN TOUCH
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold">
            WE'D LOVE TO <br />
            <span className="text-[#EFBF04]">HEAR FROM YOU</span>
          </h1>
          <p className="mt-6 max-w-xl text-white/80 sm:text-lg">
            Questions about a fragrance, an order, or finding your signature
            scent? Our team is happy to guide you <br /> <br /> Send us a message or visit
            one of our boutiques in New York.
          </p>

          <div className="mt-8 flex flex-col xs:flex-row gap-3">
            <a
              href="#contact-form"
              className="flex items-center justify-center gap-2 rounded-full bg-[#EFBF04] px-6 py-2.5 text-base font-bold text-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-lg"
            >
              Send a message <LuArrowRight />
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border border-[#EFBF04] sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative aspect-[3/3] overflow-hidden rounded-t-full bg-neutral-900">
              <img
                src={image}
                alt="Member of our customer care team wearing a headset"
                className="h-full w-full object-cover object-[50%_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

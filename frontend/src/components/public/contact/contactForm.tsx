import { LuArrowRight } from "react-icons/lu";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import bg from "../../../assets/images/perfume_image/instagram/bg_followUs_optimized.jpg";

export default function ContactForm() {
  return (
    <section
      id="contact-form"
      className="relative isolate overflow-hidden bg-black text-white px-4 sm:px-8 lg:px-16 py-16 lg:py-24 scroll-mt-16"
    >
      <img
        src={bg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black/55 to-black"
      />

      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16 lg:items-center bg-black p-8">
        <div className="lg:col-span-2">
          <p className="text-[#EFBF04]">WRITE TO US</p>
          <h2 className="mt-6 text-3xl font-bold uppercase sm:text-4xl lg:text-5xl">
            Say Hello!
          </h2>
          <p className="mt-6 max-w-md text-white/80 sm:text-lg">
            Questions? Comments? Please fill out this form and we'll get back to
            you as soon as we can.
          </p>

          <div className="mt-8">
            <p className="text-sm uppercase tracking-widest text-white/60">
              Follow us
            </p>
            <div className="mt-3 flex gap-4 text-2xl">
              <a
                href="#"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full border border-white/40 transition hover:border-[#EFBF04] hover:text-[#EFBF04]"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="grid size-11 place-items-center rounded-full border border-white/40 transition hover:border-[#EFBF04] hover:text-[#EFBF04]"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="grid size-11 place-items-center rounded-full border border-white/40 transition hover:border-[#EFBF04] hover:text-[#EFBF04]"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white text-black p-5  sm:p-8 lg:p-10">
          <form noValidate className="space-y-5 text-black">
            <div className="grid gap-5 sm:grid-cols-2">
              <div id="firstName">
                <label htmlFor="">First name</label>
                <input autoComplete="given-name" placeholder="Jane" />
              </div>
              <div id="lastName">
                <label htmlFor="">Last name</label>
                <input autoComplete="family-name" placeholder="Doe" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div id="email">
                <label htmlFor="">Email</label>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                />
              </div>
              <div id="phone">
                <label htmlFor="">Phone</label>
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 415 555 2675"
                />
              </div>
            </div>

            <div id="email">
              <label htmlFor="">Topic</label>
              <input type="text" placeholder="Your subject" />
            </div>

            <div id="message">
              <label htmlFor="">Message</label>
              <textarea placeholder="How can we help you?" />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EFBF04] px-6 py-3 text-base font-bold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-lg"
            >
              Send message <LuArrowRight aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

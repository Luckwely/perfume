import { LuArrowRight } from "react-icons/lu";
import about from "../../../../assets/images/perfume_image/about/about_home_luxe-img-6.png";

export default function About() {
  return (
    <section
      className="flex items-center min-h-screen text-white bg-black bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
      style={{ backgroundImage: `url(${about})` }}
    >
      <div className="px-4 sm:px-8 lg:px-16 py-16 w-full">
        <div className="max-w-2xl bg-black/20 backdrop-blur-sm p-5 sm:p-8">
          <h4 className="text-[#EFBF04]">ABOUT LUXÉ PARFUM</h4>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-6">ELEGANCE IN EVERY DROP</h2>
          <p className="mt-10">
            LUXÉ PARFUM was born from a passion for fragrance and personal expression. <br className="hidden md:block" /> We curate premium perfumes from around the world, creating unforgettable scent experiences.
          </p>
          <button className="mb-6 mt-8 py-2 px-6 flex gap-2 items-center bg-[#EFBF04] text-black font-bold rounded-full text-base sm:text-lg">
            Discover our story <LuArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

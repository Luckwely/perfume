import { PiCrownSimple, PiDrop, PiFlowerLotus, PiScribbleLoop } from "react-icons/pi";
import expPhoto from "../../../../assets/images/perfume_image/exprience/bg_experience_worthyluxe-img-15.png";

const items = [
  { icon: <PiFlowerLotus />, title: "PREMIUM INGREDIENTS", text: "Selected from the finest and rarest aromatic materials." },
  { icon: <PiDrop />, title: "LONG-LASTING SCENT", text: "An exclusive formula helps the fragrance stay with you all day." },
  { icon: <PiScribbleLoop />, title: "DIVERSE STYLES", text: "A wide range of scent profiles for every personality and occasion." },
  { icon: <PiCrownSimple />, title: "DISTINCTIVE LUXURY", text: "Express your personal signature and elevated sense of style." },
];

export default function Experience() {
  return (
    <section className="relative isolate flex items-center min-h-screen text-white bg-black">
      <img src={expPhoto} alt="" className="absolute inset-0 -z-10 w-full h-full object-cover" />
      <div className="w-full px-4 sm:px-8 lg:px-16 py-16">
        <h4 className="text-[#EFBF04]">WHY CHOOSE LUXÉ PARFUM</h4>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl my-4 uppercase">AN EXPERIENCE WORTHY OF YOU</h2>
        <p className="max-w-3xl">
          From rare ingredients to lasting wear, every LUXÉ composition is crafted to feel unmistakably yours — subtle, refined, and enduring.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-8 text-white/80 bg-black/40 p-4 sm:p-8">
          {items.map((it) => (
            <div key={it.title} className="flex items-center p-4 gap-3 border border-[#EFBF04]">
              <div className="shrink-0 text-[#EFBF04] text-5xl">{it.icon}</div>
              <div>
                <h3 className="text-[#EFBF04] text-base sm:text-lg font-bold">{it.title}</h3>
                <p className="text-sm sm:text-base">{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

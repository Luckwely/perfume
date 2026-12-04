import { CiPickerEmpty } from "react-icons/ci";
import { FaRecycle, FaRegHourglass } from "react-icons/fa";
import { LuBadgeCheck } from "react-icons/lu";

const items = [
    { icon: <LuBadgeCheck />, title: "QUALITY FIRST", text: "We use only the finest ingredients from around the world." },
    { icon: <CiPickerEmpty />, title: "ARTISANAL CRAFT", text: "Each fragrance is masterfully blended with decades of expertise." },
    { icon: <FaRegHourglass />, title: "TIMELESS ELEGANCE", text: "Our scents are classic, sophisticated, and unforgettable." },
    { icon: <FaRecycle />, title: "SUSTAINABLE LUXURY", text: "We use ethical ingredients and responsible practices." },
];

export default function Value() {
    return (
        <section className="flex items-center py-18 text-white bg-black">
            <div className="w-full px-4 sm:px-8 lg:px-16 text-center">
                <h4 className="text-[#EFBF04]">OUR VALUES</h4>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl mt-6 uppercase">THE PRINCIPLE <br />
                    BEHIND EVERY BOTTLE</h2>
                <p className="mt-6 text-white/80">
                    Behind every LUXÉ fragrance is a promise of fine materials, expert craftsmanship, timeless elegance, and responsible luxury.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-12 text-white/80 bg-black/40">
                    {items.map((it) => (
                        <div key={it.title} className="flex items-center p-4 gap-3 text-left border border-[#EFBF04]">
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

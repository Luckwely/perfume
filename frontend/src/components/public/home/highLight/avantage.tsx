import { CiDeliveryTruck, CiGift } from "react-icons/ci";
import { LuBadgePercent } from "react-icons/lu";
import { MdOutlineShoppingBag } from "react-icons/md";

const items = [
  { icon: <MdOutlineShoppingBag />, title: "AUTHENTIC PRODUCTS", text: "Guaranteed 100% genuine from renowned fragrance houses" },
  { icon: <CiGift />, title: "LUXURY GIFT WRAP", text: "Complimentary elegant gift wrapping on every order" },
  { icon: <CiDeliveryTruck />, title: "FAST DELIVERY", text: "Nationwide shipping with secure, careful packaging" },
  { icon: <LuBadgePercent />, title: "EXCLUSIVE OFFERS", text: "Special promotions reserved for our customers" },
];

export default function Avantage() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 text-white/80 bg-black px-4 sm:px-8 lg:px-16 py-8">
      {items.map((it) => (
        <div key={it.title} className="flex items-center p-4 gap-3 border border-[#EFBF04]">
          <div className="shrink-0 text-[#EFBF04] text-5xl sm:text-6xl">{it.icon}</div>
          <div>
            <h2 className="text-[#EFBF04] text-base sm:text-lg font-bold">{it.title}</h2>
            <p className="text-sm sm:text-base">{it.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

import { LuArrowRight } from "react-icons/lu";
import collection1 from "../../../../assets/images/perfume_image/collection/bg_fresh_luxe-img-23.png";
import collection2 from "../../../../assets/images/perfume_image/collection/bg_limited_luxe-img-25.png";
import collection3 from "../../../../assets/images/perfume_image/collection/bg_signature_luxe-img-17.png";
import collection4 from "../../../../assets/images/perfume_image/collection/bg_woody_luxe-img-210.png";

const brands = [
  { img: collection1, name: "Argume aurore" },
  { img: collection2, name: "Ambre supreme" },
  { img: collection3, name: "Bois noble" },
  { img: collection4, name: "Cedre elegance" },
];

export default function TopBrand() {
  return (
    <section className="bg-black text-white text-center py-12 px-4 sm:px-8 lg:px-16">
      <h4 className="text-[#EFBF04]">FEATURED COLLECTION</h4>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl my-4 uppercase">Top fragrance brands</h2>
      <p className="max-w-3xl mx-auto">
        Handpicked extrait de parfum compositions that reveal depth over time <br className="hidden md:block" /> refined signatures for every mood and moment.
      </p>
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 py-8">
        {brands.map((b) => (
          <div key={b.name}>
            <img src={b.img} alt={b.name} className="aspect-[4/5] w-full object-cover" />
            <h3 className="font-bold text-lg sm:text-xl py-3 uppercase">{b.name}</h3>
            <p>34 products</p>
          </div>
        ))}
      </div>
      <button className="mx-auto my-6 py-2 px-6 flex gap-2 items-center justify-center bg-[#EFBF04] text-black font-bold rounded-full text-base sm:text-lg">
        See all brands <LuArrowRight />
      </button>
    </section>
  );
}

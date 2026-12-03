import { LuArrowRight } from "react-icons/lu";
import { FaRegEye } from "react-icons/fa";
import { MdShoppingCartCheckout } from "react-icons/md";
import LoopCarousel from "./loopCarousel";
import collection1 from "../../../../assets/images/perfume_image/collection/bg_fresh_luxe-img-23.png";
import collection2 from "../../../../assets/images/perfume_image/collection/bg_limited_luxe-img-25.png";
import collection3 from "../../../../assets/images/perfume_image/collection/bg_signature_luxe-img-17.png";
import collection4 from "../../../../assets/images/perfume_image/collection/bg_woody_luxe-img-210.png";

const products = [
  { img: collection1, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection2, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection3, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection4, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection1, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection2, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection3, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
  { img: collection4, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
];

export default function ProductSection({ title }: { title: string }) {
  return (
    <section className="bg-black text-white text-center py-12 px-4 sm:px-8 lg:px-16">
      <h4 className="text-[#EFBF04]">FEATURED COLLECTION</h4>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl my-4 uppercase">{title}</h2>
      <p className="max-w-3xl mx-auto">
        Handpicked extrait de parfum compositions that reveal depth over time <br className="hidden md:block" /> refined signatures for every mood and moment.
      </p>
      <div className="py-8 px-2 sm:px-6">
        <LoopCarousel
          items={products}
          perView={{ base: 1, sm: 2, xl: 4 }}
          gap={24}
          interval={4000}
          renderItem={(p) => (
            <div className="relative flex flex-col h-full">
              <span className="absolute top-3 right-3 bg-yellow-300/70 text-black text-sm px-3 py-1 rounded-full">{p.category}</span>
              <img src={p.img} alt={p.name} className="aspect-[4/5] w-full object-cover" />
              <div className="text-start p-4">
                <h3 className="font-bold text-lg sm:text-xl py-3 uppercase">{p.name}</h3>
                <p>{p.brand}</p>
                <p>{p.price}</p>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-center gap-2">
                <button className="flex gap-2 items-center py-2 px-4 text-sm sm:text-base rounded-full bg-transparent border border-white">
                  <FaRegEye /> View details
                </button>
                <button className="flex gap-2 items-center py-2 px-4 text-sm sm:text-base rounded-full bg-white text-black border border-white">
                  <MdShoppingCartCheckout /> Add to cart
                </button>
              </div>
            </div>
          )}
        />
      </div>
      <button className="mx-auto my-6 py-2 px-6 flex gap-2 items-center justify-center bg-[#EFBF04] text-black font-bold rounded-full text-base sm:text-lg">
        See all <LuArrowRight />
      </button>
    </section>
  );
}

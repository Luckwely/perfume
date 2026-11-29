import { LuArrowRight } from "react-icons/lu"
import collection1 from "../../assets/images/perfume_image/collection/bg_fresh_luxe-img-23.png"
import collection2 from "../../assets/images/perfume_image/collection/bg_limited_luxe-img-25.png"
import collection3 from "../../assets/images/perfume_image/collection/bg_signature_luxe-img-17.png"
import collection4 from "../../assets/images/perfume_image/collection/bg_woody_luxe-img-21.png"

export default function TopBrand() {
  return (
    <div className="bg-black text-white text-center py-12 px-16">
        <h4 className="text-[#EFBF04]">FEATURED COLLECTION</h4>
        <h1 className="text-5xl my-4 uppercase">Top fragrance brands</h1>
        <p>Handpicked extrait de parfum compositions that reveal depth over time <br /> refined signatures for every mood and moment.</p>
        <div className="grid grid-cols-4 gap-4 py-8">
            <div>
                <img src={collection1} alt="" className="h-[500px] w-full object-cover" />
                <h1 className="font-bold text-xl py-3 uppercase">Argume aurore</h1>
                <p>34 products</p>
            </div>
            <div>
                <img src={collection2} alt="" className="h-[500px] w-full object-cover" />
                <h1 className="font-bold text-xl py-3 uppercase">Ambre supreme</h1>
                <p>34 products</p>
            </div>
            <div>
                <img src={collection3} alt="" className="h-[500px] w-full object-cover" />
                <h1 className="font-bold text-xl py-3 uppercase">Bois noble</h1>
                <p>34 products</p>
            </div>
            <div>
                <img src={collection4} alt="" className="h-[500px] w-full object-cover" />
                <h1 className="font-bold text-xl py-3 uppercase">Cedre elegance</h1>
                <p>34 products</p>
            </div>
        </div>
        <div>
            <button className="my-6 py-2 px-6 flex gap-2 items-center justify-center bg-[#EFBF04] font-bold rounded-full text-lg">See all brands <LuArrowRight /></button>
        </div>
    </div>
  )
}

import { LuArrowRight } from "react-icons/lu"
import collection1 from "../../assets/images/perfume_image/collection/bg_fresh_luxe-img-23.png"
import collection2 from "../../assets/images/perfume_image/collection/bg_limited_luxe-img-25.png"
import collection3 from "../../assets/images/perfume_image/collection/bg_signature_luxe-img-17.png"
import collection4 from "../../assets/images/perfume_image/collection/bg_woody_luxe-img-21.png"
import { FaRegEye } from "react-icons/fa"
import { MdShoppingCartCheckout } from "react-icons/md"

export default function NewArrival() {
    return (
        <div className="bg-black text-white text-center py-12 px-16">
            <h4 className="text-[#EFBF04]">FEATURED COLLECTION</h4>
            <h1 className="text-5xl my-4 uppercase">New Arrivals</h1>
            <p>Handpicked extrait de parfum compositions that reveal depth over time <br /> refined signatures for every mood and moment.</p>
            <div className="grid grid-cols-4 gap-4 py-8">
                <div className="relative">
                    <span className="absolute top-3 right-5 bg-yellow-300/70 p-2 rounded-full">category</span>
                    <img src={collection1} alt="" className="h-[500px] w-full object-cover" />
                    <div className="text-start p-4">
                        <h1 className="font-bold text-xl py-3 uppercase">Argume aurore</h1>
                        <p>Luis vuitton</p>
                        <p>2 $</p>
                    </div>
                    <div className="flex items-center justify-evenly">
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-transparent border border-white"><FaRegEye /> View details</button>
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-white text-black border border-white"><MdShoppingCartCheckout /> Add to cart</button>
                    </div>
                </div>
                <div className="relative">
                    <span className="absolute top-3 right-5 bg-yellow-300/70 p-2 rounded-full">category</span>
                    <img src={collection2} alt="" className="h-[500px] w-full object-cover" />
                    <div className="text-start p-4">
                        <h1 className="font-bold text-xl py-3 uppercase">Argume aurore</h1>
                        <p>Luis vuitton</p>
                        <p>2 $</p>
                    </div>
                    <div className="flex items-center justify-evenly">
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-transparent border border-white"><FaRegEye /> View details</button>
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-white text-black border border-white"><MdShoppingCartCheckout /> Add to cart</button>
                    </div>
                </div>
                <div className="relative">
                    <span className="absolute top-3 right-5 bg-yellow-300/70 p-2 rounded-full">category</span>
                    <img src={collection3} alt="" className="h-[500px] w-full object-cover" />
                    <div className="text-start p-4">
                        <h1 className="font-bold text-xl py-3 uppercase">Argume aurore</h1>
                        <p>Luis vuitton</p>
                        <p>2 $</p>
                    </div>
                    <div className="flex items-center justify-evenly">
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-transparent border border-white"><FaRegEye /> View details</button>
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-white text-black border border-white"><MdShoppingCartCheckout /> Add to cart</button>
                    </div>
                </div>
                <div className="relative">
                    <span className="absolute top-3 right-5 bg-yellow-300/70 p-2 rounded-full">category</span>
                    <img src={collection4} alt="" className="h-[500px] w-full object-cover" />
                    <div className="text-start p-4">
                        <h1 className="font-bold text-xl py-3 uppercase">Argume aurore</h1>
                        <p>Luis vuitton</p>
                        <p>2 $</p>
                    </div>
                    <div className="flex items-center justify-evenly">
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-transparent border border-white"><FaRegEye /> View details</button>
                        <button className="flex gap-3 items-center py-2 px-4 rounded-full bg-white text-black border border-white"><MdShoppingCartCheckout /> Add to cart</button>
                    </div>
                </div>
            </div>
            <div>
                <button className="my-6 py-2 px-6 flex gap-2 items-center justify-center bg-[#EFBF04] font-bold rounded-full text-lg">See all <LuArrowRight /></button>
            </div>
        </div>
    )
}

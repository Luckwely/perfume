import { CiDeliveryTruck, CiGift } from "react-icons/ci";
import { LuBadgePercent } from "react-icons/lu";
import { MdOutlineShoppingBag } from "react-icons/md";

export default function Avantage() {
  return (
    <div className="grid grid-cols-4 text-white/80 bg-black px-16 py-8">
        <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
            <div className="text-[#EFBF04] text-7xl"><MdOutlineShoppingBag /></div>
            <div>
                <h2 className="text-[#EFBF04] text-lg font-bold">AUTHENTIC PRODUCTS</h2>
                <p>Guaranteed 100% genuine from renowned fragrance houses</p>
            </div>
        </div>
        <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
            <div className="text-[#EFBF04] text-7xl"><CiGift /></div>
            <div>
                <h2 className="text-[#EFBF04] text-lg font-bold">LUXURY GIFT WRAP</h2>
                <p>Complimentary elegant gift wrapping on every order</p>
            </div>
        </div>
        <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
            <div className="text-[#EFBF04] text-7xl"><CiDeliveryTruck /></div>
            <div>
                <h2 className="text-[#EFBF04] text-lg font-bold">FAST DELIVERY</h2>
                <p>Nationwide shipping with secure, careful packaging</p>
            </div>
        </div>
        <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
            <div className="text-[#EFBF04] text-7xl"><LuBadgePercent /></div>
            <div>
                <h2 className="text-[#EFBF04] text-lg font-bold">EXCLUSIVE OFFERS</h2>
                <p>Special promotions reserved for our customers</p>
            </div>
        </div>
    </div>
  )
}

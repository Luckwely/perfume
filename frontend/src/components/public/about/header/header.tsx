import { LuArrowRight } from "react-icons/lu"
import image from "../../../../assets/images/perfume_image/about/bg_about_head.png"

export default function Header() {
    return (
        <header className="relative min-h-screen overflow-hidden bg-black text-white">
            <div className="absolute inset-0 flex items-center">
                <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative w-full px-4 sm:px-8 lg:px-16 pt-28 pb-24">
                    <p className="text-[#EFBF04] mb-6">ABOUT LUXÉ PARFUM</p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold pb-6">CRAFTED WITH PASSION. <br /> <span className="text-[#EFBF04]">CREATED FOR YOU</span></h1>
                    <p className="max-w-xl mt-4">At LUXÉ, we believe perfume is more than a scent—it's an expression of who you are. Every bottle is a celebration of artistry, nature, and emotion.</p>
                    <button className="mt-8 py-2 px-6 flex gap-2 items-center bg-[#EFBF04] text-black font-bold rounded-full text-base sm:text-lg">
                        OUR STORY <LuArrowRight />
                    </button>
                </div>
            </div>
        </header>
    )
}
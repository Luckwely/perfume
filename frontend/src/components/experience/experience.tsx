import { PiCrownSimple, PiDrop, PiFlowerLotus, PiScribbleLoop } from "react-icons/pi";
import expPhoto from "../../assets/images/perfume_image/exprience/bg_experience_worthyluxe-img-15.png"

export default function Experience() {
    return (
        <div className="relative text-white bg-[header]">
            <img src={expPhoto} alt="" className="w-full h-screen object-cover" />
            <div className="absolute top-[32%] left-16">
                <h4 className="text-[#EFBF04]">WHY CHOOSE LUXÉ PARFUM</h4>
                <h1 className="text-5xl my-4 uppercase">AN EXPERIENCE WORTHY OF YOU</h1>
                <p>From rare ingredients to lasting wear, every LUXÉ composition is crafted to feel unmistakably yours — subtle, refined, and enduring.</p>
                <div className="grid grid-cols-4 text-white/80 bg-black/40 px-16 py-8">
                    <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
                        <div className="text-[#EFBF04] text-7xl"><PiFlowerLotus /></div>
                        <div>
                            <h2 className="text-[#EFBF04] text-lg font-bold">PREMIUM INGREDIENTS</h2>
                            <p>Selected from the finest and rarest aromatic materials.</p>
                        </div>
                    </div>
                    <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
                        <div className="text-[#EFBF04] text-7xl"><PiDrop /></div>
                        <div>
                            <h2 className="text-[#EFBF04] text-lg font-bold">LONG-LASTING SCENT</h2>
                            <p>An exclusive formula helps the fragrance stay with you all day.</p>
                        </div>
                    </div>
                    <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
                        <div className="text-[#EFBF04] text-7xl"><PiScribbleLoop /></div>
                        <div>
                            <h2 className="text-[#EFBF04] text-lg font-bold">DIVERSE STYLES</h2>
                            <p>A wide range of scent profiles for every personality and occasion.</p>
                        </div>
                    </div>
                    <div className="flex items-center p-4 gap-2 border-1 border-[#EFBF04]">
                        <div className="text-[#EFBF04] text-7xl"><PiCrownSimple /></div>
                        <div>
                            <h2 className="text-[#EFBF04] text-lg font-bold">DISTINCTIVE LUXURY</h2>
                            <p>Express your personal signature and elevated sense of style.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

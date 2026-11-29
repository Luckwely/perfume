import { LuArrowRight } from "react-icons/lu";
import header from "../../assets/images/perfume_image/header/header_luxe-img-1.png";

export default function Header() {
    return (
        <header className="relative text-white bg-[header]">
            <img src={header} alt="" className="w-full h-screen object-cover" />
            <div className="absolute top-[32%] left-16">
                <h1 className="text-6xl font-bold py-6">Smell is a word, <br /> Perfume is literature.</h1>
                <p>Every drop tells a story. <br /> LUXÉ PARFUM brings refinement, elegance, and a signature presence made uniquely for you.</p>
                <button className="my-6 py-2 px-6 flex gap-2 items-center bg-[#EFBF04] font-bold rounded-full text-lg">Explore now <LuArrowRight /></button>
            </div>
        </header>
    )
}

import { LuArrowRight } from "react-icons/lu";
import about from "../../assets/images/perfume_image/about/about_home_luxe-img-6.png"

export default function About() {
  return (
    <div className="relative text-white bg-black">
      <img src={about} alt="" className="w-full h-screen object-cover" />
      <div className="absolute top-[32%] left-16 bg-black/20 backdrop-blur-sm p-8">
        <h4 className="text-[#EFBF04]">ABOUT LUXÉ PARFUM</h4>
        <h1 className="text-5xl font-bold py-6">ELEGENCE IN EVERY DROP</h1>
        <p>LUXÉ PARFUM was born from a passion for fragrance and personal expression. <br /> We curate premium perfumes from around the world, creating unforgettable scent experiences.</p>
        <button className="my-6 py-2 px-6 flex gap-2 items-center bg-[#EFBF04] font-bold rounded-full text-lg">Discover our story <LuArrowRight /></button>
      </div>
    </div>
  )
}

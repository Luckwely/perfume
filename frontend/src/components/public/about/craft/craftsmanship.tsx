import image from "../../../../assets/images/perfume_image/exprience/bg_experience_worthyluxe-img-15.png"

export default function Craft() {
    return (
        <header className="relative min-h-screen overflow-hidden bg-black text-white">
            <div className="absolute inset-0 flex items-center">
                <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative w-full px-4 sm:px-8 lg:px-16 pt-28 pb-24">
                    <p className="text-[#EFBF04] mb-6">OUR CRAFTSMANSHIP</p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold pb-6">THE ART OF FINE <br /> PERFUMERY</h1>
                    <p className="max-w-xl mt-4">From the careful selection of raw materials to the final blending process, every step is guided by passion and precision. <br /> <br />
We blend tradition with innovation to create fragrances that speak to the senses and stand the test of time.</p>
                </div>
            </div>
        </header>
    )
}
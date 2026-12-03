import image from "../../../../assets/images/perfume_image/shop/bg_header.png"

export default function Header() {
    return (
        <header className="relative mt-15 h-[45vh] min-h-[280px] max-h-[460px] overflow-hidden bg-black text-white">
            <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="relative h-full w-full px-4 sm:px-8 lg:px-16 flex items-center justify-center text-center">
                <div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">All Products</h1>
                    <p className="max-w-xl mt-5">Explore Our Entire Collection of Refined Fragrances</p>
                </div>
            </div>
        </header>
    )
}
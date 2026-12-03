import image from "../../../../assets/images/perfume_image/about/story.png"

export default function Story() {
    return (
        <header className="relative min-h-screen overflow-hidden bg-black text-white">
            <div className="absolute inset-0 flex items-center">
                <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative ml-auto w-full max-w-2xl px-4 sm:px-8 lg:px-16 pt-28 pb-24 ">
                    <p className="text-[#EFBF04] mb-6">OUR STORY</p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold pb-6">THE BEGINNING
                        OF LUXÉ PARFUM</h1>
                    <p className="max-w-xl mt-4">LUXÉ was born from a simple belief: the perfect fragrance should evoke emotion, create memories, and leave a lasting impression. <br /> <br />
                        Our founders, inspired by the beauty of nature and the art of perfumery, set out to create scents that are timeless, sophisticated, and uniquely personal.</p>
                </div>
            </div>
        </header>
    )
}
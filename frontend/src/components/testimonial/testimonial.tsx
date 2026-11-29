import testimonial from "../../assets/images/perfume_image/collection/bg_shop_luxe-img-27.png"
import user1 from "../../assets/images/perfume_image/user/user_luxe-img-29.png"

export default function Testimonial() {
    return (
        <div className="relative text-white bg-[header]">
            <img src={testimonial} alt="" className="w-full h-screen object-cover" />
            <div className="absolute top-[32%] left-16">
                <h4 className="text-[#EFBF04]">LOVED BY OUR COMMUNITY</h4>
                <h1 className="text-5xl my-4 uppercase">WHAT OUR CUSTOMERS SAY</h1>
                <p>Real voices from the LUXÉ community <br /> moments when a fragrance became a quiet signature, remembered long after the evening ends.</p>
                <div className="grid grid-cols-4 gap-4 text-white/80 bg-black/40 px-16 py-8">
                    <div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque facere, perspiciatis iste inventore cupiditate architecto.</p>
                        <div className="flex gap-3 mt-4">
                            <img src={user1} alt="" className="w-9 h-9 rounded-full object-contain" />
                            <h2>Sophia M.</h2>
                        </div>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque facere, perspiciatis iste inventore cupiditate architecto.</p>
                        <div className="flex gap-3 mt-4">
                            <img src={user1} alt="" className="w-9 h-9 rounded-full object-contain" />
                            <h2>Sophia M.</h2>
                        </div>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque facere, perspiciatis iste inventore cupiditate architecto.</p>
                        <div className="flex gap-3 mt-4">
                            <img src={user1} alt="" className="w-9 h-9 rounded-full object-contain" />
                            <h2>Sophia M.</h2>
                        </div>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque facere, perspiciatis iste inventore cupiditate architecto.</p>
                        <div className="flex gap-3 mt-4">
                            <img src={user1} alt="" className="w-9 h-9 rounded-full object-contain" />
                            <h2>Sophia M.</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

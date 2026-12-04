import testimonial from "../../../assets/images/perfume_image/collection/bg_shop_luxe-img-27.png";
import user1 from "../../../assets/images/perfume_image/user/user_luxe-img-29.png";
import LoopCarousel from "../home/common/loopCarousel";

const names = ["Sophia M.", "Liam K.", "Emma R.", "Noah T.", "Olivia P."];
const reviews = names.map((name, i) => ({
  id: i,
  name,
  text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque facere, perspiciatis iste inventore cupiditate architecto.",
}));

export default function Testimonial() {
  return (
    <section
      className="flex items-center min-h-svh text-white bg-black bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
      style={{ backgroundImage: `url(${testimonial})` }}
    >
      <div className="w-full px-4 sm:px-8 lg:px-16 py-16">
        <h4 className="text-[#EFBF04]">LOVED BY OUR COMMUNITY</h4>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mt-6 uppercase">WHAT OUR CUSTOMERS SAY</h2>
        <p className="max-w-3xl mt-10">
          Real voices from the LUXÉ community <br className="hidden md:block" /> moments when a fragrance became a quiet signature, remembered long after the evening ends.
        </p>
        <div className="mt-12 w-full lg:w-[65%] text-white/80 bg-black/70 backdrop-blur-xs py-6">
          <LoopCarousel
            items={reviews}
            perView={{ base: 1, lg: 2 }}
            gap={32}
            interval={5000}
            dots
            renderItem={(r) => (
              <div className="h-full px-12 sm:px-14">
                <p>{r.text}</p>
                <div className="flex items-center gap-3 mt-4">
                  <img src={user1} alt={r.name} className="w-9 h-9 rounded-full object-contain" />
                  <h3>{r.name}</h3>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}

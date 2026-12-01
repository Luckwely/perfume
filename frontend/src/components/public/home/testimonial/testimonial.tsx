import testimonial from "../../../../assets/images/perfume_image/collection/bg_shop_luxe-img-27.png";
import user1 from "../../../../assets/images/perfume_image/user/user_luxe-img-29.png";

const reviews = Array.from({ length: 4 }, (_, i) => ({
  id: i,
  name: "Sophia M.",
  text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque facere, perspiciatis iste inventore cupiditate architecto.",
}));

export default function Testimonial() {
  return (
    <section
      className="flex items-center min-h-screen text-white bg-black bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
      style={{ backgroundImage: `url(${testimonial})` }}
    >
      <div className="w-full px-4 sm:px-8 lg:px-16 py-16">
        <h4 className="text-[#EFBF04]">LOVED BY OUR COMMUNITY</h4>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl my-4 uppercase">WHAT OUR CUSTOMERS SAY</h2>
        <p className="max-w-3xl">
          Real voices from the LUXÉ community <br className="hidden md:block" /> moments when a fragrance became a quiet signature, remembered long after the evening ends.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8 text-white/80 bg-black/40 p-4 sm:p-8">
          {reviews.map((r) => (
            <div key={r.id}>
              <p>{r.text}</p>
              <div className="flex items-center gap-3 mt-4">
                <img src={user1} alt={r.name} className="w-9 h-9 rounded-full object-contain" />
                <h3>{r.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

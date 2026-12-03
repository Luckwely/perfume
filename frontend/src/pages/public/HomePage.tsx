import About from "../../components/public/home/about/about";
import Experience from "../../components/public/home/experience/experience";
import Header from "../../components/public/home/header/header";
import Avantage from "../../components/public/home/highLight/avantage";
import NewArrival from "../../components/public/home/newArrival/collection";
import TopBrand from "../../components/public/home/topBrand/collection";
import TopSeller from "../../components/public/home/topSeller/collection";
import Testimonial from "../../components/public/testimonial/testimonial";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Avantage />
      <TopBrand />
      <About />
      <TopSeller />
      <Experience />
      <NewArrival />
      <Testimonial />
    </main>
  )
}

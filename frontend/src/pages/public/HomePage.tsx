import About from "../../components/about/about";
import Experience from "../../components/experience/experience";
import Footer from "../../components/footer/footer";
import Header from "../../components/header/header";
import Avantage from "../../components/highLight/avantage";
import NewArrival from "../../components/newArrival/collection";
import Testimonial from "../../components/testimonial/testimonial";
import TopBrand from "../../components/topBrand/collection";
import TopSeller from "../../components/topSeller/collection";

export default function HomePage() {
  return (
    <div>
      <Header />
      <Avantage />
      <TopBrand />
      <About />
      <TopSeller />
      <Experience />
      <NewArrival />
      <Testimonial />
      <Footer />
    </div>
  )
}

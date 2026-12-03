import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "../pages/public/HomePage";
import ShopPage from "../pages/public/ShopPage";
import Navigation from "../components/public/nav/navigation";
import Footer from "../components/public/footer/footer";
import BrandPage from "../pages/public/BrandPage";
import AboutUsPage from "../pages/public/AboutUsPage";

export default function AppRouter() {
  return (
    <>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/brands" element={<BrandPage />} />
          <Route path="/about" element={<AboutUsPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

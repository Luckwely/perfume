import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "../pages/public/HomePage";
import Navigation from "../components/nav/navigation";

export default function AppRouter() {
  return (
    <>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route index element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

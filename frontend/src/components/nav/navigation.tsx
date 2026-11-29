import { NavLink } from "react-router";
import { CiSearch, CiShoppingCart, CiUser } from "react-icons/ci";

export default function Navigation() {
  return (
    <nav className="fixed top-O left-0 w-full z-100">
      <div className="flex justify-between items-center py-4 px-16 bg-black text-white">
        <div>
          <NavLink to={'/'} className="font-bold text-2xl">Logo</NavLink>
        </div>
        <div className="flex gap-8">
          <NavLink to={'/'}>Home</NavLink>
          <NavLink to={'/produits'}>Shop</NavLink>
          <NavLink to={'/brands'}>Brands</NavLink>
          <NavLink to={'/about'}>About us</NavLink>
          <NavLink to={'/contact'}>Contact</NavLink>
        </div>
        <div className="flex gap-5">
          <button><CiUser /></button>
          <button><CiSearch /></button>
          <button><CiShoppingCart /></button>
        </div>
      </div>
    </nav>
  )
}

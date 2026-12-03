import { useState } from "react";
import { NavLink } from "react-router-dom";
import { CiSearch, CiShoppingCart, CiUser } from "react-icons/ci";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const links = [
  {
    to: "/",
    label: "Home"
  },
  {
    to: "/shop",
    label: "Shop"
  },
  {
    to: "/brands",
    label: "Brands"
  },
  {
    to: "/about",
    label: "About us"
  },
  {
    to: "/contact",
    label: "Contact"
  },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white">
      <div className="flex justify-between items-center gap-4 py-4 px-4 sm:px-8 lg:px-16">
        <NavLink to="/" className="font-bold text-2xl" onClick={() => setOpen(false)}>
          Logo
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex gap-6 lg:gap-8">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) =>
                `flex items-center gap-2 ${isActive ? "text-[#EFBF04]" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span className="size-1.5 rounded-full bg-[#EFBF04]" aria-hidden="true" />}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4 sm:gap-5 text-2xl">
          <button aria-label="Account"><CiUser /></button>
          <button aria-label="Search"><CiSearch /></button>
          <button aria-label="Cart"><CiShoppingCart /></button>
          <button
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-4 sm:px-8 pb-6 border-t border-white/10 pt-4">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                ` flex items-center gap-2 ${isActive ? "text-[#EFBF04]" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span className="size-1 rounded-full bg-[#EFBF04]" aria-hidden="true" />}
                </>
              )}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

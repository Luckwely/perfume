import { AiFillInstagram } from "react-icons/ai";
import { FaFacebook, FaPhoneAlt, FaYoutube } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdHeadphones } from "react-icons/md";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white px-4 sm:px-8 lg:px-16 pt-8">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
      <div className="lg:max-w-sm">
        <h2 className="font-bold py-4 mb-4 text-[#EFBF04] text-3xl sm:text-4xl">LOGO</h2>
        <p>LUXÉ PARFUM – Where refinement and distinction meet in every drop of scent.</p>
        <div className="flex gap-4 my-6">
          <button aria-label="Facebook" className="text-3xl"><FaFacebook /></button>
          <button aria-label="Instagram" className="text-3xl"><AiFillInstagram /></button>
          <button aria-label="YouTube" className="text-3xl"><FaYoutube /></button>
        </div>
      </div>
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
        <div>
          <h3 className="font-bold mb-2 text-[#EFBF04]">COLLECTION</h3>
          <ul className="space-y-1">
            <li><NavLink to="/">Signature Collection</NavLink></li>
            <li><NavLink to="/">Limited Collection</NavLink></li>
            <li><NavLink to="/">Woody Collection</NavLink></li>
            <li><NavLink to="/">Floral Collection</NavLink></li>
            <li><NavLink to="/">Fresh Collection</NavLink></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-2 text-[#EFBF04]">SUPPORT</h3>
          <ul className="space-y-1">
            <li><NavLink to="/">Terms of Service</NavLink></li>
            <li><NavLink to="/">Privacy Policy</NavLink></li>
            <li><NavLink to="/">Refund Policy</NavLink></li>
            <li><NavLink to="/">FAQ</NavLink></li>
          </ul>
        </div>
        <div className="xs:col-span-2 md:col-span-1">
          <h3 className="font-bold mb-2 text-[#EFBF04]">CONTACT</h3>
          <div className="space-y-2">
            <div className="flex gap-2 items-center">
              <span className="shrink-0"><FaPhoneAlt /></span>
              <p>+1233456777</p>
            </div>
            <div className="flex gap-2 items-center">
              <span className="shrink-0"><MdHeadphones /></span>
              <p className="break-all">support@luxeparfum.com</p>
            </div>
            <div className="flex gap-2 items-start">
              <span className="shrink-0 mt-1"><FaLocationDot /></span>
              <p>450 Madison Avenue, New York, NY 10022, USA</p>
            </div>
          </div>
        </div>
      </div>
      </div>
      <div className="mt-8 py-6 border-t border-white/20 text-center">
        <p className="text-white/80 text-sm">© 2026 Perfume. All rights reserved.</p>
      </div>
    </footer>
  );
}

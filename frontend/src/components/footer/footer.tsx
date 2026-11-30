import { AiFillInstagram } from "react-icons/ai";
import { FaFacebook, FaPhoneAlt, FaYoutube } from 'react-icons/fa'
import { FaLocationDot } from "react-icons/fa6";
import { MdHeadphones } from "react-icons/md";
import { NavLink } from "react-router";

export default function Footer() {
    return (
        <footer className='flex items-center gap-8 justify-between bg-black text-white px-16 py-8'>
            <div>
                <h1 className="font-bold py-6 mb-8 text-4xl">LOGO</h1>
                <p>LUXÉ PARFUM – Where refinement and distinction meet in every drop of scent.</p>
                <div className='flex gap-4 my-6'>
                    <button className="text-3xl"><FaFacebook /></button>
                    <button className="text-3xl"><AiFillInstagram /></button>
                    <button className="text-3xl"><FaYoutube /></button>
                </div>
            </div>
            <div className="grid grid-cols-3">
                <div>
                    <h2 className="font-bold mb-2">COLLECTION</h2>
                    <ul>
                        <li><NavLink to={'/'}>Signature Collection</NavLink></li>
                        <li><NavLink to={'/'}>Limited Collection</NavLink></li>
                        <li><NavLink to={'/'}>Woodie Collection</NavLink></li>
                        <li><NavLink to={'/'}>Floral Collection</NavLink></li>
                        <li><NavLink to={'/'}>Fresh Collection</NavLink></li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-bold mb-2">SUPPORT</h2>
                    <ul>
                        <li><NavLink to={'/'}>Terms of Service</NavLink></li>
                        <li><NavLink to={'/'}>Privacy of policy</NavLink></li>
                        <li><NavLink to={'/'}>Refund Policy</NavLink></li>
                        <li><NavLink to={'/'}>FAQ</NavLink></li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-bold mb-2">CONTACT</h2>
                    <div className="flex gap-2 items-center">
                        <span><FaPhoneAlt /></span>
                        <p>+1233456777</p>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span><MdHeadphones /></span>
                        <p>suppoer.gmail.com</p>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span><FaLocationDot /></span>
                        <p>450 Madison Avenue, New York, NY 10022, USA</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

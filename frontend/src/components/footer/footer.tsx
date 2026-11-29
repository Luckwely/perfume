import { AiFillInstagram } from "react-icons/ai";
import { FaFacebook, FaPhoneAlt, FaYoutube } from 'react-icons/fa'
import { FaLocationDot } from "react-icons/fa6";
import { MdHeadphones } from "react-icons/md";
import { NavLink } from "react-router";

export default function Footer() {
    return (
        <div className='flex items-center justify-between bg-black text-white px-16 py-8'>
            <div>
                <h1 className="font-bold py-6 mb-8">LOGO</h1>
                <p>LUXÉ PARFUM – Where refinement and distinction meet in every drop of scent.</p>
                <div className='flex gap-4 my-6'>
                    <button className="text-3xl"><FaFacebook /></button>
                    <button className="text-3xl"><AiFillInstagram /></button>
                    <button className="text-3xl"><FaYoutube /></button>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div>
                    <h2>COLLECTION</h2>
                    <div>
                        <NavLink to={'/'}>Signature Collection</NavLink>
                        <NavLink to={'/'}>Limited Collection</NavLink>
                        <NavLink to={'/'}>Woodie Collection</NavLink>
                        <NavLink to={'/'}>Floral Collection</NavLink>
                        <NavLink to={'/'}>Fresh Collection</NavLink>
                    </div>
                </div>
                <div>
                    <h2>SUPPORT</h2>
                    <NavLink to={'/'}>Terms of Service</NavLink>
                    <NavLink to={'/'}>Privacy of policy</NavLink>
                    <NavLink to={'/'}>Refund Policy</NavLink>
                    <NavLink to={'/'}>FAQ</NavLink>
                </div>
                <div>
                    <h2>CONTACT</h2>
                    <div>
                        <span><FaPhoneAlt /></span>
                        <p>+1233456777</p>
                    </div>
                    <div>
                        <span><MdHeadphones /></span>
                        <p>suppoer.gmail.com</p>
                    </div>
                    <div>
                        <span><FaLocationDot /></span>
                        <p>450 Madison Avenue, New York, NY 10022, USA</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

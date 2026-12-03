import { FaRegEye, FaSearch } from "react-icons/fa";
import { VscSettingsCompact } from "react-icons/vsc";
import { MdShoppingCartCheckout } from "react-icons/md";

import collection1 from "../../../../assets/images/perfume_image/collection/bg_fresh_luxe-img-23.png";
import collection2 from "../../../../assets/images/perfume_image/collection/bg_limited_luxe-img-25.png";
import collection3 from "../../../../assets/images/perfume_image/collection/bg_signature_luxe-img-17.png";
import collection4 from "../../../../assets/images/perfume_image/collection/bg_woody_luxe-img-210.png";

import Pagination from "../../../pagination/pagination";

const products = [
    { img: collection1, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection2, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection3, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection4, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection1, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection2, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection3, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
    { img: collection4, name: "Argume aurore", brand: "Luis vuitton", price: "2 $", category: "category" },
];

export default function ListItem() {
    return (
        <div className="flex items-start gap-8 mt-12 mx-16">
            <div className="w-[20%]">
                <h1 className="flex gap-4 items-center text-2xl font-bold"><VscSettingsCompact /> Filter</h1>
                <hr className="my-3" />
                <h2 className="text-xl font-bold my-4 text-[#EFBF04]">Gender(0)</h2>
                <div className="space-y-2">
                    <div className="flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="gender"
                            id="gender-male"
                            value="male"
                            className=" w-4 h-4 rounded-full bg-transparent border border-white checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="gender-male" className="cursor-pointer">
                            Man
                        </label>
                    </div>
                    <div className="flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="gender"
                            id="gender-male"
                            value="male"
                            className="w-4 h-4 rounded-full bg-transparent border border-white checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="gender-male" className="cursor-pointer">
                            Woman
                        </label>
                    </div>
                    <div className="flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="gender"
                            id="gender-male"
                            value="male"
                            className=" w-4 h-4 rounded-full bg-transparent border border-white checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="gender-male" className="cursor-pointer">
                            Unisex
                        </label>
                    </div>
                </div>

                <hr className="my-3" />

                <h2 className="text-xl font-bold my-4 text-[#EFBF04]">Price(0)</h2>
                <div className="space-y-2">
                    <div className="flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="gender"
                            id="gender-male"
                            value="male"
                            className=" w-4 h-4 rounded-full bg-transparent border border-white checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="gender-male" className="cursor-pointer">
                            Under $100
                        </label>
                    </div>
                    <div className="flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="gender"
                            id="gender-male"
                            value="male"
                            className="w-4 h-4 rounded-full bg-transparent border border-white checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="gender-male" className="cursor-pointer">
                            $100 - $200
                        </label>
                    </div>
                    <div className="flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="gender"
                            id="gender-male"
                            value="male"
                            className=" w-4 h-4 rounded-full bg-transparent border border-white checked:bg-white cursor-pointer"
                        />
                        <label htmlFor="gender-male" className="cursor-pointer">
                            Over $200
                        </label>
                    </div>
                </div>

            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <div className="flex gap-4 items-center">
                        <label htmlFor="" className="text-lg">Sort by</label>
                        <select name="" id="">
                            <option value="" selected>All</option>
                            <option value="">New</option>
                            <option value="">Old</option>
                        </select>
                    </div>
                    <div className="relative">
                        <i className="absolute top-3.5 left-3"><FaSearch /></i>
                        <input type="search" placeholder="Search..." className="py-2 pl-9 pr-4 bg-transparent border border-white rounded-full outline-none" />
                    </div>
                </div>
                <div className="my-9">
                    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 py-8">
                        {products.map((p) => (
                            <div className="relative flex flex-col h-full">
                                <span className="absolute top-3 right-3 bg-yellow-300/70 text-black text-sm px-3 py-1 rounded-full">{p.category}</span>
                                <img src={p.img} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                                <div className="text-start p-4">
                                    <h3 className="font-bold text-lg sm:text-xl py-3 uppercase">{p.name}</h3>
                                    <p>{p.brand}</p>
                                    <p>{p.price}</p>
                                </div>
                                <div className="mt-auto flex flex-wrap items-center justify-center gap-2">
                                    <button className="flex gap-2 items-center py-2 px-4 text-sm sm:text-base rounded-full bg-transparent border border-white">
                                        <FaRegEye />
                                    </button>
                                    <button className="flex gap-2 items-center py-2 px-4 text-sm sm:text-base rounded-full bg-white text-black">
                                        <MdShoppingCartCheckout /> Add to cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="text-center mb-20">
                    <Pagination />
                </div>
            </div>
        </div>
    )
}

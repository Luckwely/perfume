import { useState } from "react";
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

const filters = [
    { group: "gender", title: "Gender", options: ["Man", "Woman", "Unisex"] },
    { group: "price", title: "Price", options: ["Under $100", "$100 - $200", "Over $200"] },
];

export default function ListItem() {
    const [filtersOpen, setFiltersOpen] = useState(false);

    return (
        <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-8 mt-8 lg:mt-12 px-4 sm:px-8 lg:px-16">
            {/* Filters: collapsible on < lg, always visible on lg+ */}
            <aside className="lg:w-60 lg:shrink-0">
                <button
                    type="button"
                    onClick={() => setFiltersOpen((v) => !v)}
                    aria-expanded={filtersOpen}
                    aria-controls="shop-filters"
                    className="lg:pointer-events-none flex w-full items-center gap-4 text-2xl font-bold"
                >
                    <VscSettingsCompact /> Filter
                    <span className="ml-auto text-sm font-normal text-white/60 lg:hidden">{filtersOpen ? "Hide" : "Show"}</span>
                </button>
                <hr className="my-3" />

                <div id="shop-filters" className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
                    {filters.map((f, i) => (
                        <div key={f.group}>
                            {i > 0 && <hr className="my-3" />}
                            <h2 className="text-xl font-bold my-4 text-[#EFBF04]">{f.title}(0)</h2>
                            <div className="space-y-2">
                                {f.options.map((o) => {
                                    const id = `${f.group}-${o.replace(/\W+/g, "-").toLowerCase()}`;
                                    return (
                                        <div key={id} className="flex gap-2 items-center">
                                            <input type="checkbox" name={f.group} id={id} value={o} className="w-4 h-4 accent-[#EFBF04] cursor-pointer" />
                                            <label htmlFor={id} className="cursor-pointer">{o}</label>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </aside>

            <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-4 items-center">
                        <label htmlFor="sort" className="text-lg">Sort by</label>
                        <select id="sort" defaultValue="all" className="rounded-full border border-white bg-black py-2 px-4 outline-none">
                            <option value="all">All</option>
                            <option value="new">New</option>
                            <option value="old">Old</option>
                        </select>
                    </div>
                    <div className="relative w-full sm:w-auto">
                        <FaSearch className="absolute top-1/2 -translate-y-1/2 left-3" aria-hidden="true" />
                        <input type="search" aria-label="Search products" placeholder="Search..." className="w-full sm:w-64 py-2 pl-9 pr-4 bg-transparent border border-white rounded-full outline-none" />
                    </div>
                </div>

                <div className="my-9">
                    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-4 py-4">
                        {products.map((p, i) => (
                            <div key={i} className="relative flex flex-col h-full">
                                <span className="absolute top-3 right-3 bg-yellow-300/70 text-black text-sm px-3 py-1 rounded-full">{p.category}</span>
                                <img src={p.img} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                                <div className="text-start p-4">
                                    <h3 className="font-bold text-lg sm:text-xl py-3 uppercase">{p.name}</h3>
                                    <p>{p.brand}</p>
                                    <p>{p.price}</p>
                                </div>
                                <div className="mt-auto flex flex-wrap items-center justify-center gap-2">
                                    <button aria-label="View details" className="flex gap-2 items-center py-2 px-4 text-sm sm:text-base rounded-full bg-transparent border border-white">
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

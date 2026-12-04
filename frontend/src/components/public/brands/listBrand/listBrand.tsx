import Pagination from "../../../pagination/pagination";
import collection1 from "../../../../assets/images/perfume_image/collection/bg_fresh_luxe-img-23.png";
import collection2 from "../../../../assets/images/perfume_image/collection/bg_limited_luxe-img-25.png";
import collection3 from "../../../../assets/images/perfume_image/collection/bg_signature_luxe-img-17.png";
import collection4 from "../../../../assets/images/perfume_image/collection/bg_woody_luxe-img-210.png";

const brands = [

    { img: collection1, name: "signature", description: "timeless cents that define elegance" },
    { img: collection2, name: "signature", description: "timeless cents that define elegance" },
    { img: collection3, name: "signature", description: "timeless cents that define elegance" },
    { img: collection4, name: "signature", description: "timeless cents that define elegance" },
    { img: collection1, name: "signature", description: "timeless cents that define elegance" },
    { img: collection2, name: "signature", description: "timeless cents that define elegance" },
    { img: collection3, name: "signature", description: "timeless cents that define elegance" },
    { img: collection4, name: "signature", description: "timeless cents that define elegance" },

]

export default function ListBrand() {
    return (
        <div className="py-8 px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 py-8">
                {brands.map((b, i) => (
                    <div key={i} className="relative flex flex-col h-full">
                        <img src={b.img} alt={b.name} className="aspect-[4/5] w-full object-cover" />
                        <div className="text-start p-4">
                            <h3 className="font-bold text-lg sm:text-xl py-3 uppercase">{b.name}</h3>
                            <p>{b.name}</p>
                            <p>{b.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mb-20">
                <Pagination />
            </div>
        </div>
    )
}

const data = [
    {
        "number": "5+",
        "title": "Years of Passion"
    },
    {
        "number": "50+",
        "title": "Unique Fragrances"
    },
    {
        "number": "20k+",
        "title": "Happy Customers"
    },
    {
        "number": "30+",
        "title": "Countries Worldwide"
    }
]

export default function Statistique() {
  return (
    <div className="grid grid-cols-4 gap-4 items-center text-white px-16 py-8 text-center">
        {data.map((d)=>(
            <div>
                <h1 className="text-[#EFBF04] text-6xl font-bold mb-4">{d.number}</h1>
                <h2 className="text-xl">{d.title}</h2>
            </div>
        ))}
    </div>
  )
}

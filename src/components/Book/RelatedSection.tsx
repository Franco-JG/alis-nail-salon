import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

export const RelatedSection = () => {

  const RELATED_STYLES = [
    { 
      id: 1, 
      name: "Abstract Lines", 
      time: "60 min", 
      price: 65, 
      img: "/related-1.webp",
      isNew: false
    },
    { 
      id: 2, 
      name: "Pearl Essence", 
      time: "75 min", 
      price: 70, 
      img: "/related-2.webp",
      isNew: true 
    },
    { 
      id: 3, 
      name: "Matte Smoke", 
      time: "55 min", 
      price: 60, 
      img: "/related-3.webp",
      isNew: false
    },
    { 
      id: 4, 
      name: "Blush Ombre", 
      time: "80 min", 
      price: 85, 
      img: "/related-4.webp",
      isNew: false
    },
  ];

  return (
    <section className="mt-24 mb-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h3 className="text-2xl font-black text-black dark:text-white">You Might Also Like</h3>
          <p className="text-gray-500">More from the collection</p>
        </div>
        <a className="text-brand-4 font-bold text-sm flex items-center gap-1 group" href="#">
          View All <ArrowRightIcon className="size-4 group-hover:translate-x-1 transition-all" />
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {RELATED_STYLES.map((style) => (
          <div key={style.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-4/5 mb-4 bg-brand-dark-1">
              <Image
                className="object-cover w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                src={style.img}
                alt={style.name}
                fill={true}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
              {style.isNew && (
                <span className="absolute top-3 right-3 bg-brand-4 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase">New</span>
              )}
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-black dark:text-white">{style.name}</h4>
                <p className="text-sm text-gray-500">{style.time}</p>
              </div>
              <span className="font-black text-brand-4">${style.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

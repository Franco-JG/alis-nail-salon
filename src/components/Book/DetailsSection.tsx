'use client';
import { ArrowRightIcon, ClockIcon, StarIcon } from 'lucide-react'
import { useState } from 'react';


export const DetailsSection = () => {

  
  const NAIL_SHAPES = [
    { id: "almond", label: "Almond", hot: false },
    { id: "coffin", label: "Coffin", hot: true },
    { id: "square", label: "Square", hot: false },
  ];
  
  const [selectedShape, setSelectedShape] = useState(NAIL_SHAPES[1].id);

  return (
    <div className="lg:col-span-5">
              <div className="bg-white dark:bg-brand-dark-1 p-6 lg:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-brand-dark-2 sticky top-24">

                <header className="mb-6">
                  <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-brand-4 uppercase bg-brand-4/10 rounded-full">
                    Minimalist Collection
                  </span>
                  <h1 className="text-3xl font-black text-black dark:text-white leading-tight mb-2">
                    Velvet Rose & Gold Leaf 
                  </h1>
                  <div className="flex items-center gap-1 text-yellow-500">
                    {[1, 2, 3, 4].map((s) => <StarIcon key={s} className="size-4 fill-current" />)}
                    <StarIcon className="size-4" />
                    <span className="text-gray-500 text-sm ml-2">(124 reviews)</span>
                  </div>
                </header>

                <div className="flex items-center gap-6 py-6 border-y border-dashed border-gray-200 dark:border-brand-dark-2">
                  <div className="flex items-center gap-2 text-black dark:text-white">
                    <ClockIcon className="size-5 text-gray-400" />
                    <span className="font-bold text-lg">60 - 90 min</span>
                  </div>
                  <div className="h-8 w-px bg-gray-200 dark:bg-brand-dark-2"></div>
                  <span className="text-3xl font-black text-brand-4">$75.00</span>
                </div>

                <div className="py-6 space-y-4">
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    A subtle approach to luxury. This design features a translucent nude base with hand-placed 24k gold leaf accents.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Gel Polish", "Hand-painted", "Gold Leaf"].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-brand-dark-2 text-gray-600 dark:text-gray-300 rounded-lg text-xs font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Customization */}
                <div className="space-y-6 mb-8">
                  <div>
                    <h3 className="text-sm font-black text-black dark:text-white mb-3 uppercase tracking-wide">Nail Shape</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {NAIL_SHAPES.map((shape) => (
                        <button
                          onClick={() => setSelectedShape(shape.id)}
                          key={shape.id}
                          className={`cursor-pointer py-2 px-4 rounded-xl border text-sm font-bold transition-all relative ${shape.id === selectedShape ? 'border-brand-4 bg-brand-4/5 text-brand-4' : 'border-gray-200 dark:border-white dark:text-white hover:border-brand-4'}`}
                        >
                          {shape.label}
                          {shape.hot && <span className="absolute -top-2 -right-1 bg-brand-4 text-white text-[10px] px-1.5 py-0.5 rounded-full shadow-sm">Hot</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Artist Profile */}
                <div className="flex items-center gap-4 p-4 bg-brand-4/5 dark:bg-brand-dark-2/50 rounded-xl mb-8 border border-brand-4/20">
                  <div className="size-12 rounded-full bg-cover bg-center border-2 border-white dark:border-brand-dark-2" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0zYbxmmf8GKQ0v9GioDE8D2bSN3C8YrsfMrAfsVjdaW4cwuS5s_8mMuL_IM17vYpI_zby4shU3XRYPqUEUzIZDKs685nOIFTlGPJ380FBJES-qqRO2uCDKQv0E9tRrlnIdNoTHxvz6ZXr0kgzfDi5_Vjlwtqr-sNhBMLq1V2vrWzwgYgwyMCx_wqlCzkymlUZI0Zhy1VOS6No1fRqwsBv7qIeTgAW3FrreoYoJCy2UO6bNzXWrqbJu0UReUIMl1wRNnm2qijQmR-C')` }}></div>
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Designed by</p>
                    <p className="text-sm font-bold text-black dark:text-white">Sarah Jenkins</p>
                  </div>
                  <button className="text-brand-4 text-sm font-bold hover:underline">Profile</button>
                </div>

                <button className="w-full bg-brand-4 hover:bg-brand-4/90 text-white font-black py-4 rounded-xl shadow-lg shadow-brand-4/20 transition-all flex items-center justify-center gap-2 group">
                  <span>Book This Style</span>
                  <ArrowRightIcon className="size-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
  )
}

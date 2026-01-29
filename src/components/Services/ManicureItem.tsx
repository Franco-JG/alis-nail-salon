import { CircleCheckIcon } from 'lucide-react'
import React from 'react'

interface Props {
  title: string,
  description: string,
  price: string,
  features: string[],
  buttonText: string,
  isFeatured: boolean,
}



export const ManicureItem = ( { title, description, price, features, buttonText, isFeatured }:Props) => {
  return (
    <div className={`
      ${isFeatured ? 'border-brand-4 shadow-lg' : 'border-brand-4/30'}
       hover:border-brand-4 bg-white dark:bg-brand-dark-2 dark:border-brand-dark-1 
      relative flex flex-col gap-6 rounded-2xl border p-6 hover:shadow-lg hover:-translate-y-1 transition-transform
      `}>
      {isFeatured && (<div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#fef1f1] text-brand-4 dark:bg-[#3f2625] px-3 py-1 rounded-full text-xs font-bold">MOST POPULAR</div>)}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-text-main dark:text-white">{title}</h3>
          <p className="text-brand-4 text-sm mt-1">{description}</p>
        </div>
        <div className="text-right">
          <span className="block text-3xl font-extrabold  dark:text-white tracking-tight">{price}</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3 text-sm text-text-main dark:text-gray-300">
          <CircleCheckIcon className="text-brand-4 w-5" />
          {feature}
        </div>
        ))}
      </div>
      <button className="w-full h-10 rounded-xl bg-brand-4/5 hover:bg-brand-4 hover:text-white dark:bg-brand-dark-1 dark:text-white dark:hover:bg-brand-4 dark:hover:text-text-main transition-colors text-sm font-bold">
        {buttonText}
      </button>
    </div>
  )
}

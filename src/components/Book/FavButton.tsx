'use client'
import { HeartIcon } from "lucide-react"
import { useState } from "react"

export const FavButton = () => {

  const [isFav, setIsFav] = useState(false)

  return (
    <button 
      onClick={() => setIsFav(!isFav)}
      className="cursor-pointer absolute top-4 right-4 p-3 bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-brand-4 transition-colors text-brand-4 dark:text-white shadow-sm">
      <HeartIcon className={`size-8 ${isFav ? 'fill-brand-4 dark:fill-white' : ''}`} />
    </button>
  )
}

import { StarIcon } from "lucide-react";


const FloatingCard = () => {
  return (
    <div
      className="absolute -bottom-6 -left-6 bg-white dark:bg-black p-5 rounded-2xl shadow-xl hidden sm:block animate-bounce [animation-duration:3s]">
      <div className="flex items-center gap-3">
        <div
          className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
          <StarIcon />
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Top Rated Salon</p>
          <p className="text-[#181111] dark:text-white font-bold">4.9/5 (500+ Reviews)</p>
        </div>
      </div>
    </div>
  )
}

export default FloatingCard
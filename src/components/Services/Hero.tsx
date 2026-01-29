import Image from "next/image"

export const HeroServices = () => {
  return (
    <div className="w-full bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto p-4 sm:p-10">
        <div className="flex min-h-100 flex-col gap-6 rounded-3xl items-start justify-end px-6 pb-10 sm:px-12 relative overflow-hidden group">
          <Image
            alt="Hero services background"
            fill={true}
            src="/services-hero-1.webp"
            className="object-cover absolute inset-0 group-hover:scale-110 transition-transform duration-700 bg-cover bg-center bg-no-repeat"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/20 to-black/60 dark:from-black/50 dark:to-black/90"></div>
          <div className="flex flex-col gap-2 text-left relative max-w-2xl">
            <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">
              Services & Pricing
            </h1>
            <h2 className="text-white/90 text-sm sm:text-lg font-normal leading-normal">
              Experience luxury at your fingertips. Choose from our wide range of treatments designed to relax, rejuvenate, and refine.
            </h2>
          </div>

          <button className="relative flex cursor-pointer items-center justify-center rounded-full h-12 px-8 text-white bg-brand-4 hover:bg-white hover:text-brand-4 transition-all text-base font-bold shadow-lg">
            <span>Book Appointment</span>
          </button>
        </div>
      </div>
    </div>
  )
}

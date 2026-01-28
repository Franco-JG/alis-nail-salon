import Image from "next/image"
import { LeafIcon,BadgeCheckIcon, CalendarDaysIcon } from "lucide-react";
import FloatingCard from "./FloatingCard"
import Link from "next/link";

export const HeroComponent = () => {
    return (
        <section id="hero" className="relative w-full overflow-hidden bg-white dark:bg-black">
            {/* <!-- Decorative Blob --> */}
            <div
                className="absolute -top-20 -right-20 w-50 h-50 sm:w-125 sm:h-125 bg-brand-4/30 rounded-full pointer-events-none blur-[100px]">
            </div>
            <div
                className="absolute top-40 -left-20 w-50 h-50 sm:w-75 sm:h-75 bg-brand-4/30 rounded-full pointer-events-none blur-[100px]">
            </div>
            {/* Content */}
            <div className="max-w-7xl mx-auto px-8 py-4 sm:px-10 lg:py-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center ">
                    {/* <!-- Text Content --> */}
                    <div className="flex flex-col gap-6 text-center lg:text-left z-1 ">
                        <div className="space-y-4 ">
                            <span
                                className="inline-block px-3 py-1 bg-brand-4/10 text-brand-4 text-xs font-bold uppercase tracking-wider rounded-full">
                                    Luxury Nail Care
                            </span>
                            <h1
                                className="text-black dark:text-white text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                                    Elevate Your<br />
                                <span
                                    className="text-transparent bg-clip-text bg-linear-to-r from-brand-4 to-brand-3">
                                        Natural Beauty
                                </span>
                            </h1>
                            <p
                                className="text-gray-600 dark:text-gray-300 text-lg sm:text-xl font-normal leading-relaxed max-w-lg mx-auto lg:mx-0">
                                Experience sophisticated artistry and premium care tailored to style. Where elegance meets precision.
                            </p>
                        </div>
                        {/* <!-- Call to Action Buttons --> */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start ">
                            <Link
                            href="/book"
                                className="book cursor-pointer text-white text-base font-bold px-8 py-4 flex items-center justify-center gap-2">
                                <CalendarDaysIcon />
                                
                                Book Appointment
                            </Link>
                            <Link
                            href="/services"
                                className="bg-white border border-gray-300 hover:shadow-lg  dark:bg-white/20 text-black dark:text-white text-base font-semibold px-8 py-3.5 rounded-3xl hover:bg-gray-50 dark:hover:bg-white/30 transition-all cursor-pointer">
                                View Services
                            </Link>
                        </div>
                        {/* <!-- Trust Indicators Tags --> */}
                        <div className="flex items-center justify-center lg:justify-start gap-6 text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-2 ">
                                <BadgeCheckIcon className="text-brand-4" />
                                <span className="text-sm font-medium">Certified Artists</span>
                            </div>
                            <div className="flex items-center gap-2 ">
                                <LeafIcon className="text-brand-4" />
                                <span className="text-sm font-medium">Non-Toxic Polish</span>
                            </div>
                        </div>
                    </div>
                    {/* <!-- Hero Image --> */}
                    <div className="relative z-1 w-full h-full lg:w-full lg:h-full mx-auto p-3 ">
                        <div className="relative w-full h-full rounded-4xl overflow-hidden shadow-lg group">
                            <Image
                                className="w-full h-full object-cover bg-no-repeat group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                                src={'/hero-hands.png'}
                                alt="Close up of elegant female hands with soft pink manicure holding a delicate white flower"
                                width={100}
                                height={100}
                                quality={90}
                                priority
                            />
                        </div>
                        {/* <!-- Floating Card --> */}
                        <FloatingCard />
                    </div>
                </div>
            </div>

        </section>
    )
}

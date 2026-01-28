import Link from "next/link"


export const BookingStrip = () => {
  return (
    <section className="relative py-24 overflow-hidden">
            <div className="outline absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-brand-4 bg-blend-color-dodge dark:bg-black">
            </div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Transform Your Nails?</h2>
                <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">Book your appointment today and let our expert
                    technicians bring your vision to life.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href='#hero'
                        className="cursor-pointer bg-white text-black text-lg font-bold px-10 py-4 rounded-3xl hover:bg-gray-100 transition-colors shadow-xl dark:bg-brand-4/10 dark:text-brand-4 dark:hover:bg-brand-4 dark:hover:text-white">
                        Book Now
                    </a>
                    <a
                        href='#hero'
                        className="cursor-pointer bg-brand-4 border-2 border-white text-white text-lg font-bold px-10 py-4 rounded-3xl hover:bg-white/10 transition-colors dark:bg-black/0">
                        View Price List
                    </a>
                </div>
            </div>
        </section>
  )
}

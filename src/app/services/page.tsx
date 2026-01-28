import { HeroServices, ManicureSection, PedicureSection, Sidebar } from "@/components";

export default function Services() {
  return (
    <>
      <HeroServices />
      {/* <!-- Main Layout: Sidebar + Content --> */}
      <div className="w-full dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 py-8 flex gap-12 relative ">
          <Sidebar />
        {/* <!-- Main Content Area --> */}
        <main className="flex-1 flex flex-col gap-16 min-w-0">
          {/* <!-- Mobile Category Scroll (Visible on Mobile only) --> */}
          <div className="lg:hidden flex overflow-x-auto pb-4 gap-3 no-scrollbar -mx-4 px-4 snap-x">
            <a className="snap-start shrink-0 px-4 py-2 bg-primary text-text-main rounded-full text-sm font-bold whitespace-nowrap" href="#manicure">Manicure</a>
            <a className="snap-start shrink-0 px-4 py-2 bg-[#f5f0f0] dark:bg-brand-dark-1 dark:text-white text-text-main rounded-full text-sm font-medium whitespace-nowrap" href="#pedicure">Pedicure</a>
            <a className="snap-start shrink-0 px-4 py-2 bg-[#f5f0f0] dark:bg-brand-dark-1 dark:text-white text-text-main rounded-full text-sm font-medium whitespace-nowrap" href="#nail-art">Nail Art</a>
            <a className="snap-start shrink-0 px-4 py-2 bg-[#f5f0f0] dark:bg-brand-dark-1 dark:text-white text-text-main rounded-full text-sm font-medium whitespace-nowrap" href="#treatments">Treatments</a>
          </div>
          
          <ManicureSection />
          <PedicureSection /> 
          
          {/* <!-- Bottom CTA Banner --> */}
          <div className="w-full bg-[#f5f0f0] dark:bg-brand-dark-1 rounded-2xl p-8 sm:p-12 text-center mt-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-text-main dark:text-white mb-4">Ready to pamper yourself?</h3>
            <p className="text-text-sub dark:text-gray-300 max-w-xl mx-auto mb-8">Slots fill up quickly, especially on weekends. Book your appointment today to secure your preferred time.</p>
            <button className="inline-flex cursor-pointer items-center justify-center rounded-xl h-12 px-8 bg-primary hover:bg-primary-dark transition-colors text-text-main text-base font-bold tracking-[0.015em] shadow-sm">
              Book Appointment Now
            </button>
          </div>
        </main>
        </div>
        
      </div>
    </>
  )
}

import { HandIcon, FootprintsIcon, BrushIcon, DropletsIcon } from "lucide-react";
import { Footer, HeroServices, ManicureSection, PedicureSection, Sidebar } from "@/components";
import { NavItem } from "@/types";
import Link from "next/link";

export default function Services() {

  const navItems: NavItem[] = [
    { label: "Manicure", icon: <HandIcon />, href: "#manicure" },
    { label: "Pedicure", icon: <FootprintsIcon />, href: "#pedicure" },
    { label: "Nail Art", icon: <BrushIcon />, href: "#nail-art" },
    { label: "Treatments", icon: <DropletsIcon />, href: "#treatments" }
  ];

  return (
    <>
      <HeroServices />
      {/* <!-- Main Layout: Sidebar + Content --> */}
      <div className="w-full dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 py-8 flex gap-12 relative ">
          <Sidebar navItems={navItems} />
          {/* <!-- Main Content Area --> */}
          <main className="flex-1 flex flex-col gap-16 min-w-0">
            {/* <!-- Mobile Category Scroll (Visible on Mobile only) --> */}
            <div className="lg:hidden flex overflow-x-auto pb-4 gap-3 no-scrollbar -mx-4 px-4 snap-x">
              {navItems.map((item) => (
                <Link key={item.label} className="snap-start shrink-0 px-4 py-2 bg-brand-4/5 dark:bg-brand-dark-1 dark:text-white rounded-full text-sm font-medium whitespace-nowrap" href={item.href}>{item.label}</Link>
              ))}
            </div>

            <ManicureSection />
            <PedicureSection />

            {/* <!-- Bottom CTA Banner --> */}
            <div className="w-full bg-brand-4/5  dark:bg-brand-dark-1 rounded-2xl p-8 sm:p-12 text-center mt-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-text-main dark:text-white mb-4">Ready to pamper yourself?</h3>
              <p className=" dark:text-gray-300 max-w-xl mx-auto mb-8">Slots fill up quickly, especially on weekends. Book your appointment today to secure your preferred time.</p>
              <Link 
                href={'/book'}
                className="text-white inline-flex cursor-pointer items-center justify-center rounded-xl h-12 px-8 bg-brand-4 hover:bg-white hover:text-brand-4 transition-colors text-base font-bold tracking-[0.015em] shadow-md hover:shadow-lg">
                Book Appointment Now
              </Link>
            </div>
          </main>
        </div>

      </div>
      <Footer />
    </>
  )
}

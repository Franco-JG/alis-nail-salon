import { ArrowRightIcon } from "lucide-react";
import { ManicureItem } from '@/components'
import Link from "next/link";

export const ManicureSection = () => {

  const cardItems = [
    {
      title: 'Classic Manicure',
      description: 'Essential care for natural nails',
      price: '$30',
      features: ['Shape & Buff', 'Cuticle Care', 'Hand Massage', 'Regular Polish'],
      buttonText: 'Book Classic',
      isFeatured: false,
    },
    {
      title: 'Gel Manicure',
      description: 'Long-lasting shine & durability',
      price: '$45',
      features: ['Dry Manicure Prep', 'LED Curing', 'Instant Dry', '2+ Weeks Wear'],
      buttonText: 'Book Gel',
      isFeatured: true,
    },
    {
      title: 'Acrylic Full Set',
      description: 'Extensions for length & strength',
      price: '$65',
      features: ['Tip Extension', 'Custom Shape', 'Durable Finish', 'Gel Top Coat'],
      buttonText: 'Book Acrylic',
      isFeatured: false,
    }
  ]

  return (
    <>
      {/* <!-- Manicure Section --> */}
      <section className="scroll-mt-28 dark:bg-black" id="manicure">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text-main dark:text-white tracking-tight">Manicure Services</h2>
            <p className="dark:text-white mt-2">Our signature hand care treatments.</p>
          </div>
          <Link href="/gallery" className="hidden sm:flex text-sm font-bold items-center gap-1 cursor-pointer dark:text-white">
            View Gallery <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
        {/* <!-- Pricing Cards Grid --> */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {cardItems.map((item) => (
            <ManicureItem key={item.title} {...item}/>
          ))}
        </div>
      </section>

      {/* <!-- Visual Interlude 1 --> */}
      <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden relative group antialiased">
        <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-700 bg-cover bg-center bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuBDuCvu2BSXnE9bCVAs4_B_4GCXV8GF-dKoVcmb-g8lRsxrDnUsjhlWiwqdZ3L-JTo7xQFOo8gJ8hxJ0wSpkg6JCLB31qnmIh9mOHG4ZfIYdsvUgGEjlNLemjc-jZZECjvPYwHU70b_-p4-AD0VE9HtvLqaqYfVjj4DBGQk-3q839KkSsadqlgkq3OblGnO51B0x2IukXYr1Otxn111znwPxxPsSnh8GrOO6C3F_pjdrRpWDC53WbwUSE5MKKdG59pZRXK3aLsXAc-E')]"></div>
        <div className="absolute inset-0 dark:bg-linear-to-b from-black/50 to-black/90"></div>
      </div>
    </>
  )
}

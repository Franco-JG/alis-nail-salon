import {  
  CalendarDays, 
  User, 
  ShieldCheck, 
  History,
  Info,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

// 1. Constantes de configuración
const TOS_NAVIGATION = [
  { id: "acceptance", label: "Acceptance of Terms", icon: Info },
  { id: "booking", label: "Booking & Cancellations", icon: CalendarDays },
  { id: "conduct", label: "Salon Conduct", icon: User },
  { id: "health", label: "Health & Safety", icon: ShieldCheck },
];

const TOS_CONTENT = [
  {
    id: "acceptance",
    num: 1,
    title: "Acceptance of Terms",
    icon: Info,
    body: (
      <div className="space-y-4">
        <p>By using our services, you confirm that you are at least 18 years of age or possess legal parental or guardian consent. These terms apply to all users of the site and clients of the salon.</p>
        <p>We reserve the right to update or modify these Terms of Service at any time without prior notice.</p>
      </div>
    )
  },
  {
    id: "booking",
    num: 2,
    title: "Booking & Cancellations",
    icon: CalendarDays,
    body: (
      <div className="space-y-4">
        <p><strong>Deposits:</strong> A non-refundable deposit of 20% is required to secure all appointments.</p>
        <p><strong>Late Arrivals:</strong> We allow a 15-minute grace period. Beyond this, your appointment may be shortened or rescheduled.</p>
        <p><strong>Cancellations:</strong> We request at least 24 hours notice. Cancellations within 24 hours result in deposit forfeiture.</p>
      </div>
    )
  },
  {
    id: "conduct",
    num: 3,
    title: "Salon Conduct",
    icon: User,
    body: (
      <div className="space-y-4">
        <p>To maintain a tranquil environment, please silence cell phones. Children may only accompany you if they are receiving a service.</p>
        <p>We reserve the right to refuse service for inappropriate behavior towards staff or other clients.</p>
      </div>
    )
  }
];

export default function TermsOfService() {
  return (
    <main className="flex-1 bg-white dark:bg-black transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          
          {/* Sidebar Navigation - Estilo unificado */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav className="sticky top-24 space-y-1">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Table of Contents
              </h3>
              {TOS_NAVIGATION.map((item) => (
                <a 
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-brand-dark-1 dark:hover:text-white transition-colors"
                >
                  <item.icon className="size-4" />
                  {item.label}
                </a>
              ))}
              <div className="mt-6 pt-6 border-t border-brand-4/20 dark:border-brand-dark-2">
                <a className="text-sm font-bold text-brand-4 hover:underline inline-flex items-center gap-1" href="mailto:jefterfranco@outlook.com">
                  Contact Support <ChevronRight className="size-3" />
                </a>
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="mb-12 border-b border-brand-4/30 dark:border-brand-dark-2 pb-8">
              <h1 className="text-4xl font-black tracking-tight text-black dark:text-white sm:text-5xl lg:text-6xl mb-4">
                Terms of Service
              </h1>
              <div className="flex items-center gap-2 text-gray-500">
                <History className="size-4" />
                <p className="text-base">Last updated: January 28, 2026</p>
              </div>
            </div>

            <div className="space-y-16">
              {TOS_CONTENT.map((section) => (
                <section key={section.id} className="scroll-mt-24" id={section.id}>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-full bg-brand-4/30 text-brand-4 text-sm font-bold">
                      {section.num}
                    </div>
                    <h2 className="text-2xl font-bold text-black dark:text-white">{section.title}</h2>
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 leading-relaxed pl-11">
                    {section.body}
                  </div>
                </section>
              ))}

              {/* Final Footer Card */}
              <div className="rounded-2xl border-brand-4/30 dark:bg-brand-dark-1 p-8 text-center border dark:border-brand-dark-2">
                <h3 className="text-xl font-bold text-white mb-2">Ready to book your experience?</h3>
                <p className="text-gray-400 mb-6">By clicking below, you agree to all the terms stated above.</p>
                <Link 
                href={'/book'}
                className="text-white inline-flex cursor-pointer items-center justify-center rounded-xl h-12 px-8 bg-brand-4 hover:bg-white hover:text-brand-4 transition-colors text-base font-bold tracking-[0.015em] shadow-md hover:shadow-lg">
              I agree, Book Now
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
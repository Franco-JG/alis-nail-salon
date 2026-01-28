'use client';
import { HandIcon, FootprintsIcon, BrushIcon, DropletsIcon, PhoneIcon } from "lucide-react";
import { useState } from "react";

export const Sidebar = () => {
  const navItems = [
    { label: "Manicure", icon: <HandIcon />, href: "#manicure" },
    { label: "Pedicure", icon: <FootprintsIcon />, href: "#pedicure" },
    { label: "Nail Art", icon: <BrushIcon />, href: "#nail-art" },
    { label: "Treatments", icon: <DropletsIcon />, href: "#treatments" }
  ];

  const [nav, setNav] = useState(navItems[0].label);

  return (
    <>
      {/* <!-- Sticky Sidebar Navigation (Hidden on Mobile) --> */}
      <aside className="hidden lg:block w-64 shrink-0 h-fit sticky top-24">
        <div className="flex flex-col gap-6 p-6 rounded-2xl bg-white dark:bg-brand-dark-2 border border-white dark:border-brand-dark-1 shadow-sm">
          <div className="flex flex-col">
            <h1 className="text-text-main dark:text-white text-lg font-bold">Categories</h1>
            <p className="text-brand-4 text-sm">Quick Jump</p>
          </div>
          <nav className="flex flex-col gap-2">
            {navItems.map(({ label, icon, href }) => (
              <a key={label} className={`
                ${nav === label ? 'bg-brand-4 text-white cursor-default' : 'hover:bg-brand-4/10 text-black'}
                group flex items-center gap-3 px-4 py-3 rounded-3xl dark:text-white transition-colors
                `} href={href} onClick={() => {
                  {
                    if (nav !== label) setNav(label);
                  }
                }}>
                {icon}
                <span className={`text-sm ${nav === label ? 'font-bold' : ''}`}>{label}</span>
              </a>
            ))}
          </nav>
          <div className="pt-6 border-t border-white dark:border-brand-dark-1">
            <div className="bg-primary/10 p-4 rounded-xl">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2 dark:text-white">Need Help?</p>
              <p className="text-sm mb-3 dark:text-white">Call us for a consultation regarding specific designs.</p>
              <a className="flex items-center gap-2 text-sm font-bold dark:text-white" href="tel:+52 (999) 257-7454">
                <PhoneIcon className="w-3.5" />
                +52 (999) 257-7454
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

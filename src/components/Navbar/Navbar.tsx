'use client';
import { useState } from "react";
import { RoseIcon, MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathName = usePathname();

  const closeMenu = () => setIsOpen(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Book Now", href: "/book" },
  ];

  

  return (
    <nav className="sticky top-0 z-10 bg-white/90 backdrop-blur-md dark:bg-black shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto p-2  md:p-4">

        {/* Logo */}
        <Link href="/" onClick={closeMenu}>
          <div className="flex gap-1 items-center">
            <RoseIcon className="text-brand-4 w-6 h-6 md:w-7 md:h-7"/>
            <span className="font-alis text-2xl md:text-3xl font-extralight dark:text-white">
              Alis Nails
            </span>
            
          </div>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li
              key={item.href}
              className="text-sm font-medium transition-all hover:text-brand-4 dark:text-white hover:-translate-y-1"
            >
              <Link
                href={item.href}
                className={`${pathName === item.href ? "text-brand-4" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden cursor-pointer relative w-8 h-8 flex items-center justify-center"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Menu Icon */}
          <MenuIcon
            className={`
              w-6 h-6 md:w-8 md:h-8
      absolute transition-all duration-300
      dark:text-white
      ${isOpen ? "opacity-0 scale-70 rotate-45" : "opacity-100 rotate-0"}
    `}
          />
          {/* Close Icon */}
          <XIcon
            className={`
      w-6 h-6 md:w-8 md:h-8
      absolute transition-all duration-300
      dark:text-white
      ${isOpen ? "opacity-100 rotate-0" : "opacity-0 scale-70 -rotate-45"}
    `}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`
          absolute top-full left-0 w-full md:hidden
          bg-white dark:bg-black
          overflow-hidden
          transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <ul className="flex flex-col items-center gap-6 py-6 bg-white dark:bg-black">
          {navItems.map((item) => (
            <li key={item.href} className="w-full text-center text-xl font-semibold dark:text-white">
              <Link
                href={item.href}
                onClick={closeMenu}
                className={`
                  ${pathName === item.href ? "text-brand-4" : ""}`
                }
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Dark mode button */}
      {/* <button
        className="z-10 cursor-pointer fixed -bottom-4 right-4 text-sm font-medium
          bg-black text-white px-4 py-2 rounded-full
          dark:bg-white dark:text-black
          hover:opacity-80 transition"
        onClick={() =>
          document.documentElement.classList.toggle("dark")
        }
      >
        Switch dark
      </button> */}
    </nav>
  );
};

'use client';
import { useEffect, useState } from "react";

const getBreakpoint = (width: number) => {
  if (width >= 1536) return "2xl";
  if (width >= 1280) return "xl";
  if (width >= 1024) return "lg";
  if (width >= 768) return "md";
  if (width >= 640) return "sm";
  return "base";
};

const ScreenSize = () => {

  const [width, setWidth] = useState(0); // 1. Estado para el ancho
  const [breakpoint, setBreakpoint] = useState("base");

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setWidth(w);
      setBreakpoint(getBreakpoint(w));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <span className="
                fixed top-32 left-40 z-50
                px-4 py-1 rounded-full font-bold text-white
                bg-black          /* Base: Móvil (Negro) */
                sm:bg-blue-600    /* sm: Azul */
                md:bg-green-600   /* md: Verde */
                lg:bg-yellow-500  /* lg: Amarillo (Texto negro para contraste) */
                lg:text-black
                xl:bg-red-600     /* xl: Rojo */
                xl:text-white
                2xl:bg-purple-600 /* 2xl: Púrpura */
              ">
      {width}px - {breakpoint}
    </span>
  )
}

export default ScreenSize
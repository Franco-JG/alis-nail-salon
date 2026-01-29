import { DetailsSection, FavButton, Footer, RelatedSection } from "@/components";
import {
  PlayCircle,
} from "lucide-react";
import Image from "next/image";

const thubnails = [
  {
    src: '/book-hero-2.webp',
    alt: 'Thumbnail 2',
  },
  {
    src: '/book-hero-3.webp',
    alt: 'Thumbnail 3',
  },
  {
    src: '/book-hero-4.webp',
    alt: 'Thumbnail 4',
  }
];


export default function BookingDetail() {
  return (
    <>
      <main className="w-full dark:bg-black px-4 ">
        <div className="grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white dark:bg-black transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Gallery */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="relative w-full aspect-4/3 sm:aspect-3/2 lg:aspect-square overflow-hidden rounded-2xl shadow-sm bg-brand-dark-1 group">
                <Image
                  alt="Booking hero image"
                  src="/book-hero-1.webp"
                  className="w-full h-full object-cover bg-center bg-cover transition-transform duration-700 group-hover:scale-105"
                  fill={true}
                />
                <FavButton /> 
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {thubnails.map((thumbnail, idx) => (
                  <div key={thumbnail.src} className={`rounded-xl overflow-hidden cursor-pointer transition-all ${idx === 0 ? 'ring-2 ring-brand-4 ring-offset-2 dark:ring-offset-black' : 'opacity-70 hover:opacity-100'}`}>
                    <Image 
                      alt={thumbnail.alt}
                      src={thumbnail.src}
                      width={200}
                      height={200}
                      className="object-cover bg-center bg-cover"/>
                  </div>
                ))}
                <div className="aspect-square rounded-xl overflow-hidden cursor-pointer bg-brand-4/10 flex items-center justify-center text-brand-4 hover:bg-brand-4/20 transition-colors">
                  <PlayCircle className="size-8" />
                </div>
              </div>
            </div>
            <DetailsSection />
          </div>

          <RelatedSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
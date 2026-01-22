import Link from 'next/link'


export default function NotFound() {
    return (
        <main className="relative flex items-center justify-center w-full flex-1">
            {/* <!-- Background Image --> */}
            <div className="absolute z-[-2] w-full h-full bg-cover bg-center bg-[url('/not-found.webp')] blur-xs"
                data-alt="Blurred close up of a hand reaching for a nail polish bottle"
            >
            </div>
            {/* <!-- Gradient Overlay --> */}
            <div
                className="absolute inset-0 z-[-1] w-full h-full bg-linear-to-b from-white via-white/80 to-brand-4 dark:to-black dark:from-black">
            </div>
            {/* <!-- Content --> */}
            <div
                className="relative z-0 flex flex-col items-center justify-center px-4 py-12 text-center max-w-3xl mx-auto animate-fade-in-up">
                <h1
                    className="font-display italic text-[140px] md:text-[200px] leading-none text-black dark:text-primary/90 select-none">
                    404
                </h1>
                <h2 className="mt-4 text-2xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
                    Oops! This page seems to have chipped.
                </h2>
                <p className="mt-4 text-lg text-black dark:text-white max-w-md font-sans">
                    It looks like youve taken a wrong turn in the salon. Lets get you back to pampering.
                </p>
                <div className="mt-10">
                    <Link
                        href="/"
                        className="book cursor-pointer text-white text-base font-bold px-8 py-4 flex items-center justify-center gap-2">
                        Back to Home
                    </Link>
                </div>
            </div>
        </main>
    )
}

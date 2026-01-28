import { PortfolioItem } from '@/components';

export const Portfolio = () => {

    const serviceCards = [
         {
            title:'Cat Eye',
            description: 'Mesmerizing magnetic pigments for a dimensional, velvet-like effect.',
            imageUrl: '/style-1.webp'
        },
        { 
            title: 'Minimalist', 
            description: 'Understated elegance with clean lines and negative space.', 
            imageUrl: '/style-2.webp' 
        },
        {
            title: 'Avant-Garde',
            description: 'Bold artistic statements and experimental textures.',
            imageUrl: '/style-3.webp'
        },
        {
            title: 'Bridal',
            description: 'Perfect designs for your special day, delicate and pure.',
            imageUrl: '/style-4.webp'
        }

    ]

    return (
        <section className="py-20 bg-brand-4/5 dark:bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-10">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="text-brand-4 font-semibold tracking-wider uppercase text-sm mb-2">Portfolio</span>
                    <h2 className="text-4xl font-bold text-[#181111] dark:text-white mb-4">Featured Designs</h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl">From subtle everyday looks to bold statements
                        for special occasions, explore our curated collections.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {serviceCards.map((card, index) => (
                        <PortfolioItem 
                            key={index}
                            {...card}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
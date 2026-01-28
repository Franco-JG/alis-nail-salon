import { SparklesIcon, ShieldPlusIcon, GemIcon, VolumeXIcon, ArrowRightIcon } from "lucide-react";
import { BadgeItem } from "@/components";

export const AboutUs = () => {

    const cardItem = [
        {
            title: 'Expert Technicians',
            description: 'Our artists are highly trained in the latest techniques and trends to deliver perfection.',
            icon: <SparklesIcon />
        },
        {
            title: 'Premium Products',
            description: 'We use only top-tier, non-toxic nail polish and care products for long-lasting health.',
            icon: <GemIcon />
        },
        {
            title: 'Hygienic Environment',
            description: 'We maintain strict hygiene standards to ensure a safe and clean experience for every client.',
            icon: <ShieldPlusIcon />
        },
        {
            title: 'Relaxing Ambiance',
            description: 'Escape the city noise in our serene, thoughtfully designed salon space.',
            icon: <VolumeXIcon />
        }
    ]

    return (
        <section className="py-20 bg-white dark:bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-10">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    <div className="md:w-1/3 space-y-4 md:sticky top-28">
                        <h2 className="text-3xl font-bold text-black dark:text-white">Why Choose Alis?</h2>
                        <p className="text-gray-600 dark:text-gray-300">We pride ourselves on hygiene, artistry, and a
                            relaxing atmosphere that makes you feel like royalty.</p>
                        <a className="inline-flex items-center text-brand-4 font-bold gap-2 hover:gap-4 transition-all" href="#">
                            About Us <ArrowRightIcon />
                        </a>
                    </div>
                    <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
                        {/* <!-- Feature 1 --> */}
                        {cardItem.map((item, index) => (
                            <BadgeItem key={index} {...item}/>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
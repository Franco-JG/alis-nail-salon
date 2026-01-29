import { FacebookIcon, InstagramIcon, RoseIcon, MapPinIcon, PhoneIcon, MailIcon } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="bg-white dark:bg-black pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* <!-- Brand --> */}
                    <div className="space-y-4">
                        <div className="flex gap-1 items-center">
                            <RoseIcon className="text-brand-4 w-6 h-6 md:w-7 md:h-7" />
                            <span className="font-alis text-2xl md:text-3xl font-extralight dark:text-white">
                                Alis
                            </span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Premium nail care services in a relaxing and sanitary environment. We use only high-quality products to ensure the best results.</p>
                        <div className="flex gap-4 pt-2">
                            <a className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-black dark:text-white hover:bg-brand-4 hover:text-white transition-colors"
                                href="https://www.instagram.com/">
                                {/* <!-- Instagram-like icon placeholder --> */}
                                <InstagramIcon />
                            </a>
                            <a className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-black dark:text-white hover:bg-brand-4 hover:text-white  transition-colors"
                                href="https://www.facebook.com/profile.php">
                                {/* <!-- Facebook-like icon placeholder --> */}
                                <FacebookIcon className="fill-black hover:fill-white dark:fill-white" strokeWidth={0} />
                            </a>
                        </div>
                    </div>
                    {/* <!-- Links --> */}
                    <div className="space-y-4">
                        <h4 className="text-black dark:text-white font-bold text-lg">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                            <li><Link className="hover:text-brand-4 transition-colors" href="/">Home</Link></li>
                            <li><Link className="hover:text-brand-4 transition-colors" href="/services">Services</Link></li>
                            <li><Link className="hover:text-brand-4 transition-colors" href="/book">Book Online</Link></li>
                        </ul>
                    </div>
                    {/* <!-- Hours --> */}
                    <div className="space-y-4">
                        <h4 className="text-[#181111] dark:text-white font-bold text-lg">Opening Hours</h4>
                        <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                            <li className="flex justify-between"><span>Mon - Fri</span> <span>9:00 AM - 8:00 PM</span></li>
                            <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 6:00 PM</span></li>
                            <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
                        </ul>
                    </div>
                    {/* <!-- Contact --> */}
                    <div className="space-y-4">
                        <h4 className="text-[#181111] dark:text-white font-bold text-lg">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                            <li className="flex items-center gap-2">
                                <MapPinIcon className="text-brand-4 w-5 h-5" />
                                <span>123 Fashion Avenue,<br />New York, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <PhoneIcon className="text-brand-4 w-5 h-5" />
                                <span>(555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MailIcon className="text-brand-4 w-5 h-5" />
                                <span>hello@alis-salon.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div
                    className="border-t border-gray-100 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                    <p>© {new Date().getFullYear()} Alis Nail Salon. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a className="hover:text-primary" href="/privacy-policy">Privacy Policy</a>
                        <a className="hover:text-primary" href="/terms-of-service">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

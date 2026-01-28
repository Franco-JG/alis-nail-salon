import Image from 'next/image'

interface Props {
    title: string;
    description: string;
    imageUrl: string;
}

export const PortfolioItem = ({ title, description, imageUrl }: Props) => {
    return (
        <div
            className="mx-8 sm:mx-0 group relative flex flex-col bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="relative aspect-3/4 overflow-hidden">
                <div
                    className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-1">
                </div>
                <Image className="object-cover bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    fill={true}
                    alt={title}
                    src={imageUrl}>
                </Image>
            </div>
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-[#181111] dark:text-white">{title}</h3>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-1">{description}</p>
                <button
                    className="cursor-pointer w-full py-2 rounded-full bg-brand-4/10 text-brand-4 hover:bg-brand-4 hover:text-white transition-colors font-semibold text-sm">
                    View Gallery
                </button>
            </div>
        </div>
    )
}

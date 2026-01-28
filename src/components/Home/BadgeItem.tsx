interface Props {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export const BadgeItem = ({ title, description, icon }: Props) => {
    return (
        <div
            className="dark:bg-brand-dark-2 dark:border-brand-dark-1 border border-brand-4/30 mx-8 p-6 rounded-2xl bg-brand-4/5 hover:border-brand-4 hover:-translate-y-1 transition-color transition-transform">
            <div
                className="w-12 h-12 rounded-full bg-brand-4/10 flex items-center justify-center mb-4 text-brand-4">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-black dark:text-white mb-2">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
        </div>
    )
}
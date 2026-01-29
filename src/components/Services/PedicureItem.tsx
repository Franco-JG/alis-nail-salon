
interface Props {
  title: string;
  description: string;
  price: string;
  isFeatured: boolean;
}

export const PedicureItem = ({ title, description, price, isFeatured }: Props) => {
  return (
    <div className="group flex flex-col md:flex-row md:items-center justify-between p-6 hover:bg-brand-4/5 border-b border-b-brand-4/30 dark:border-brand-dark-1 dark:hover:bg-[#2f2221] transition-colors gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1">
          <h3 className="text-lg font-bold text-text-main dark:text-white">{title}</h3>
          {isFeatured && <span className="bg-[#fef1f1] text-brand-4 dark:bg-[#3f2625] text-xs font-bold px-2 py-0.5 rounded-full uppercase">Best Value</span>}
        </div>
        <p className="text-sm dark:text-gray-300">
          {description}
        </p>
      </div>
      <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-2 md:mt-0">
        <span className="text-2xl font-extrabold dark:text-white">{price}</span>
        <button className="bg-white dark:bg-brand-dark-1 border border-gray-300 dark:border-brand-dark-1 dark:text-white px-4 py-2 rounded-3xl text-sm font-bold hover:bg-brand-4 hover:text-white transition-all">Book</button>
      </div>
    </div>
  )
}

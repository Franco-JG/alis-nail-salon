import { BrushIcon, DropletsIcon } from "lucide-react";

export const Addons = () => {

  const cardItems = [
    {
      id: 'nail-art',
      title: 'Nail Art & Add-ons',
      icon: <BrushIcon />,
      items:[
        { name: 'French Tips', description: 'Classic or colored tips', price: '$10' },
        { name: 'Simple Nail Art', description: 'Lines, dots, foil (per finger)', price: '$3' },
        { name: 'Complex Art', description: 'Hand painted designs (per finger)', price: '$5' },
        { name: 'Chrome Powder', description: 'Full set mirror effect', price: '$15' },
        { name: 'Gel Removal', description: 'With new set', price: '$5' },
      ]
    },
    {
      id: 'treatments',
      title: 'Treatments',
      icon: <DropletsIcon />,
      items:[
        { name: 'Paraffin Wax Dip', description: 'Deep moisturizing for soft skin', price: '$15' },
        { name: 'Collagen Gloves', description: 'Anti-aging hand mask', price: '$12' },
        { name: 'Nourishing Oil Treatment', description: 'Intensive cuticle repair', price: '$10' },
        { name: 'Callus Warrior', description: 'Extra strength callus removal', price: '$15' },
      ]
    }
  ]

  return (
    <>
          <div className="grid md:grid-cols-2 gap-12 dark:bg-black">
            {cardItems.map((card) => (
              <section key={card.id} className="scroll-mt-28 flex flex-col gap-6" id={`${card.id}`}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#fef1f1] dark:bg-[#3f2625] text-brand-4 rounded-xl">
                  {card.icon}
                </div>
                <h2 className="text-2xl font-bold dark:text-white">{card.title}</h2>
              </div>
              <div className="bg-white dark:bg-brand-dark-2 rounded-2xl p-6 border border-brand-4/30 dark:border-brand-dark-1">
                <ul className="flex flex-col gap-4">
                  
                  {card.items.map((item, index) => (
                    <li key={index} className="flex justify-between items-center border-b border-brand-4/30 dark:border-brand-dark-1 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold dark:text-white">{item.name}</p>
                      <p className="text-xs dark:text-gray-300">{item.description}</p>
                    </div>
                    <span className="font-bold text-lg dark:text-white">{item.price}</span>
                  </li>
                  ))}
                </ul>
              </div>
            </section>
            ))}
          </div>
    </>
  )
}

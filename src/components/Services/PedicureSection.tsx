import { Addons } from './Addons'
import { PedicureItem } from '@/components'

export const PedicureSection = () => {

  const cardItems = [
    {
      title: 'Signature Spa Pedicure',
      description: 'Our most comprehensive treatment. Includes soak, scrub, callus removal, mask, hot towel wrap, and extended massage.',
      price: '$55',
      isFeatured: true,
    },
    {
      title: 'Gel Pedicure',
      description: 'The classic pedicure finished with long-lasting gel polish. Instant dry and chip-resistant.',
      price: '$65',
      isFeatured: false,
    },
    {
      title: 'Express Pedicure',
      description: 'Perfect for those on the go. Soak, shape, cuticle tidy, and polish. (No massage/scrub).',
      price: '$35',
      isFeatured: false,
    }
  ]

  return (
    <>
    {/* <!-- Pedicure Section --> */}
          <section className="scroll-mt-28 dark:bg-black" id="pedicure">
            <div className="flex flex-col gap-2 mb-8">
              <h2 className="text-3xl font-bold text-text-main dark:text-white tracking-tight">Pedicure Services</h2>
              <p className="dark:text-white">Relax in our massage chairs while we rejuvenate your feet.</p>
            </div>
            <div className="flex flex-col rounded-2xl border border-brand-4/30 dark:border-brand-dark-1 overflow-hidden bg-white dark:bg-brand-dark-2">
              {cardItems.map((item, index) => (
                <PedicureItem key={index} {...item} />
              ))}
            </div>
          </section>

          <Addons />
    </>
  )
}

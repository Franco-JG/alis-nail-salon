import React from 'react'
import { Addons } from './Addons'

export const PedicureSection = () => {
  return (
    <>
    {/* <!-- Pedicure Section --> */}
          <section className="scroll-mt-28" id="pedicure">
            <div className="flex flex-col gap-2 mb-8">
              <h2 className="text-3xl font-bold text-text-main dark:text-white tracking-tight">Pedicure Services</h2>
              <p className="text-text-sub">Relax in our massage chairs while we rejuvenate your feet.</p>
            </div>
            <div className="flex flex-col rounded-2xl border border-[#e7dbda] dark:border-[#3a2e2d] overflow-hidden bg-white dark:bg-[#2a1d1c]">
              {/* <!-- Item 1 --> */}
              <div className="group flex flex-col md:flex-row md:items-center justify-between p-6 border-b border-[#f5f0f0] dark:border-[#3a2e2d] hover:bg-[#fff5f5] dark:hover:bg-[#2f2221] transition-colors gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-text-main dark:text-white">Signature Spa Pedicure</h3>
                    <span className="bg-primary/20 text-text-main text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Best Value</span>
                  </div>
                  <p className="text-sm text-text-sub dark:text-gray-400 max-w-xl">
                    Our most comprehensive treatment. Includes soak, scrub, callus removal, mask, hot towel wrap, and extended massage.
                  </p>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-2 md:mt-0">
                  <span className="text-2xl font-bold text-text-main dark:text-white">$55</span>
                  <button className="bg-white dark:bg-[#3a2e2d] border border-[#f5f0f0] dark:border-[#4a3e3d] text-text-main dark:text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:border-primary transition-all">Book</button>
                </div>
              </div>
              {/* <!-- Item 2 --> */}
              <div className="group flex flex-col md:flex-row md:items-center justify-between p-6 border-b border-[#f5f0f0] dark:border-[#3a2e2d] hover:bg-[#fff5f5] dark:hover:bg-[#2f2221] transition-colors gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text-main dark:text-white mb-1">Gel Pedicure</h3>
                  <p className="text-sm text-text-sub dark:text-gray-400 max-w-xl">
                    The classic pedicure finished with long-lasting gel polish. Instant dry and chip-resistant.
                  </p>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-2 md:mt-0">
                  <span className="text-2xl font-bold text-text-main dark:text-white">$65</span>
                  <button className="bg-white dark:bg-[#3a2e2d] border border-[#f5f0f0] dark:border-[#4a3e3d] text-text-main dark:text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:border-primary transition-all">Book</button>
                </div>
              </div>
              {/* <!-- Item 3 --> */}
              <div className="group flex flex-col md:flex-row md:items-center justify-between p-6 hover:bg-[#fff5f5] dark:hover:bg-[#2f2221] transition-colors gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text-main dark:text-white mb-1">Express Pedicure</h3>
                  <p className="text-sm text-text-sub dark:text-gray-400 max-w-xl">
                    Perfect for those on the go. Soak, shape, cuticle tidy, and polish. (No massage/scrub).
                  </p>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-2 md:mt-0">
                  <span className="text-2xl font-bold text-text-main dark:text-white">$35</span>
                  <button className="bg-white dark:bg-[#3a2e2d] border border-[#f5f0f0] dark:border-[#4a3e3d] text-text-main dark:text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:border-primary transition-all">Book</button>
                </div>
              </div>
            </div>
          </section>

          <Addons />
    </>
  )
}

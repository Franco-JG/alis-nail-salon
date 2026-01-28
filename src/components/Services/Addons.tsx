import React from 'react'

export const Addons = () => {
  return (
    <>
    {/* <!-- Grid Layout for Art & Treatments --> */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* <!-- Nail Art Section --> */}
            <section className="scroll-mt-28 flex flex-col gap-6" id="nail-art">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg text-text-main">
                  <span className="material-symbols-outlined">brush</span>
                </div>
                <h2 className="text-2xl font-bold text-text-main dark:text-white">Nail Art &amp; Add-ons</h2>
              </div>
              <div className="bg-white dark:bg-[#2a1d1c] rounded-2xl p-6 border border-[#e7dbda] dark:border-[#3a2e2d]">
                <ul className="flex flex-col gap-4">
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">French Tips</p>
                      <p className="text-xs text-text-sub">Classic or colored tips</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">+$10</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Simple Nail Art</p>
                      <p className="text-xs text-text-sub">Lines, dots, foil (per finger)</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">+$3</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Complex Art</p>
                      <p className="text-xs text-text-sub">Hand painted designs (per finger)</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">+$5+</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Chrome Powder</p>
                      <p className="text-xs text-text-sub">Full set mirror effect</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">+$15</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Gel Removal</p>
                      <p className="text-xs text-text-sub">With new set</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">+$5</span>
                  </li>
                </ul>
              </div>
            </section>
            {/* <!-- Treatments Section --> */}
            <section className="scroll-mt-28 flex flex-col gap-6" id="treatments">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg text-text-main">
                  <span className="material-symbols-outlined">water_drop</span>
                </div>
                <h2 className="text-2xl font-bold text-text-main dark:text-white">Treatments</h2>
              </div>
              <div className="bg-white dark:bg-[#2a1d1c] rounded-2xl p-6 border border-[#e7dbda] dark:border-[#3a2e2d]">
                <ul className="flex flex-col gap-4">
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Paraffin Wax Dip</p>
                      <p className="text-xs text-text-sub">Deep moisturizing for soft skin</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">$15</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Collagen Gloves</p>
                      <p className="text-xs text-text-sub">Anti-aging hand mask</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">$12</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-dashed border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Nourishing Oil Treatment</p>
                      <p className="text-xs text-text-sub">Intensive cuticle repair</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">$10</span>
                  </li>
                  <li className="flex justify-between items-center pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-text-main dark:text-white">Callus Warrior</p>
                      <p className="text-xs text-text-sub">Extra strength callus removal</p>
                    </div>
                    <span className="font-bold text-lg text-text-main dark:text-white">$15</span>
                  </li>
                </ul>
              </div>
            </section>
          </div>
    </>
  )
}

import {
  Info,
  Database,
  Settings,
  Gavel,
  Mail,
  Clock,
  ShieldCheck,
  CircleCheck
} from "lucide-react";
const TABLE_OF_CONTENTS = [
  { id: "intro", label: "Introduction", icon: Info },
  { id: "collect", label: "Information We Collect", icon: Database },
  { id: "usage", label: "How We Use Data", icon: Settings },
  { id: "rights", label: "Your Rights", icon: Gavel },
  { id: "contact", label: "Contact Us", icon: Mail },
];

const DATA_USAGE_CARDS = [
  { title: "Service Delivery", desc: "Managing appointments and preferences." },
  { title: "Communication", desc: "Sending reminders and policy updates." },
  { title: "Improvement", desc: "Analyzing trends to improve our salon offerings." },
  { title: "Marketing", desc: "With your consent, sending newsletters regarding special offers." },
];

const USER_RIGHTS = [
  { title: "Right to Access", desc: "You can request copies of your personal data." },
  { title: "Right to Rectification", desc: "You can request correction of inaccurate information." },
  { title: "Right to Erasure", desc: "You can request that we erase your personal data." },
];

export default function PrivacyPolicy() {
  return (
    <main className="flex-1 bg-white dark:bg-black transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">

          <aside className="hidden lg:col-span-3 lg:block">
            <nav className="sticky top-24 space-y-1">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Table of Contents
              </h3>
              {TABLE_OF_CONTENTS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-brand-dark-1 dark:hover:text-white transition-colors"
                >
                  <item.icon className="size-4" />
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            {/* Header */}
            <div className="mb-12 border-b border-brand-4/30 dark:border-brand-dark-2 pb-8">
              <h1 className="text-4xl font-black tracking-tight text-black dark:text-white sm:text-5xl lg:text-6xl mb-4">
                Privacy Policy
              </h1>
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <Clock className="size-4" />
                <p className="text-base font-normal">Last updated: January 28, 2026</p>
              </div>
            </div>

            <div className="space-y-12">
              <section className="scroll-mt-24" id="intro">
                <p className="text-lg leading-relaxed text-black dark:text-white">
                  At Alis, we value your trust and are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information.
                </p>
              </section>

              <section className="scroll-mt-24" id="collect">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-full bg-brand-4/30 text-brand-4">
                    <Database className="size-4" />
                  </div>
                  <h2 className="text-2xl font-bold text-black dark:text-white">Information We Collect</h2>
                </div>
                <div className="rounded-xl border border-brand-4/30 bg-white p-6 dark:border-brand-dark-2 dark:bg-brand-dark-1">
                  <ul className="list-outside list-disc space-y-3 text-gray-600 dark:text-gray-400 ml-4">
                    <li><strong className="text-black dark:text-white">Personal Data:</strong> Name, email, and phone number.</li>
                    <li><strong className="text-black dark:text-white">Health Info:</strong> Allergies shared for your safety during treatments.</li>
                  </ul>
                </div>
              </section>

              <section className="scroll-mt-24" id="usage">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-full bg-brand-4/30 text-brand-4">
                    <Settings className="size-4" />
                  </div>
                  <h2 className="text-2xl font-bold text-black dark:text-white">How We Use Data</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {DATA_USAGE_CARDS.map((card) => (
                    <div key={card.title} className="rounded-lg bg-white p-5 dark:bg-brand-dark-1 border border-brand-4/30 dark:border-brand-dark-2">
                      <h3 className="mb-2 text-lg font-bold text-black dark:text-white">{card.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="scroll-mt-24" id="rights">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-full bg-brand-4/30 text-brand-4">
                    <ShieldCheck className="size-4" />
                  </div>
                  <h2 className="text-2xl font-bold text-black dark:text-white">Your Rights</h2>
                </div>
                <div className="space-y-4">
                  {USER_RIGHTS.map((right) => (
                    <div key={right.title} className="flex items-start gap-4">
                      <CircleCheck className="mt-1 size-5 text-brand-4" />
                      <div>
                        <h4 className="font-bold text-black dark:text-white">{right.title}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{right.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="scroll-mt-24 border-t border-brand-4/30 dark:border-brand-dark-2 pt-8" id="contact">
                <div className="rounded-2xl bg-white dark:bg-brand-dark-1 p-8 text-center ring-1 ring-brand-4/30 dark:ring-brand-dark-2 shadow-sm">
                  <h2 className="mb-3 text-2xl font-bold text-black dark:text-white">Have Questions?</h2>
                  <p className="mx-auto mb-6 max-w-lg text-gray-600 dark:text-gray-400">
                    Contact our privacy team for any clarification regarding your data.
                  </p>
                  <a
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-4 px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all"
                    href="mailto:privacy@alis.com"
                  >
                    <Mail className="size-4" />
                    Contact Privacy Team
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
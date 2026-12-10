import type { PricingProps } from '../types/cms'

export default function PricingBlock({ title, plans }: PricingProps) {
  return (
    <section id="pricing" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-indigo-600 text-white shadow-2xl md:scale-105'
                  : 'border border-slate-200 bg-white'
              }`}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">
                  {plan.currency}
                  {plan.price}
                </span>
                <span className={plan.highlighted ? 'text-indigo-100' : 'text-slate-500'}>
                  /{plan.period}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`mt-8 rounded-xl px-5 py-3 font-semibold transition ${
                  plan.highlighted
                    ? 'bg-white text-indigo-700 hover:bg-indigo-50'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {plan.ctaLabel}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

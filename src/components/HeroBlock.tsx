import type { HeroProps } from '../types/cms'

export default function HeroBlock({ title, subtitle, ctaLabel, ctaUrl, imageUrl }: HeroProps) {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-sky-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">{subtitle}</p>
          <a
            href={ctaUrl}
            className="mt-8 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
          >
            {ctaLabel}
          </a>
        </div>
        {imageUrl && (
          <img
            src={imageUrl}
            alt={title}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl"
          />
        )}
      </div>
    </section>
  )
}

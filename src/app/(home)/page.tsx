import AlbumStrip from '@/components/album-strip/album-strip'
import Booking from '@/components/booking/booking'
import Hero from '@/components/hero/hero'
import { getT } from '@/lib/locale'

export default async function Home() {
  const t = await getT()

  return (
    <main>
      <Hero />
      <AlbumStrip />
      <section
        aria-labelledby="faq-heading"
        className="grid gap-10 bg-secondary px-4 py-32 md:px-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20 xl:px-[10%]"
      >
        <h2 id="faq-heading" data-reveal className="text-h font-normal">
          {t.faq.heading}
        </h2>
        <div className="space-y-2">
          {t.faq.items.map(({ q, a }) => (
            <details
              key={q}
              data-reveal
              className="group bg-white px-6 py-5 md:px-8"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-2xl text-primary">
                {q}
                <span
                  aria-hidden
                  className="text-2xl font-light transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[56ch]">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Booking />
    </main>
  )
}

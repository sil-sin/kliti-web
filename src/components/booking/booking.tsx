'use client'
import { FormEvent, useState } from 'react'
import { contact } from '@/lib/site'
import { dateLocales, type Dictionary, type Locale } from '@/lib/i18n'
import { useI18n } from '@/components/locale-provider'

const cellClass =
  'flex flex-col gap-1 border-b-2 border-white/30 py-4 transition-colors focus-within:border-gold-100'

const today = () => new Date().toLocaleDateString('sv-SE')

const toMessage = (
  t: Dictionary['booking'],
  locale: Locale,
  name: string,
  date: string
) => {
  const day = date
    ? new Date(`${date}T12:00`).toLocaleDateString(dateLocales[locale], {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    : t.yourDate
  return t.message.replace('{name}', name || t.yourName).replace('{date}', day)
}

const Booking = () => {
  const { locale, t } = useI18n()
  const [fields, setFields] = useState({ name: '', date: '' })
  const message = toMessage(t.booking, locale, fields.name, fields.date)

  const readForm = (form: HTMLFormElement) => {
    const data = new FormData(form)
    return {
      name: String(data.get('name') ?? '').trim(),
      date: String(data.get('date') ?? '')
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    window.open(
      `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener'
    )
  }

  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="scroll-mt-6 bg-primary px-4 py-32 text-white md:px-10 xl:px-[10%]"
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h2 id="book-heading" className="text-h font-normal text-white">
            {t.booking.heading}
          </h2>
          <p
            aria-live="polite"
            className="mt-8 max-w-[30ch] font-serif text-[clamp(1.5rem,2.4vw,2rem)] italic leading-snug text-gold-100"
          >
            “{message}”
          </p>
        </div>
        <div data-reveal className="lg:pt-4">
          <form
            onSubmit={handleSubmit}
            onInput={(e) => setFields(readForm(e.currentTarget))}
            className="grid gap-6"
          >
            <label className={cellClass}>
              <span className="text-[15px] text-white/80">
                {t.booking.nameLabel}
              </span>
              <input
                name="name"
                autoComplete="name"
                required
                className="bg-transparent text-xl outline-none"
              />
            </label>
            <label className={cellClass}>
              <span className="text-[15px] text-white/80">
                {t.booking.dateLabel}
              </span>
              <input
                type="date"
                name="date"
                required
                min={today()}
                suppressHydrationWarning
                className="bg-transparent text-xl outline-none [color-scheme:dark]"
              />
            </label>
            <button
              type="submit"
              className="mt-4 min-h-[64px] rounded-full bg-gold-100 text-lg font-medium text-primary transition-[transform,background-color] hover:bg-gold-300 focus-visible:outline-gold-100 active:translate-y-px"
            >
              {t.booking.send}
            </button>
          </form>
              <p className="mt-6 text-[15px] text-white/80">
            {t.booking.orCall}{' '}
            <a
              href={contact.phoneHref}
              className="text-white underline underline-offset-4"
            >
              {contact.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Booking

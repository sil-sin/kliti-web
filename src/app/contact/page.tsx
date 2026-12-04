import Booking from '@/components/booking/booking'
import PageIntro from '@/components/page-intro/page-intro'
import { getT } from '@/lib/locale'
import { contact, introPhotos } from '@/lib/site'

export default async function ContactPage() {
  const t = await getT()
  const channels = [
    { label: 'WhatsApp', value: contact.phone, href: contact.whatsappUrl },
    { label: t.contact.phone, value: contact.phone, href: contact.phoneHref },
    {
      label: 'Instagram',
      value: contact.instagram.handle,
      href: contact.instagram.url
    },
    {
      label: 'Facebook',
      value: contact.facebook.handle,
      href: contact.facebook.url
    }
  ]

  return (
    <main>
      <PageIntro
        title={t.contact.title}
        text={t.contact.text}
        action={{
          href: contact.whatsappUrl,
          label: t.contact.action,
          external: true
        }}
        photo={introPhotos.contact}
      />
      <section
        aria-labelledby="faq-heading"
        className="band band-green sprockets grid gap-10 px-4 py-32 md:px-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20 xl:px-[10%]"
      >
        <span
          aria-hidden
          className="ghost-word -bottom-[0.18em] right-[6%] text-accent-light/[0.09]"
        >
          {t.faq.heading}
        </span>
        <h2
          id="faq-heading"
          data-reveal
          className="text-h font-normal text-secondary-warm"
        >
          {t.faq.heading}
        </h2>
        <div className="space-y-2">
          {t.faq.items.map(({ q, a }) => (
            <details
              key={q}
              data-reveal
              className="group border border-accent-light/25 bg-white/5 px-6 py-5 md:px-8"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-2xl text-secondary-warm">
                {q}
                <span
                  aria-hidden
                  className="text-2xl font-light text-gold-300 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[56ch] text-[#cfd6c2]">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="px-4 pb-24 pt-16">
        <h2 className="text-h font-light">{t.contact.other}</h2>
        <dl className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
          {channels.map(({ label, value, href }) => (
            <div key={label}>
              <dt className="text-[15px] text-neutral-600">{label}</dt>
              <dd className="break-words text-lg font-light md:text-2xl">
                <a href={href} className="underline-offset-4 hover:underline">
                  {value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Booking />
    </main>
  )
}

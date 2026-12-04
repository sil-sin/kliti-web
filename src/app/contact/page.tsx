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

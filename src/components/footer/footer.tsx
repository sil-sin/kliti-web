import Image from 'next/image'
import NextLink from 'next/link'

import { getT } from '@/lib/locale'
import { contact } from '@/lib/site'

const Footer = async () => {
  const { nav, footer } = await getT()
  const menu = [
    { name: nav.portfolio, href: '/portfolio' },
    { name: nav.about, href: '/about' },
    { name: nav.contact, href: '/contact' },
    { name: 'Instagram', href: contact.instagram.url },
    { name: 'Facebook', href: contact.facebook.url }
  ]

  return (
    <footer className="bg-secondary-warm px-4 pb-10 pt-32 text-center text-primary md:px-10">
      <Image
        src="/brand/klidfilm-logo.webp"
        alt=""
        width={52}
        height={52}
        className="mx-auto rounded-full"
      />
      <p
        data-reveal
        className="mx-auto mt-7 max-w-[26ch] font-serif text-[clamp(1.5rem,2.2vw,1.9rem)] italic leading-snug"
      >
        {footer.line}
      </p>
      <p className="mt-4 font-serif text-xl text-accent-dark">{contact.name}</p>
      <p
        aria-hidden="true"
        data-reveal
        className="mt-20 whitespace-nowrap font-serif text-[13vw] leading-[0.9] tracking-[-0.03em] md:mt-24"
      >
        Klid Film
      </p>
      <div className="mt-12 flex flex-col items-center gap-8 text-[15px] md:grid md:grid-cols-[1fr_auto_1fr] md:items-end md:text-left">
        <div>
          <p className="text-[15px] text-accent-dark">{footer.phone}</p>
          <a
            href={contact.phoneHref}
            className="underline-offset-4 hover:underline"
          >
            {contact.phone}
          </a>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-9 gap-y-2">
          {menu.map(({ name, href }) => (
            <li key={name}>
              <NextLink
                href={href}
                className="underline-offset-4 hover:underline"
              >
                {name}
              </NextLink>
            </li>
          ))}
        </ul>
        <div className="md:text-right">
          <p className="text-[15px] text-accent-dark">{footer.instagram}</p>
          <a
            href={contact.instagram.url}
            className="underline-offset-4 hover:underline"
          >
            {contact.instagram.handle}
          </a>
        </div>
      </div>
      <p className="mt-12 text-[15px] text-accent-dark">
        © 2026 Klid Film · {contact.name}
      </p>
    </footer>
  )
}

export default Footer

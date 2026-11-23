import Image from 'next/image'
import Link from '@/components/ui/link'
import { contact, heroPhoto } from '@/lib/site'
import { getT } from '@/lib/locale'

const Hero = async () => {
  const { hero } = await getT()

  return (
    <>
      <section className="relative grid h-svh min-h-[640px] place-items-center overflow-hidden bg-primary px-4 text-center text-white">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_45%] md:object-[62%_45%]"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative pt-10">
          <h1 className="mx-auto max-w-[24ch] text-balance text-[clamp(2.5rem,4.4vw,4.25rem)] font-medium leading-[1.08] text-gold-100">
            {hero.title} {hero.titleEm}
          </h1>
          <Link
            href="#book"
            variant="cream"
            size="lg"
            className="mt-9 h-14 px-12 text-[17px]"
          >
            {hero.cta}
          </Link>
          <p className="mt-5 text-[15px]">
            {hero.orMessage}{' '}
            <a
              href={contact.whatsappUrl}
              className="underline underline-offset-4"
            >
              WhatsApp
            </a>
          </p>
        </div>
      </section>
      <div className="grid gap-14 px-4 pt-28 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20 xl:px-[10%]">
        <div>
          <Image
            src="/brand/klidfilm-logo.webp"
            alt=""
            width={56}
            height={56}
            className="rounded-full"
          />
          <p className="mt-7 max-w-[20ch] font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] text-primary">
            {hero.note}
          </p>
          <p translate="no" className="mt-6 font-serif text-xl text-accent-dark">
            Klidjon Gozhina
          </p>
        </div>
        <dl className="grid content-start gap-8 bg-secondary-warm p-8 md:p-10">
          {hero.facts.map(({ top, bottom }) => (
            <div key={top}>
              <dt className="text-[15px] text-accent-dark">{bottom}</dt>
              <dd className="font-serif text-3xl leading-tight text-primary">
                {top}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}

export default Hero

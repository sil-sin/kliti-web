import Image from 'next/image'
import Link from '@/components/ui/link'
import { contact, heroPhoto } from '@/lib/site'
import { getT } from '@/lib/locale'

const Hero = async () => {
  const { hero } = await getT()

  return (
    <section className="relative grid h-svh min-h-[640px] place-items-center overflow-hidden bg-primary px-4 text-center text-white">
      <Image
        src={heroPhoto.src}
        alt={heroPhoto.alt}
        fill
        priority
        sizes="100vw"
        className="hero-drift object-cover object-[74%_45%] md:object-[62%_45%]"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative pt-10">
        <h1 className="hero-rise mx-auto max-w-[22ch] text-balance text-[clamp(2.5rem,5vw,4.75rem)] font-medium leading-[1.05] text-gold-100">
          {hero.title}
        </h1>
        <p className="hero-rise mt-6 text-lg text-white/90 [animation-delay:120ms] md:text-xl">
          {hero.lead}
        </p>
        <Link
          href="#book"
          variant="cream"
          size="lg"
          className="hero-rise mt-9 h-14 px-12 text-[17px] [animation-delay:240ms]"
        >
          {hero.cta}
        </Link>
        <p className="hero-rise mt-5 text-[15px] [animation-delay:320ms]">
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
  )
}

export default Hero

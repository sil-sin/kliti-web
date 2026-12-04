import Image from 'next/image'

import { getT } from '@/lib/locale'

const Letter = async () => {
  const { about } = await getT()

  return (
    <section id="about" className="bg-secondary px-6 py-24 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[520px]">
        <Image
          src="/brand/klidfilm-logo.webp"
          alt=""
          width={44}
          height={44}
          className="rounded-full"
        />
        <h2 data-reveal className="mt-7 text-h font-light">
          {about.letterHeading}
        </h2>
        <div className="mt-7 space-y-[1.55em] leading-[1.55]">
          {about.letter.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p translate="no" className="mt-10 text-2xl italic">
          Klidjon Gozhina
        </p>
        <p className="text-[15px] text-neutral-600">{about.role}</p>
      </div>
    </section>
  )
}

export default Letter

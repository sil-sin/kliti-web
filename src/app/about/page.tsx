import Booking from '@/components/booking/booking'
import Letter from '@/components/letter/letter'
import PageIntro from '@/components/page-intro/page-intro'
import Process from '@/components/process/process'
import { getT } from '@/lib/locale'
import { introPhotos } from '@/lib/site'

export default async function AboutPage() {
  const { about } = await getT()

  return (
    <main>
      <PageIntro
        title={about.title}
        text={about.text}
        action={{ href: '#book', label: about.action }}
        photo={introPhotos.about}
      />
      <div className="grid grid-cols-1 gap-3 px-4 pb-4 lg:grid-cols-2">
        <Letter />
        <Process />
      </div>
      <Booking />
    </main>
  )
}

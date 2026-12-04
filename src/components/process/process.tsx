import { getT } from '@/lib/locale'

const teeth = 24
const zigzag = `polygon(0 0, 100% 0, ${Array.from(
  { length: teeth * 2 + 1 },
  (_, i) =>
    `${100 - (i * 100) / (teeth * 2)}% ${i % 2 ? '100%' : 'calc(100% - 10px)'}`
).join(', ')})`

const Process = async () => {
  const { about } = await getT()

  return (
    <section className="bg-secondary px-5 py-24 md:px-12">
      <div className="mx-auto max-w-[520px]">
        <h2 data-reveal className="text-h font-light">
          {about.processHeading}
        </h2>
        <p className="mt-5 max-w-[34ch]">{about.processText}</p>
        <div
          className="mt-12 max-w-[460px] bg-white px-5 pb-14 pt-2 md:px-7"
          style={{ clipPath: zigzag }}
        >
          {about.stages.map(({ when, rows }) => (
            <div key={when}>
              <h3 className="mt-7 font-medium">{when}</h3>
              <ul className="mt-2">
                {rows.map(({ what, time }) => (
                  <li key={what} className="flex items-baseline gap-2 py-1">
                    <span>{what}</span>
                    <span
                      aria-hidden="true"
                      className="min-w-4 flex-1 translate-y-[-4px] border-b-[3px] border-dotted border-neutral-300"
                    />
                    <span className="whitespace-nowrap text-neutral-600">
                      {time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="-mx-5 mt-8 flex flex-wrap justify-between gap-x-4 bg-primary px-5 py-3 text-white md:-mx-7 md:px-7">
            <span>{about.processFoot[0]}</span>
            <span>{about.processFoot[1]}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Process

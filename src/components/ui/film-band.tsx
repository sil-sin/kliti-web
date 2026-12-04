import classNames from 'classnames'

const FilmBand = ({ className }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={classNames(
      'flex gap-3.5 overflow-hidden bg-primary px-2',
      className
    )}
  >
    {Array.from({ length: 100 }, (_, i) => (
      <span key={i} className="aspect-[3/4] h-full shrink-0 bg-white" />
    ))}
  </div>
)

export default FilmBand

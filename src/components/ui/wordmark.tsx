import classNames from 'classnames'
import NextLink from 'next/link'

const Wordmark = ({ className }: { className?: string }) => (
  <NextLink
    href="/"
    aria-label="Klid Film, home"
    className={classNames(
      'inline-flex items-center gap-2.5 tracking-[0.14em]',
      className
    )}
  >
    <svg
      viewBox="0 0 40 40"
      className="h-[1.15em] w-[1.15em]"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M0 0h11L0 17.5zM0 22.5L11 40H0zM16 0h24v40H16L4.5 20zM31 3v3.2h5V3zm0 6.2v3.2h5V9.2zm0 6.2v3.2h5v-3.2zm0 6.2v3.2h5v-3.2zm0 6.2V31h5v-3.2zm0 6.2v3.2h5V34z"
      />
    </svg>
    <span>
      KLID <span className="font-extralight">FILM</span>
    </span>
  </NextLink>
)

export default Wordmark

import classNames from 'classnames'
import NextLink from 'next/link'
import React from 'react'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'outline' | 'light' | 'dark' | 'cream' | 'link'
  size?: 'default' | 'sm' | 'lg'
  external?: boolean
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      children,
      className,
      variant = 'default',
      size = 'default',
      external = false,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[transform,background-color,color] duration-200 active:translate-y-px'

    const variantStyles = {
      default:
        'border-[1.5px] border-accent bg-accent text-white hover:border-primary hover:bg-primary',
      outline:
        'border-[1.5px] border-primary text-primary hover:bg-secondary-dark',
      light:
        'border-[1.5px] border-white bg-white text-primary hover:bg-secondary',
      dark: 'border-[1.5px] border-primary bg-primary text-white hover:border-primary-light hover:bg-primary-light',
      cream:
        'border-[1.5px] border-gold-100 bg-gold-100 text-primary hover:border-gold-300 hover:bg-gold-300',
      link: 'text-accent underline-offset-4 hover:underline'
    }

    const sizeStyles = {
      default: 'h-12 px-7 text-[15px]',
      sm: 'h-9 px-4 text-sm',
      lg: 'h-12 px-8 text-base'
    }

    // External link props
    const externalProps = external
      ? {
          target: '_blank',
          rel: 'noopener noreferrer'
        }
      : {}

    return (
      <NextLink
        href={href}
        className={classNames(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        ref={ref}
        {...externalProps}
        {...props}
      >
        {children}
      </NextLink>
    )
  }
)

Link.displayName = 'Link'

export default Link

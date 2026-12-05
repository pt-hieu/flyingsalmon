import { cn } from '@/lib/utils'

import { badgeIconClassName, badgeVariants } from './classnames'
import { BadgeVariant } from './types'

export interface BadgeProps extends Omit<
  React.ComponentProps<'span'>,
  'tabIndex'
> {
  variant?: BadgeVariant
  icon?: React.ReactNode
}

export default function Badge({
  variant = BadgeVariant.Default,
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {icon ? (
        <span aria-hidden className={badgeIconClassName}>
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  )
}

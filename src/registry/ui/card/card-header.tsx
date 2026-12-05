import { cn } from '@/lib/utils'

import { cardHeaderClassName } from './classnames'
import type { CardSlotProps } from './types'

export default function CardHeader({ className, ...props }: CardSlotProps) {
  return (
    <div
      data-slot="card-header"
      className={cn(cardHeaderClassName, className)}
      {...props}
    />
  )
}

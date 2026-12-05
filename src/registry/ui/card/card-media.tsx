import { cn } from '@/lib/utils'

import { cardMediaClassName } from './classnames'
import type { CardSlotProps } from './types'

export default function CardMedia({ className, ...props }: CardSlotProps) {
  return (
    <div
      data-slot="card-media"
      className={cn(cardMediaClassName, className)}
      {...props}
    />
  )
}

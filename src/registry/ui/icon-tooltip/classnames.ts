import { cn } from '@/lib/utils'
import { offsetFocusRingGeometry } from '@/registry/lib/interaction'

export const iconTooltipClassName = cn(
  'text-muted-foreground relative z-20 inline-flex cursor-help rounded-sm [&>svg]:size-4',
  'ring-ring',
  offsetFocusRingGeometry,
)

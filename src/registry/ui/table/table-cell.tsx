import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { tableCellVariants } from './classnames'
import { TableCellAlign } from './types'

export interface TableCellProps extends Omit<ComponentProps<'td'>, 'align'> {
  rowLink?: boolean
  align?: TableCellAlign
}

export default function TableCell({
  rowLink = false,
  align = TableCellAlign.Start,
  className,
  ...props
}: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      data-row-link={rowLink || undefined}
      className={cn(tableCellVariants({ align }), className)}
      {...props}
    />
  )
}

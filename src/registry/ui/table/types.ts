import type { ComponentProps } from 'react'

export enum TableHeadCellScope {
  Column = 'col',
  Row = 'row',
}

export enum TableCellAlign {
  Start = 'start',
  End = 'end',
}

export type TableSectionProps = ComponentProps<'tbody'>

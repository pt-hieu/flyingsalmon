import { cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import {
  fieldEndSlotButton,
  fieldEndSlotSpinnerSlot,
  fieldEndSlotSpinnerSlotDefaultSize,
  fieldEndSlotSpinnerSlotSmallSize,
  FieldLabelPlacement,
} from '@/registry/lib/field'
import {
  boundaryFocusWithinRingGeometry,
  invalidBoundaryFocusWithinRingGeometry,
} from '@/registry/lib/interaction'

import { ButtonSize, ButtonVariant, buttonVariants } from '../button'

import { DatePickerSize } from './types'

export const datePickerWrapperVariants = cva('flex w-full', {
  variants: {
    labelPlacement: {
      [FieldLabelPlacement.Above]: 'flex-col',
      [FieldLabelPlacement.Beside]: 'items-center gap-3',
    },
  },
  defaultVariants: {
    labelPlacement: FieldLabelPlacement.Above,
  },
})

export const datePickerFieldColumnClassName = 'flex min-w-0 flex-1 flex-col'

export const datePickerBoxVariants = cva(
  cn(
    'border-input bg-card text-foreground relative flex w-full items-center rounded-md border',
    'transition-[color,border-color,box-shadow] duration-(--motion-fast)',
    'hover:not-focus-within:border-orange-300',
    'focus-within:ring-indicator',
    boundaryFocusWithinRingGeometry,
    'aria-invalid:border-destructive aria-invalid:focus-within:ring-destructive',
    invalidBoundaryFocusWithinRingGeometry,
  ),
  {
    variants: {
      size: {
        [DatePickerSize.Default]: 'h-9 gap-1 pr-0.75 pl-3 text-sm',
        [DatePickerSize.Small]: 'h-8 gap-1 pr-0.75 pl-2.5 text-sm',
      },
      disabled: {
        true: 'pointer-events-none opacity-50',
        false: '',
      },
    },
    defaultVariants: {
      size: DatePickerSize.Default,
      disabled: false,
    },
  },
)

export const datePickerSegmentGroupClassName = 'flex items-center'

export const datePickerSegmentClassName = cn(
  'rounded-sm px-0.5 tabular-nums outline-hidden',
  'transition-colors duration-(--motion-fast)',
  'data-placeholder:text-muted-foreground',
  'data-focused:text-primary-text',
  'data-[type=literal]:text-muted-foreground data-[type=literal]:px-0',
)

export const datePickerRangeSeparatorClassName =
  'text-muted-foreground shrink-0 px-1'

export const datePickerEndSlotClassName =
  'ml-auto flex shrink-0 items-center gap-0.5'

export const datePickerIconButtonVariants = cva('', {
  variants: {
    size: {
      [DatePickerSize.Default]: cn(
        buttonVariants({
          variant: ButtonVariant.Ghost,
          size: ButtonSize.FieldIcon,
        }),
        fieldEndSlotButton,
      ),
      [DatePickerSize.Small]: cn(
        buttonVariants({
          variant: ButtonVariant.Ghost,
          size: ButtonSize.FieldIconSmall,
        }),
        fieldEndSlotButton,
      ),
    },
  },
  defaultVariants: {
    size: DatePickerSize.Default,
  },
})

export const datePickerSpinnerSlotVariants = cva(fieldEndSlotSpinnerSlot, {
  variants: {
    size: {
      [DatePickerSize.Default]: fieldEndSlotSpinnerSlotDefaultSize,
      [DatePickerSize.Small]: fieldEndSlotSpinnerSlotSmallSize,
    },
    error: {
      true: 'text-destructive',
      false: '',
    },
  },
  defaultVariants: {
    size: DatePickerSize.Default,
    error: false,
  },
})

export const datePickerIconClassName = 'size-4'

export const datePickerHiddenInputClassName =
  'pointer-events-none absolute inset-0 -z-10 size-full opacity-0'

export const datePickerPanelClassName = cn(
  'bg-popover text-popover-foreground border-border z-50 [--surface:var(--popover)] rounded-lg border p-3',
  'origin-(--radix-popper-transform-origin) outline-hidden',
  'data-[state=open]:animate-floating-anchored-enter',
  'data-[state=closed]:animate-floating-anchored-exit',
)

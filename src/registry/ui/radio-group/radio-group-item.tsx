import { RadioGroup as RadioGroupPrimitive } from 'radix-ui'
import { use } from 'react'

import { cn } from '@/lib/utils'
import {
  FieldLabelPlacement,
  fieldLabelVariants,
  useFieldIds,
} from '@/registry/lib/field'

import {
  radioGroupDotClassName,
  radioGroupItemLabelCursorVariants,
  radioGroupItemRowClassName,
  radioGroupItemVariants,
} from './classnames'
import { RadioGroupSharedStateContext } from './context'
import type { RadioGroupItemRootProps } from './types'

export interface RadioGroupItemProps extends Omit<
  RadioGroupItemRootProps,
  'children'
> {
  label?: string
}

export default function RadioGroupItem({
  label,
  className,
  id,
  disabled,
  ...props
}: RadioGroupItemProps) {
  const { fieldId } = useFieldIds({ id })

  const { error, disabled: groupDisabled } = use(RadioGroupSharedStateContext)
  const isDisabled = Boolean(disabled) || groupDisabled

  return (
    <div className={cn(radioGroupItemRowClassName, className)}>
      <RadioGroupPrimitive.Item
        id={fieldId}
        disabled={disabled}
        className={radioGroupItemVariants({ error })}
        {...props}
      >
        <span aria-hidden className={radioGroupDotClassName} />
      </RadioGroupPrimitive.Item>

      {label ? (
        <label
          htmlFor={fieldId}
          className={cn(
            fieldLabelVariants({
              placement: FieldLabelPlacement.Beside,
              disabled: isDisabled,
            }),
            radioGroupItemLabelCursorVariants({ disabled: isDisabled }),
          )}
        >
          {label}
        </label>
      ) : null}
    </div>
  )
}

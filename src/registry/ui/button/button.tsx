import { LayoutGroup, motion } from 'motion/react'

import { cn } from '@/lib/utils'
import { springBounce } from '@/registry/lib/motion'

import { Spinner } from '../spinner'

import { buttonLeadingIconVariants, buttonVariants } from './classnames'
import { rendersLabelByButtonSize } from './renders-label-by-button-size'
import { spinnerSizeByButtonSize } from './spinner-size-by-button-size'
import { ButtonSize, ButtonVariant } from './types'

export interface ButtonProps extends Omit<
  React.ComponentProps<'button'>,
  'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'
> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  icon?: React.ReactNode
}

export default function Button({
  variant = ButtonVariant.Default,
  size = ButtonSize.Default,
  loading = false,
  icon,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const rendersLabel = rendersLabelByButtonSize[size]

  const childrenAsIcon = rendersLabel ? null : children

  const leadingContent = loading ? (
    <Spinner aria-hidden size={spinnerSizeByButtonSize[size]} />
  ) : (
    (icon ?? childrenAsIcon)
  )

  return (
    <LayoutGroup inherit="id">
      <motion.button
        type="button"
        layout="size"
        layoutDependency={loading}
        transition={springBounce}
        aria-busy={loading || undefined}
        onClick={(event) => {
          if (loading) {
            event.preventDefault()
            event.stopPropagation()
            return
          }
          onClick?.(event)
        }}
        className={cn(buttonVariants({ variant, size, loading }), className)}
        {...props}
      >
        {leadingContent ? (
          <motion.span
            layout="position"
            layoutDependency={loading}
            transition={springBounce}
            className={buttonLeadingIconVariants({ size })}
          >
            {leadingContent}
          </motion.span>
        ) : null}

        {rendersLabel ? (
          <motion.span
            layout="position"
            layoutDependency={loading}
            transition={springBounce}
          >
            {children}
          </motion.span>
        ) : null}
      </motion.button>
    </LayoutGroup>
  )
}

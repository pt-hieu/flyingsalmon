import { motion } from 'motion/react'
import { cloneElement, use, useEffect } from 'react'

import { cn } from '@/lib/utils'
import { springBounce } from '@/registry/lib/motion'

import { Tooltip, TooltipSide } from '../tooltip'

import {
  sidebarActiveIndicatorClassName,
  sidebarItemClassName,
  sidebarItemIconClassName,
  sidebarItemLabelClassName,
  sidebarNestChildItemClassName,
  sidebarNestParentItemClassName,
  sidebarNestRowClassName,
} from './classnames'
import { SidebarNestContext, SidebarNestItemsContext } from './context'
import { ownsCurrentMark } from './owns-current-mark'
import SidebarNestToggle from './sidebar-nest-toggle'
import { SidebarLayout } from './types'
import { useSidebarSharedState } from './use-sidebar'
import { slottedItem } from './utils'

export interface SidebarItemProps extends React.ComponentProps<'button'> {
  icon?: React.ReactNode
  asChild?: boolean
}

export default function SidebarItem({
  icon,
  asChild = false,
  className,
  children,
  ...props
}: SidebarItemProps) {
  const { layout } = useSidebarSharedState()
  const nest = use(SidebarNestContext)
  const isNestChild = use(SidebarNestItemsContext)
  const isNestParent = nest !== null && !isNestChild

  const slottedElement = asChild ? slottedItem(children) : null

  const label = slottedElement ? slottedElement.props.children : children

  const isActive =
    (props['aria-current'] ?? slottedElement?.props['aria-current']) === 'page'

  const registerActiveChild = nest?.registerActiveChild

  useEffect(() => {
    if (registerActiveChild && isNestChild && isActive) {
      return registerActiveChild()
    }
  }, [registerActiveChild, isNestChild, isActive])

  const showsBar = ownsCurrentMark(isActive, nest, isNestChild)

  const content = (
    <>
      {icon ? <span className={sidebarItemIconClassName}>{icon}</span> : null}
      <span className={sidebarItemLabelClassName}>{label}</span>
      {showsBar ? (
        <motion.span
          data-slot="sidebar-active-indicator"
          layoutId="sidebar-active-indicator"
          transition={springBounce}
          className={sidebarActiveIndicatorClassName}
        />
      ) : null}
    </>
  )

  const itemClassName = cn(
    sidebarItemClassName,
    isNestParent && sidebarNestParentItemClassName,
    isNestChild && sidebarNestChildItemClassName,
    slottedElement?.props.className,
    className,
  )

  const item = slottedElement ? (
    cloneElement(
      slottedElement,
      { ...props, 'data-slot': 'sidebar-item', className: itemClassName },
      content,
    )
  ) : (
    <button
      type="button"
      data-slot="sidebar-item"
      className={itemClassName}
      {...props}
    >
      {content}
    </button>
  )

  const row = isNestParent ? (
    <div className={sidebarNestRowClassName}>
      {item}
      <SidebarNestToggle nest={nest} label={label} />
    </div>
  ) : (
    item
  )

  if (layout === SidebarLayout.Collapsed && typeof label === 'string') {
    return (
      <Tooltip content={label} side={TooltipSide.Right}>
        {row}
      </Tooltip>
    )
  }

  return row
}

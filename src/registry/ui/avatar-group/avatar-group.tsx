import { useState } from 'react'

import { cn } from '@/lib/utils'

import { Avatar, AvatarSize } from '../avatar'
import { Tooltip } from '../tooltip'

import {
  avatarGroupChipVariants,
  avatarGroupItemClassName,
  avatarGroupVariants,
} from './classnames'
import { resolveRoster } from './resolve-roster'
import { stepFocusWithin, tabStopChildIndex } from './roving-focus'
import type { AvatarGroupItem, AvatarGroupItemStyle } from './types'
import { childIndexContaining, itemOffset } from './utils'

export interface AvatarGroupProps extends Omit<
  React.ComponentProps<'div'>,
  'children'
> {
  items: AvatarGroupItem[]
  size?: AvatarSize
  max?: number
  cap?: number
}

export default function AvatarGroup({
  items,
  size = AvatarSize.Default,
  max = 4,
  cap,
  className,
  onKeyDown,
  onFocus,
  onBlur,
  onPointerOver,
  onPointerLeave,
  ...props
}: AvatarGroupProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

  const roster = resolveRoster({ items, max, cap })
  const revealedIndex = hoveredIndex ?? focusedIndex
  const tabStopIndex = tabStopChildIndex({
    roster,
    focusedChildIndex: focusedIndex,
  })

  if (roster.visibleItems.length === 0) return null

  const chipStyle: AvatarGroupItemStyle = {
    '--avatar-group-layer': 0,
    '--avatar-group-offset': itemOffset({
      childIndex: roster.visibleItems.length,
      revealedIndex,
    }),
  }
  const chip = roster.chip ? (
    <span
      role="img"
      aria-label={`${roster.chip.count} more`}
      tabIndex={roster.visibleItems.length === tabStopIndex ? 0 : -1}
      className={avatarGroupChipVariants({ size })}
      style={chipStyle}
    >
      {roster.chip.text}
    </span>
  ) : null

  return (
    <div
      role="group"
      className={cn(avatarGroupVariants({ size }), className)}
      {...props}
      onKeyDown={(event) => {
        onKeyDown?.(event)

        if (!event.defaultPrevented) stepFocusWithin(event)
      }}
      onFocus={(event) => {
        onFocus?.(event)
        setFocusedIndex(childIndexContaining(event.currentTarget, event.target))
      }}
      onBlur={(event) => {
        onBlur?.(event)

        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocusedIndex(null)
        }
      }}
      onPointerOver={(event) => {
        onPointerOver?.(event)

        if (event.pointerType === 'touch') return

        const childIndex = childIndexContaining(
          event.currentTarget,
          event.target,
        )

        if (childIndex !== null) setHoveredIndex(childIndex)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        setHoveredIndex(null)
      }}
    >
      {roster.visibleItems.map((visibleItem, childIndex) => {
        const itemStyle: AvatarGroupItemStyle = {
          '--avatar-group-layer': visibleItem.layer,
          '--avatar-group-offset': itemOffset({ childIndex, revealedIndex }),
        }
        const avatarProps = {
          name: visibleItem.item.name,
          src: visibleItem.item.src,
          color: visibleItem.item.color,
          size,
          alt: '',
          className: avatarGroupItemClassName,
        }

        if (!visibleItem.name)
          return (
            <Avatar
              key={visibleItem.key}
              {...avatarProps}
              style={itemStyle}
              aria-hidden
            />
          )

        return (
          <Tooltip key={visibleItem.key} content={visibleItem.name}>
            <Avatar
              {...avatarProps}
              style={itemStyle}
              role="img"
              aria-label={visibleItem.name}
              tabIndex={childIndex === tabStopIndex ? 0 : -1}
            />
          </Tooltip>
        )
      })}

      {chip && roster.chip?.hiddenNames ? (
        <Tooltip content={roster.chip.hiddenNames}>{chip}</Tooltip>
      ) : (
        chip
      )}
    </div>
  )
}

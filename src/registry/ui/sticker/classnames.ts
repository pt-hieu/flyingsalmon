import { cva } from 'class-variance-authority'

import { StickerTilt } from './types'

export const stickerVariants = cva(
  'fill-foreground stroke-foreground w-full overflow-visible',
  {
    variants: {
      popIn: {
        true: 'animate-sticker-pop [animation-range:entry_10%_cover_35%] [animation-timeline:view()]',
        false: '',
      },
      tilt: {
        [StickerTilt.None]: '',
        [StickerTilt.SlightLeft]: '-rotate-2',
        [StickerTilt.Left]: '-rotate-3',
        [StickerTilt.SteepLeft]: '-rotate-6',
        [StickerTilt.SlightRight]: 'rotate-2',
        [StickerTilt.Right]: 'rotate-3',
        [StickerTilt.SteepRight]: 'rotate-6',
      },
    },
    defaultVariants: {
      tilt: StickerTilt.None,
    },
  },
)

export const stickerFrameVariants = cva('', {
  variants: {
    boil: {
      true: 'animate-sticker-boil',
      false: '',
    },
    leading: {
      true: '',
      false: 'opacity-0',
    },
  },
})

export const stickerCutBorderClassName = 'fill-border stroke-border'

export const stickerCutEdgeClassName = 'fill-card stroke-card'

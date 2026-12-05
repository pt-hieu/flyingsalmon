import { houseStickerArt } from '@/components/house-sticker-art'
import {
  houseStickerLabel,
  houseStickerRoleClassNames,
} from '@/components/house-sticker'
import { Sticker } from '@/registry/ui/sticker'

export default function StickerDemo() {
  return (
    <Sticker
      art={houseStickerArt}
      label={houseStickerLabel}
      roleClassNames={houseStickerRoleClassNames}
      popIn={false}
      className="max-w-sm"
    />
  )
}

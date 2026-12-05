import { houseStickerArt } from '@/components/house-sticker-art'
import {
  houseStickerLabel,
  houseStickerRoleClassNames,
} from '@/components/house-sticker'
import { Sticker, StickerTilt } from '@/registry/ui/sticker'

export default function StickerSizeAndTilt() {
  return (
    <>
      <Sticker
        art={houseStickerArt}
        label={houseStickerLabel}
        roleClassNames={houseStickerRoleClassNames}
        popIn={false}
        tilt={StickerTilt.SlightLeft}
        className="max-w-52"
      />
      <Sticker
        art={houseStickerArt}
        label={houseStickerLabel}
        roleClassNames={houseStickerRoleClassNames}
        popIn={false}
        tilt={StickerTilt.Right}
        className="max-w-60"
      />
    </>
  )
}

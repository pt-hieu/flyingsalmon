import { Badge, BadgeVariant } from '@/registry/ui/badge'

export default function BadgeVariants() {
  return (
    <>
      <Badge>Underway</Badge>
      <Badge variant={BadgeVariant.Secondary}>Draft</Badge>
      <Badge variant={BadgeVariant.Outline}>Shared</Badge>
      <Badge variant={BadgeVariant.Success}>Booked</Badge>
      <Badge variant={BadgeVariant.Warning}>Expiring</Badge>
      <Badge variant={BadgeVariant.Error}>Payment failed</Badge>
    </>
  )
}

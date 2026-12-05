import { MountainSnow } from 'lucide-react'

import {
  Card,
  CardDescription,
  CardHeader,
  CardMedia,
  CardTitle,
  CardTitleElement,
} from '@/registry/ui/card'

export default function CardWithMedia() {
  return (
    <Card interactive className="w-72">
      <CardMedia>
        <div className="bg-muted text-muted-foreground flex h-32 items-center justify-center">
          <MountainSnow aria-hidden className="size-10" />
        </div>
      </CardMedia>
      <CardHeader>
        <CardTitle as={CardTitleElement.H4}>
          <a href="#hakuba">Hakuba in winter</a>
        </CardTitle>
        <CardDescription>Five days, two ski passes</CardDescription>
      </CardHeader>
    </Card>
  )
}

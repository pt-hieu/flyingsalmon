import { Lock } from 'lucide-react'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardTitleElement,
} from '@/registry/ui/card'
import { IconTooltip } from '@/registry/ui/icon-tooltip'

export default function IconTooltipOnACard() {
  return (
    <Card className="w-72">
      <CardHeader>
        <CardTitle as={CardTitleElement.H4} className="flex items-center gap-2">
          Kyoto
          <IconTooltip
            content="Locked, so the AI won’t change it"
            className="text-muted-foreground focus-visible:ring-offset-card [&>svg]:size-4"
          >
            <Lock aria-hidden />
          </IconTooltip>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Three days, two temples, one very long train ride.
        </p>
      </CardContent>
    </Card>
  )
}

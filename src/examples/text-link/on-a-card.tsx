import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardTitleElement,
} from '@/registry/ui/card'
import { TextLink } from '@/registry/ui/text-link'

export default function TextLinkOnACard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle as={CardTitleElement.H4}>Weekend in Kyoto</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Three days, ten stops, and one very long{' '}
          <TextLink
            href="#river-walk"
            className="focus-visible:ring-offset-card"
          >
            river walk at dusk
          </TextLink>
          .
        </p>
      </CardContent>
    </Card>
  )
}

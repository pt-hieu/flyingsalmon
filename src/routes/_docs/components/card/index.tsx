import { createFileRoute } from '@tanstack/react-router'

import {
  DocPage,
  Example,
  KeyboardTable,
  PropsTable,
  docPageHead,
} from '@/components/doc-page'
import CardDemo from '@/examples/card/demo'
import demoSource from '@/examples/card/demo.tsx?raw'
import CardInteractive from '@/examples/card/interactive'
import interactiveSource from '@/examples/card/interactive.tsx?raw'
import CardSpacing from '@/examples/card/spacing'
import spacingSource from '@/examples/card/spacing.tsx?raw'
import CardStates from '@/examples/card/states'
import statesSource from '@/examples/card/states.tsx?raw'
import usageSource from '@/examples/card/usage.tsx?raw'
import CardWithAction from '@/examples/card/with-action'
import withActionSource from '@/examples/card/with-action.tsx?raw'
import CardWithMedia from '@/examples/card/with-media'
import withMediaSource from '@/examples/card/with-media.tsx?raw'
import guidelines from '@/registry/ui/card/guidelines.md?raw'

const title = 'Card'

const lead = 'A flat container that groups related content on one surface.'

export const Route = createFileRoute('/_docs/components/card/')({
  head: () => docPageHead(title, lead),
  component: CardPage,
})

function CardPage() {
  return (
    <DocPage
      title={title}
      lead={lead}
      preview={{ source: demoSource, demo: <CardDemo /> }}
      installation="card"
      usage={usageSource}
      examples={
        <>
          <Example
            caption="Interactive"
            description={
              <>
                Pass <code>interactive</code> and put the link directly inside{' '}
                <code>CardTitle</code>. The link stretches over the whole card,
                so a click anywhere follows it. Buttons, fields, and labels
                inside the card stay clickable on their own, like the Save
                button here.
              </>
            }
            source={interactiveSource}
          >
            <CardInteractive />
          </Example>

          <Example
            caption="An action row"
            description={
              <>
                <code>CardAction</code> is a direct child of the card, not of
                the header. It pins to the bottom right, so the action never
                competes with the title for the top edge.
              </>
            }
            source={withActionSource}
          >
            <CardWithAction />
          </Example>

          <Example
            caption="A picture on top"
            description={
              <>
                <code>CardMedia</code> is the card&rsquo;s first child and runs
                to its edges, so a photo or a map reads as part of the card. The
                rest of the card keeps its padding.
              </>
            }
            source={withMediaSource}
          >
            <CardWithMedia />
          </Example>

          <Example
            caption="States"
            description="A static card has one state and an interactive card responds to hover, focus, and press. A card whose content is missing shows skeletons in the same layout. Neither kind has a disabled state."
            source={statesSource}
          >
            <CardStates />
          </Example>

          <Example
            caption="Spacing"
            description={
              <>
                The one padding step is <code>--card-spacing</code>. Set it on a
                card to loosen or tighten that card, rather than padding its
                children.
              </>
            }
            source={spacingSource}
          >
            <CardSpacing />
          </Example>
        </>
      }
      guidelines={guidelines}
      accessibility={
        <>
          <KeyboardTable
            rows={[
              {
                keys: ['Tab', 'Shift+Tab'],
                description:
                  'On an interactive card, focuses the title link first, then any nested action.',
              },
              {
                keys: ['Enter'],
                description: 'On the title link, follows it.',
              },
              {
                keys: ['Enter', 'Space'],
                description: 'On a nested action, runs it.',
              },
            ]}
          />
          <p>
            A static card is not focusable and takes no keyboard input. The
            interactive card is not itself a link, so a nested button stays
            valid HTML. The focus ring surrounds the whole card boundary, and
            the card border is decorative, so the content identifies the card.
          </p>
          <p>
            On an interactive card the title link&rsquo;s text is its accessible
            name, so a screen reader hears the trip name and not the whole card.
          </p>
          <p>
            The title is a heading, so a screen reader user jumps from card to
            card by heading, and on an interactive card lands on the title link.
            Give the title the level one below the heading the card sits under:{' '}
            <code>h3</code>, the default, under a page section, and{' '}
            <code>h4</code> under a subsection. The cards then nest inside that
            section in the page outline instead of reading as its siblings.
          </p>
        </>
      }
      api={
        <>
          <PropsTable
            component="Card"
            rows={[
              {
                name: 'interactive',
                type: 'boolean',
                default: 'false',
                description:
                  'Turns on hover, focus, and press feedback, and stretches the title link over the card. Put the link directly inside CardTitle. Buttons, links, fields, labels, and any element with a tabindex in the description, content, action, or footer stay above the stretched link.',
              },
              {
                name: 'className',
                type: 'string',
                description:
                  'Sets the width, or --card-spacing to change the padding.',
              },
            ]}
          />
          <PropsTable
            component="CardTitle"
            description={
              <>
                Takes every heading attribute, typed as{' '}
                <code>CardTitleProps</code>.
              </>
            }
            rows={[
              {
                name: 'as',
                type: 'CardTitleElement',
                default: 'CardTitleElement.H3',
                description:
                  'Sets the heading level, H2 through H6: one below the heading the card sits under. Div is for a title that is still a skeleton, which has no text to navigate to.',
              },
            ]}
          />
          <p>
            <code>CardMedia</code>, <code>CardHeader</code>,{' '}
            <code>CardDescription</code>, <code>CardAction</code>,{' '}
            <code>CardContent</code>, and <code>CardFooter</code> each render a
            div and take its props. Use the ones you need. There is no variant
            and no size: width comes from your layout.
          </p>
        </>
      }
      notes={
        <>
          <p>
            The card separates from the page with a solid 1px border and a
            surface step, never a shadow. Padding and the gap between slots both
            come from <code>--card-spacing</code>, 16px by default. Content and
            footer set <code>text-sm</code> and leave the colour to you, because
            body copy is not always secondary.
          </p>
          <p>
            Hover turns the border to the indicator colour. Press grows a 2px
            indicator ring out of nothing while held, matching the button. Focus
            draws a 2px ring around the whole card boundary. All three are CSS
            transitions at the fast motion duration. The stretched link is a
            pseudo-element on the title anchor, and descriptions, content,
            footers, and actions lift their links, buttons, fields, labels, and
            tabindex elements above it. The card owns no other motion: list
            enter, exit, and reorder belong to your app through motion&rsquo;s{' '}
            <code>layout</code> prop.
          </p>
          <p>
            The title sets its own font, weight, and line height and inherits
            its size from the surrounding text, so every heading level looks the
            same. Tailwind&rsquo;s base styles strip the browser&rsquo;s heading
            sizes and margins.
          </p>
          <p>The focus ring meets 3:1 against both the card and the page.</p>
        </>
      }
      related={[
        {
          to: '/components/accordion',
          label: 'Accordion',
          description: 'Reveals secondary content in a stack.',
        },
        {
          to: '/components/skeleton',
          label: 'Skeleton',
          description: 'What a card shows while its content is missing.',
        },
        {
          to: '/components/dialog',
          label: 'Dialog',
          description: 'Changes the item a card shows.',
        },
        {
          to: '/spacing',
          label: 'Spacing',
          description: 'The 4px scale behind --card-spacing.',
        },
      ]}
    />
  )
}

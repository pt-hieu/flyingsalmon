import { ChevronDown } from 'lucide-react'
import { Accordion as AccordionPrimitive } from 'radix-ui'
import { cloneElement } from 'react'

import { cn } from '@/lib/utils'

import {
  accordionChevronBoxClassName,
  accordionChevronClassName,
  accordionHeaderClassName,
  accordionTriggerClassName,
  accordionTriggerLabelClassName,
} from './classnames'
import { onlySingleElement } from './utils'

export type AccordionTriggerProps = React.ComponentProps<
  typeof AccordionPrimitive.Trigger
>

export default function AccordionTrigger({
  asChild = false,
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  const heading = asChild ? onlySingleElement(children) : undefined

  const trigger = (
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={cn(accordionTriggerClassName, className)}
      {...props}
    >
      <span className={accordionTriggerLabelClassName}>
        {heading ? heading.props.children : children}
      </span>
      <span className={accordionChevronBoxClassName}>
        <ChevronDown aria-hidden className={accordionChevronClassName} />
      </span>
    </AccordionPrimitive.Trigger>
  )

  if (heading) {
    return (
      <AccordionPrimitive.Header asChild>
        {cloneElement(
          heading,
          { className: cn(accordionHeaderClassName, heading.props.className) },
          trigger,
        )}
      </AccordionPrimitive.Header>
    )
  }

  return (
    <AccordionPrimitive.Header className={accordionHeaderClassName}>
      {trigger}
    </AccordionPrimitive.Header>
  )
}

import { Tabs as TabsPrimitive } from 'radix-ui'

import { useTabsSharedState } from './use-tabs-shared-state'

export type TabsContentProps = React.ComponentProps<
  typeof TabsPrimitive.Content
>

export default function TabsContent({
  value,
  forceMount,
  ...props
}: TabsContentProps) {
  const { activeValue } = useTabsSharedState()
  const isSelected = activeValue === value
  const forceMountedHiddenProps = forceMount ? { hidden: !isSelected } : {}

  return (
    <TabsPrimitive.Content
      {...props}
      {...forceMountedHiddenProps}
      value={value}
      forceMount={forceMount}
    />
  )
}

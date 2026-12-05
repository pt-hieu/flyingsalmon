import { Select as SelectPrimitive } from 'radix-ui'

export default function SelectGroup(
  props: React.ComponentProps<typeof SelectPrimitive.Group>,
) {
  return <SelectPrimitive.Group {...props} />
}

import { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui'

export interface DropdownMenuGroupProps extends React.ComponentProps<
  typeof DropdownMenuPrimitive.Group
> {}

export default function DropdownMenuGroup(props: DropdownMenuGroupProps) {
  return <DropdownMenuPrimitive.Group {...props} />
}

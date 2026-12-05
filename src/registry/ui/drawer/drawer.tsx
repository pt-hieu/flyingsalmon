import { Dialog, type DialogProps } from '../dialog'

export interface DrawerProps extends Omit<DialogProps, 'size'> {}

export default function Drawer(props: DrawerProps) {
  return <Dialog {...props} />
}

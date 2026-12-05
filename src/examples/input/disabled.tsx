import { Input } from '@/registry/ui/input'

export default function InputDisabled() {
  return (
    <Input
      className="w-72"
      label="Departure city"
      placeholder="Ho Chi Minh City"
      disabled
    />
  )
}

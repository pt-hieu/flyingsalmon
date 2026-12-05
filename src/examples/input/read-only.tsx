import { Input } from '@/registry/ui/input'

export default function InputReadOnly() {
  return (
    <Input
      className="w-72"
      label="Booking reference"
      defaultValue="TRIP-4F7K2Q"
      readOnly
    />
  )
}

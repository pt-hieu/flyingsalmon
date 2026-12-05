import { Input, InputType } from '@/registry/ui/input'

export default function InputDescription() {
  return (
    <Input
      className="w-72"
      label="Email"
      type={InputType.Email}
      placeholder="brian@example.com"
      description="We send the itinerary here"
    />
  )
}

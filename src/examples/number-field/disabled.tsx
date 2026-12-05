import { NumberField } from '@/registry/ui/number-field'

export default function NumberFieldDisabled() {
  return (
    <NumberField
      className="w-64"
      label="Travellers"
      defaultValue={2}
      min={1}
      disabled
    />
  )
}

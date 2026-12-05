import { useState } from 'react'

import { Combobox, ComboboxItem, ComboboxMode } from '@/registry/ui/combobox'

export default function ComboboxDisabled() {
  const [returnCityId, setReturnCityId] = useState<string | null>(null)

  return (
    <Combobox
      className="w-72"
      mode={ComboboxMode.Single}
      disabled
      label="Return city"
      placeholder="Same as departure"
      value={returnCityId}
      onValueChange={setReturnCityId}
    >
      <ComboboxItem value="city-london">London</ComboboxItem>
    </Combobox>
  )
}

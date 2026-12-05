import { Button } from '@/registry/ui/button'

export default function ButtonUsage({ onSave }: { onSave: () => void }) {
  return <Button onClick={onSave}>Save trip</Button>
}

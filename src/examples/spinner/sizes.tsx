import { Spinner, SpinnerSize } from '@/registry/ui/spinner'

export default function SpinnerSizes() {
  return (
    <>
      <Spinner />
      <Spinner size={SpinnerSize.Small} />
    </>
  )
}

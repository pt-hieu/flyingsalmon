import { Skeleton } from '@/registry/ui/skeleton'

export default function SkeletonUsage() {
  return (
    <div aria-busy="true">
      <Skeleton />
      <Skeleton className="w-3/4" />
    </div>
  )
}

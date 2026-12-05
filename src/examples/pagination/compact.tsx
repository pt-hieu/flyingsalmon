import { useState } from 'react'

import { Pagination, PaginationVariant } from '@/registry/ui/pagination'

export default function PaginationCompact() {
  const [page, setPage] = useState(3)

  return (
    <Pagination
      page={page}
      pageCount={12}
      onPageChange={setPage}
      variant={PaginationVariant.Position}
    />
  )
}

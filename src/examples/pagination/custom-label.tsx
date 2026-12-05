import { useState } from 'react'

import { Pagination, PaginationVariant } from '@/registry/ui/pagination'

export default function PaginationCustomLabel() {
  const [page, setPage] = useState(2)

  return (
    <Pagination
      page={page}
      pageCount={6}
      onPageChange={setPage}
      variant={PaginationVariant.Position}
      formatPageLabel={(currentPage, pageCount) =>
        `Day ${currentPage} of ${pageCount}`
      }
    />
  )
}

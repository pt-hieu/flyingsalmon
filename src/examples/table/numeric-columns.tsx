import {
  Table,
  TableBody,
  TableCell,
  TableCellAlign,
  TableFooter,
  TableHeadCell,
  TableHeader,
  TableRow,
} from '@/registry/ui/table'

export default function TableNumericColumns() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHeadCell className="w-1/2">Stop</TableHeadCell>
          <TableHeadCell>Nights</TableHeadCell>
          <TableHeadCell>Cost</TableHeadCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Kyoto</TableCell>
          <TableCell align={TableCellAlign.End}>3</TableCell>
          <TableCell align={TableCellAlign.End}>¥48,000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Kanazawa</TableCell>
          <TableCell align={TableCellAlign.End}>2</TableCell>
          <TableCell align={TableCellAlign.End}>¥26,500</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell align={TableCellAlign.End}>5</TableCell>
          <TableCell align={TableCellAlign.End}>¥74,500</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

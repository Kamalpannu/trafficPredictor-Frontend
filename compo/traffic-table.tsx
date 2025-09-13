import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { TrafficRecord } from "../lib/types"

interface TrafficTableProps {
  data: TrafficRecord[]
}

export function TrafficTable({ data }: TrafficTableProps) {
  if (data.length === 0) {
    return <div className="flex items-center justify-center h-32 text-muted-foreground">No traffic data available</div>
  }

  // Helper function to get traffic level badge
  const getTrafficLevel = (count: number) => {
    if (count < 50) return { label: "Low", variant: "secondary" as const }
    if (count < 100) return { label: "Medium", variant: "default" as const }
    if (count < 150) return { label: "High", variant: "destructive" as const }
    return { label: "Critical", variant: "destructive" as const }
  }

  // Format timestamp for display
  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Zone</TableHead>
            <TableHead>Traffic Count</TableHead>
            <TableHead>Level</TableHead>
            <TableHead>Last Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((record) => {
            const trafficLevel = getTrafficLevel(record.traffic_count)
            return (
              <TableRow key={record.id}>
                <TableCell className="font-medium">{record.zone}</TableCell>
                <TableCell className="text-2xl font-bold">{record.traffic_count}</TableCell>
                <TableCell>
                  <Badge variant={trafficLevel.variant}>{trafficLevel.label}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{formatTimestamp(record.timestamp)}</TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

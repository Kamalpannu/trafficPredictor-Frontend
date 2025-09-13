"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { PredictionRecord } from "../lib/types"

interface PredictionChartProps {
  data: PredictionRecord[]
}

export function PredictionChart({ data }: PredictionChartProps) {
  console.log("[v0] PredictionChart received data:", data)

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">No prediction data available</div>
    )
  }

  const chartData = data.reduce((acc, record) => {
    const timestamp = new Date(record.timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })

    const existingEntry = acc.find((entry) => entry.time === timestamp)
    if (existingEntry) {
      existingEntry[record.zone] = record.predicted_count
    } else {
      acc.push({
        time: timestamp,
        [record.zone]: record.predicted_count,
      })
    }
    return acc
  }, [] as any[])

  const zones = Array.from(new Set(data.map((record) => record.zone)))
  const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]

  console.log("[v0] Chart data:", chartData)
  console.log("[v0] Zones:", zones)

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={60} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <Legend />
          {zones.map((zone, index) => (
            <Line
              key={zone}
              type="monotone"
              dataKey={zone}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

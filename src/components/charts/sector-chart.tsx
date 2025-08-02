"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface SectorChartProps {
  data: DataRecord[]
}

export function SectorChart({ data }: SectorChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const sectorCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.sector) {
        sectorCounts[item.sector] = (sectorCounts[item.sector] || 0) + 1
      }
    })

    const sortedSectors = Object.entries(sectorCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)

    chartInstance.current = new Chart(ctx, {
      type: "pie",
      data: {
        labels: sortedSectors.map(([sector]) => sector),
        datasets: [
          {
            data: sortedSectors.map(([, count]) => count),
            backgroundColor: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"],
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
      },
    })

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [data])

  return <canvas ref={chartRef} height={200} />
}

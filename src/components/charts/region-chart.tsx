"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface RegionChartProps {
  data: DataRecord[]
}

export function RegionChart({ data }: RegionChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const regionCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.region) {
        regionCounts[item.region] = (regionCounts[item.region] || 0) + 1
      }
    })

    const sortedRegions = Object.entries(regionCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8)

    const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4", "#84CC16", "#F97316"]

    chartInstance.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: sortedRegions.map(([region]) => region),
        datasets: [
          {
            data: sortedRegions.map(([, count]) => count),
            backgroundColor: colors,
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

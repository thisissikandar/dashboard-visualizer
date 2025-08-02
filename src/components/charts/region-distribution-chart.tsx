"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataPoint } from "@/types"

Chart.register(...registerables)

interface RegionDistributionChartProps {
  data: DataPoint[]
}

export function RegionDistributionChart({ data }: RegionDistributionChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    // Count occurrences by region
    const regionCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.region) {
        regionCounts[item.region] = (regionCounts[item.region] || 0) + 1
      }
    })

    const sortedRegions = Object.entries(regionCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10) // Top 10 regions

    const colors = [
      "#3B82F6",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#06B6D4",
      "#84CC16",
      "#F97316",
      "#EC4899",
      "#6366F1",
    ]

    chartInstance.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: sortedRegions.map(([region]) => region),
        datasets: [
          {
            data: sortedRegions.map(([, count]) => count),
            backgroundColor: colors,
            borderWidth: 2,
            borderColor: "#ffffff",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      },
    })

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [data])

  return <canvas ref={chartRef} height={300} />
}

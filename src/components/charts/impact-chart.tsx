"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface ImpactChartProps {
  data: DataRecord[]
}

export function ImpactChart({ data }: ImpactChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const impactCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.impact) {
        impactCounts[item.impact] = (impactCounts[item.impact] || 0) + 1
      }
    })

    const impactEntries = Object.entries(impactCounts)
    const colors = ["#F59E0B", "#EF4444", "#10B981", "#3B82F6", "#8B5CF6"]

    chartInstance.current = new Chart(ctx, {
      type: "pie",
      data: {
        labels: impactEntries.map(([impact]) => impact),
        datasets: [
          {
            data: impactEntries.map(([, count]) => count),
            backgroundColor: colors.slice(0, impactEntries.length),
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              boxWidth: 12,
              font: { size: 10 },
            },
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

  return <canvas ref={chartRef} height={250} />
}

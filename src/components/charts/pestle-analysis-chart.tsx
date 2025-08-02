"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface PestleChartProps {
  data: DataRecord[]
}

export function PestleChart({ data }: PestleChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const pestleCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.pestle) {
        pestleCounts[item.pestle] = (pestleCounts[item.pestle] || 0) + 1
      }
    })

    const pestleEntries = Object.entries(pestleCounts)
    const colors = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4", "#84CC16", "#F97316", "#EC4899"]

    chartInstance.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: pestleEntries.map(([pestle]) => pestle),
        datasets: [
          {
            data: pestleEntries.map(([, count]) => count),
            backgroundColor: colors.slice(0, pestleEntries.length),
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

"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface IntensityChartProps {
  data: DataRecord[]
}

export function IntensityChart({ data }: IntensityChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const ranges = { "0-2": 0, "3-4": 0, "5-6": 0, "7-8": 0, "9-10": 0 }

    data.forEach((item) => {
      const intensity = item.intensity || 0
      if (intensity <= 2) ranges["0-2"]++
      else if (intensity <= 4) ranges["3-4"]++
      else if (intensity <= 6) ranges["5-6"]++
      else if (intensity <= 8) ranges["7-8"]++
      else ranges["9-10"]++
    })

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: Object.keys(ranges),
        datasets: [
          {
            data: Object.values(ranges),
            backgroundColor: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"],
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } },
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

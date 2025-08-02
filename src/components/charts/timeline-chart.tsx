"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataPoint } from "@/types"

Chart.register(...registerables)

interface TimelineChartProps {
  data: DataPoint[]
}

export function TimelineChart({ data }: TimelineChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const yearData: Record<string, number> = {}
    data.length && data.forEach((item) => {
      const year = new Date(item.published).getFullYear().toString()
      yearData[year] = (yearData[year] || 0) + 1
    })

    const sortedYears = Object.keys(yearData).sort()
    const counts = sortedYears.map((year) => yearData[year])

    chartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: sortedYears,
        datasets: [
          {
            label: "Publications",
            data: counts,
            borderColor: "#3B82F6",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true },
          x: { title: { display: true, text: "Year" } },
        },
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

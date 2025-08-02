"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface SourceChartProps {
  data: DataRecord[]
}

export function SourceChart({ data }: SourceChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const sourceCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.source) {
        sourceCounts[item.source] = (sourceCounts[item.source] || 0) + 1
      }
    })

    const sortedSources = Object.entries(sourceCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 12)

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
      "#14B8A6",
      "#F472B6",
    ]

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: sortedSources.map(([source]) => (source.length > 15 ? source.substring(0, 15) + "..." : source)),
        datasets: [
          {
            data: sortedSources.map(([, count]) => count),
            backgroundColor: colors,
            borderWidth: 0,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true },
          x: {
            ticks: {
              maxRotation: 45,
              minRotation: 45,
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

  return <canvas ref={chartRef} height={300} />
}


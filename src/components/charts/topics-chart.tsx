"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataPoint } from "@/types"

Chart.register(...registerables)

interface TopicsChartProps {
  data: DataPoint[]
}

export function TopicsChart({ data }: TopicsChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const topicCounts: Record<string, number> = {}
   data.length && data.forEach((item) => {
      topicCounts[item.topic] = (topicCounts[item.topic] || 0) + 1
    })

    const sortedTopics = Object.entries(topicCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: sortedTopics.map(([topic]) => (topic.length > 15 ? topic.substring(0, 15) + "..." : topic)),
        datasets: [
          {
            data: sortedTopics.map(([, count]) => count),
            backgroundColor: "#10B981",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "y",
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true } },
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

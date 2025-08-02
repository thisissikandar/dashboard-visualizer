"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataPoint } from "@/types"

Chart.register(...registerables)

interface LikelihoodRelevanceChartProps {
  data: DataPoint[]
}

export function LikelihoodRelevanceChart({ data }: LikelihoodRelevanceChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const scatterData = data
      .filter((item) => item.likelihood && item.relevance)
      .map((item) => ({
        x: item.likelihood,
        y: item.relevance,
        label: item.topic,
      }))

    chartInstance.current = new Chart(ctx, {
      type: "scatter",
      data: {
        datasets: [
          {
            label: "Likelihood vs Relevance",
            data: scatterData,
            backgroundColor: "rgba(59, 130, 246, 0.6)",
            borderColor: "rgba(59, 130, 246, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (context: any) => {
                const point = context.raw
                return `${point.label}: (${point.x}, ${point.y})`
              },
            },
          },
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Likelihood",
            },
          },
          y: {
            title: {
              display: true,
              text: "Relevance",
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

"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataRecord } from "@/types"

Chart.register(...registerables)

interface CountryChartProps {
  data: DataRecord[]
}

export function CountryChart({ data }: CountryChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    const countryCounts: Record<string, number> = {}
    data.forEach((item) => {
      if (item.country) {
        countryCounts[item.country] = (countryCounts[item.country] || 0) + 1
      }
    })

    const sortedCountries = Object.entries(countryCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8)

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: sortedCountries.map(([country]) => (country.length > 12 ? country.substring(0, 12) + "..." : country)),
        datasets: [
          {
            data: sortedCountries.map(([, count]) => count),
            backgroundColor: "#3B82F6",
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

  return <canvas ref={chartRef} height={250} />
}

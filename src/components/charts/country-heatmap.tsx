"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataPoint } from "@/types"

Chart.register(...registerables)

interface CountryHeatmapProps {
  data: DataPoint[]
}

export function CountryHeatmap({ data }: CountryHeatmapProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    // Analyze countries by average intensity
    const countryAnalysis: Record<string, { count: number; totalIntensity: number }> = {}

    data.forEach((item) => {
      if (item.country) {
        if (!countryAnalysis[item.country]) {
          countryAnalysis[item.country] = { count: 0, totalIntensity: 0 }
        }
        countryAnalysis[item.country].count++
        countryAnalysis[item.country].totalIntensity += item.intensity || 0
      }
    })

    const sortedCountries = Object.entries(countryAnalysis)
      .map(([country, data]) => ({
        country,
        avgIntensity: data.totalIntensity / data.count,
        count: data.count,
      }))
      .sort((a, b) => b.avgIntensity - a.avgIntensity)
      .slice(0, 10) // Top 10 countries

    const intensityColors = sortedCountries.map((item) => {
      const intensity = item.avgIntensity
      if (intensity >= 8) return "rgba(239, 68, 68, 0.8)" // Red
      if (intensity >= 6) return "rgba(245, 158, 11, 0.8)" // Orange
      if (intensity >= 4) return "rgba(245, 208, 11, 0.8)" // Yellow
      if (intensity >= 2) return "rgba(16, 185, 129, 0.8)" // Green
      return "rgba(59, 130, 246, 0.8)" // Blue
    })

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: sortedCountries.map((item) =>
          item.country.length > 15 ? item.country.substring(0, 15) + "..." : item.country,
        ),
        datasets: [
          {
            label: "Average Intensity",
            data: sortedCountries.map((item) => item.avgIntensity),
            backgroundColor: intensityColors,
            borderColor: intensityColors.map((color) => color.replace("0.8", "1")),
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
              afterLabel: (context: any) => {
                const index = context.dataIndex
                return `Data points: ${sortedCountries[index].count}`
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "Average Intensity",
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

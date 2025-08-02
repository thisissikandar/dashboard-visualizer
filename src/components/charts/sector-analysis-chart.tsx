"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"
import type { DataPoint } from "@/types"

Chart.register(...registerables)

interface SectorAnalysisChartProps {
  data: DataPoint[]
}

export function SectorAnalysisChart({ data }: SectorAnalysisChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    // Analyze sectors by intensity, likelihood, and relevance
    const sectorAnalysis: Record<
      string,
      {
        count: number
        totalIntensity: number
        totalLikelihood: number
        totalRelevance: number
      }
    > = {}

    data.forEach((item) => {
      if (item.sector) {
        if (!sectorAnalysis[item.sector]) {
          sectorAnalysis[item.sector] = {
            count: 0,
            totalIntensity: 0,
            totalLikelihood: 0,
            totalRelevance: 0,
          }
        }
        sectorAnalysis[item.sector].count++
        sectorAnalysis[item.sector].totalIntensity += item.intensity || 0
        sectorAnalysis[item.sector].totalLikelihood += item.likelihood || 0
        sectorAnalysis[item.sector].totalRelevance += item.relevance || 0
      }
    })

    const sectors = Object.keys(sectorAnalysis).slice(0, 8) // Top 8 sectors
    const avgIntensity = sectors.map((sector) => sectorAnalysis[sector].totalIntensity / sectorAnalysis[sector].count)
    const avgLikelihood = sectors.map((sector) => sectorAnalysis[sector].totalLikelihood / sectorAnalysis[sector].count)
    const avgRelevance = sectors.map((sector) => sectorAnalysis[sector].totalRelevance / sectorAnalysis[sector].count)

    chartInstance.current = new Chart(ctx, {
      type: "radar",
      data: {
        labels: sectors.map((sector) => (sector.length > 12 ? sector.substring(0, 12) + "..." : sector)),
        datasets: [
          {
            label: "Avg Intensity",
            data: avgIntensity,
            borderColor: "rgba(59, 130, 246, 1)",
            backgroundColor: "rgba(59, 130, 246, 0.2)",
            borderWidth: 2,
          },
          {
            label: "Avg Likelihood",
            data: avgLikelihood,
            borderColor: "rgba(16, 185, 129, 1)",
            backgroundColor: "rgba(16, 185, 129, 0.2)",
            borderWidth: 2,
          },
          {
            label: "Avg Relevance",
            data: avgRelevance,
            borderColor: "rgba(245, 158, 11, 1)",
            backgroundColor: "rgba(245, 158, 11, 0.2)",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
          },
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 10,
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

  return <canvas ref={chartRef} height={400} />
}

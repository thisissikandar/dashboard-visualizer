"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, TrendingUp, Globe, Target } from "lucide-react"
import type { DataRecord } from "@/types"

interface KPICardsProps {
  data: DataRecord[]
}

export function KPICards({ data }: KPICardsProps) {
  const avgIntensity =
    data.length > 0 ? (data.reduce((sum, item) => sum + (item.intensity || 0), 0) / data.length).toFixed(1) : "0"

  const avgLikelihood =
    data.length > 0 ? (data.reduce((sum, item) => sum + (item.likelihood || 0), 0) / data.length).toFixed(1) : "0"

  const avgRelevance =
    data.length > 0 ? (data.reduce((sum, item) => sum + (item.relevance || 0), 0) / data.length).toFixed(1) : "0"

  const uniqueCountries = new Set(data.map((item) => item.country).filter(Boolean)).size

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Records</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.length}</div>
          <p className="text-xs text-muted-foreground">Data points</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Intensity</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgIntensity}</div>
          <p className="text-xs text-muted-foreground">Intensity score</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Relevance</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgRelevance}</div>
          <p className="text-xs text-muted-foreground">Relevance score</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Countries</CardTitle>
          <Globe className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{uniqueCountries}</div>
          <p className="text-xs text-muted-foreground">Unique countries</p>
        </CardContent>
      </Card>
    </div>
  )
}

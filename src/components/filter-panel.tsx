"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { X, Search } from "lucide-react"
import type { ApiFilters, FilterParams } from "@/types"

interface FilterPanelProps {
  availableFilters: ApiFilters
  filters: FilterParams
  setFilters: (filters: FilterParams) => void
  onApplyFilters: (filters: FilterParams) => void
}

export function FilterPanel({ availableFilters, filters, setFilters, onApplyFilters }: FilterPanelProps) {
  const handleFilterChange = (key: keyof FilterParams, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
  }

  const clearFilters = () => {
    const clearedFilters = {
      region: "",
      sector: "",
      topic: "",
      end_year: "",
      pestle: "",
      source: "",
      country: "",
      city: "",
      swot: "",
    }
    setFilters(clearedFilters)
    onApplyFilters(clearedFilters)
  }

  const applyFilters = () => {
    onApplyFilters(filters)
  }

  const hasActiveFilters = Object.values(filters).some((value) => value !== "")

  return (
    <div className="space-y-4">
      {hasActiveFilters && (
        <Button variant="outline" size="sm" onClick={clearFilters} className="w-full bg-transparent">
          <X className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}

      <div className="space-y-3">
        <div>
          <Label className="text-sm font-medium">Region</Label>
          <Select value={filters.region} onValueChange={(value) => handleFilterChange("region", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allRegions">All Regions</SelectItem>
              {availableFilters.regions.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium">Sector</Label>
          <Select value={filters.sector} onValueChange={(value) => handleFilterChange("sector", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allSectors">All Sectors</SelectItem>
              {availableFilters.sectors.map((sector) => (
                <SelectItem key={sector} value={sector}>
                  {sector}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium">Topic</Label>
          <Select value={filters.topic} onValueChange={(value) => handleFilterChange("topic", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allTopics">All Topics</SelectItem>
              {availableFilters.topics.slice(0, 20).map((topic) => (
                <SelectItem key={topic} value={topic}>
                  {topic}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium">End Year</Label>
          <Select value={filters.end_year} onValueChange={(value) => handleFilterChange("end_year", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allYears">All Years</SelectItem>
              {availableFilters.years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium">PESTLE</Label>
          <Select value={filters.pestle} onValueChange={(value) => handleFilterChange("pestle", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select PESTLE" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allPESTLE">All PESTLE</SelectItem>
              {availableFilters?.pestle &&  availableFilters?.pestle.map((pestle) => (
                <SelectItem key={pestle} value={pestle}>
                  {pestle}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium">Country</Label>
          <Select value={filters.country} onValueChange={(value) => handleFilterChange("country", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allCountries">All Countries</SelectItem>
              {availableFilters?.country && availableFilters?.country.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button onClick={applyFilters} className="w-full">
        <Search className="h-4 w-4 mr-2" />
        Apply Filters
      </Button>
    </div>
  )
}

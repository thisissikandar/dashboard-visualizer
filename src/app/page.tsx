"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import { IntensityChart } from "@/components/charts/intensity-chart";
import { RegionChart } from "@/components/charts/region-chart";
import { TopicsChart } from "@/components/charts/topics-chart";
import { SectorChart } from "@/components/charts/sector-chart";
import { KPICards } from "@/components/kpi-cards";
import { fetchDashboardData } from "@/api/dashboard";
import { ApiResponse, DataRecord, FilterParams } from "@/types";
import { CountryHeatmap } from "@/components/charts/country-heatmap";
import { LikelihoodRelevanceChart } from "@/components/charts/likelihood-relevance-chart";
import { TimelineChart } from "@/components/charts/timeline-chart";
import { PestleChart } from "@/components/charts/pestle-analysis-chart";
import { CountryChart } from "@/components/charts/country-chart";
import { ImpactChart } from "@/components/charts/impact-chart";
import { SourceChart } from "@/components/charts/source-chart";

export default function Dashboard() {
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [filteredRecords, setFilteredRecords] = useState<DataRecord[]>([]);
  const [filters, setFilters] = useState<FilterParams>({
    region: "",
    sector: "",
    topic: "",
    end_year: "",
    pestle: "",
    source: "",
    country: "",
    city: "",
    swot: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const result = await fetchDashboardData(filters);
        setApiData(result);
        setFilteredRecords(result.data.records);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);
  useEffect(() => {
    if (apiData) {
      let filtered = [...apiData.data.records];

      if (filters.region) {
        filtered = filtered.filter(
          (record) => record.region === filters.region
        );
      }
      if (filters.sector) {
        filtered = filtered.filter(
          (record) => record.sector === filters.sector
        );
      }
      if (filters.topic) {
        filtered = filtered.filter((record) => record.topic === filters.topic);
      }
      if (filters.end_year) {
        filtered = filtered.filter(
          (record) => record.end_year === filters.end_year
        );
      }
      if (filters.pestle) {
        filtered = filtered.filter(
          (record) => record.pestle === filters.pestle
        );
      }
      if (filters.source) {
        filtered = filtered.filter(
          (record) => record.source === filters.source
        );
      }
      if (filters.country) {
        filtered = filtered.filter(
          (record) => record.country === filters.country
        );
      }

      setFilteredRecords(filtered);
    }
  }, [filters, apiData]);

  return (
    <SidebarProvider>
      <AppSidebar
        availableFilters={
          apiData && apiData.data
            ? apiData.data.filters
            : {
                regions: [],
                sectors: [],
                topics: [],
                years: [],
                pestle: [],
                source: [],
                country: [],
                city: [],
                swot: [],
              }
        }
        filters={filters}
        setFilters={setFilters}
        onApplyFilters={setFilters}
      />
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="flex flex-col">
              <h1 className="text-lg font-semibold">Analytics Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                {loading ? "Loading..." : `${filteredRecords.length} records`}
              </p>
            </div>
          </header>

     <main className="flex-1 space-y-6 p-4">
            {/* KPI Cards */}
            <KPICards data={filteredRecords} />

            {/* Primary Charts - 2x2 Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-t-lg">
                  <CardTitle>Intensity Distribution</CardTitle>
                  <CardDescription className="text-blue-100">Distribution of intensity values</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <IntensityChart data={filteredRecords} />
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-t-lg">
                  <CardTitle>Regional Analysis</CardTitle>
                  <CardDescription className="text-emerald-100">Data distribution by regions</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <RegionChart data={filteredRecords} />
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
                  <CardTitle>Top Topics</CardTitle>
                  <CardDescription className="text-orange-100">Most mentioned topics</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <TopicsChart data={filteredRecords} />
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-lg">
                  <CardTitle>Sector Analysis</CardTitle>
                  <CardDescription className="text-purple-100">Analysis by sectors</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <SectorChart data={filteredRecords} />
                </CardContent>
              </Card>
            </div>

            {/* Secondary Charts - 3 Column Grid */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-t-lg">
                  <CardTitle>Country Analysis</CardTitle>
                  <CardDescription className="text-indigo-100">Top countries by data points</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <CountryChart data={filteredRecords} />
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-t-lg">
                  <CardTitle>PESTLE Analysis</CardTitle>
                  <CardDescription className="text-green-100">PESTLE framework distribution</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <PestleChart   data={filteredRecords} />
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-t-lg">
                  <CardTitle>Impact Levels</CardTitle>
                  <CardDescription className="text-yellow-100">Distribution by impact levels</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <ImpactChart data={filteredRecords} />
                </CardContent>
              </Card>
            </div>

            {/* Advanced Charts - 2 Column Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-t-lg">
                  <CardTitle>Timeline Analysis</CardTitle>
                  <CardDescription className="text-rose-100">Publications over time</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <TimelineChart data={filteredRecords} />
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-t-lg">
                  <CardTitle>Likelihood vs Relevance</CardTitle>
                  <CardDescription className="text-violet-100">Correlation analysis</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <LikelihoodRelevanceChart data={filteredRecords} />
                </CardContent>
              </Card>
            </div>

            {/* Full Width Chart */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-600 to-gray-600 text-white rounded-t-lg">
                <CardTitle>Source Analysis</CardTitle>
                <CardDescription className="text-slate-100">Data distribution by sources</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <SourceChart data={filteredRecords} />
              </CardContent>
            </Card>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

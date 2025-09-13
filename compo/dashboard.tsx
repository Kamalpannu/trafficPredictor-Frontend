"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { TrafficTable } from "./traffic-table"
import { PredictionChart } from "./prediction-chart"
import { RecommendationsCard } from "./recommendations-card"
import { Controls } from "./control"
import { getCurrentTraffic, predictTraffic, getRecommendations } from "@/lib/api"
import type { TrafficRecord, PredictionRecord } from "@/lib/types"

export function Dashboard() {
  const [trafficData, setTrafficData] = useState<TrafficRecord[]>([])
  const [predictions, setPredictions] = useState<PredictionRecord[]>([])
  const [recommendations, setRecommendations] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState({
    traffic: true,
    predictions: false,
    recommendations: false,
  })
  const [errors, setErrors] = useState({
    traffic: "",
    predictions: "",
    recommendations: "",
  })

  useEffect(() => {
    fetchTrafficData()
    handlePredictTraffic()
  }, [])

  const fetchTrafficData = async () => {
    setLoading(prev => ({ ...prev, traffic: true }))
    setErrors(prev => ({ ...prev, traffic: "" }))

    try {
      const result = await getCurrentTraffic()
      if (result.error) {
        setErrors(prev => ({ ...prev, traffic: result.error || "" }))
        setTrafficData([])
      } else {
        setTrafficData(result.data || [])
      }
    } catch {
      setErrors(prev => ({ ...prev, traffic: "Failed to fetch traffic data" }))
      setTrafficData([])
    }

    setLoading(prev => ({ ...prev, traffic: false }))
  }

  const handlePredictTraffic = async () => {
    setLoading(prev => ({ ...prev, predictions: true }))
    setErrors(prev => ({ ...prev, predictions: "" }))

    try {
      const result = await predictTraffic()
      if (result.error) {
        setErrors(prev => ({ ...prev, predictions: result.error || "" }))
        setPredictions([])
      } else {
        setPredictions(result.data || [])
      }
    } catch {
      setErrors(prev => ({ ...prev, predictions: "Failed to fetch predictions" }))
      setPredictions([])
    }

    setLoading(prev => ({ ...prev, predictions: false }))
  }

  const handleAiSuggestions = async () => {
    setLoading(prev => ({ ...prev, recommendations: true }))
    setErrors(prev => ({ ...prev, recommendations: "" }))

    try {
      const result = await getRecommendations()
      if (result.error) {
        setErrors(prev => ({ ...prev, recommendations: result.error || "" }))
        setRecommendations({})
      } else {
        const recs = result.data
        setRecommendations(
          recs && typeof recs === "object" && !Array.isArray(recs) ? (recs as Record<string, string>) : {}
        )
      }
    } catch {
      setErrors(prev => ({ ...prev, recommendations: "Failed to fetch recommendations" }))
      setRecommendations({})
    }

    setLoading(prev => ({ ...prev, recommendations: false }))
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Traffic Management Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor real-time traffic data, generate predictions, and get AI-powered recommendations.
        </p>
      </div>

      <Controls
        onPredictTraffic={handlePredictTraffic}
        onRefreshTraffic={fetchTrafficData}
        onAiSuggestions={handleAiSuggestions}
        isLoading={loading.predictions || loading.traffic || loading.recommendations}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Traffic Data</CardTitle>
              <CardDescription>Real-time traffic counts across all monitored zones</CardDescription>
            </CardHeader>
            <CardContent>
              {errors.traffic ? (
                <Alert variant="destructive">
                  <AlertDescription>{errors.traffic}</AlertDescription>
                </Alert>
              ) : loading.traffic ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : (
                <TrafficTable data={trafficData} />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Traffic Predictions</CardTitle>
              <CardDescription>Predicted traffic patterns based on historical data</CardDescription>
            </CardHeader>
            <CardContent>
              {errors.predictions ? (
                <Alert variant="destructive">
                  <AlertDescription>{errors.predictions}</AlertDescription>
                </Alert>
              ) : loading.predictions ? (
                <div className="space-y-3">
                  <Skeleton className="h-64 w-full" />
                </div>
              ) : predictions.length > 0 ? (
                <PredictionChart data={predictions} />
              ) : (
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                  Click "Generate Predictions" to view traffic forecasts
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <RecommendationsCard
            recommendations={recommendations}
            loading={loading.recommendations}
            error={errors.recommendations}
          />
        </div>
      </div>
    </div>
  )
}

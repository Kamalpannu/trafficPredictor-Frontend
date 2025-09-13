"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RefreshCw, TrendingUp, Lightbulb } from "lucide-react"

interface ControlsProps {
  onPredictTraffic: () => void
  onRefreshTraffic: () => void
  onAiSuggestions: () => void
  isLoading: boolean
}

export function Controls({ onPredictTraffic, onRefreshTraffic, onAiSuggestions, isLoading }: ControlsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
        <CardDescription>Control traffic data analysis and predictions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={onRefreshTraffic}
            disabled={isLoading}
            variant="outline"
            className="flex items-center gap-2 bg-transparent"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            Refresh Traffic Data
          </Button>

          <Button
            onClick={onPredictTraffic}
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <TrendingUp className="h-4 w-4" />
            Generate Predictions
          </Button>

          <Button
            onClick={onAiSuggestions}
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <Lightbulb className="h-4 w-4 text-yellow-500" />
            AI Suggestions
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

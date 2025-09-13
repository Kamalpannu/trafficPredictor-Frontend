import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Lightbulb } from "lucide-react"

interface RecommendationsCardProps {
  recommendations: Record<string, string>
  loading: boolean
  error: string
}

export function RecommendationsCard({ recommendations, loading, error }: RecommendationsCardProps) {
  const hasRecommendations = Object.keys(recommendations).length > 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          AI Recommendations
        </CardTitle>
        <CardDescription>
          Smart insights based on current traffic patterns and predictions
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : loading ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        ) : hasRecommendations ? (
          <div className="prose prose-sm max-w-none space-y-2">
            {Object.entries(recommendations).map(([zone, text]) => (
              <p key={zone}>
                <strong>{zone}:</strong> {text}
              </p>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-24 text-muted-foreground text-sm">
            Generate predictions to receive AI-powered recommendations
          </div>
        )}
      </CardContent>
    </Card>
  )
}

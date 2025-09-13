export interface TrafficRecord {
  id: number
  timestamp: string     
  zone: string
  traffic_count: number
}

export interface PredictionRecord {
  id: number
  timestamp: string    
  zone: string
  predicted_count: number
}

export interface ApiError {
  message: string
  status?: number
}

export interface RecommendationResponse {
  recommendations: { [zone: string]: string }
}

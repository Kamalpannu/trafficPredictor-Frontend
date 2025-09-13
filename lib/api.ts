import axios from "axios"
import type { TrafficRecord, PredictionRecord } from "./types.ts"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
})

// Wrapper for API calls
interface ApiResponse<T> {
  data?: T
  error?: string
}

// Get current traffic data
export async function getCurrentTraffic(): Promise<ApiResponse<TrafficRecord[]>> {
  try {
    const response = await api.get<TrafficRecord[]>("/current-traffic")
    return { data: response.data }
  } catch (error) {
    console.error("Failed to fetch current traffic:", error)
    return { error: "Failed to fetch current traffic" }
  }
}

// Trigger traffic predictions
export async function predictTraffic(): Promise<ApiResponse<PredictionRecord[]>> {
  try {
    const response = await api.post<PredictionRecord[]>("/predict-traffic")
    return { data: response.data }
  } catch (error) {
    console.error("Failed to predict traffic:", error)
    return { error: "Failed to predict traffic" }
  }
}

// Get recommendations
export async function getRecommendations(): Promise<ApiResponse<Record<string, string>>> {
  try {
    const response = await api.get<{ recommendations: Record<string, string> }>("/recommendations")
    return { data: response.data.recommendations }
  } catch (error) {
    console.error("Failed to fetch recommendations:", error)
    return { error: "Failed to fetch recommendations" }
  }
}

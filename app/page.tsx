import { Dashboard } from "@/compo/dashboard"
import { ErrorBoundary } from "@/compo/error-boundary"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ErrorBoundary>
        <Dashboard />
      </ErrorBoundary>
    </main>
  )
}

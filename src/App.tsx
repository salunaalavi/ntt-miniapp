import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useEffect, type ReactNode } from "react"
import { BrowserRouter, Navigate, useLocation } from "react-router-dom"
import { toolkitsAuth } from "~/features/auth"
import { useStoresAuth } from "~/features/auth/auth.stores"
import { AppRoutes } from "~/routes"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
})

function AuthRedirectGuard({ children }: { children: ReactNode }) {
  const location = useLocation()
  const isAuthenticated = toolkitsAuth.useIsAuthenticated()
  const isHydrated = useStoresAuth((store) => store.states.isHydrated)

  if (!isHydrated) return children

  if (isAuthenticated && location.pathname === "/login") {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  const hydrateFromStorage = useStoresAuth((store) => store.actions.hydrateFromStorage)

  useEffect(() => {
    hydrateFromStorage()
  }, [hydrateFromStorage])

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthRedirectGuard>
          <AppRoutes />
        </AuthRedirectGuard>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App

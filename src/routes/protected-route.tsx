import { Center, Loader, Stack, Text } from "@mantine/core"
import type { ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { toolkitsAuth } from "~/features/auth"
import { useStoresAuth } from "~/features/auth/auth.stores"

type ProtectedRouteProps = {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = toolkitsAuth.useIsAuthenticated()
  const isHydrated = useStoresAuth((store) => store.states.isHydrated)
  const location = useLocation()

  if (!isHydrated) {
    return (
      <Center h="100%">
        <Stack align="center" gap="sm">
          <Loader />
          <Text c="dimmed" size="sm">
            Preparing session...
          </Text>
        </Stack>
      </Center>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}

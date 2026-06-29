import { useStoresAuth } from "./auth.stores"

function useAuthUser() {
  return useStoresAuth((store) => store.states.user)
}

function useIsAuthenticated() {
  return useStoresAuth((store) => store.states.isAuthenticated)
}

function useAuthActions() {
  return useStoresAuth((store) => store.actions)
}

// ==========================================================================================
// @Exports
// ==========================================================================================

export const toolkitsAuth = {
  useAuthUser,
  useIsAuthenticated,
  useAuthActions,
}

import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import type { TTypesAuth } from "./auth.types"
import { variablesAuth } from "./auth.variables"

// ==========================================================================================
// @Stores — Auth
// ==========================================================================================

export namespace TUseStoresAuth {
  export type States = {
    user: TTypesAuth.User | null
    accessToken: string | null
    isAuthenticated: boolean
    isHydrated: boolean
  }

  export type Actions = {
    setSession: (user: TTypesAuth.User, accessToken: string) => void
    clearSession: () => void
    hydrateFromStorage: () => void
  }

  export type Stores = {
    states: States
    actions: Actions
  }
}

// ------------------------------------------------------------------------------------------
// @States — Auth
// ------------------------------------------------------------------------------------------

const StatesAuth: TUseStoresAuth.States = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isHydrated: false,
}

// ------------------------------------------------------------------------------------------
// @Hook — Auth
// ------------------------------------------------------------------------------------------

export const useStoresAuth = create<TUseStoresAuth.Stores>()(
  immer((set) => ({
    states: StatesAuth,
    actions: {
      setSession: (user, accessToken) => {
        set((stores) => {
          stores.states.user = user
          stores.states.accessToken = accessToken
          stores.states.isAuthenticated = true
          stores.states.isHydrated = true
        })
      },
      clearSession: () => {
        set((stores) => {
          stores.states.user = null
          stores.states.accessToken = null
          stores.states.isAuthenticated = false
          stores.states.isHydrated = true
        })
      },
      hydrateFromStorage: () => {
        const accessToken = localStorage.getItem(variablesAuth.storageKeys.accessToken)
        const userRaw = localStorage.getItem(variablesAuth.storageKeys.user)

        set((stores) => {
          if (accessToken && userRaw) {
            stores.states.accessToken = accessToken
            stores.states.user = JSON.parse(userRaw) as TTypesAuth.User
            stores.states.isAuthenticated = true
          }
          stores.states.isHydrated = true
        })
      },
    },
  })),
)

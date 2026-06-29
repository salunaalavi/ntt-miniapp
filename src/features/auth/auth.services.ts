import { mutationOptions, useQueryClient } from "@tanstack/react-query"
import { httpRequest, setAccessToken } from "~/libraries"
import type { TTypesAuth } from "./auth.types"
import { variablesAuth } from "./auth.variables"

export namespace TServiceAuth {
  export type ResponseLogin = TTypesAuth.User & {
    accessToken: string
    refreshToken: string
  }

  export type RequestLogin = TTypesAuth.LoginForm & {
    expiresInMins?: number
  }
}

function useMutationAuthOptions() {
  return {
    login: mutationOptions({
      mutationKey: ["auth", "login"],
      mutationFn: async (requestBody: TServiceAuth.RequestLogin) => {
        return httpRequest<TServiceAuth.ResponseLogin>("/auth/login", {
          method: "POST",
          body: requestBody,
        })
      },
    }),
  }
}

function useClientAuth() {
  const queryClient = useQueryClient()

  function persistSession(response: TServiceAuth.ResponseLogin) {
    setAccessToken(response.accessToken)
    localStorage.setItem(variablesAuth.storageKeys.refreshToken, response.refreshToken)
    localStorage.setItem(
      variablesAuth.storageKeys.user,
      JSON.stringify({
        id: response.id,
        username: response.username,
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
        gender: response.gender,
        image: response.image,
      } satisfies TTypesAuth.User),
    )
  }

  function removeAuthQueries() {
    queryClient.removeQueries({ predicate: (query) => query.queryKey[0] === "auth" })
  }

  return { persistSession, removeAuthQueries }
}

export const servicesAuth = {
  useMutationAuthOptions,
  useClientAuth,
}

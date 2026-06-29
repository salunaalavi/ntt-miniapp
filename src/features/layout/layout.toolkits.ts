import { useNavigate } from "react-router-dom"
import { clearAccessToken } from "~/libraries"
import { servicesAuth } from "~/features/auth/auth.services"
import { toolkitsAuth } from "~/features/auth/auth.toolkits"

function useLogout() {
  const navigate = useNavigate()
  const authActions = toolkitsAuth.useAuthActions()
  const authClient = servicesAuth.useClientAuth()

  const logout = () => {
    clearAccessToken()
    authClient.removeAuthQueries()
    authActions.clearSession()
    navigate("/login", { replace: true })
  }

  return { logout }
}

export const toolkitsLayout = {
  useLogout,
}

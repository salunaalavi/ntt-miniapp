import { useMutation } from "@tanstack/react-query"
import {
  Alert,
  Button,
  Center,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core"
import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { constantsAuth } from "../auth.constants"
import type { TServiceAuth } from "../auth.services"
import { servicesAuth } from "../auth.services"
import { toolkitsAuth } from "../auth.toolkits"
import { variablesAuth } from "../auth.variables"

// ==========================================================================================
// @Miscellaneous
// ==========================================================================================

type TLoginFormState = {
  username: string
  password: string
}

function validateLoginForm(form: TLoginFormState) {
  const errors: Partial<Record<keyof TLoginFormState, string>> = {}

  if (!form.username.trim()) errors.username = "Username is required"
  if (!form.password.trim()) errors.password = "Password is required"

  return errors
}

// ------------------------------------------------------------------------------------------
// @MainComponent — Auth Login
// ------------------------------------------------------------------------------------------

type TAuthLoginProps = {}

export function AuthLogin(_props: TAuthLoginProps) {
  const navigate = useNavigate()
  const authActions = toolkitsAuth.useAuthActions()
  const authClient = servicesAuth.useClientAuth()
  const authMutations = servicesAuth.useMutationAuthOptions()

  const [form, setForm] = useState<TLoginFormState>({
    username: constantsAuth.demoCredentials.username,
    password: constantsAuth.demoCredentials.password,
  })
  const [errors, setErrors] = useState<Partial<Record<keyof TLoginFormState, string>>>({})
  const [submitError, setSubmitError] = useState("")

  const mutationLogin = useMutation<TServiceAuth.ResponseLogin, Error, TServiceAuth.RequestLogin>({
    ...authMutations.login,
    onSuccess: (response: TServiceAuth.ResponseLogin) => {
      authClient.persistSession(response)
      authActions.setSession(
        {
          id: response.id,
          username: response.username,
          email: response.email,
          firstName: response.firstName,
          lastName: response.lastName,
          gender: response.gender,
          image: response.image,
        },
        response.accessToken,
      )
      navigate("/", { replace: true })
    },
    onError: (error) => {
      setSubmitError(error instanceof Error ? error.message : "Login failed")
    },
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validateLoginForm(form)
    setErrors(validationErrors)
    setSubmitError("")

    if (Object.keys(validationErrors).length > 0) return

    mutationLogin.mutate(form)
  }

  return (
    <Center mih="100dvh" p="md">
      <Paper w="100%" maw={420} p="xl" radius="md" shadow="sm" withBorder>
        <Stack gap="md">
          <div>
            <Title order={2}>{variablesAuth.Captions.loginTitle}</Title>
            <Text c="dimmed" size="sm" mt={4}>
              {variablesAuth.Captions.loginSubtitle}
            </Text>
          </div>

          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput
                label={variablesAuth.Captions.username}
                name="username"
                value={form.username}
                error={errors.username}
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
                autoComplete="username"
              />
              <PasswordInput
                label={variablesAuth.Captions.password}
                name="password"
                value={form.password}
                error={errors.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                autoComplete="current-password"
              />

              {submitError ? <Alert color="red">{submitError}</Alert> : null}

              <Text size="xs" c="dimmed">
                {variablesAuth.Captions.demoHint}
              </Text>

              <Button type="submit" fullWidth loading={mutationLogin.isPending}>
                {mutationLogin.isPending ? "Signing in..." : variablesAuth.Captions.submit}
              </Button>
            </Stack>
          </form>
        </Stack>
      </Paper>
    </Center>
  )
}

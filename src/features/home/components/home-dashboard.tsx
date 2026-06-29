import { toolkitsAuth } from "~/features/auth/auth.toolkits"
import { Stack, Text, Title } from "@mantine/core"
import { variablesHome } from "../home.variables"

// ------------------------------------------------------------------------------------------
// @MainComponent — Home Dashboard
// ------------------------------------------------------------------------------------------

type THomeDashboardProps = {}

export function HomeDashboard(_props: THomeDashboardProps) {
  const user = toolkitsAuth.useAuthUser()

  return (
    <Stack gap="xs" style={{ flex: 1, overflow: "auto" }}>
      <Title order={2}>
        {variablesHome.Captions.welcome}, {user?.firstName} {user?.lastName}
      </Title>
      <Text c="dimmed">{variablesHome.Captions.subtitle}</Text>
    </Stack>
  )
}

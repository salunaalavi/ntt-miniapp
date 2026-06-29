import { AppShell, Avatar, Burger, Button, Group, NavLink, Stack, Text } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { useEffect } from "react"
import { Outlet, NavLink as RouterNavLink, useLocation } from "react-router-dom"
import { toolkitsAuth } from "~/features/auth/auth.toolkits"
import { toolkitsLayout } from "../layout.toolkits"
import { variablesLayout } from "../layout.variables"

// ------------------------------------------------------------------------------------------
// @MainComponent — Layout App
// ------------------------------------------------------------------------------------------

type TLayoutAppProps = {}

export function LayoutApp(_props: TLayoutAppProps) {
  const user = toolkitsAuth.useAuthUser()
  const { logout } = toolkitsLayout.useLogout()
  const location = useLocation()

  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] = useDisclosure()
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true)

  useEffect(() => {
    closeMobile()
  }, [location.pathname, closeMobile])

  return (
    <AppShell
      header={{ height: { base: 56, sm: 64 } }}
      navbar={{
        width: 256,
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
      }}
      padding={{ base: "sm", sm: "md" }}
      styles={{
        root: { height: "100dvh", overflow: "hidden" },
        main: {
          height: "calc(100dvh - var(--app-shell-header-height))",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <AppShell.Header>
        <Group h="100%" px={{ base: "sm", sm: "md" }} justify="space-between" wrap="nowrap" gap="sm">
          <Group gap="sm" wrap="nowrap" style={{ minWidth: 0, flex: 1 }}>
            <Burger
              opened={mobileOpened}
              onClick={toggleMobile}
              hiddenFrom="sm"
              size="sm"
              aria-label="Open navigation"
            />
            <Burger
              opened={desktopOpened}
              onClick={toggleDesktop}
              visibleFrom="sm"
              size="sm"
              aria-label="Toggle sidebar"
            />
            <Stack gap={0} style={{ minWidth: 0 }}>
              <Text fw={700} size="lg" truncate>
                {variablesLayout.Captions.appTitle}
              </Text>
              {user ? (
                <Text size="xs" c="dimmed" visibleFrom="sm" truncate>
                  {variablesLayout.Captions.welcome}, {user.firstName}
                </Text>
              ) : null}
            </Stack>
          </Group>

          {user ? (
            <Group gap="xs" wrap="nowrap" style={{ flexShrink: 0 }}>
              <Avatar src={user.image} alt={user.firstName} radius="xl" size="md" />
              <Stack gap={0} visibleFrom="sm">
                <Text size="sm" fw={500} truncate maw={160}>
                  {user.firstName} {user.lastName}
                </Text>
                <Text size="xs" c="dimmed" ta="right" truncate maw={160}>
                  @{user.username}
                </Text>
              </Stack>
            </Group>
          ) : null}
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p={{ base: "sm", sm: "md" }}>
        <Stack justify="space-between" h="100%">
          <Stack gap="xs">
            {variablesLayout.navItems.map((item) => (
              <NavLink
                key={item.to}
                component={RouterNavLink}
                to={item.to}
                end={item.to === "/"}
                label={item.label}
                leftSection={<span aria-hidden>{item.icon}</span>}
                onClick={closeMobile}
              />
            ))}
          </Stack>

          <Button variant="subtle" color="gray" justify="flex-start" leftSection="🚪" onClick={logout}>
            {variablesLayout.Captions.logout}
          </Button>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  )
}

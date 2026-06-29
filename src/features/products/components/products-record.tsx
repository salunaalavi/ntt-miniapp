import { useEffect, useRef, useState } from "react"
import {
  Alert,
  Box,
  Button,
  Center,
  Group,
  Loader,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core"
import { Link } from "react-router-dom"
import { useStoresProducts } from "../products.stores"
import { toolkitsProducts } from "../products.toolkits"
import { variablesProducts } from "../products.variables"
import { ProductsCatalogCard } from "./products-catalog-card"
import { ProductsRecordSearch } from "./products-record-search"

type TLoadMoreSentinelProps = {
  scrollRoot: HTMLElement | null
  onVisible: () => void
  isLoading: boolean
}

function LoadMoreSentinel({ scrollRoot, onVisible, isLoading }: TLoadMoreSentinelProps) {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const onVisibleRef = useRef(onVisible)

  useEffect(() => {
    onVisibleRef.current = onVisible
  }, [onVisible])

  useEffect(() => {
    const element = sentinelRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onVisibleRef.current()
      },
      { root: scrollRoot, rootMargin: "200px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [scrollRoot])

  return (
    <Center py="xl" ref={sentinelRef}>
      {isLoading ? <Loader /> : null}
    </Center>
  )
}

type TProductsRecordProps = {}

export function ProductsRecord(_props: TProductsRecordProps) {
  const [scrollRoot, setScrollRoot] = useState<HTMLElement | null>(null)
  const committedSearch = useStoresProducts((store) => store.states.catalog.committedSearch)

  const {
    products,
    total,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    isSuccess,
    fetchNextPage,
  } = toolkitsProducts.useProductsInfiniteCatalog()

  const summaryText = committedSearch
    ? `Showing ${products.length} of ${total} results for "${committedSearch}"`
    : `Showing ${products.length} of ${total} products`

  return (
    <Box style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0, overflow: "hidden" }}>
      <Stack
        gap="md"
        pb="md"
        style={{ flexShrink: 0, borderBottom: "1px solid var(--mantine-color-default-border)" }}
      >
        <Group justify="space-between" align="flex-start" wrap="wrap" gap="sm">
          <div style={{ flex: 1, minWidth: 0 }}>
            <Title order={2}>{variablesProducts.Captions.listTitle}</Title>
            <Text c="dimmed" size="sm" mt={4}>
              {variablesProducts.Captions.listSubtitle}
            </Text>
          </div>
          <Button component={Link} to="/products/new" w={{ base: "100%", sm: "auto" }}>
            {variablesProducts.Captions.addProduct}
          </Button>
        </Group>

        <ProductsRecordSearch />

        {isSuccess ? (
          <Text size="sm" c="dimmed">
            {summaryText}
          </Text>
        ) : null}

        {isError ? <Alert color="red">{error?.message ?? "Failed to load products"}</Alert> : null}
      </Stack>

      <Box
        ref={setScrollRoot}
        style={{ flex: 1, minHeight: 0, overflowY: "auto", paddingTop: "var(--mantine-spacing-md)" }}
      >
        {isLoading ? (
          <Center py="xl">
            <Loader />
          </Center>
        ) : null}

        {isSuccess && products.length === 0 ? (
          <Center py="xl">
            <Text c="dimmed" size="sm">
              {variablesProducts.Captions.noResults}
            </Text>
          </Center>
        ) : null}

        {products.length > 0 ? (
          <Stack gap="md">
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="md">
              {products.map((product) => (
                <ProductsCatalogCard key={product.id} product={product} />
              ))}
            </SimpleGrid>
            {hasNextPage ? (
              <LoadMoreSentinel scrollRoot={scrollRoot} onVisible={fetchNextPage} isLoading={isFetchingNextPage} />
            ) : (
              <Center py="xl">
                <Text c="dimmed" size="sm">
                  {variablesProducts.Captions.endOfList}
                </Text>
              </Center>
            )}
          </Stack>
        ) : null}
      </Box>
    </Box>
  )
}

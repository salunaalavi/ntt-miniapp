import { useDebouncedValue } from "@mantine/hooks"
import { useInfiniteQuery } from "@tanstack/react-query"
import { useCallback, useEffect } from "react"
import { servicesProducts } from "./products.services"
import { useStoresProducts } from "./products.stores"
import type { TTypesProducts } from "./products.types"

function validateProductForm(form: TTypesProducts.ProductForm) {
  const errors: Partial<Record<keyof TTypesProducts.ProductForm, string>> = {}

  if (!form.title.trim()) errors.title = "Title is required"
  if (!form.description.trim()) errors.description = "Description is required"
  if (!form.category.trim()) errors.category = "Category is required"
  if (!form.brand.trim()) errors.brand = "Brand is required"
  if (form.price <= 0) errors.price = "Price must be greater than 0"
  if (form.stock < 0) errors.stock = "Stock cannot be negative"

  return errors
}

function getProductFromLocationState(id: string, state: unknown): TTypesProducts.Product | undefined {
  const locationState = state as TTypesProducts.ProductDetailLocationState | null
  if (!locationState?.product || String(locationState.product.id) !== id) return undefined
  return locationState.product
}

function useProductsInfiniteCatalog() {
  const committedSearch = useStoresProducts((store) => store.states.catalog.committedSearch)
  const pageSize = useStoresProducts((store) => store.states.catalog.pageSize)
  const productQueries = servicesProducts.useQueryProductOptions()

  const query = useInfiniteQuery({
    ...productQueries.productInfiniteList({
      limit: pageSize,
      q: committedSearch || undefined,
    }),
  })

  const fetchNextPage = useCallback(() => {
    if (!query.hasNextPage || query.isFetchingNextPage) return
    void query.fetchNextPage()
  }, [query.fetchNextPage, query.hasNextPage, query.isFetchingNextPage])

  return {
    products: query.data?.pages.flatMap((page) => page.products) ?? [],
    total: query.data?.pages[0]?.total ?? 0,
    hasNextPage: query.hasNextPage ?? false,
    isFetchingNextPage: query.isFetchingNextPage,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,
    fetchNextPage,
  }
}

function useProductsCatalogSearch() {
  const searchDraft = useStoresProducts((store) => store.states.catalog.searchDraft)
  const committedSearch = useStoresProducts((store) => store.states.catalog.committedSearch)
  const setSearchDraft = useStoresProducts((store) => store.actions.setSearchDraft)
  const commitSearch = useStoresProducts((store) => store.actions.commitSearch)
  const [debouncedSearch] = useDebouncedValue(searchDraft, 350)

  useEffect(() => {
    if (debouncedSearch === committedSearch) return
    commitSearch(debouncedSearch)
  }, [debouncedSearch, committedSearch, commitSearch])

  return { searchDraft, setSearchDraft }
}

export const toolkitsProducts = {
  useProductsInfiniteCatalog,
  useProductsCatalogSearch,
  validateProductForm,
  getProductFromLocationState,
}

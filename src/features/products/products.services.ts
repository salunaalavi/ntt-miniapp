import { infiniteQueryOptions, mutationOptions, queryOptions, useQueryClient } from "@tanstack/react-query"
import { getAccessToken, httpRequest } from "~/libraries"
import type { TTypesProducts } from "./products.types"

export namespace TServiceProducts {
  export type QueryContext = {
    Product: { id: string }
    ProductInfiniteList: { limit: number; q?: string }
  }

  export type RequestAddProduct = Partial<TTypesProducts.ProductForm>
  export type RequestEditProduct = Partial<TTypesProducts.ProductForm>
}

function useQueryProductOptions() {
  return {
    product: (context: TServiceProducts.QueryContext["Product"]) => {
      return queryOptions({
        queryKey: ["products", "detail", context.id],
        queryFn: async () => {
          return httpRequest<TTypesProducts.Product>(`/products/${context.id}`, { token: getAccessToken() })
        },
        enabled: Boolean(context.id),
      })
    },
    productInfiniteList: (context: TServiceProducts.QueryContext["ProductInfiniteList"]) => {
      const searchQuery = context.q?.trim() ?? ""

      return infiniteQueryOptions({
        queryKey: ["products", "infinite", searchQuery, context.limit],
        queryFn: async ({ pageParam = 0 }) => {
          const skip = pageParam as number
          const path = searchQuery ? "/products/search" : "/products"
          const params = searchQuery
            ? { q: searchQuery, limit: context.limit, skip }
            : { limit: context.limit, skip }

          return httpRequest<TTypesProducts.ProductListResponse>(path, {
            params,
            token: getAccessToken(),
          })
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
          const loadedCount = allPages.reduce((sum, page) => sum + page.products.length, 0)
          if (loadedCount >= lastPage.total || lastPage.products.length === 0) return undefined
          return loadedCount
        },
      })
    },
  }
}

function useMutationProductOptions() {
  return {
    productAdd: mutationOptions({
      mutationKey: ["products", "add"],
      mutationFn: async (requestBody: TServiceProducts.RequestAddProduct) => {
        return httpRequest<TTypesProducts.Product>("/products/add", {
          method: "POST",
          body: requestBody,
          token: getAccessToken(),
        })
      },
    }),
    productEdit: mutationOptions({
      mutationKey: ["products", "edit"],
      mutationFn: async ({ id, data }: { id: string; data: TServiceProducts.RequestEditProduct }) => {
        return httpRequest<TTypesProducts.Product>(`/products/${id}`, {
          method: "PUT",
          body: data,
          token: getAccessToken(),
        })
      },
    }),
    productDelete: mutationOptions({
      mutationKey: ["products", "delete"],
      mutationFn: async (id: string) => {
        return httpRequest<TTypesProducts.Product>(`/products/${id}`, {
          method: "DELETE",
          token: getAccessToken(),
        })
      },
    }),
  }
}

function useClientProduct() {
  const queryClient = useQueryClient()

  function invalidateProductList() {
    queryClient.invalidateQueries({ predicate: (query) => query.queryKey[0] === "products" })
  }

  function setProductDetail(product: TTypesProducts.Product) {
    queryClient.setQueryData(["products", "detail", String(product.id)], product)
  }

  return { invalidateProductList, setProductDetail }
}

export const servicesProducts = {
  useQueryProductOptions,
  useMutationProductOptions,
  useClientProduct,
}

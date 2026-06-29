export namespace TTypesProducts {
  export type Product = {
    id: number
    title: string
    description: string
    category: string
    price: number
    discountPercentage: number
    rating: number
    stock: number
    brand: string
    thumbnail: string
    images: string[]
    isDeleted?: boolean
    deletedOn?: string
  }

  export type ProductListResponse = {
    products: Product[]
    total: number
    skip: number
    limit: number
  }

  export type ProductForm = {
    title: string
    description: string
    price: number
    stock: number
    category: string
    brand: string
  }

  export type CatalogState = {
    searchDraft: string
    committedSearch: string
    pageSize: number
  }

  export type ProductDetailLocationState = {
    product: Product
  }
}

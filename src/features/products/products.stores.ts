import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import type { TTypesProducts } from "./products.types"
import { variablesProducts } from "./products.variables"

export namespace TUseStoresProducts {
  export type States = {
    deleteModal: {
      isOpen: boolean
      productId: string | null
      productTitle: string
    }
    catalog: TTypesProducts.CatalogState
  }

  export type Actions = {
    openDeleteModal: (productId: string, productTitle: string) => void
    closeDeleteModal: () => void
    setSearchDraft: (value: string) => void
    commitSearch: (value: string) => void
  }

  export type Stores = {
    states: States
    actions: Actions
  }
}

const StatesProducts: TUseStoresProducts.States = {
  deleteModal: {
    isOpen: false,
    productId: null,
    productTitle: "",
  },
  catalog: { ...variablesProducts.defaultCatalogState },
}

export const useStoresProducts = create<TUseStoresProducts.Stores>()(
  immer((set) => ({
    states: StatesProducts,
    actions: {
      openDeleteModal: (productId, productTitle) => {
        set((stores) => {
          stores.states.deleteModal.isOpen = true
          stores.states.deleteModal.productId = productId
          stores.states.deleteModal.productTitle = productTitle
        })
      },
      closeDeleteModal: () => {
        set((stores) => {
          stores.states.deleteModal = StatesProducts.deleteModal
        })
      },
      setSearchDraft: (value) => {
        set((stores) => {
          stores.states.catalog.searchDraft = value
        })
      },
      commitSearch: (value) => {
        set((stores) => {
          stores.states.catalog.committedSearch = value
          stores.states.catalog.searchDraft = value
        })
      },
    },
  })),
)

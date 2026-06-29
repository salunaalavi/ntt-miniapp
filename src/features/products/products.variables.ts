const Captions = {
  listTitle: "Products",
  listSubtitle: "Browse, search, and manage products from DummyJSON.",
  addProduct: "Add Product",
  editProduct: "Edit Product",
  deleteProduct: "Delete Product",
  searchPlaceholder: "Search products...",
  noResults: "No products found.",
  endOfList: "You've reached the end of the catalog.",
  backToList: "Back to list",
  save: "Save",
  cancel: "Cancel",
  deleteConfirmTitle: "Delete product?",
  deleteConfirmDescription: "This action simulates deletion via DummyJSON API. The product will be marked as deleted.",
  simulatedProductHint:
    "This product was just created or updated via DummyJSON simulation and is shown from the API response (not persisted on the server).",
  view: "View",
  edit: "Edit",
}

export const variablesProducts = {
  Captions,
  defaultCatalogState: {
    searchDraft: "",
    committedSearch: "",
    pageSize: 12,
  },
  defaultForm: {
    title: "",
    description: "",
    price: 0,
    stock: 0,
    category: "",
    brand: "",
  },
}

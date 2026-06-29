import { TextInput } from "@mantine/core"
import { toolkitsProducts } from "../products.toolkits"
import { variablesProducts } from "../products.variables"

// ------------------------------------------------------------------------------------------
// @MainComponent — Products Record Search
// ------------------------------------------------------------------------------------------

type TProductsRecordSearchProps = {}

export function ProductsRecordSearch(_props: TProductsRecordSearchProps) {
  const { searchDraft, setSearchDraft } = toolkitsProducts.useProductsCatalogSearch()

  return (
    <TextInput
      name="search"
      placeholder={variablesProducts.Captions.searchPlaceholder}
      value={searchDraft}
      onChange={(event) => setSearchDraft(event.target.value)}
    />
  )
}

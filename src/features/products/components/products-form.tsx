import { useMutation, useQuery } from "@tanstack/react-query"
import {
  Alert,
  Anchor,
  Button,
  Card,
  Center,
  Grid,
  Group,
  Loader,
  NumberInput,
  Select,
  Stack,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core"
import { useEffect, useState, type FormEvent } from "react"
import { Link, useLocation, useNavigate, useParams } from "react-router-dom"
import { constantsProducts } from "../products.constants"
import { servicesProducts } from "../products.services"
import { toolkitsProducts } from "../products.toolkits"
import type { TTypesProducts } from "../products.types"
import { variablesProducts } from "../products.variables"

// ==========================================================================================
// @Miscellaneous
// ==========================================================================================

type TProductsFormProps = {
  mode: "create" | "edit"
}

// ------------------------------------------------------------------------------------------
// @MainComponent — Products Form
// ------------------------------------------------------------------------------------------

export function ProductsForm({ mode }: TProductsFormProps) {
  const { id = "" } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const productQueries = servicesProducts.useQueryProductOptions()
  const productMutations = servicesProducts.useMutationProductOptions()
  const productClient = servicesProducts.useClientProduct()

  const stateProduct = mode === "edit" ? toolkitsProducts.getProductFromLocationState(id, location.state) : undefined

  const [form, setForm] = useState<TTypesProducts.ProductForm>(variablesProducts.defaultForm)
  const [errors, setErrors] = useState<Partial<Record<keyof TTypesProducts.ProductForm, string>>>({})
  const [submitError, setSubmitError] = useState("")

  const requestProduct = useQuery({
    ...productQueries.product({ id }),
    enabled: mode === "edit" && Boolean(id) && !stateProduct,
  })

  useEffect(() => {
    const source = stateProduct ?? requestProduct.data
    if (!source) return

    setForm({
      title: source.title,
      description: source.description,
      price: source.price,
      stock: source.stock,
      category: source.category,
      brand: source.brand,
    })
  }, [stateProduct, requestProduct.data])

  const handleProductSaved = (product: TTypesProducts.Product) => {
    productClient.setProductDetail(product)
    productClient.invalidateProductList()
    navigate(`/products/${product.id}`, { state: { product } satisfies TTypesProducts.ProductDetailLocationState })
  }

  const mutationAdd = useMutation({
    ...productMutations.productAdd,
    onSuccess: handleProductSaved,
    onError: (error) => setSubmitError(error instanceof Error ? error.message : "Failed to add product"),
  })

  const mutationEdit = useMutation({
    ...productMutations.productEdit,
    onSuccess: handleProductSaved,
    onError: (error) => setSubmitError(error instanceof Error ? error.message : "Failed to update product"),
  })

  const isSubmitting = mutationAdd.isPending || mutationEdit.isPending

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = toolkitsProducts.validateProductForm(form)
    setErrors(validationErrors)
    setSubmitError("")

    if (Object.keys(validationErrors).length > 0) return

    if (mode === "create") {
      mutationAdd.mutate(form)
      return
    }

    mutationEdit.mutate({ id, data: form })
  }

  const title = mode === "create" ? variablesProducts.Captions.addProduct : variablesProducts.Captions.editProduct

  return (
    <Stack gap="md" style={{ flex: 1, overflow: "auto" }}>
      <Anchor component={Link} to="/products" size="sm">
        ← {variablesProducts.Captions.backToList}
      </Anchor>

      {mode === "edit" && !stateProduct && requestProduct.isLoading ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : null}
      {mode === "edit" && !stateProduct && requestProduct.isError ? (
        <Alert color="red">{requestProduct.error?.message ?? "Failed to load product"}</Alert>
      ) : null}

      <Card withBorder radius="md" p="lg">
        <Title order={3} mb="md">
          {title}
        </Title>
        <form onSubmit={handleSubmit}>
          <Grid gutter="md">
            <Grid.Col span={12}>
              <TextInput
                label="Title"
                name="title"
                value={form.title}
                error={errors.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <Textarea
                label="Description"
                name="description"
                minRows={4}
                value={form.description}
                error={errors.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <NumberInput
                label="Price"
                name="price"
                min={0}
                decimalScale={2}
                fixedDecimalScale
                value={form.price}
                error={errors.price}
                onChange={(value) => setForm((current) => ({ ...current, price: Number(value) || 0 }))}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <NumberInput
                label="Stock"
                name="stock"
                min={0}
                value={form.stock}
                error={errors.stock}
                onChange={(value) => setForm((current) => ({ ...current, stock: Number(value) || 0 }))}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <Select
                label="Category"
                name="category"
                placeholder="Select category"
                data={constantsProducts.categories}
                value={form.category || null}
                error={errors.category}
                onChange={(value) => setForm((current) => ({ ...current, category: value ?? "" }))}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <TextInput
                label="Brand"
                name="brand"
                value={form.brand}
                error={errors.brand}
                onChange={(event) => setForm((current) => ({ ...current, brand: event.target.value }))}
              />
            </Grid.Col>

            {submitError ? (
              <Grid.Col span={12}>
                <Alert color="red">{submitError}</Alert>
              </Grid.Col>
            ) : null}

            <Grid.Col span={{ base: 12, sm: 3 }} offset={{ base: 0, sm: 9 }}>
              <Group grow mt="xs">
                <Button type="submit" loading={isSubmitting} fullWidth>
                  {isSubmitting ? "Saving..." : variablesProducts.Captions.save}
                </Button>
                <Button component={Link} to="/products" variant="default" fullWidth>
                  {variablesProducts.Captions.cancel}
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </form>
      </Card>
    </Stack>
  )
}

import { useMutation, useQuery } from "@tanstack/react-query"
import {
  Alert,
  Anchor,
  Button,
  Card,
  Center,
  Grid,
  Group,
  Image,
  Loader,
  Modal,
  Stack,
  Text,
  Title,
} from "@mantine/core"
import { Link, useLocation, useNavigate, useParams } from "react-router-dom"
import { servicesProducts } from "../products.services"
import { useStoresProducts } from "../products.stores"
import { toolkitsProducts } from "../products.toolkits"
import { variablesProducts } from "../products.variables"

// ------------------------------------------------------------------------------------------
// @MainComponent — Products Detail
// ------------------------------------------------------------------------------------------

type TProductsDetailProps = {}

export function ProductsDetail(_props: TProductsDetailProps) {
  const { id = "" } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const productQueries = servicesProducts.useQueryProductOptions()
  const productMutations = servicesProducts.useMutationProductOptions()
  const productClient = servicesProducts.useClientProduct()

  const deleteModal = useStoresProducts((store) => store.states.deleteModal)
  const openDeleteModal = useStoresProducts((store) => store.actions.openDeleteModal)
  const closeDeleteModal = useStoresProducts((store) => store.actions.closeDeleteModal)

  const stateProduct = toolkitsProducts.getProductFromLocationState(id, location.state)

  const requestProduct = useQuery({
    ...productQueries.product({ id }),
    enabled: Boolean(id) && !stateProduct,
  })

  const product = stateProduct ?? requestProduct.data
  const isLoading = !stateProduct && requestProduct.isLoading
  const isError = !stateProduct && requestProduct.isError

  const mutationDelete = useMutation({
    ...productMutations.productDelete,
    onSuccess: () => {
      productClient.invalidateProductList()
      closeDeleteModal()
      navigate("/products", { replace: true })
    },
  })

  const handleOpenDelete = () => {
    if (!product) return
    openDeleteModal(String(product.id), product.title)
  }

  return (
    <Stack gap="md" style={{ flex: 1, overflow: "auto" }}>
      <Group justify="space-between" align="center" wrap="wrap" gap="sm">
        <Anchor component={Link} to="/products" size="sm">
          ← {variablesProducts.Captions.backToList}
        </Anchor>
        {product ? (
          <Group grow w={{ base: "100%", sm: "20%" }}>
            <Button
              component={Link}
              to={`/products/${product.id}/edit`}
              variant="light"
              state={{ product }}
              fullWidth
            >
              {variablesProducts.Captions.edit}
            </Button>
            <Button color="red" onClick={handleOpenDelete} fullWidth>
              {variablesProducts.Captions.deleteProduct}
            </Button>
          </Group>
        ) : null}
      </Group>

      {stateProduct ? (
        <Alert color="blue" variant="light">
          {variablesProducts.Captions.simulatedProductHint}
        </Alert>
      ) : null}

      {isLoading ? (
        <Center py="xl">
          <Loader />
        </Center>
      ) : null}
      {isError ? (
        <Alert color="red">{requestProduct.error?.message ?? "Failed to load product"}</Alert>
      ) : null}

      {product ? (
        <Card withBorder radius="md" p="lg">
          <Grid gutter="lg">
            <Grid.Col span={{ base: 12, md: 4 }}>
              {product.thumbnail ? (
                <Image src={product.thumbnail} alt={product.title} radius="md" h={200} fit="cover" />
              ) : (
                <Card withBorder radius="md" h={200} bg="var(--mantine-color-default-hover)" />
              )}
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 8 }}>
              <Stack gap="sm">
                <Title order={2}>{product.title}</Title>
                <Text c="dimmed">{product.description}</Text>
                <Grid>
                  <Grid.Col span={6}>
                    <Text size="sm" c="dimmed">
                      Category
                    </Text>
                    <Text fw={500} tt="capitalize">
                      {product.category}
                    </Text>
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Text size="sm" c="dimmed">
                      Brand
                    </Text>
                    <Text fw={500}>{product.brand}</Text>
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Text size="sm" c="dimmed">
                      Price
                    </Text>
                    <Text fw={500}>${product.price.toFixed(2)}</Text>
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Text size="sm" c="dimmed">
                      Stock
                    </Text>
                    <Text fw={500}>{product.stock}</Text>
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Text size="sm" c="dimmed">
                      Rating
                    </Text>
                    <Text fw={500}>{product.rating ?? "—"}</Text>
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Text size="sm" c="dimmed">
                      Discount
                    </Text>
                    <Text fw={500}>{product.discountPercentage ?? 0}%</Text>
                  </Grid.Col>
                </Grid>
              </Stack>
            </Grid.Col>
          </Grid>
        </Card>
      ) : null}

      <Modal
        opened={deleteModal.isOpen}
        onClose={closeDeleteModal}
        title={variablesProducts.Captions.deleteConfirmTitle}
        centered
      >
        <Stack gap="md">
          <Text size="sm">
            {variablesProducts.Captions.deleteConfirmDescription} &quot;{deleteModal.productTitle}&quot;
          </Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={closeDeleteModal} disabled={mutationDelete.isPending}>
              {variablesProducts.Captions.cancel}
            </Button>
            <Button
              color="red"
              loading={mutationDelete.isPending}
              onClick={() => {
                if (deleteModal.productId) mutationDelete.mutate(deleteModal.productId)
              }}
            >
              {variablesProducts.Captions.deleteProduct}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  )
}

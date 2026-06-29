import {
  Badge,
  Button,
  Card,
  Group,
  Image,
  Stack,
  Text,
} from "@mantine/core"
import { Link } from "react-router-dom"
import type { TTypesProducts } from "../products.types"
import { variablesProducts } from "../products.variables"

// ------------------------------------------------------------------------------------------
// @MainComponent — Products Catalog Card
// ------------------------------------------------------------------------------------------

type TProductsCatalogCardProps = {
  product: TTypesProducts.Product
}

export function ProductsCatalogCard({ product }: TProductsCatalogCardProps) {
  const hasDiscount = product.discountPercentage > 0
  const discountedPrice = product.price * (1 - product.discountPercentage / 100)

  return (
    <Card withBorder radius="md" padding={0} h="100%">
      <Card.Section pos="relative">
        <Link to={`/products/${product.id}`}>
          <Image src={product.thumbnail} alt={product.title} h={200} fit="cover" />
        </Link>
        {hasDiscount ? (
          <Badge color="red" pos="absolute" top={8} left={8}>
            -{product.discountPercentage.toFixed(0)}%
          </Badge>
        ) : null}
      </Card.Section>

      <Stack gap="xs" p="md" style={{ flex: 1 }}>
        <Text size="xs" tt="uppercase" c="dimmed" fw={500}>
          {product.category}
        </Text>
        <Text
          component={Link}
          to={`/products/${product.id}`}
          fw={600}
          lineClamp={2}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          {product.title}
        </Text>

        <Group justify="space-between" mt="auto">
          <Group gap="xs">
            <Text fw={700}>${discountedPrice.toFixed(2)}</Text>
            {hasDiscount ? (
              <Text size="sm" c="dimmed" td="line-through">
                ${product.price.toFixed(2)}
              </Text>
            ) : null}
          </Group>
          <Text size="sm" c="dimmed">
            ★ {product.rating.toFixed(1)}
          </Text>
        </Group>

        <Group grow>
          <Button component={Link} to={`/products/${product.id}`} variant="subtle" size="xs">
            {variablesProducts.Captions.view}
          </Button>
          <Button component={Link} to={`/products/${product.id}/edit`} variant="light" size="xs">
            {variablesProducts.Captions.edit}
          </Button>
        </Group>
      </Stack>
    </Card>
  )
}

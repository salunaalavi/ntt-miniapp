import { Navigate, Route, Routes } from "react-router-dom"
import { AuthLogin } from "~/features/auth"
import { HomeDashboard } from "~/features/home"
import { LayoutApp } from "~/features/layout"
import { ProductsDetail, ProductsForm, ProductsRecord } from "~/features/products"
import { ProtectedRoute } from "./protected-route"

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AuthLogin />} />

      <Route
        element={
          <ProtectedRoute>
            <LayoutApp />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomeDashboard />} />
        <Route path="products" element={<ProductsRecord />} />
        <Route path="products/new" element={<ProductsForm mode="create" />} />
        <Route path="products/:id" element={<ProductsDetail />} />
        <Route path="products/:id/edit" element={<ProductsForm mode="edit" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

import {
  Routes,
  Route,
} from "react-router-dom"

import Marketplace from "../pages/Marketplace"
import ProductDetails from "../pages/ProductDetails"
import MyCollection from "../pages/MyCollection"

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Marketplace />}
      />

      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />

      <Route
        path="/collection"
        element={<MyCollection />}
      />
    </Routes>
  )
}

export default AppRoutes
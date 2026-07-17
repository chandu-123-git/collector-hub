import {
  Routes,
  Route,
} from "react-router-dom"

import Marketplace from "../pages/Marketplace"
import ProductDetails from "../pages/ProductDetails"
import MyCollection from "../pages/MyCollection"
import CommunityFeed from "../pages/CommunityFeed"
import PostDetails from "../pages/PostDetails"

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

      <Route
        path="/community"
        element={<CommunityFeed />}
      />

      <Route
        path="/post/:id"
        element={<PostDetails />}
      />
    </Routes>
  )
}

export default AppRoutes
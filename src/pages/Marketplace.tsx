import { useState } from "react"
import ProductCard from "../components/ProductCard"
import Navbar from "../components/Navbar"
import { products } from "../data/products"

function Marketplace() {
  const [search, setSearch] =
    useState("")

  const [category, setCategory] =
    useState("All")

  const [condition, setCondition] =
    useState("All")

  const [sort, setSort] =
    useState("Default")

  let filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      const matchesCategory =
        category === "All"
          ? true
          : product.category ===
            category

      const matchesCondition =
        condition === "All"
          ? true
          : product.condition ===
            condition

      return (
        matchesSearch &&
        matchesCategory &&
        matchesCondition
      )
    })

  if (sort === "LowToHigh") {
    filteredProducts = [
      ...filteredProducts,
    ].sort(
      (a, b) =>
        a.price - b.price
    )
  }

  if (sort === "HighToLow") {
    filteredProducts = [
      ...filteredProducts,
    ].sort(
      (a, b) =>
        b.price - a.price
    )
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
        }}
      >
        <h1>Marketplace</h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
          >
            <option>All</option>
            <option>Coins</option>
            <option>Stamps</option>
            <option>Cards</option>
            <option>Comics</option>
          </select>

          <select
            value={condition}
            onChange={(e) =>
              setCondition(
                e.target.value
              )
            }
          >
            <option>All</option>
            <option>New</option>
            <option>Excellent</option>
            <option>Good</option>
          </select>

          <select
            value={sort}
            onChange={(e) =>
              setSort(
                e.target.value
              )
            }
          >
            <option value="Default">
              Sort
            </option>

            <option value="LowToHigh">
              Price Low → High
            </option>

            <option value="HighToLow">
              Price High → Low
            </option>
          </select>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )}
        </div>
      </div>
    </>
  )
}

export default Marketplace
import { useContext, useState } from "react"

import { Link } from "react-router-dom"

import Navbar from "../components/Navbar"

import {
  CollectionContext,
} from "../context/CollectionContext"

function MyCollection() {
  const {
    wishlist,
    owned,
    selling,
    removeFromWishlist,
    removeFromOwned,
    removeFromSelling,
    moveToOwned,
    moveToSelling,
  } = useContext(
    CollectionContext
  )

  const [search, setSearch] =
    useState("")

  const [category, setCategory] =
    useState("All")

  const [sort, setSort] =
    useState("Default")

  const filterItems = (
    items: any[]
  ) => {
    let filtered =
      items.filter((item) => {
        const matchesSearch =
          item.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )

        const matchesCategory =
          category === "All"
            ? true
            : item.category ===
              category

        return (
          matchesSearch &&
          matchesCategory
        )
      })

    if (sort === "LowToHigh") {
      filtered = [
        ...filtered,
      ].sort(
        (a, b) =>
          a.price - b.price
      )
    }

    if (sort === "HighToLow") {
      filtered = [
        ...filtered,
      ].sort(
        (a, b) =>
          b.price - a.price
      )
    }

    return filtered
  }

  const filteredWishlist =
    filterItems(wishlist)

  const filteredOwned =
    filterItems(owned)

  const filteredSelling =
    filterItems(selling)

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
        }}
      >
        <Link to="/">
          ← Back to Marketplace
        </Link>

        <h1>
          My Collection
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom:
              "20px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search Items..."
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
            <option>
              Coins
            </option>
            <option>
              Stamps
            </option>
            <option>
              Cards
            </option>
            <option>
              Comics
            </option>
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

        <h2>
          Wishlist (
          {filteredWishlist.length})
        </h2>

        {filteredWishlist.length ===
          0 && (
          <p>
            No matching wishlist
            items found.
          </p>
        )}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {filteredWishlist.map(
            (item: any) => (
              <div
                key={item.id}
                style={{
                  border:
                    "1px solid #ccc",
                  borderRadius:
                    "10px",
                  padding: "15px",
                  width: "250px",
                }}
              >
                <img
  src={item.image}
  alt={item.title}
  onError={(e) => {
    e.currentTarget.src =
      "https://via.placeholder.com/300x200?text=No+Image"
  }}
  style={{
    width: "100%",
    height: "150px",
    objectFit: "cover",
  }}
/>

                <h3>
                  {item.title}
                </h3>

                <p>
                  Category:{" "}
                  {
                    item.category
                  }
                </p>

                <p>
                  ₹
                  {item.price}
                </p>

                <button
                  onClick={() =>
                    removeFromWishlist(
                      item.id
                    )
                  }
                >
                  Remove
                </button>

                <button
                  onClick={() =>
                    moveToOwned(
                      item
                    )
                  }
                >
                  Owned
                </button>

                <button
                  onClick={() =>
                    moveToSelling(
                      item
                    )
                  }
                >
                  Selling
                </button>
              </div>
            )
          )}
        </div>

        <h2
          style={{
            marginTop:
              "40px",
          }}
        >
          Owned (
          {filteredOwned.length})
        </h2>

        {filteredOwned.length ===
          0 && (
          <p>
            No matching owned
            items found.
          </p>
        )}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {filteredOwned.map(
            (item: any) => (
              <div
                key={item.id}
                style={{
                  border:
                    "1px solid #ccc",
                  borderRadius:
                    "10px",
                  padding: "15px",
                  width: "250px",
                }}
              >
               <img
  src={item.image}
  alt={item.title}
  onError={(e) => {
    e.currentTarget.src =
      "https://via.placeholder.com/300x200?text=No+Image"
  }}
  style={{
    width: "100%",
    height: "150px",
    objectFit: "cover",
  }}
/>
                <h3>
                  {item.title}
                </h3>

                <p>
                  Category:{" "}
                  {
                    item.category
                  }
                </p>

                <p>
                  ₹
                  {item.price}
                </p>

                <button
                  onClick={() =>
                    removeFromOwned(
                      item.id
                    )
                  }
                >
                  Remove
                </button>
              </div>
            )
          )}
        </div>

        <h2
          style={{
            marginTop:
              "40px",
          }}
        >
          Selling (
          {filteredSelling.length})
        </h2>

        {filteredSelling.length ===
          0 && (
          <p>
            No matching selling
            items found.
          </p>
        )}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {filteredSelling.map(
            (item: any) => (
              <div
                key={item.id}
                style={{
                  border:
                    "1px solid #ccc",
                  borderRadius:
                    "10px",
                  padding: "15px",
                  width: "250px",
                }}
              >
               <img
  src={item.image}
  alt={item.title}
  onError={(e) => {
    e.currentTarget.src =
      "https://via.placeholder.com/300x200?text=No+Image"
  }}
  style={{
    width: "100%",
    height: "150px",
    objectFit: "cover",
  }}
/>

                <h3>
                  {item.title}
                </h3>

                <p>
                  Category:{" "}
                  {
                    item.category
                  }
                </p>

                <p>
                  ₹
                  {item.price}
                </p>
                <p>
  Date Added:{" "}
  {item.dateAdded}
</p>
<p>
  Estimated Value: ₹
  {Math.round(
    item.price * 1.15
  )}
</p>

                <button
                  onClick={() =>
                    removeFromSelling(
                      item.id
                    )
                  }
                >
                  Remove
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </>
  )
}

export default MyCollection
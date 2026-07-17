import {
  useContext,
} from "react"

import {
  Link,
} from "react-router-dom"

import Navbar from "../components/Navbar"

import {
  CollectionContext,
} from "../context/CollectionContext"

function MyCollection() {
  const {
    wishlist,
    owned,
    removeFromWishlist,
    removeFromOwned,
  } = useContext(
    CollectionContext
  )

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

        <h2>
          Wishlist (
          {wishlist.length})
        </h2>

        {wishlist.length === 0 && (
          <p>
            No wishlist items
            yet.
          </p>
        )}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {wishlist.map(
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
                  style={{
                    width:
                      "100%",
                    height:
                      "150px",
                    objectFit:
                      "cover",
                  }}
                />

                <h3>
                  {item.title}
                </h3>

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
          {owned.length})
        </h2>

        {owned.length === 0 && (
          <p>
            No collection
            items yet.
          </p>
        )}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {owned.map(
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
                  style={{
                    width:
                      "100%",
                    height:
                      "150px",
                    objectFit:
                      "cover",
                  }}
                />

                <h3>
                  {item.title}
                </h3>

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
      </div>
    </>
  )
}

export default MyCollection
import { Link } from "react-router-dom"
import { useContext } from "react"

import { CollectionContext } from "../context/CollectionContext"

function ProductCard({ product }: any) {
  const {
    addToWishlist,
    addToOwned,
  } = useContext(CollectionContext)

  return (
    <Link
      to={`/product/${product.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "15px",
          width: "280px",
          marginBottom: "20px",
          cursor: "pointer",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/300x200?text=No+Image"
          }}
          style={{
            width: "250px",
            height: "180px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />

        <h3>{product.title}</h3>

        <p>
          <strong>Category:</strong>{" "}
          {product.category}
        </p>

        <p>
          <strong>Condition:</strong>{" "}
          {product.condition}
        </p>

        <p>
          <strong>Price:</strong> ₹
          {product.price}
        </p>

        <button
          onClick={(e) => {
            e.preventDefault()
            addToWishlist(product)
          }}
        >
          Wishlist
        </button>

        <button
          style={{
            marginLeft: "10px",
          }}
          onClick={(e) => {
            e.preventDefault()
            addToOwned(product)
          }}
        >
          Collection
        </button>
      </div>
    </Link>
  )
}

export default ProductCard
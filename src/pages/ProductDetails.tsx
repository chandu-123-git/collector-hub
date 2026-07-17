import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"

import { products } from "../data/products"

function ProductDetails() {
  const { id } = useParams()

  const product = products.find(
    item =>
      item.id === Number(id)
  )

  if (!product) {
    return (
      <div
        style={{
          padding: "20px",
        }}
      >
        <h2>
          ❌ Product Not Found
        </h2>

        <Link to="/">
          Back to Marketplace
        </Link>
      </div>
    )
  }

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <Link to="/">
        ← Back to Marketplace
      </Link>

      <h1>
        {product.title}
      </h1>

      <img
        src={product.image}
        alt={product.title}
        onError={(e) => {
          e.currentTarget.src =
            "https://via.placeholder.com/300x200?text=No+Image"
        }}
        style={{
          width: "400px",
          height: "250px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3>
        Category:{" "}
        {product.category}
      </h3>

      <h3>
        Condition:{" "}
        {product.condition}
      </h3>

      <h3>
        Price: ₹
        {product.price}
      </h3>

      <h3>
        Seller:{" "}
        {product.seller}
      </h3>

      <h3>
        Location:{" "}
        {product.location}
      </h3>
    </div>
  )
}

export default ProductDetails
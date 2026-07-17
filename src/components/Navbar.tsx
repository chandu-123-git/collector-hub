import { Link } from "react-router-dom"
import { useContext } from "react"

import { CollectionContext } from "../context/CollectionContext"

function Navbar() {
  const { wishlist, owned } =
    useContext(CollectionContext)

  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
        padding: "15px 20px",
        borderBottom:
          "1px solid #ddd",
        marginBottom: "20px",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
          color: "black",
        }}
      >
        Collector Hub
      </Link>

      <Link
        to="/collection"
        style={{
          textDecoration: "none",
          color: "black",
        }}
      >
        Wishlist (
        {wishlist.length}) |
        Collection (
        {owned.length})
      </Link>
    </div>
  )
}

export default Navbar
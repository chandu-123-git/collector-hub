import {
  createContext,
  useState,
  useEffect,
} from "react"

export const CollectionContext =
  createContext<any>(null)

export function CollectionProvider({
  children,
}: any) {
  const [wishlist, setWishlist] =
    useState<any[]>([])

  const [owned, setOwned] =
    useState<any[]>([])

  const [selling, setSelling] =
    useState<any[]>([])

  useEffect(() => {
    const savedWishlist =
      localStorage.getItem(
        "wishlist"
      )

    const savedOwned =
      localStorage.getItem(
        "owned"
      )

    const savedSelling =
      localStorage.getItem(
        "selling"
      )

    if (savedWishlist) {
      setWishlist(
        JSON.parse(
          savedWishlist
        )
      )
    }

    if (savedOwned) {
      setOwned(
        JSON.parse(savedOwned)
      )
    }

    if (savedSelling) {
      setSelling(
        JSON.parse(savedSelling)
      )
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    )

    localStorage.setItem(
      "owned",
      JSON.stringify(owned)
    )

    localStorage.setItem(
      "selling",
      JSON.stringify(selling)
    )
  }, [
    wishlist,
    owned,
    selling,
  ])

  const addToWishlist = (
    item: any
  ) => {
    const exists =
      wishlist.find(
        (product) =>
          product.id === item.id
      )

    if (exists) {
      alert(
        "Already in Wishlist"
      )
      return
    }

    setWishlist([
      ...wishlist,
      {
        ...item,
        dateAdded:
          new Date().toLocaleDateString(),
      },
    ])
  }

  const addToOwned = (
    item: any
  ) => {
    const exists = owned.find(
      (product) =>
        product.id === item.id
    )

    if (exists) {
      alert(
        "Already in Collection"
      )
      return
    }

    setOwned([
      ...owned,
      {
        ...item,
        dateAdded:
          new Date().toLocaleDateString(),
      },
    ])
  }

  const moveToOwned = (
    item: any
  ) => {
    const exists = owned.find(
      (product) =>
        product.id === item.id
    )

    if (exists) {
      alert(
        "Already in Owned"
      )
      return
    }

    setOwned([
      ...owned,
      item,
    ])

    setWishlist(
      wishlist.filter(
        (product) =>
          product.id !== item.id
      )
    )

    setSelling(
      selling.filter(
        (product) =>
          product.id !== item.id
      )
    )
  }

  const moveToSelling = (
    item: any
  ) => {
    const exists =
      selling.find(
        (product) =>
          product.id === item.id
      )

    if (exists) {
      alert(
        "Already in Selling"
      )
      return
    }

    setSelling([
      ...selling,
      item,
    ])

    setWishlist(
      wishlist.filter(
        (product) =>
          product.id !== item.id
      )
    )

    setOwned(
      owned.filter(
        (product) =>
          product.id !== item.id
      )
    )
  }

  const removeFromWishlist = (
    id: number
  ) => {
    setWishlist(
      wishlist.filter(
        (item) =>
          item.id !== id
      )
    )
  }

  const removeFromOwned = (
    id: number
  ) => {
    setOwned(
      owned.filter(
        (item) =>
          item.id !== id
      )
    )
  }

  const removeFromSelling = (
    id: number
  ) => {
    setSelling(
      selling.filter(
        (item) =>
          item.id !== id
      )
    )
  }

  return (
    <CollectionContext.Provider
      value={{
        wishlist,
        owned,
        selling,
        addToWishlist,
        addToOwned,
        moveToOwned,
        moveToSelling,
        removeFromWishlist,
        removeFromOwned,
        removeFromSelling,
      }}
    >
      {children}
    </CollectionContext.Provider>
  )
}
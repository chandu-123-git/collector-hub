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

  useEffect(() => {
    const savedWishlist =
      localStorage.getItem(
        "wishlist"
      )

    const savedOwned =
      localStorage.getItem(
        "owned"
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
  }, [wishlist, owned])

  const addToWishlist = (
    item: any
  ) => {
    const exists =
      wishlist.find(
        product =>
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
      item,
    ])
  }

  const addToOwned = (
    item: any
  ) => {
    const exists = owned.find(
      product =>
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
      item,
    ])
  }

  const removeFromWishlist = (
    id: number
  ) => {
    setWishlist(
      wishlist.filter(
        item => item.id !== id
      )
    )
  }

  const removeFromOwned = (
    id: number
  ) => {
    setOwned(
      owned.filter(
        item => item.id !== id
      )
    )
  }

  return (
    <CollectionContext.Provider
      value={{
        wishlist,
        owned,
        addToWishlist,
        addToOwned,
        removeFromWishlist,
        removeFromOwned,
      }}
    >
      {children}
    </CollectionContext.Provider>
  )
}
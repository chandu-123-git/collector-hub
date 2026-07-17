import type { Product } from "../types/product"

export const products: Product[] = [
  {
    id: 1,
    title: "Rare Coin",
    image: "https://picsum.photos/300?1",
    category: "Coins",
    condition: "Excellent",
    price: 1200,
    seller: "John",
    location: "Hyderabad"
  },

  {
    id: 2,
    title: "Vintage Stamp",
    image: "https://picsum.photos/300?2",
    category: "Stamps",
    condition: "Good",
    price: 800,
    seller: "Sarah",
    location: "Bangalore"
  },

  {
    id: 3,
    title: "Pokemon Card",
    image: "https://picsum.photos/300?3",
    category: "Cards",
    condition: "New",
    price: 2500,
    seller: "Mike",
    location: "Chennai"
  },

  {
    id: 4,
    title: "Marvel Comic",
    image: "https://picsum.photos/300?4",
    category: "Comics",
    condition: "Excellent",
    price: 1500,
    seller: "David",
    location: "Mumbai"
  }
]
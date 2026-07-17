import { useState } from "react"

import Navbar from "../components/Navbar"
import PostCard from "../components/PostCard"

import { communityPosts } from "../data/communityPosts"

function CommunityFeed() {
  const [posts, setPosts] =
    useState(communityPosts)

  const [search, setSearch] =
    useState("")

  const [category, setCategory] =
    useState("All")

  const [loading] =
    useState(false)

  const likePost = (
    id: number
  ) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              likes:
                post.likes + 1,
            }
          : post
      )
    )
  }

  const savePost = () => {
    alert("Post Saved!")
  }

  const filteredPosts =
    posts.filter((post) => {
      const matchesSearch =
        post.caption
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      const matchesCategory =
        category === "All"
          ? true
          : post.category ===
            category

      return (
        matchesSearch &&
        matchesCategory
      )
    })

  if (loading) {
    return (
      <h2>
        Loading Posts...
      </h2>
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
        <h1>
          Community Feed
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom:
              "20px",
            flexWrap:
              "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search Posts..."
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
            <option>
              All
            </option>

            <option>
              Coins
            </option>

            <option>
              Stamps
            </option>

            <option>
              Comics
            </option>
          </select>
        </div>

        {filteredPosts.length ===
          0 && (
          <h3>
            No posts found.
          </h3>
        )}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap:
              "wrap",
          }}
        >
          {filteredPosts.map(
            (post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={
                  likePost
                }
                onSave={
                  savePost
                }
              />
            )
          )}
        </div>
      </div>
    </>
  )
}

export default CommunityFeed
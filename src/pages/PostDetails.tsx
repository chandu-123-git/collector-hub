import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"

import { communityPosts } from "../data/communityPosts"
import Navbar from "../components/Navbar"

function PostDetails() {
  const { id } = useParams()

  const post = communityPosts.find(
    item =>
      item.id === Number(id)
  )

  if (!post) {
    return (
      <>
        <Navbar />

        <div
          style={{
            padding: "20px",
          }}
        >
          <h2>
            Post Not Found
          </h2>
        </div>
      </>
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
        <Link to="/community">
          ← Back to Feed
        </Link>

        <h1>
          {post.user}
        </h1>

        <img
          src={post.image}
          alt={post.caption}
          style={{
            width: "500px",
            maxWidth: "100%",
            borderRadius:
              "10px",
          }}
        />

        <h3>
          {post.caption}
        </h3>

        <p>
          ❤️ {post.likes} Likes
        </p>

        <p>
          💬 {post.comments} Comments
        </p>

        <p>
          Category:
          {" "}
          {post.category}
        </p>
      </div>
    </>
  )
}

export default PostDetails
import { Link } from "react-router-dom"

function PostCard({
  post,
  onLike,
  onSave,
}: any) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        width: "320px",
      }}
    >
      <Link
        to={`/post/${post.id}`}
        style={{
          textDecoration: "none",
          color: "black",
        }}
      >
        <h3>{post.user}</h3>

        <img
          src={post.image}
          alt={post.caption}
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/300x200?text=No+Image"
          }}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />

        <p>{post.caption}</p>
      </Link>

      <p>
        ❤️ {post.likes} Likes
      </p>

      <p>
        💬 {post.comments} Comments
      </p>

      <button
        onClick={() =>
          onLike(post.id)
        }
      >
        Like
      </button>

      <button
        style={{
          marginLeft: "10px",
        }}
        onClick={() =>
          onSave(post.id)
        }
      >
        Save
      </button>
    </div>
  )
}

export default PostCard
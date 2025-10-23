// src/components/PostList.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import PostCard from "./PostCard";

export default function PostList() {
  const { posts, deletePost } = usePosts();
  const [filter, setFilter] = useState("");

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">
          Danh sách bài viết ({filteredPosts.length})
        </h2>
        <Link
          to="/create"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          ✏️ Viết bài mới
        </Link>
      </div>

      <input
        type="text"
        placeholder="🔍 Tìm theo tiêu đề..."
        className="border p-2 mb-4 w-full rounded-md"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {filteredPosts.length === 0 ? (
        <p className="text-gray-500 text-center">Không có bài viết nào phù hợp.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))}
        </div>
      )}
    </div>
  );
}

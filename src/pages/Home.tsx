import { useState } from "react";
import { Link } from "react-router-dom";
import { initialPosts } from "../data";
import type { Post } from "../types/Post";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [filter, setFilter] = useState("");

  const handleDelete = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">
          Danh sách bài viết ({filtered.length})
        </h2>
        <Link
          to="/create"
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Viết bài mới
        </Link>
      </div>

      <input
        type="text"
        placeholder="Tìm theo tiêu đề..."
        className="border p-2 mb-4 w-full"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <PostCard key={p.id} post={p} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

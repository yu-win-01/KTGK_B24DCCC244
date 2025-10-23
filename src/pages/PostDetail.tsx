// src/pages/PostDetail.tsx
import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

export default function PostDetail() {
  const { id } = useParams();
  const postId = Number(id);
  const { getPost, deletePost } = usePosts();
  const navigate = useNavigate();

  const post = getPost(postId);
  if (!post) return <div>Bài viết không tìm thấy.</div>;

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      deletePost(postId);
      alert("Đã xóa bài viết.");
      navigate("/");
    }
  };

  return (
    <div className="max-w-3xl">
      <img src={post.thumbnail} alt={post.title} className="w-full h-64 object-cover rounded" />
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      <p className="text-gray-500 mt-1">{post.author} — {post.date} • {post.category}</p>
      <div className="mt-4 whitespace-pre-line">{post.content}</div>

      <div className="mt-6 flex gap-3">
        <button onClick={() => navigate(-1)} className="px-4 py-2 border rounded">Quay lại</button>
        <Link to={`/posts/edit/${post.id}`} className="px-4 py-2 bg-yellow-400 rounded">Chỉnh sửa</Link>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-500 text-white rounded">Xóa bài viết</button>
      </div>
    </div>
  );
}

// src/pages/CreatePost.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { usePosts } from "../context/PostsContext";

export default function CreatePost() {
  const { createPost } = usePosts();
  const navigate = useNavigate();

  const handleSubmit = (data: {
    title: string;
    author: string;
    thumbnail: string;
    content: string;
    category: string;
  }) => {
    const newPost = createPost(data);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Tạo bài viết mới</h2>
      <PostForm
        onCancel={() => navigate("/")}
        onSubmit={handleSubmit}
        submitLabel="Đăng bài"
      />
    </div>
  );
}

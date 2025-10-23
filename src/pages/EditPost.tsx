// src/pages/EditPost.tsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { usePosts } from "../context/PostsContext";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPost, updatePost } = usePosts();

  const postId = Number(id);
  const post = getPost(postId);

  if (!post) {
    return <div>Bài viết không tồn tại.</div>;
  }

  const handleSubmit = (data: {
    title: string;
    author: string;
    thumbnail: string;
    content: string;
    category: string;
  }) => {
    updatePost(postId, { ...data });
    alert("Cập nhật thành công!");
    navigate(`/posts/${postId}`);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Chỉnh sửa bài viết</h2>
      <PostForm
        initial={post}
        onCancel={() => navigate(`/posts/${postId}`)}
        onSubmit={handleSubmit}
        submitLabel="Cập nhật"
      />
    </div>
  );
}

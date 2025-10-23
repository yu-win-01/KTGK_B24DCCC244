import type { Post } from "../types/Post";
import { Link } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-md">
      <img src={post.thumbnail} alt={post.title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
        <p className="text-sm text-gray-500 mb-1">
          {post.author} - {post.date}
        </p>
        <p className="text-gray-700 mb-3">
          {post.content.slice(0, 100)}...
        </p>
        <div className="flex justify-between">
          <Link to={`/posts/${post.id}`} className="text-blue-600">Đọc thêm</Link>
          <button
            onClick={() => {
              if (confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id);
            }}
            className="text-red-500"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}

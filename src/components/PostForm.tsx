// src/components/PostForm.tsx
import React, { useState, useEffect } from "react";
import type { Post } from "../types/Post";

type Props = {
  initial?: Partial<Post>;
  onCancel: () => void;
  onSubmit: (data: {
    title: string;
    author: string;
    thumbnail: string;
    content: string;
    category: string;
  }) => void;
  submitLabel?: string;
};

export default function PostForm({
  initial,
  onCancel,
  onSubmit,
  submitLabel = "Đăng bài",
}: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "");
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Công nghệ");

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // update when initial changes (useful for edit)
    setTitle(initial?.title ?? "");
    setAuthor(initial?.author ?? "");
    setThumbnail(initial?.thumbnail ?? "");
    setContent(initial?.content ?? "");
    setCategory(initial?.category ?? "Công nghệ");
  }, [initial]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title || title.trim().length < 10) e.title = "Tiêu đề tối thiểu 10 ký tự";
    if (!author || author.trim().length < 3) e.author = "Tác giả tối thiểu 3 ký tự";
    if (!content || content.trim().length < 50) e.content = "Nội dung tối thiểu 50 ký tự";
    return e;
  };

  const handleSubmit = (ev?: React.FormEvent) => {
    ev?.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    onSubmit({ title: title.trim(), author: author.trim(), thumbnail: thumbnail.trim(), content: content.trim(), category });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
      <div>
        <label className="block font-medium">Tiêu đề</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2"
          placeholder="Nhập tiêu đề..."
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
      </div>

      <div>
        <label className="block font-medium">Tác giả</label>
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full border p-2"
          placeholder="Tên tác giả..."
        />
        {errors.author && <p className="text-red-500 text-sm">{errors.author}</p>}
      </div>

      <div>
        <label className="block font-medium">URL ảnh thumbnail</label>
        <input
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
          className="w-full border p-2"
          placeholder="https://..."
        />
        {thumbnail && (
          <div className="mt-2">
            <img src={thumbnail} alt="thumb" className="w-48 h-28 object-cover border" />
          </div>
        )}
      </div>

      <div>
        <label className="block font-medium">Thể loại</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2">
          <option> Công nghệ </option>
          <option> Du lịch </option>
          <option> Ẩm thực </option>
          <option> Đời sống </option>
          <option> Khác </option>
        </select>
      </div>

      <div>
        <label className="block font-medium">Nội dung</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={12}
          className="w-full border p-2"
          placeholder="Viết nội dung..."
        />
        {errors.content && <p className="text-red-500 text-sm">{errors.content}</p>}
      </div>

      <div className="flex gap-3">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">
          Hủy
        </button>
      </div>
    </form>
  );
}

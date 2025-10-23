import type { Post } from "./types/Post";

export const initialPosts: Post[] = [
  {
    id: 1,
    title: "Khám phá công nghệ AI hiện đại",
    author: "Nguyễn An",
    thumbnail: "https://picsum.photos/400/200?1",
    content: "AI đang thay đổi thế giới theo cách không ngờ tới...",
    category: "Công nghệ",
    date: "2025-10-01",
  },
  {
    id: 2,
    title: "Ẩm thực đường phố Hà Nội",
    author: "Lê Mai",
    thumbnail: "https://picsum.photos/400/200?2",
    content: "Ẩm thực đường phố luôn hấp dẫn du khách trong và ngoài nước...",
    category: "Ẩm thực",
    date: "2025-10-05",
  },
  // ... thêm 3–4 bài viết khác
];

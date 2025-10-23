// src/context/PostsContext.tsx
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Post } from "../types/Post";
import { initialPosts } from "../data";

interface PostsContextType {
  posts: Post[];
  createPost: (p: Omit<Post, "id" | "date">) => Post;
  updatePost: (id: number, p: Partial<Post>) => Post | undefined;
  deletePost: (id: number) => void;
  getPost: (id: number) => Post | undefined;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
};

export const PostsProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const createPost = (p: Omit<Post, "id" | "date">) => {
    const id = posts.length ? Math.max(...posts.map((x) => x.id)) + 1 : 1;
    const date = new Date().toISOString().slice(0, 10);
    const newPost: Post = { id, date, ...p };
    setPosts((s) => [newPost, ...s]);
    return newPost;
  };

  const updatePost = (id: number, p: Partial<Post>) => {
    let updated: Post | undefined;
    setPosts((s) =>
      s.map((post) => {
        if (post.id === id) {
          updated = { ...post, ...p };
          return updated!;
        }
        return post;
      })
    );
    return updated;
  };

  const deletePost = (id: number) => {
    setPosts((s) => s.filter((p) => p.id !== id));
  };

  const getPost = (id: number) => posts.find((p) => p.id === id);

  return (
    <PostsContext.Provider
      value={{ posts, createPost, updatePost, deletePost, getPost }}
    >
      {children}
    </PostsContext.Provider>
  );
};

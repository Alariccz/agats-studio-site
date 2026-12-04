import React from "react";
import { listPosts } from "@/lib/posts-repository";
import { PostsTableClient } from "@/components/admin/PostsTableClient";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const posts = await listPosts();
  return <PostsTableClient initialPosts={posts} />;
}

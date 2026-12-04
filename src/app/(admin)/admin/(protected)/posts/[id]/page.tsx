import React from "react";
import { notFound } from "next/navigation";
import { getPostById } from "@/lib/posts-repository";
import { PostEditorForm } from "@/components/admin/PostEditorForm";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();

  return <PostEditorForm initialPost={post} />;
}

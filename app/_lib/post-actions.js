"use server";

import { nanoid } from "nanoid";
import { createPost, updatePost, updatePostBlocks, deletePost } from "@/lib/posts";
import { requireAdmin } from "@/lib/require-admin";

// Every action in this file is admin-only. Server Actions can be called
// directly from any route, so the middleware alone doesn't protect them -
// each one checks the session itself.
//
// Actions return { success, error? } rather than redirecting, so the client
// always knows whether to show a success or an error message.

export async function createPostAction(formData) {
  await requireAdmin();

  const title = formData.get("title")?.trim();
  if (!title) {
    return { success: false, error: "Title is required." };
  }

  const slug = `${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}-${nanoid(6)}`;

  try {
    const post = await createPost({ title, slug });
    return { success: true, postId: post.id };
  } catch (error) {
    return { success: false, error: "Something went wrong creating the post." };
  }
}

export async function updatePostAction(postId, formData) {
  await requireAdmin();

  const title = formData.get('title')?.trim();
  const published = formData.get('published') === 'on';
  const excerpt = formData.get('excerpt')?.trim() || null;

  if (!title) {
    return { success: false, error: "Title is required." };
  }

  try {
    await updatePost(postId, { title, published, excerpt });
    return { success: true };
  } catch (error) {
    return { success: false, error: "Something went wrong saving the post." };
  }
}

// Called immediately when a new cover image is uploaded - not tied to the
// title/published form submit, same as how block images upload on select.
export async function updateCoverImageAction(postId, { url, publicId, resourceType }) {
  await requireAdmin();

  return updatePost(postId, {
    coverImage: url,
    coverImagePublicId: publicId,
    coverImageResourceType: resourceType,
  });
}

export async function deletePostAction(postId) {
  await requireAdmin();

  try {
    await deletePost(postId);
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete post.' };
  }
}

export async function saveBlocksAction(postId, blocks) {
  await requireAdmin();

  return updatePostBlocks(postId, blocks);
}

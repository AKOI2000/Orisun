"use server";

import { toggleLike, getLikeCount } from "@/lib/likes";
import { createComment, approveComment, deleteComment } from "@/lib/comments";
import { prisma } from "@/lib/prisma";
import { getOrCreateFingerprint } from "@/app/_lib/fingerprint";
import { requireAdmin } from "@/lib/require-admin";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_CONTENT_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// --- Public actions ---

export async function toggleLikeAction(postId) {
  const fingerprint = await getOrCreateFingerprint();
  const liked = await toggleLike(postId, fingerprint);
  const count = await getLikeCount(postId);
  return { liked, count };
}

export async function submitCommentAction(postId, { name, email, content } = {}) {
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanContent = typeof content === "string" ? content.trim() : "";

  if (!cleanName || !cleanEmail || !cleanContent) {
    throw new Error("All fields are required.");
  }
  if (
    cleanName.length > MAX_NAME_LENGTH ||
    cleanEmail.length > MAX_EMAIL_LENGTH ||
    cleanContent.length > MAX_CONTENT_LENGTH ||
    !EMAIL_PATTERN.test(cleanEmail)
  ) {
    throw new Error("Invalid comment.");
  }

  // Only accept comments on posts that actually exist and are public.
  const post = typeof postId === "string"
    ? await prisma.post.findUnique({ where: { id: postId }, select: { published: true } })
    : null;
  if (!post?.published) {
    throw new Error("Post not found.");
  }

  // Starts unapproved - won't show publicly until approved from admin.
  await createComment(postId, {
    name: cleanName,
    email: cleanEmail,
    content: cleanContent,
  });
  return { ok: true };
}

// --- Admin-only actions: each checks the session itself ---

export async function approveCommentAction(commentId) {
  await requireAdmin();

  try {
    await approveComment(commentId);
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to approve comment.' };
  }
}

export async function deleteCommentAction(commentId) {
  await requireAdmin();

  try {
    await deleteComment(commentId);
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete comment.' };
  }
}

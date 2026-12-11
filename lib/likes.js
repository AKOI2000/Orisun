import { prisma } from './prisma';

// Total like count for a post.
export async function getLikeCount(postId) {
  return prisma.like.count({ where: { postId } });
}

// Whether a given visitor (identified by their cookie fingerprint)
// has already liked this post.
export async function hasLiked(postId, fingerprint) {
  const like = await prisma.like.findUnique({
    where: { postId_fingerprint: { postId, fingerprint } },
  });
  return Boolean(like);
}

// Toggles a like on/off for a visitor. Returns the new liked state.
// Two quick toggles can race (both see "not liked", both try to create), so
// the unique-constraint error and the already-deleted case are both treated
// as the state the visitor wanted, rather than as failures.
export async function toggleLike(postId, fingerprint) {
  const where = { postId_fingerprint: { postId, fingerprint } };
  const existing = await prisma.like.findUnique({ where });

  if (existing) {
    await prisma.like.deleteMany({ where: { postId, fingerprint } });
    return false;
  }

  try {
    await prisma.like.create({ data: { postId, fingerprint } });
  } catch (error) {
    // P2002 = unique constraint: a concurrent request already liked it.
    if (error?.code !== 'P2002') throw error;
  }
  return true;
}

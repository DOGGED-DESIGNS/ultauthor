import { prisma } from "@/lib/prisma";

/**
 * API route to delete a category safely.
 *
 * Rules enforced by this endpoint:
 *
 * 1. The last category in the system cannot be deleted.
 * 2. If posts are using the category, they must first be moved
 *    to another category before deletion.
 * 3. Posts cannot be moved into the same category being deleted.
 * 4. All operations run inside a database transaction to ensure
 *    atomic consistency (either everything succeeds or nothing changes).
 */

export async function POST(req: Request) {
  /**
   * Extract data from request body
   *
   * categoryId:
   *   The category the admin wants to delete.
   *
   * moveToCategoryId:
   *   Optional category where existing posts should be moved.
   *   Required if posts currently use the category being deleted.
   */
  const { categoryId, moveToCategoryId } = await req.json();

  /**
   * STEP 1 — Prevent deleting the last category
   *
   * Why?
   * Posts are required to have a category.
   * If the last category is deleted, the system would have
   * no valid category left for posts.
   */
  const categoryCount = await prisma.category.count();

  if (categoryCount <= 1) {
    return Response.json(
      {
        error:
          "Cannot delete the last category. Create another category first.",
      },
      { status: 400 },
    );
  }

  /**
   * STEP 2 — Count how many posts currently use this category
   *
   * This tells us whether we need to reassign posts
   * before deleting the category.
   */
  const postCount = await prisma.post.count({
    where: { categoryId },
  });

  /**
   * STEP 3 — Require a destination category if posts exist
   *
   * If posts are linked to the category being deleted,
   * the admin must choose another category to move them to.
   *
   * This guarantees that posts always remain categorized.
   */
  if (postCount > 0 && !moveToCategoryId) {
    return Response.json(
      { error: "Posts must be moved to another category before deleting." },
      { status: 400 },
    );
  }

  /**
   * STEP 4 — Prevent invalid move operation
   *
   * A category cannot move posts into itself.
   * This would create a logical error.
   */
  if (moveToCategoryId === categoryId) {
    return Response.json(
      { error: "Cannot move posts to the same category." },
      { status: 400 },
    );
  }

  /**
   * STEP 5 — Execute database operations inside a transaction
   *
   * Transactions guarantee atomicity:
   *
   * Either:
   *   - posts are moved
   *   - category is deleted
   *
   * OR:
   *   nothing happens if any step fails.
   */
  await prisma.$transaction(async (tx) => {
    /**
     * STEP 5A — Move posts to the new category
     *
     * Only needed if posts currently belong to the category
     * being deleted.
     */
    if (postCount > 0) {
      await tx.post.updateMany({
        where: { categoryId },
        data: { categoryId: moveToCategoryId },
      });
    }

    /**
     * STEP 5B — Delete the category
     *
     * By this point, any dependent posts have already
     * been reassigned.
     */
    await tx.category.delete({
      where: { id: categoryId },
    });
  });

  /**
   * STEP 6 — Return success response
   */
  return Response.json({ success: true });
}

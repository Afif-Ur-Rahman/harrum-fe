import {
  COLLECTION_LABELS,
  filterCollectionPosts,
  getAvailableCategories,
} from "@/data/collection-posts";
import type { CollectionPostsParams, CollectionSeason, ResponseForCollectionPosts } from "@/types";

// import { serverAction } from "../server-action";

const MOCK_DELAY_MS = 3000;

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

/**
 * Returns the posts of ONE collection (and the categories available inside it).
 *
 * Mock implementation: waits 3 seconds, then reads from the dummy data.
 * To connect the backend, delete the mock block and use:
 *
 *   const query = new URLSearchParams();
 *   if (params?.category) query.set("category", params.category);
 *
 *   const response = await serverAction({
 *     url: `/collections/${collection}/posts${query.size ? `?${query}` : ""}`,
 *     method: "GET",
 *   });
 *
 *   return response as ResponseForCollectionPosts;
 */
export const getPostsByCollection = async (
  collection: string,
  params?: CollectionPostsParams,
): Promise<ResponseForCollectionPosts | null> => {
  try {
    // ── Mock (remove when the backend is ready) ──────────────────────
    await wait(MOCK_DELAY_MS);

    if (!(collection in COLLECTION_LABELS)) {
      return { state: false, error: "Collection not found" };
    }

    const slug = collection as CollectionSeason;

    return {
      state: true,
      data: {
        message: "Collection posts fetched successfully",
        data: {
          collection: { slug, label: COLLECTION_LABELS[slug] },
          categories: getAvailableCategories(slug),
          posts: filterCollectionPosts({ collection: slug, category: params?.category }),
        },
      },
    };
    // ─────────────────────────────────────────────────────────────────
  } catch (error) {
    console.error("Failed to get collection posts:", (error as Error).message);
    return null;
  }
};

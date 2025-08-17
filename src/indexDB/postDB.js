import { getDB } from "./connection";

// Save multiple posts
export async function savePosts(posts) {
  const db = await getDB();
  const tx = db.transaction("posts", "readwrite");
  posts.forEach((post) => tx.store.put(post));
  await tx.done;
}

// Get all posts
export async function getAllPosts() {
  const db = await getDB();
  return await db.getAll("posts");
}

// Clear posts
export async function clearPosts() {
  const db = await getDB();
  await db.clear("posts");
}

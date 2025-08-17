import { openDB } from "idb";

export async function getDB() {
  return openDB("PostsDB", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("posts")) {
        db.createObjectStore("posts", { keyPath: "id" });
      }
    },
  });
}

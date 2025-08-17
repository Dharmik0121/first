"use client";

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../lib/axios";
import { encryptText, decryptText } from "../lib/crypto";
import { getAllPosts, savePosts } from "@/indexDB/postDB";

// Fetch posts
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  // 1. Check cache
  const cached = await getAllPosts();
  if (cached.length > 0) {
    console.log("Fetching from IndexedDB");
    return cached.map((item) => ({
      ...item,
      title: decryptText(item.title),
      body: decryptText(item.body),
    }));
  }

  // 2. Fetch from API
  console.log("Fetching from API");
  const res = await axiosInstance.get("/posts");
  const encrypted = res.data.map((post) => ({
    ...post,
    title: encryptText(post.title),
    body: encryptText(post.body),
  }));

  await savePosts(encrypted);

  return res.data; // return decrypted data for UI
});

const postsSlice = createSlice({
  name: "posts",
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default postsSlice.reducer;

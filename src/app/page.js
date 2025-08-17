"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DataTable from "react-data-table-component";
import { fetchPosts } from "@/store/postSlice";
import { clearPosts } from "@/indexDB/postDB";

export default function Home() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleRefresh = async () => {
    await clearPosts(); // clear IndexedDB
    dispatch(fetchPosts()); // fetch fresh API data
  };

  const columns = [
    { name: "ID", selector: (row) => row.id, sortable: true },
    { name: "Title", selector: (row) => row.title, sortable: true },
    { name: "Body", selector: (row) => row.body },
  ];

  return (
    <div className="p-10">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Posts Table</h1>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <DataTable
          columns={columns}
          data={list}
          pagination
          highlightOnHover
          striped
        />
      )}
    </div>
  );
}

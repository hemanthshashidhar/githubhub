"use client";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import RepoCard from "@/components/RepoCard";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import { Search, Loader2, AlertCircle } from "lucide-react";

const COMMUNITY_LABELS = {
  cybersecurity: "Cybersecurity",
  webdev: "Web Development",
  ai_ml: "AI / Machine Learning",
  devops: "DevOps & Cloud",
  mobile: "Mobile Development",
  blockchain: "Blockchain & Web3",
  gamedev: "Game Development",
  opensource: "Open Source",
};

export default function SearchPage() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const community = searchParams.get("community") || "";

  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ language: "", sort: "stars" });

  const fetchRepos = useCallback(async () => {
    if (!q && !community) return;

    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (community) params.set("community", community);
      if (filters.language) params.set("language", filters.language);
      params.set("sort", filters.sort);
      params.set("page", page);

      const res = await fetch(`/api/search?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to fetch");

      if (page === 1) {
        setRepos(data.items);
      } else {
        setRepos((prev) => [...prev, ...data.items]);
      }
      setTotalCount(data.total_count);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [q, community, filters, page]);

  // Reset page when query/filters change
  useEffect(() => {
    setPage(1);
    setRepos([]);
  }, [q, community, filters]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  const title = community
    ? COMMUNITY_LABELS[community] || community
    : q
    ? `Results for "${q}"`
    : "Explore Repos";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Search bar */}
      <div className="max-w-2xl mb-8">
        <SearchBar defaultValue={q} autoFocus />
      </div>

      {/* Title */}
      <div className="mb-6">
        <h1 className="text-white text-2xl font-bold">{title}</h1>
        {totalCount > 0 && (
          <p className="text-gray-500 text-sm mt-1">
            {totalCount.toLocaleString()} repositories found
          </p>
        )}
      </div>

      {/* Filters */}
      {(q || community) && (
        <div className="mb-8">
          <FilterBar filters={filters} onChange={(f) => setFilters(f)} />
        </div>
      )}

      {/* Empty state */}
      {!q && !community && (
        <div className="flex flex-col items-center justify-center py-24 text-gray-600">
          <Search className="w-12 h-12 mb-4 opacity-30" />
          <p className="text-lg">Search for repositories above</p>
          <p className="text-sm mt-1">Try "cybersecurity", "react hooks", "rust cli"</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 mb-6">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Results grid */}
      {repos.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>

          {/* Load more */}
          {repos.length < totalCount && (
            <div className="text-center">
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={loading}
                className="bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-300 px-8 py-3 rounded-xl transition disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Loading...
                  </span>
                ) : (
                  "Load More"
                )}
              </button>
            </div>
          )}
        </>
      )}

      {/* Loading state first page */}
      {loading && repos.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 h-48 animate-pulse"
            />
          ))}
        </div>
      )}
    </div>
  );
}

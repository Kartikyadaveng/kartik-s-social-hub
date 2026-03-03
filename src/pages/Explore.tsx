import React, { useEffect, useState } from "react";
import { apiClient } from "@/api/client";
import type { Post } from "@/types";
import PostCard from "@/components/PostCard";
import { Search, Loader2 } from "lucide-react";

const Explore: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    apiClient<Post[]>("/posts/explore")
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const results = await apiClient<Post[]>(`/posts/search?q=${encodeURIComponent(query)}`);
      setPosts(results);
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = (updated: Post) => {
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
  };

  return (
    <div className="py-8">
      <h1 className="font-display text-3xl font-bold gradient-text mb-6">Explore</h1>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search posts, people..."
          className="w-full rounded-xl bg-muted py-3 pl-12 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : posts.length === 0 ? (
        <p className="text-center text-muted-foreground py-10">No posts found</p>
      ) : (
        <div className="grid grid-cols-3 gap-1 mb-8">
          {posts.map((post) => (
            <div key={post._id} className="relative aspect-square bg-muted rounded overflow-hidden group cursor-pointer">
              {post.media[0] ? (
                <img src={post.media[0].url} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground text-xs p-2">
                  {post.caption.slice(0, 40)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;

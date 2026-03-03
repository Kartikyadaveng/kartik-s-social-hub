import React, { useEffect, useState } from "react";
import { apiClient } from "@/api/client";
import type { Post } from "@/types";
import PostCard from "@/components/PostCard";
import StoryBar from "@/components/StoryBar";
import { Loader2 } from "lucide-react";

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient<Post[]>("/posts/feed")
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = (updated: Post) => {
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
  };

  return (
    <div className="py-4">
      <StoryBar />

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : posts.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <p className="font-display text-2xl font-bold gradient-text mb-2">
            Welcome to Kartik Zone
          </p>
          <p className="text-muted-foreground text-sm max-w-sm">
            Follow people to see their posts here, or create your first post!
          </p>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard key={post._id} post={post} onUpdate={handleUpdate} />
        ))
      )}
    </div>
  );
};

export default Feed;

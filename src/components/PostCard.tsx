import React, { useState } from "react";
import type { Post } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import { apiClient } from "@/api/client";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Play } from "lucide-react";

interface PostCardProps {
  post: Post;
  onUpdate?: (post: Post) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onUpdate }) => {
  const { user } = useAuth();
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);

  const isLiked = user ? post.likes.includes(user._id) : false;

  const handleLike = async () => {
    try {
      const updated = await apiClient<Post>(`/posts/${post._id}/like`, { method: "POST" });
      onUpdate?.(updated);
    } catch (e) {
      console.error("Like failed:", e);
    }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    try {
      const updated = await apiClient<Post>(`/posts/${post._id}/comment`, {
        method: "POST",
        body: { text: comment },
      });
      onUpdate?.(updated);
      setComment("");
    } catch (e) {
      console.error("Comment failed:", e);
    }
  };

  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    return `${Math.floor(hrs / 24)}d`;
  };

  return (
    <article className="glass-card rounded-xl overflow-hidden hover-lift mb-6">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="story-ring">
            <div className="h-10 w-10 rounded-full bg-secondary overflow-hidden">
              {post.author.avatar ? (
                <img src={post.author.avatar} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display font-bold text-primary">
                  {post.author.displayName?.[0] || "K"}
                </div>
              )}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">{post.author.displayName}</p>
            <p className="text-xs text-muted-foreground">@{post.author.username} · {timeAgo(post.createdAt)}</p>
          </div>
        </div>
        <button className="text-muted-foreground hover:text-foreground">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Media */}
      {post.media.length > 0 && (
        <div className="relative aspect-square bg-muted">
          {post.media[0].type === "video" ? (
            <div className="relative h-full w-full">
              <video
                src={post.media[0].url}
                className="h-full w-full object-cover"
                controls
              />
              <Play className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 text-foreground/80 pointer-events-none" />
            </div>
          ) : (
            <img
              src={post.media[0].url}
              alt={post.caption}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <button onClick={handleLike} className="transition-transform active:scale-125">
            <Heart
              className={`h-6 w-6 ${isLiked ? "fill-accent text-accent" : "text-foreground"}`}
            />
          </button>
          <button onClick={() => setShowComments(!showComments)}>
            <MessageCircle className="h-6 w-6 text-foreground" />
          </button>
          <button>
            <Share2 className="h-6 w-6 text-foreground" />
          </button>
        </div>
        <button>
          <Bookmark className="h-6 w-6 text-foreground" />
        </button>
      </div>

      {/* Likes & Caption */}
      <div className="px-4 pb-2">
        <p className="text-sm font-semibold">{post.likes.length} likes</p>
        <p className="mt-1 text-sm">
          <span className="font-semibold">{post.author.username}</span>{" "}
          {post.caption}
        </p>
      </div>

      {/* Comments */}
      {post.comments.length > 0 && (
        <button
          onClick={() => setShowComments(!showComments)}
          className="px-4 pb-2 text-sm text-muted-foreground"
        >
          View all {post.comments.length} comments
        </button>
      )}

      {showComments && (
        <div className="max-h-40 overflow-y-auto px-4 pb-2 space-y-2">
          {post.comments.map((c) => (
            <p key={c._id} className="text-sm">
              <span className="font-semibold">{c.author.username}</span> {c.text}
            </p>
          ))}
        </div>
      )}

      {/* Add Comment */}
      <div className="flex items-center gap-2 border-t border-border p-4">
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleComment()}
          placeholder="Add a comment..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        {comment.trim() && (
          <button onClick={handleComment} className="text-sm font-semibold text-primary">
            Post
          </button>
        )}
      </div>
    </article>
  );
};

export default PostCard;

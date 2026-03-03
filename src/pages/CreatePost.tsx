import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { apiUpload } from "@/api/client";
import { ImagePlus, Film, X, Upload } from "lucide-react";

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [caption, setCaption] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    setFiles(selected);
    setPreviews(selected.map((f) => URL.createObjectURL(f)));
  };

  const removeFile = (i: number) => {
    setFiles((f) => f.filter((_, idx) => idx !== i));
    setPreviews((p) => p.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async () => {
    if (!files.length && !caption.trim()) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("caption", caption);
      files.forEach((f) => formData.append("media", f));
      await apiUpload("/posts", formData);
      navigate("/");
    } catch (e) {
      console.error("Post creation failed:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8">
      <h1 className="font-display text-3xl font-bold gradient-text mb-8">Create Post</h1>

      <div className="glass-card rounded-xl p-6 space-y-6">
        {/* Media Upload */}
        <div
          onClick={() => fileRef.current?.click()}
          className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-border p-12 cursor-pointer transition-colors hover:border-primary/50"
        >
          <div className="flex gap-4">
            <ImagePlus className="h-10 w-10 text-muted-foreground" />
            <Film className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm">Click to upload photos or videos</p>
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFiles}
            className="hidden"
          />
        </div>

        {/* Previews */}
        {previews.length > 0 && (
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {previews.map((src, i) => (
              <div key={i} className="relative shrink-0 h-32 w-32 rounded-lg overflow-hidden">
                {files[i]?.type.startsWith("video") ? (
                  <video src={src} className="h-full w-full object-cover" />
                ) : (
                  <img src={src} alt="" className="h-full w-full object-cover" />
                )}
                <button
                  onClick={() => removeFile(i)}
                  className="absolute right-1 top-1 rounded-full bg-background/80 p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Caption */}
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write a caption..."
          rows={4}
          className="w-full resize-none rounded-lg border border-border bg-muted p-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
        />

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading || (!files.length && !caption.trim())}
          className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50 glow-primary"
        >
          <Upload className="h-5 w-5" />
          {loading ? "Posting..." : "Share Post"}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;

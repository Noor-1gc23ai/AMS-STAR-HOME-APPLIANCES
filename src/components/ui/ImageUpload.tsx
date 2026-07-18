"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
}

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState(value ?? "");
  const [uploading, setUploading] = useState(false);

  const uploadFile = async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Only JPG, PNG, WebP, or GIF images are allowed");
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error("Image must be under 5 MB");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setPreview(data.url);
      onChange(data.url);
    } catch (err: any) {
      toast.error(err.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      {preview ? (
        <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden border bg-muted">
          <Image src={preview} alt="Preview" fill className="object-cover" />

          <Button
            type="button"
            size="icon"
            variant="destructive"
            className="absolute top-3 right-3 h-8 w-8 rounded-full shadow-sm"
            onClick={() => {
              setPreview("");
              onChange("");
            }}
            aria-label="Remove photo"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-56 sm:h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 text-center px-4 hover:border-primary/50 hover:bg-muted/50 transition-colors"
        >
          {uploading ? (
            <>
              <Loader2 className="w-7 h-7 animate-spin text-primary" />
              <p className="text-sm font-medium">Uploading...</p>
            </>
          ) : (
            <>
              <ImagePlus className="w-7 h-7 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Tap to add a photo</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Choose from your gallery or take a new one · JPG, PNG, WEBP · up to 5 MB
                </p>
              </div>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        hidden
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) uploadFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

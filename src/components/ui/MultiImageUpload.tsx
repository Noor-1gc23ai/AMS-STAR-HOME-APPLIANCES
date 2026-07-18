"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, X, Loader2, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export interface ProductImageValue {
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

interface MultiImageUploadProps {
  value: ProductImageValue[];
  onChange: (images: ProductImageValue[]) => void;
  maxImages?: number;
}

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export function MultiImageUpload({ value, onChange, maxImages = 6 }: MultiImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const uploadOne = async (file: File): Promise<ProductImageValue | null> => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error(`${file.name}: only JPG, PNG, WebP, or GIF images are allowed`);
      return null;
    }
    if (file.size > MAX_SIZE) {
      toast.error(`${file.name}: image is over 5 MB`);
      return null;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || `Failed to upload ${file.name}`);
      return null;
    }
    return { url: data.url };
  };

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList).slice(0, Math.max(0, maxImages - value.length));
    if (files.length === 0) {
      toast.error(`You can add up to ${maxImages} photos`);
      return;
    }

    setUploadingCount(files.length);
    const results = await Promise.all(files.map(uploadOne));
    const uploaded = results.filter((r): r is ProductImageValue => r !== null);

    if (uploaded.length > 0) {
      const next = [...value, ...uploaded];
      // Keep exactly one primary image, defaulting to the first.
      if (!next.some((img) => img.isPrimary)) next[0].isPrimary = true;
      onChange(next);
      toast.success(uploaded.length > 1 ? `${uploaded.length} photos added` : "Photo added");
    }
    setUploadingCount(0);
  };

  const removeAt = (index: number) => {
    const next = value.filter((_, i) => i !== index);
    if (next.length > 0 && !next.some((img) => img.isPrimary)) next[0].isPrimary = true;
    onChange(next);
  };

  const makePrimary = (index: number) => {
    onChange(value.map((img, i) => ({ ...img, isPrimary: i === index })));
  };

  const canAddMore = value.length < maxImages;

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {value.map((img, i) => (
            <div
              key={img.url + i}
              className="relative aspect-square rounded-xl overflow-hidden border bg-muted group"
            >
              <Image src={img.url} alt={img.alt || "Product photo"} fill className="object-cover" />

              {img.isPrimary && (
                <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-primary text-primary-foreground text-[11px] font-medium px-2 py-0.5 shadow-sm">
                  <Star className="w-3 h-3 fill-current" /> Cover
                </span>
              )}

              <button
                type="button"
                onClick={() => removeAt(i)}
                aria-label="Remove photo"
                className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/60 text-white flex items-center justify-center active:scale-95 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>

              {!img.isPrimary && (
                <button
                  type="button"
                  onClick={() => makePrimary(i)}
                  className="absolute bottom-2 left-2 right-2 rounded-lg bg-background/90 backdrop-blur text-xs font-medium py-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity focus:opacity-100"
                >
                  Set as cover photo
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {canAddMore && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          disabled={uploadingCount > 0}
          className={cn(
            "w-full rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 text-center transition-colors px-4",
            value.length === 0 ? "h-48" : "h-28",
            isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/50"
          )}
        >
          {uploadingCount > 0 ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
              <p className="text-sm font-medium">Uploading {uploadingCount > 1 ? `${uploadingCount} photos` : "photo"}...</p>
            </>
          ) : (
            <>
              <ImagePlus className="w-6 h-6 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Tap to add photos</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Choose from your gallery or take a new one · JPG, PNG, WEBP · up to 5 MB each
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
        multiple
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {value.length > 0 && (
        <p className="text-xs text-muted-foreground text-right">{value.length} / {maxImages} photos</p>
      )}
    </div>
  );
}

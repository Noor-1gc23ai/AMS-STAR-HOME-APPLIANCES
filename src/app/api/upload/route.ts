import { NextRequest, NextResponse } from "next/server";
import { requireAuth, serverError, badRequest, forbidden } from "@/lib/api-auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    // Only admins and authenticated users can upload
    const folder = user.role === "ADMIN" ? "ams-star/admin" : "ams-star/users";

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        { error: "Image upload is not configured. Please add Cloudinary credentials." },
        { status: 503 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) return badRequest("No file provided");

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) return badRequest("File size must be under 5MB");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      return badRequest("Only JPEG, PNG, WebP, and GIF images are allowed");
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const { cloudinary } = await import("@/lib/cloudinary");
    const result = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder, resource_type: "image" }, (error, result) => {
            if (error || !result) reject(error ?? new Error("Upload failed"));
            else resolve(result as { secure_url: string; public_id: string });
          })
          .end(buffer);
      }
    );

    return NextResponse.json({ url: result.secure_url, publicId: result.public_id });
  } catch (err) {
    console.error("[POST /api/upload]", err);
    return serverError(err);
  }
}

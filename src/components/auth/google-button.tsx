"use client";

import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";

export function GoogleButton({ label = "Continue with Google" }: { label?: string }) {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "";

  const href = redirect
    ? `/api/auth/google?redirect=${encodeURIComponent(redirect)}`
    : "/api/auth/google";

  return (
    <Button type="button" variant="outline" className="w-full h-11 text-base" asChild>
      <a href={href}>
        <FcGoogle className="w-5 h-5 mr-2" />
        {label}
      </a>
    </Button>
  );
}

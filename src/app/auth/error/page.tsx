"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthError() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.push("/login");
    }, 3000);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-4 text-red-600">Authentication Failed</h1>
        <p className="text-gray-600 mb-4">There was an error during the authentication process.</p>
        <p className="text-gray-500">Redirecting you back to login...</p>
      </div>
    </div>
  );
} 
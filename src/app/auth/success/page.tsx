import { Suspense } from "react";
import AuthSuccess from "./AuthSuccess";

export default function AuthSuccessPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <AuthSuccess />
    </Suspense>
  );
}

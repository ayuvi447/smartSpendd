"use client"
import { SignIn } from "@clerk/nextjs";
import { useEffect } from "react";
export default function Page() {
  useEffect(() => {
  console.log("✅ Client Side Log");
  console.log("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:", process.env.DATABASE_URL);
}, []);
  return <SignIn />;
}

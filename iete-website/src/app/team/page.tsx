"use client";
import { redirect } from "next/navigation";

export default function TeamPage() {
  // Redirect to homepage - team section is now on the main page
  redirect("/#team");
}

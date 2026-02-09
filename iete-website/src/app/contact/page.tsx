"use client";
import { redirect } from "next/navigation";

export default function ContactPage() {
  // Redirect to homepage - contact section is now on the main page
  redirect("/#contact");
}

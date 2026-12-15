import type { Metadata } from "next";
import { Blog } from "@/components/version2/sections/Blog";

export const metadata: Metadata = {
  title: "Blog | ArdbergAI",
  description: "Ideas and practical insights from ArdbergAI.",
};

export default function BlogPage() {
  return <Blog />;
}

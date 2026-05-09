import type { Metadata } from "next";
import { WorkingWithAiPost } from "./client";
import { MarketingFooter } from "@/components/marketing-footer";
import { getPost } from "@/lib/blog-posts";

const post = getPost("working-with-ai")!;

export const metadata: Metadata = {
  title: post.titleSeo,
  description: post.description,
  keywords: post.keywords,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    type: "article",
    title: post.titleSeo,
    description: post.description,
    url: `/blog/${post.slug}`,
    publishedTime: post.publishedIso,
    authors: ["Qorpera"],
  },
  twitter: {
    card: "summary_large_image",
    title: post.titleSeo,
    description: post.description,
  },
  robots: post.comingSoon
    ? {
        index: false,
        follow: false,
      }
    : undefined,
};

export default function Page() {
  return (
    <>
      <WorkingWithAiPost />
      <MarketingFooter />
    </>
  );
}

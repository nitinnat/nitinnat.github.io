import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import { PostList } from "@/components/post-list";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

export function generateStaticParams() {
  return [...new Set(getAllPosts().flatMap((post) => post.meta.tags ?? []))].map((tag) => ({ tag }));
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const posts = getAllPosts().filter((post) => post.meta.tags?.includes(tag));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <header className="pb-14 md:pb-20">
          <Link href="/blog" className="mb-10 inline-block font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground">← All writing</Link>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {posts.length} {posts.length === 1 ? "essay" : "essays"} tagged
          </p>
          <h1 className="mt-5 break-words font-serif text-6xl leading-[0.95] tracking-[-0.04em] sm:text-7xl md:text-8xl">{tag}</h1>
        </header>
        <PostList posts={posts} />
      </div>
    </div>
  );
}

export const dynamicParams = false;

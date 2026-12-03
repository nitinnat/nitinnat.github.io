import { getAllPosts } from "@/lib/content";
import { PostList } from "@/components/post-list";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <header className="grid gap-8 border-b border-border pb-14 md:grid-cols-[1.2fr_.8fr] md:items-end md:pb-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Field notes on building</p>
            <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[0.95] tracking-[-0.04em] sm:text-7xl md:text-8xl">Writing</h1>
          </div>
          <p className="font-serif text-xl leading-relaxed text-muted-foreground">
            Practical essays on production AI, software architecture, and the workflows that make complex systems easier to operate.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="py-16 text-muted-foreground">No posts yet.</p>
        ) : (
          <PostList posts={posts} />
        )}
      </div>
    </div>
  );
}

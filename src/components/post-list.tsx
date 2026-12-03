import Link from "next/link";
import type { Post } from "@/lib/content";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="grid border-t border-border md:grid-cols-2">
      {posts.map((post, index) => (
        <Link
          key={post.meta.slug}
          href={`/posts/${post.meta.slug}`}
          className="group border-b border-border py-9 md:border-r md:px-9 md:odd:pl-0 md:even:border-r-0"
        >
          <p className="font-mono text-xs text-muted-foreground">
            {String(index + 1).padStart(2, "0")} · {new Date(post.meta.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
          </p>
          <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight group-hover:underline group-hover:underline-offset-4">{post.meta.title}</h2>
          {post.meta.description && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.meta.description}</p>}
        </Link>
      ))}
    </div>
  );
}

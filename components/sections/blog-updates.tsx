"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Loader2, Flame } from "lucide-react";
import Image from "next/image";

interface BlogPost {
  title: string;
  description: string;
  date: string;
  category: string;
  url: string;
}

// Category to color mapping
const categoryColors: Record<string, string> = {
  Company: "bg-primary",
  Product: "bg-accent",
  Impact: "bg-chart-5",
  Research: "bg-chart-4",
  Enterprise: "bg-chart-2",
};

// Blog images
const blogImages = [
  "/images/blog/enterprise-deploy.jpg",
  "/images/blog/elevenmusic.jpg",
  "/images/blog/spain-expansion.jpg",
  "/images/blog/sxsw-legacy.jpg",
  "/images/blog/government.jpg",
  "/images/blog/series-d.jpg",
];

export function BlogUpdates() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/scrape-blog");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setPosts(data.posts);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return (
    <section className="py-24 px-6 bg-muted">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block bg-chart-5 border-3 border-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest text-card shadow-brutal-sm">
                Blog
              </span>
              <span className="inline-flex items-center gap-1 bg-chart-2 border-3 border-foreground px-3 py-1 text-xs font-bold uppercase text-foreground">
                <Flame className="size-3" />
                Via Firecrawl
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              Latest updates
            </h2>
          </div>
          <a
            href="https://elevenlabs.io/blog"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 text-base font-bold text-foreground uppercase hover:underline underline-offset-4"
          >
            View all
            <ArrowRight className="size-5" />
          </a>
        </div>

        {loading ? (
          <div className="mt-12 flex items-center justify-center py-20">
            <Loader2 className="size-8 animate-spin text-primary" />
            <span className="ml-3 text-lg font-bold text-foreground uppercase">
              Fetching from Firecrawl...
            </span>
          </div>
        ) : error ? (
          <div className="mt-12 brutal-card bg-chart-5 p-8 text-center">
            <p className="text-lg font-bold text-card uppercase">
              Failed to load blog posts
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((post, index) => (
              <article
                key={post.title}
                className="brutal-card overflow-hidden group"
              >
                <div className="h-40 relative overflow-hidden border-b-3 border-foreground">
                  <Image
                    src={blogImages[index] || blogImages[0]}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`${categoryColors[post.category] || "bg-muted"} border-2 border-foreground px-3 py-1 text-xs font-bold uppercase text-foreground`}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs font-bold text-muted-foreground uppercase">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-foreground uppercase line-clamp-2">
                    {post.title}
                  </h3>
                  {post.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground font-medium line-clamp-2">
                      {post.description}
                    </p>
                  )}
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary uppercase hover:underline underline-offset-4"
                  >
                    Read more
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

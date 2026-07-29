import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import BlogPostCard from "../components/blog/BlogPostCard";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  read_time: string;
  tags: string[];
}

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  async function fetchBlogPosts() {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("published", true)
        .order("date", { ascending: false });

      if (error) throw error;
      setBlogPosts(data || []);
    } catch (error) {
      console.error("Failed to fetch blog posts:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-8 pt-32 pb-36">
      <div className="mb-14">
        <p
          className="text-[11px] font-semibold text-muted-foreground tracking-[0.18em] uppercase mb-4"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Blog
        </p>
        <h1
          className="text-[56px] font-black tracking-[-0.04em] text-foreground leading-none mb-3"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Writing
        </h1>
        <p className="text-[15px] text-muted-foreground">Practical notes on cloud engineering and DevOps.</p>
      </div>

      <div className="border-t border-border-light-10">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : blogPosts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">No blog posts yet.</div>
        ) : (
          blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={{
              id: parseInt(post.id),
              slug: post.slug,
              title: post.title,
              excerpt: post.excerpt,
              date: post.date,
              readTime: post.read_time,
              tags: post.tags,
            }} />
          ))
        )}
      </div>
    </div>
  );
}

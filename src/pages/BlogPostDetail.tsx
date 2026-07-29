import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { supabase } from "../lib/supabase";
import ReactMarkdown from "react-markdown";
import { ArrowLeft } from "lucide-react";

interface BlogPost {
  id: string;
  slug: string;
  header: string | null;
  title_eyebrow: string | null;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  read_time: string;
  tags: string[];
  featured_image: string | null;
  author: string;
  author_avatar: string | null;
  title_font_size: string;
  title_font_color: string;
  body_font_size: string;
  body_font_color: string;
  published: boolean;
}

export default function BlogPostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (slug) {
      fetchPost(slug);
    }
  }, [slug]);

  async function fetchPost(slug: string) {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .single();

      if (error) throw error;
      setPost(data);
    } catch (err) {
      setError("Failed to load blog post");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-8 pt-32 pb-36">
        <div className="text-center py-20">Loading...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-6xl mx-auto px-8 pt-32 pb-36">
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-4">Blog post not found</p>
          <Link to="/blog" className="text-foreground hover:underline">
            ← Back to all posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-8 pt-32 pb-36">
      {/* Back link */}
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-12 transition-colors"
      >
        <ArrowLeft size={16} />
        all posts
      </Link>

      {/* Post header */}
      <article className="max-w-3xl">
        {/* Header */}
        {post.header && (
          <div className="mb-6">
            <h2
              className="text-[14px] font-semibold tracking-[0.2em] uppercase text-muted-foreground"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {post.header}
            </h2>
          </div>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-2 mb-6">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {post.date.toUpperCase()}
          </p>
          <span className="text-muted-foreground">·</span>
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {post.read_time.toUpperCase()}
          </p>
        </div>

        {/* Title Eyebrow */}
        {post.title_eyebrow && (
          <p className="text-[14px] font-medium text-muted-foreground mb-3 uppercase tracking-wider">
            {post.title_eyebrow}
          </p>
        )}

        {/* Title */}
        <h1
          className="font-black tracking-[-0.04em] leading-[1.1] mb-6"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: post.title_font_size,
            color: post.title_font_color,
          }}
        >
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-[18px] text-muted-foreground leading-relaxed mb-8">
          {post.excerpt}
        </p>

        {/* Divider */}
        <div className="w-full h-px bg-border-light-10 mb-8" />

        {/* Author row */}
        <div className="flex items-center gap-4 mb-8">
          <img
            src="/profile.png"
            alt={post.author}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium text-foreground">{post.author}</p>
            <p className="text-xs text-muted-foreground">Author</p>
          </div>
        </div>

        {/* Featured image */}
        {post.featured_image && (
          <div className="mb-12">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full h-auto rounded-lg border border-border-light-8"
            />
          </div>
        )}

        {/* Post body */}
        <div className="prose prose-gray max-w-none">
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2
                  className="font-bold mt-12 mb-4"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: post.body_font_size,
                    color: post.body_font_color,
                  }}
                >
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3
                  className="font-bold mt-8 mb-3"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: post.body_font_size,
                    color: post.body_font_color,
                  }}
                >
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p
                  className="leading-[1.8] mb-6"
                  style={{
                    fontSize: post.body_font_size,
                    color: post.body_font_color,
                  }}
                >
                  {children}
                </p>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold">
                  {children}
                </strong>
              ),
              em: ({ children }) => (
                <em className="italic text-muted-foreground">
                  {children}
                </em>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-border-light-15 pl-4 italic text-muted-foreground my-6">
                  {children}
                </blockquote>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-6 mb-6 space-y-2">
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li
                  className="leading-[1.8]"
                  style={{
                    fontSize: post.body_font_size,
                    color: post.body_font_color,
                  }}
                >
                  {children}
                </li>
              ),
              a: ({ href, children }) => (
                <a href={href} className="text-foreground underline hover:text-muted-foreground transition-colors">
                  {children}
                </a>
              ),
              code: ({ children }) => (
                <code className="bg-secondary px-1.5 py-0.5 rounded text-sm font-mono text-foreground">
                  {children}
                </code>
              ),
              pre: ({ children }) => (
                <pre className="bg-secondary p-4 rounded-lg overflow-x-auto mb-6">
                  {children}
                </pre>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-border-light-10">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold tracking-[0.15em] uppercase text-muted-foreground border border-border-light-15 px-3 py-1.5"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}

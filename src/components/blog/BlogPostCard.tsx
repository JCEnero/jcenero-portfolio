import React from "react";
import { Link } from "react-router";
import { BlogPost } from "../../types";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogPostCardProps {
  post: BlogPost & { slug?: string };
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link to={`/blog/${post.slug || post.id}`}>
      <article
        className="group border-b border-border-light-8 py-8 grid grid-cols-4 gap-8 items-start cursor-pointer hover:bg-secondary transition-colors -mx-4 px-4"
      >
        <div className="col-span-3">
          <div className="flex items-center gap-4 mb-3">
            {post.tags.map((t) => (
              <span
                key={t}
                className="text-[9px] font-bold tracking-[0.15em] uppercase text-muted-foreground"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {t}
              </span>
            ))}
          </div>
          <h2
            className="text-[18px] font-bold tracking-[-0.02em] text-foreground mb-2 group-hover:underline underline-offset-2 decoration-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {post.title}
          </h2>
          <p className="text-[13px] text-muted-foreground leading-[1.7]">{post.excerpt}</p>
        </div>
        <div className="flex flex-col items-end gap-2 pt-1">
          <div
            className="flex items-center gap-1.5 text-[11px] text-muted-foreground"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <Calendar size={10} />
            {post.date}
          </div>
          <div
            className="flex items-center gap-1.5 text-[11px] text-muted-foreground"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <Clock size={10} />
            {post.readTime}
          </div>
          <ArrowRight
            size={13}
            className="text-foreground mt-3 opacity-0 group-hover:opacity-100 transition-opacity"
          />
        </div>
      </article>
    </Link>
  );
}

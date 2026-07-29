import React from "react";
import { categories } from "../../data/categories";

interface ProjectFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  projectCount: number;
}

export default function ProjectFilter({ activeCategory, onCategoryChange, projectCount }: ProjectFilterProps) {
  return (
    <div className="flex items-center gap-1 border-b border-border-light-10 mb-12">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`text-[12px] font-medium px-4 py-2.5 pb-[10px] relative transition-colors ${
            activeCategory === cat
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {cat}
          {activeCategory === cat && (
            <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-foreground" />
          )}
        </button>
      ))}
      <span
        className="ml-auto text-[11px] text-muted-foreground pb-2.5"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {projectCount} project{projectCount !== 1 ? "s" : ""}
      </span>
    </div>
  );
}

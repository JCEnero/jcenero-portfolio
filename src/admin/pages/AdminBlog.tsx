import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import { Label } from "../../app/components/ui/label";
import { Textarea } from "../../app/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../app/components/ui/dialog";
import { Switch } from "../../app/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../app/components/ui/select";
import { Plus, Pencil, Trash2, ArrowLeft, GripVertical } from "lucide-react";
import { toast } from "sonner";
import ImageUpload from "../components/ImageUpload";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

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
  position: number;
}

export default function AdminBlog() {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState({
    slug: "",
    header: "",
    title_eyebrow: "",
    title: "",
    excerpt: "",
    content: "",
    date: "",
    read_time: "",
    tags: "",
    featured_image: "" as string | null,
    author: "John Carl Enero",
    author_avatar: "",
    title_font_size: "48px",
    title_font_color: "#000000",
    body_font_size: "16px",
    body_font_color: "#333333",
    published: true,
  });

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  async function fetchBlogPosts() {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("position", { ascending: true });

      if (error) throw error;
      setBlogPosts(data || []);
    } catch (error) {
      toast.error("Failed to fetch blog posts");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      slug: "",
      header: "",
      title_eyebrow: "",
      title: "",
      excerpt: "",
      content: "",
      date: "",
      read_time: "",
      tags: "",
      featured_image: null,
      author: "John Carl Enero",
      author_avatar: "",
      title_font_size: "48px",
      title_font_color: "#000000",
      body_font_size: "16px",
      body_font_color: "#333333",
      published: true,
    });
    setEditingPost(null);
  }

  function handleEdit(post: BlogPost) {
    setEditingPost(post);
    setFormData({
      slug: post.slug,
      header: post.header || "",
      title_eyebrow: post.title_eyebrow || "",
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      date: post.date,
      read_time: post.read_time,
      tags: post.tags.join(", "),
      featured_image: post.featured_image,
      author: post.author,
      author_avatar: post.author_avatar || "",
      title_font_size: post.title_font_size,
      title_font_color: post.title_font_color,
      body_font_size: post.body_font_size,
      body_font_color: post.body_font_color,
      published: post.published,
    });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tagsArray = formData.tags.split(",").map(t => t.trim()).filter(t => t);

    try {
      if (editingPost) {
        const { error } = await supabase
          .from("blog_posts")
          .update({
            slug: formData.slug,
            header: formData.header || null,
            title_eyebrow: formData.title_eyebrow || null,
            title: formData.title,
            excerpt: formData.excerpt,
            content: formData.content,
            date: formData.date,
            read_time: formData.read_time,
            tags: tagsArray,
            featured_image: formData.featured_image || null,
            author: formData.author,
            author_avatar: formData.author_avatar || null,
            title_font_size: formData.title_font_size,
            title_font_color: formData.title_font_color,
            body_font_size: formData.body_font_size,
            body_font_color: formData.body_font_color,
            published: formData.published,
          })
          .eq("id", editingPost.id);

        if (error) throw error;
        toast.success("Blog post updated successfully");
      } else {
        const { error } = await supabase.from("blog_posts").insert({
          slug: formData.slug,
          header: formData.header || null,
          title_eyebrow: formData.title_eyebrow || null,
          title: formData.title,
          excerpt: formData.excerpt,
          content: formData.content,
          date: formData.date,
          read_time: formData.read_time,
          tags: tagsArray,
          featured_image: formData.featured_image || null,
          author: formData.author,
          author_avatar: formData.author_avatar || null,
          title_font_size: formData.title_font_size,
          title_font_color: formData.title_font_color,
          body_font_size: formData.body_font_size,
          body_font_color: formData.body_font_color,
          published: formData.published,
        });

        if (error) throw error;
        toast.success("Blog post created successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchBlogPosts();
    } catch (error: any) {
      toast.error(error.message || "Failed to save blog post");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this blog post?")) return;

    try {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
      toast.success("Blog post deleted successfully");
      fetchBlogPosts();
    } catch (error) {
      toast.error("Failed to delete blog post");
    }
  }

  const handleDragEnd = async (result: any) => {
    if (!result.destination) return;

    const items = Array.from(blogPosts);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setBlogPosts(items);

    // Update positions in database
    const updates = items.map((post, index) => ({
      id: post.id,
      position: index
    }));

    try {
      for (const update of updates) {
        await supabase
          .from("blog_posts")
          .update({ position: update.position })
          .eq("id", update.id);
      }
      toast.success("Order updated successfully");
    } catch (error) {
      toast.error("Failed to update order");
      fetchBlogPosts(); // Revert on error
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border-light-8 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/admin")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <h1 className="text-xl font-bold">Blog Posts</h1>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button onClick={() => resetForm()}>
                <Plus className="mr-2 h-4 w-4" />
                Add Blog Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingPost ? "Edit Blog Post" : "Add Blog Post"}</DialogTitle>
                <DialogDescription>
                  {editingPost ? "Update blog post details" : "Create a new blog post"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">Basic Information</h3>
                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug (URL-friendly identifier)</Label>
                      <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        placeholder="zero-downtime-deployments-kubernetes"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="header">Header (optional)</Label>
                      <Input
                        id="header"
                        value={formData.header}
                        onChange={(e) => setFormData({ ...formData, header: e.target.value })}
                        placeholder="Engineering"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title_eyebrow">Title Eyebrow (optional)</Label>
                      <Input
                        id="title_eyebrow"
                        value={formData.title_eyebrow}
                        onChange={(e) => setFormData({ ...formData, title_eyebrow: e.target.value })}
                        placeholder="Tutorial"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="excerpt">Excerpt</Label>
                      <Textarea
                        id="excerpt"
                        value={formData.excerpt}
                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">Content</h3>
                    <div className="space-y-2">
                      <Label htmlFor="content">Content (Markdown supported)</Label>
                      <Textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        rows={10}
                        required
                      />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">Meta Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                          id="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          placeholder="July 14, 2025"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="read_time">Read Time</Label>
                        <Input
                          id="read_time"
                          value={formData.read_time}
                          onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
                          placeholder="8 min read"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tags">Tags (comma-separated)</Label>
                      <Input
                        id="tags"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        placeholder="Kubernetes, DevOps"
                        required
                      />
                    </div>
                  </div>

                  {/* Media */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">Media</h3>
                    <div className="space-y-2">
                      <Label>Featured Image</Label>
                      <ImageUpload
                        currentImageUrl={formData.featured_image}
                        onImageUrlChange={(url) => setFormData({ ...formData, featured_image: url })}
                        folder="blog"
                      />
                    </div>
                  </div>

                  {/* Author */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">Author</h3>
                    <div className="space-y-2">
                      <Label htmlFor="author">Author Name</Label>
                      <Input
                        id="author"
                        value={formData.author}
                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                        placeholder="John Carl Enero"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="author_avatar">Author Avatar URL (optional)</Label>
                      <Input
                        id="author_avatar"
                        value={formData.author_avatar}
                        onChange={(e) => setFormData({ ...formData, author_avatar: e.target.value })}
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>
                  </div>

                  {/* Typography */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-foreground">Typography</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title_font_size">Title Font Size</Label>
                        <Select
                          value={formData.title_font_size}
                          onValueChange={(value) => setFormData({ ...formData, title_font_size: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="32px">32px</SelectItem>
                            <SelectItem value="40px">40px</SelectItem>
                            <SelectItem value="48px">48px</SelectItem>
                            <SelectItem value="56px">56px</SelectItem>
                            <SelectItem value="64px">64px</SelectItem>
                            <SelectItem value="72px">72px</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="title_font_color">Title Font Color</Label>
                        <Select
                          value={formData.title_font_color}
                          onValueChange={(value) => setFormData({ ...formData, title_font_color: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="#000000">Black</SelectItem>
                            <SelectItem value="#333333">Dark Gray</SelectItem>
                            <SelectItem value="#666666">Medium Gray</SelectItem>
                            <SelectItem value="#1a1a1a">Almost Black</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="body_font_size">Body Font Size</Label>
                        <Select
                          value={formData.body_font_size}
                          onValueChange={(value) => setFormData({ ...formData, body_font_size: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="14px">14px</SelectItem>
                            <SelectItem value="16px">16px</SelectItem>
                            <SelectItem value="18px">18px</SelectItem>
                            <SelectItem value="20px">20px</SelectItem>
                            <SelectItem value="22px">22px</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="body_font_color">Body Font Color</Label>
                        <Select
                          value={formData.body_font_color}
                          onValueChange={(value) => setFormData({ ...formData, body_font_color: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="#000000">Black</SelectItem>
                            <SelectItem value="#333333">Dark Gray</SelectItem>
                            <SelectItem value="#666666">Medium Gray</SelectItem>
                            <SelectItem value="#1a1a1a">Almost Black</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Publishing */}
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="published"
                      checked={formData.published}
                      onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
                    />
                    <Label htmlFor="published">Published</Label>
                  </div>
                </div>
                <DialogFooter className="mt-6">
                  <Button type="submit">
                    {editingPost ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-8">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : blogPosts.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No blog posts yet. Click "Add Blog Post" to create one.
            </CardContent>
          </Card>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="blogPosts">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="grid gap-4"
                >
                  {blogPosts.map((post, index) => (
                    <Draggable key={post.id} draggableId={post.id} index={index}>
                      {(provided, snapshot) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={snapshot.isDragging ? "shadow-lg" : ""}
                        >
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3 flex-1">
                                <div {...provided.dragHandleProps} className="cursor-grab active:cursor-grabbing pt-1">
                                  <GripVertical className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <CardTitle>{post.title}</CardTitle>
                                    {!post.published && (
                                      <span className="text-xs bg-secondary px-2 py-0.5 rounded">Draft</span>
                                    )}
                                  </div>
                                  <CardDescription className="mt-1">{post.excerpt}</CardDescription>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => handleEdit(post)}>
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDelete(post.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                              <span>{post.date}</span>
                              <span>•</span>
                              <span>{post.read_time}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {post.tags.map((t) => (
                                <span key={t} className="text-xs bg-secondary px-2 py-0.5 rounded">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </main>
    </div>
  );
}

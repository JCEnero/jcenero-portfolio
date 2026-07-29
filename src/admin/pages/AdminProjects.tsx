import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import { Label } from "../../app/components/ui/label";
import { Textarea } from "../../app/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../app/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../app/components/ui/select";
import { Switch } from "../../app/components/ui/switch";
import { Plus, Pencil, Trash2, ArrowLeft, GripVertical } from "lucide-react";
import { toast } from "sonner";
import ImageUpload from "../components/ImageUpload";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

interface Project {
  id: string;
  title: string;
  description: string;
  type: "browser" | "phone";
  tech: string[];
  year: string;
  category: string;
  viz: "cloud" | "cicd" | "monitoring";
  image_url: string | null;
  link: string | null;
  github_link: string | null;
  featured: boolean;
  position: number;
}

export default function AdminProjects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "browser" as "browser" | "phone",
    tech: "",
    year: "",
    category: "",
    viz: "cloud" as "cloud" | "cicd" | "monitoring",
    image_url: "" as string | null,
    link: "",
    github_link: "",
    featured: false,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("position", { ascending: true });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      toast.error("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      title: "",
      description: "",
      type: "browser",
      tech: "",
      year: "",
      category: "",
      viz: "cloud",
      image_url: null,
      link: "",
      github_link: "",
      featured: false,
    });
    setEditingProject(null);
  }

  function handleEdit(project: Project) {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      type: project.type,
      tech: project.tech.join(", "),
      year: project.year,
      category: project.category,
      viz: project.viz,
      image_url: project.image_url,
      link: project.link || "",
      github_link: project.github_link || "",
      featured: project.featured,
    });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const techArray = formData.tech.split(",").map(t => t.trim()).filter(t => t);

    try {
      if (editingProject) {
        const { error } = await supabase
          .from("projects")
          .update({
            title: formData.title,
            description: formData.description,
            type: formData.type,
            tech: techArray,
            year: formData.year,
            category: formData.category,
            viz: formData.viz,
            image_url: formData.image_url || null,
            link: formData.link || null,
            github_link: formData.github_link || null,
            featured: formData.featured,
          })
          .eq("id", editingProject.id);

        if (error) throw error;
        toast.success("Project updated successfully");
      } else {
        const { error } = await supabase.from("projects").insert({
          title: formData.title,
          description: formData.description,
          type: formData.type,
          tech: techArray,
          year: formData.year,
          category: formData.category,
          viz: formData.viz,
          image_url: formData.image_url || null,
          link: formData.link || null,
          github_link: formData.github_link || null,
          featured: formData.featured,
        });

        if (error) throw error;
        toast.success("Project created successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchProjects();
    } catch (error: any) {
      toast.error(error.message || "Failed to save project");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
      toast.success("Project deleted successfully");
      fetchProjects();
    } catch (error) {
      toast.error("Failed to delete project");
    }
  }

  const handleDragEnd = async (result: any) => {
    if (!result.destination) return;

    const items = Array.from(projects);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setProjects(items);

    // Update positions in database
    const updates = items.map((project, index) => ({
      id: project.id,
      position: index
    }));

    try {
      for (const update of updates) {
        await supabase
          .from("projects")
          .update({ position: update.position })
          .eq("id", update.id);
      }
      toast.success("Order updated successfully");
    } catch (error) {
      toast.error("Failed to update order");
      fetchProjects(); // Revert on error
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
            <h1 className="text-xl font-bold">Projects</h1>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button onClick={() => resetForm()}>
                <Plus className="mr-2 h-4 w-4" />
                Add Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingProject ? "Edit Project" : "Add Project"}</DialogTitle>
                <DialogDescription>
                  {editingProject ? "Update project details" : "Create a new project"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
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
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="type">Type</Label>
                      <Select
                        value={formData.type}
                        onValueChange={(value: "browser" | "phone") => setFormData({ ...formData, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="browser">Browser</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="viz">Visualization</Label>
                      <Select
                        value={formData.viz}
                        onValueChange={(value: "cloud" | "cicd" | "monitoring") => setFormData({ ...formData, viz: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cloud">Cloud</SelectItem>
                          <SelectItem value="cicd">CI/CD</SelectItem>
                          <SelectItem value="monitoring">Monitoring</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <Input
                        id="year"
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Input
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tech">Tech Stack (comma-separated)</Label>
                    <Input
                      id="tech"
                      value={formData.tech}
                      onChange={(e) => setFormData({ ...formData, tech: e.target.value })}
                      placeholder="React, TypeScript, Node.js"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Project Image</Label>
                    <ImageUpload
                      currentImageUrl={formData.image_url}
                      onImageUrlChange={(url) => setFormData({ ...formData, image_url: url })}
                      folder="projects"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="link">Project Link (optional)</Label>
                    <Input
                      id="link"
                      value={formData.link}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="github_link">GitHub Link (optional)</Label>
                    <Input
                      id="github_link"
                      value={formData.github_link}
                      onChange={(e) => setFormData({ ...formData, github_link: e.target.value })}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="featured"
                      checked={formData.featured}
                      onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                    />
                    <Label htmlFor="featured">Featured</Label>
                  </div>
                </div>
                <DialogFooter className="mt-6">
                  <Button type="submit">
                    {editingProject ? "Update" : "Create"}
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
        ) : projects.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No projects yet. Click "Add Project" to create one.
            </CardContent>
          </Card>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="projects">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="grid gap-4"
                >
                  {projects.map((project, index) => (
                    <Draggable key={project.id} draggableId={project.id} index={index}>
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
                                  <CardTitle>{project.title}</CardTitle>
                                  <CardDescription className="mt-1">{project.description}</CardDescription>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => handleEdit(project)}>
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDelete(project.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-2 text-sm">
                                <span className="text-muted-foreground">{project.year}</span>
                                <span className="text-muted-foreground">•</span>
                                <span className="text-muted-foreground">{project.category}</span>
                                <span className="text-muted-foreground">•</span>
                                <span>{project.type}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={project.featured}
                                  onCheckedChange={(checked) => {
                                    supabase
                                      .from("projects")
                                      .update({ featured: checked })
                                      .eq("id", project.id)
                                      .then(({ error }) => {
                                        if (error) {
                                          toast.error("Failed to update featured status");
                                        } else {
                                          toast.success(checked ? "Project featured" : "Project unfeatured");
                                          fetchProjects();
                                        }
                                      });
                                  }}
                                />
                                <span className="text-sm text-muted-foreground">Featured</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {project.tech.map((t) => (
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

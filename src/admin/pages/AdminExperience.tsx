import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import { Label } from "../../app/components/ui/label";
import { Textarea } from "../../app/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../app/components/ui/dialog";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export default function AdminExperience() {
  const navigate = useNavigate();
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [formData, setFormData] = useState({
    role: "",
    company: "",
    period: "",
    description: "",
  });

  useEffect(() => {
    fetchExperience();
  }, []);

  async function fetchExperience() {
    try {
      const { data, error } = await supabase
        .from("experience")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setExperience(data || []);
    } catch (error) {
      toast.error("Failed to fetch experience");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      role: "",
      company: "",
      period: "",
      description: "",
    });
    setEditingExp(null);
  }

  function handleEdit(exp: Experience) {
    setEditingExp(exp);
    setFormData({
      role: exp.role,
      company: exp.company,
      period: exp.period,
      description: exp.description,
    });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (editingExp) {
        const { error } = await supabase
          .from("experience")
          .update({
            role: formData.role,
            company: formData.company,
            period: formData.period,
            description: formData.description,
          })
          .eq("id", editingExp.id);

        if (error) throw error;
        toast.success("Experience updated successfully");
      } else {
        const { error } = await supabase.from("experience").insert({
          role: formData.role,
          company: formData.company,
          period: formData.period,
          description: formData.description,
        });

        if (error) throw error;
        toast.success("Experience created successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchExperience();
    } catch (error: any) {
      toast.error(error.message || "Failed to save experience");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this experience?")) return;

    try {
      const { error } = await supabase.from("experience").delete().eq("id", id);
      if (error) throw error;
      toast.success("Experience deleted successfully");
      fetchExperience();
    } catch (error) {
      toast.error("Failed to delete experience");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border-light-8 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/admin")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <h1 className="text-xl font-bold">Experience</h1>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button onClick={() => resetForm()}>
                <Plus className="mr-2 h-4 w-4" />
                Add Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingExp ? "Edit Experience" : "Add Experience"}</DialogTitle>
                <DialogDescription>
                  {editingExp ? "Update work experience details" : "Add a new work experience"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Role / Job Title</Label>
                    <Input
                      id="role"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="Senior Cloud Engineer"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Company Name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="period">Period</Label>
                    <Input
                      id="period"
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      placeholder="2023 — Present"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe your responsibilities and achievements..."
                      rows={4}
                      required
                    />
                  </div>
                </div>
                <DialogFooter className="mt-6">
                  <Button type="submit">
                    {editingExp ? "Update" : "Create"}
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
        ) : experience.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No experience entries yet. Click "Add Experience" to create one.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {experience.map((exp) => (
              <Card key={exp.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle>{exp.role}</CardTitle>
                      <CardDescription className="mt-1">{exp.company}</CardDescription>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(exp)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(exp.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground mb-2">{exp.period}</div>
                  <div className="text-sm">{exp.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

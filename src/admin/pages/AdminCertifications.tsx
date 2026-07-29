import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import { Label } from "../../app/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../app/components/ui/dialog";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export default function AdminCertifications() {
  const navigate = useNavigate();
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    issuer: "",
    year: "",
  });

  useEffect(() => {
    fetchCertifications();
  }, []);

  async function fetchCertifications() {
    try {
      const { data, error } = await supabase
        .from("certifications")
        .select("*")
        .order("year", { ascending: false });

      if (error) throw error;
      setCertifications(data || []);
    } catch (error) {
      toast.error("Failed to fetch certifications");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      name: "",
      issuer: "",
      year: "",
    });
    setEditingCert(null);
  }

  function handleEdit(cert: Certification) {
    setEditingCert(cert);
    setFormData({
      name: cert.name,
      issuer: cert.issuer,
      year: cert.year,
    });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (editingCert) {
        const { error } = await supabase
          .from("certifications")
          .update({
            name: formData.name,
            issuer: formData.issuer,
            year: formData.year,
          })
          .eq("id", editingCert.id);

        if (error) throw error;
        toast.success("Certification updated successfully");
      } else {
        const { error } = await supabase.from("certifications").insert({
          name: formData.name,
          issuer: formData.issuer,
          year: formData.year,
        });

        if (error) throw error;
        toast.success("Certification created successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchCertifications();
    } catch (error: any) {
      toast.error(error.message || "Failed to save certification");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this certification?")) return;

    try {
      const { error } = await supabase.from("certifications").delete().eq("id", id);
      if (error) throw error;
      toast.success("Certification deleted successfully");
      fetchCertifications();
    } catch (error) {
      toast.error("Failed to delete certification");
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
            <h1 className="text-xl font-bold">Certifications</h1>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button onClick={() => resetForm()}>
                <Plus className="mr-2 h-4 w-4" />
                Add Certification
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCert ? "Edit Certification" : "Add Certification"}</DialogTitle>
                <DialogDescription>
                  {editingCert ? "Update certification details" : "Create a new certification"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Certification Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="issuer">Issuer</Label>
                    <Input
                      id="issuer"
                      value={formData.issuer}
                      onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Input
                      id="year"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <DialogFooter className="mt-6">
                  <Button type="submit">
                    {editingCert ? "Update" : "Create"}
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
        ) : certifications.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No certifications yet. Click "Add Certification" to create one.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {certifications.map((cert) => (
              <Card key={cert.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{cert.name}</CardTitle>
                      <CardDescription className="mt-1">{cert.issuer}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(cert)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(cert.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">{cert.year}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

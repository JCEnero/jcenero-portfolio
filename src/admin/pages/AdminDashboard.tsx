import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import { Button } from "../../app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../app/components/ui/card";
import { LayoutDashboard, FolderOpen, FileText, Award, LogOut, Briefcase, Layers, Tag } from "lucide-react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    projects: 0,
    blogPosts: 0,
    certifications: 0,
    skills: 0,
    experience: 0,
    categories: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const [projectsCount, blogCount, certCount, skillsCount, expCount, catCount] = await Promise.all([
        supabase.from("projects").select("*", { count: "exact", head: true }),
        supabase.from("blog_posts").select("*", { count: "exact", head: true }),
        supabase.from("certifications").select("*", { count: "exact", head: true }),
        supabase.from("skills").select("*", { count: "exact", head: true }),
        supabase.from("experience").select("*", { count: "exact", head: true }),
        supabase.from("categories").select("*", { count: "exact", head: true }),
      ]);

      setStats({
        projects: projectsCount.count || 0,
        blogPosts: blogCount.count || 0,
        certifications: certCount.count || 0,
        skills: skillsCount.count || 0,
        experience: expCount.count || 0,
        categories: catCount.count || 0,
      });
    } catch (error) {
      toast.error("Failed to fetch stats");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/admin/login");
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border-light-8 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Overview</h2>
          <p className="text-muted-foreground">Manage your portfolio content</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projects</CardTitle>
              <FolderOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "..." : stats.projects}</div>
              <p className="text-xs text-muted-foreground mt-1">Total projects</p>
              <Button
                variant="link"
                className="p-0 h-auto mt-2"
                onClick={() => navigate("/admin/projects")}
              >
                Manage projects →
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Blog Posts</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "..." : stats.blogPosts}</div>
              <p className="text-xs text-muted-foreground mt-1">Total blog posts</p>
              <Button
                variant="link"
                className="p-0 h-auto mt-2"
                onClick={() => navigate("/admin/blog")}
              >
                Manage blog posts →
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Certifications</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "..." : stats.certifications}</div>
              <p className="text-xs text-muted-foreground mt-1">Total certifications</p>
              <Button
                variant="link"
                className="p-0 h-auto mt-2"
                onClick={() => navigate("/admin/certifications")}
              >
                Manage certifications →
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skills</CardTitle>
              <Tag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "..." : stats.skills}</div>
              <p className="text-xs text-muted-foreground mt-1">Total skills</p>
              <Button
                variant="link"
                className="p-0 h-auto mt-2"
                onClick={() => navigate("/admin/skills")}
              >
                Manage skills →
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Experience</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "..." : stats.experience}</div>
              <p className="text-xs text-muted-foreground mt-1">Work experience entries</p>
              <Button
                variant="link"
                className="p-0 h-auto mt-2"
                onClick={() => navigate("/admin/experience")}
              >
                Manage experience →
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Categories</CardTitle>
              <Layers className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? "..." : stats.categories}</div>
              <p className="text-xs text-muted-foreground mt-1">Project categories</p>
              <Button
                variant="link"
                className="p-0 h-auto mt-2"
                onClick={() => navigate("/admin/categories")}
              >
                Manage categories →
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => navigate("/admin/projects")}
            >
              <FolderOpen className="h-6 w-6" />
              <span>Add Project</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => navigate("/admin/blog")}
            >
              <FileText className="h-6 w-6" />
              <span>Write Blog Post</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => navigate("/admin/certifications")}
            >
              <Award className="h-6 w-6" />
              <span>Add Certification</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => navigate("/admin/skills")}
            >
              <Tag className="h-6 w-6" />
              <span>Add Skill</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => navigate("/admin/experience")}
            >
              <Briefcase className="h-6 w-6" />
              <span>Add Experience</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => navigate("/admin/categories")}
            >
              <Layers className="h-6 w-6" />
              <span>Add Category</span>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

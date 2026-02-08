import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useAllProjects, type Project } from "@/hooks/useProjects";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, Eye, EyeOff, LogOut, ArrowUp, ArrowDown } from "lucide-react";

type ProjectForm = {
  title: string;
  description: string;
  category: string;
  url: string;
  project_type: "completed" | "ongoing";
  device_type: "web" | "mobile";
  industry: string;
  is_visible: boolean;
  display_order: number;
};

const emptyForm: ProjectForm = {
  title: "",
  description: "",
  category: "",
  url: "",
  project_type: "completed",
  device_type: "web",
  industry: "",
  is_visible: true,
  display_order: 0,
};

export default function AdminDashboard() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { data: projects, isLoading } = useAllProjects();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    navigate("/admin/login");
    return null;
  }

  const completed = projects?.filter((p) => p.project_type === "completed") || [];
  const ongoing = projects?.filter((p) => p.project_type === "ongoing") || [];

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setDialogOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      description: p.description || "",
      category: p.category,
      url: p.url || "",
      project_type: p.project_type as "completed" | "ongoing",
      device_type: p.device_type as "web" | "mobile",
      industry: p.industry || "",
      is_visible: p.is_visible,
      display_order: p.display_order,
    });
    setImageFile(null);
    setDialogOpen(true);
  };

  const uploadImage = async (file: File): Promise<string> => {
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from("project-images").upload(path, file);
    if (error) throw error;
    const { data } = supabase.storage.from("project-images").getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast({ title: "Title is required", variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      let image_url: string | undefined;
      if (imageFile) {
        image_url = await uploadImage(imageFile);
      }

      const payload = {
        title: form.title,
        description: form.description || null,
        category: form.category,
        url: form.url || null,
        project_type: form.project_type,
        device_type: form.device_type,
        industry: form.industry || null,
        is_visible: form.is_visible,
        display_order: form.display_order,
        ...(image_url ? { image_url } : {}),
      };

      if (editingId) {
        const { error } = await supabase.from("projects").update(payload).eq("id", editingId);
        if (error) throw error;
        toast({ title: "Project updated" });
      } else {
        const { error } = await supabase.from("projects").insert(payload);
        if (error) throw error;
        toast({ title: "Project created" });
      }

      setDialogOpen(false);
      refresh();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!deletingProject) return;
    const { error } = await supabase.from("projects").delete().eq("id", deletingProject.id);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Project deleted" });
      refresh();
    }
    setDeleteDialogOpen(false);
    setDeletingProject(null);
  };

  const toggleVisibility = async (p: Project) => {
    await supabase.from("projects").update({ is_visible: !p.is_visible }).eq("id", p.id);
    refresh();
  };

  const moveOrder = async (p: Project, direction: "up" | "down") => {
    const list = p.project_type === "completed" ? completed : ongoing;
    const idx = list.findIndex((x) => x.id === p.id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= list.length) return;

    const other = list[swapIdx];
    await Promise.all([
      supabase.from("projects").update({ display_order: other.display_order }).eq("id", p.id),
      supabase.from("projects").update({ display_order: p.display_order }).eq("id", other.id),
    ]);
    refresh();
  };

  const renderTable = (items: Project[], label: string) => (
    <div className="mb-10">
      <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-gradient-teal">{label}</span>
        <Badge variant="secondary" className="text-xs">{items.length}</Badge>
      </h2>
      <div className="glass rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="hidden md:table-cell">Category</TableHead>
              <TableHead className="hidden md:table-cell">Type</TableHead>
              <TableHead className="w-20">Visible</TableHead>
              <TableHead className="w-40 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((p, i) => (
              <TableRow key={p.id}>
                <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                <TableCell className="font-medium">{p.title}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{p.category}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge variant="outline" className="text-[10px]">{p.device_type}</Badge>
                </TableCell>
                <TableCell>
                  <button onClick={() => toggleVisibility(p)} className="text-muted-foreground hover:text-primary transition-colors">
                    {p.is_visible ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => moveOrder(p, "up")} className="p-1 hover:text-primary transition-colors text-muted-foreground" disabled={i === 0}>
                      <ArrowUp size={14} />
                    </button>
                    <button onClick={() => moveOrder(p, "down")} className="p-1 hover:text-primary transition-colors text-muted-foreground" disabled={i === items.length - 1}>
                      <ArrowDown size={14} />
                    </button>
                    <button onClick={() => openEdit(p)} className="p-1 hover:text-primary transition-colors text-muted-foreground">
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => { setDeletingProject(p); setDeleteDialogOpen(true); }}
                      className="p-1 hover:text-destructive transition-colors text-muted-foreground"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  No projects yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-strong border-b border-border px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-lg font-bold">
              <span className="text-gradient-teal">M.R.</span> Admin
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              View Site ↗
            </a>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut size={16} /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl font-bold">Project Management</h2>
          <Button onClick={openCreate}>
            <Plus size={16} /> Add Project
          </Button>
        </div>

        {isLoading ? (
          <p className="text-muted-foreground">Loading projects...</p>
        ) : (
          <>
            {renderTable(completed, "Completed Projects")}
            {renderTable(ongoing, "Ongoing Projects")}
          </>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg glass border-border max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Project" : "Add Project"}</DialogTitle>
            <DialogDescription>
              {editingId ? "Update project details below." : "Fill in the project details."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Title *</label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-secondary/50" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Description</label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-secondary/50" rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Category</label>
                <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-secondary/50" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Industry</label>
                <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="bg-secondary/50" />
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Project URL</label>
              <Input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." className="bg-secondary/50" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Status</label>
                <Select value={form.project_type} onValueChange={(v) => setForm({ ...form, project_type: v as "completed" | "ongoing" })}>
                  <SelectTrigger className="bg-secondary/50"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Device Type</label>
                <Select value={form.device_type} onValueChange={(v) => setForm({ ...form, device_type: v as "web" | "mobile" })}>
                  <SelectTrigger className="bg-secondary/50"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Web</SelectItem>
                    <SelectItem value="mobile">Mobile</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Display Order</label>
                <Input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} className="bg-secondary/50" />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.is_visible} onChange={(e) => setForm({ ...form, is_visible: e.target.checked })} className="accent-primary" />
                  Visible on website
                </label>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Project Image</label>
              <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="bg-secondary/50" />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : editingId ? "Update" : "Create"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-sm glass border-border">
          <DialogHeader>
            <DialogTitle>Delete Project</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "<strong>{deletingProject?.title}</strong>"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

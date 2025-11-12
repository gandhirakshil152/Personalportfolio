"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, ArrowLeft, Save } from "lucide-react";

type Project = {
  id?: string;
  Title: string;
  Description: string;
  Live_link: string;
};

const API_URL = "https://68cb8bb2716562cf5073e3fd.mockapi.io/portfolio";

export const AddProject = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<Project>({
    Title: "",
    Description: "",
    Live_link: "",
  });
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Password protection
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("auth") === "true";
    if (!isAuthenticated) {
      alert("Access denied! Please enter the password first.");
      navigate("/");
    }
  }, [navigate]);

  // ✅ Fetch all projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // ✅ Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Add or Update project
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await fetch(`${API_URL}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        alert("Project updated successfully!");
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        alert("Project added successfully!");
      }
      setForm({ Title: "", Description: "", Live_link: "" });
      setEditId(null);
      const res = await fetch(API_URL);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Error saving project:", err);
    }
  };

  // ✅ Edit project
  const handleEdit = (project: Project) => {
    setForm({
      Title: project.Title,
      Description: project.Description,
      Live_link: project.Live_link,
    });
    setEditId(project.id || null);
  };

  // ✅ Delete project
  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (window.confirm("Are you sure you want to delete this project?")) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  return (
    <section className="min-h-screen bg-gradient-tech py-24 px-6 relative overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-5xl md:text-6xl font-bold font-playfair text-glow text-foreground">
            Manage Projects
          </h2>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/40 text-primary hover:bg-primary/10 transition"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-strong rounded-2xl border border-primary/30 p-8 mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              name="Title"
              placeholder="Project Title"
              value={form.Title}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-background/60 border border-primary/30 focus:ring-2 focus:ring-primary outline-none"
            />
            <input
              type="url"
              name="Live_link"
              placeholder="Live Project URL"
              value={form.Live_link}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-background/60 border border-primary/30 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <textarea
            name="Description"
            placeholder="Project Description"
            value={form.Description}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-background/60 border border-primary/30 focus:ring-2 focus:ring-primary outline-none mb-6"
            rows={4}
          />

          <button
            type="submit"
            className="flex items-center gap-2 bg-primary text-background px-6 py-3 rounded-lg font-medium hover:opacity-90 transition"
          >
            {editId ? <Save className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            {editId ? "Update Project" : "Add Project"}
          </button>
        </form>

        {/* Project List */}
        <div className="glass-strong rounded-2xl border border-primary/30 p-8">
          <h3 className="text-3xl font-playfair mb-6 text-foreground">
            Existing Projects
          </h3>

          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : projects.length === 0 ? (
            <p className="text-muted-foreground">No projects added yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-6 rounded-xl border border-primary/20 glass flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-2xl font-semibold text-primary mb-2">
                      {project.Title}
                    </h4>
                    <p className="text-muted-foreground mb-3">
                      {project.Description}
                    </p>
                    {project.Live_link && (
                      <a
                        href={project.Live_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary underline"
                      >
                        Visit Live
                      </a>
                    )}
                  </div>
                  <div className="flex gap-4 mt-4">
                    <button
                      onClick={() => handleEdit(project)}
                      className="px-4 py-2 rounded-lg bg-primary/20 text-primary font-medium hover:bg-primary/30 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 font-medium hover:bg-red-500/30 transition flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
export default AddProject;
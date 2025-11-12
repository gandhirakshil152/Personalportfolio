"use client";

import { useEffect, useState } from "react";
import { Rocket, Calendar, Sparkles, ExternalLink, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Project = {
  id?: string;
  Title: string;
  Description: string;
  Live_link: string;
};

const fallbackProjects: Project[] = [
  {
    Title: "Coming Soon",
    Description:
      "Every masterpiece starts with a blank canvas. This space holds dreams waiting to be coded, ideas ready to transform into reality.",
    Live_link: "#",
  },
  {
    Title: "My Projects",
    Description:
      "View and manage all your current projects in one place. Click to explore or add new creations to your portfolio.",
    Live_link: "#",
  },
  {
    Title: "Future Innovations",
    Description:
      "The lab is open, experiments are running. Watch this space for groundbreaking projects that merge creativity with cutting-edge tech.",
    Live_link: "#",
  },
];

export const Projects = () => {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [loading, setLoading] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("https://68cb8bb2716562cf5073e3fd.mockapi.io/portfolio");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();

        const projectsWithMyProjects = [
          {
            Title: "My Projects",
            Description:
              "View and manage all your current projects in one place. Click to explore or add new creations to your portfolio.",
            Live_link: "#",
          },
          ...(Array.isArray(data) && data.length > 0 ? data : []),
        ];

        setProjects(projectsWithMyProjects);
      } catch (err) {
        console.error("Error loading projects:", err);
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handlePasswordSubmit = () => {
    // Simple password check (replace "rakshil123" with your own password)
    if (password === "rakshil123") {
      localStorage.setItem("auth", "true");
      setShowPasswordModal(false);
      navigate("/addproject");
    } else {
      alert("Incorrect password!");
    }
  };

  return (
    <section className="py-32 px-6 bg-gradient-tech relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm tracking-widest uppercase font-inter font-medium border border-primary/30 px-4 py-2 rounded-full glass">
              Portfolio
            </span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold mb-6 font-playfair text-glow">
            Lab Experiments
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-inter font-light">
            Projects in progress, ideas taking shape, innovation in motion
          </p>
        </div>

        {/* Project Cards */}
        {loading ? (
          <p className="text-center text-muted-foreground animate-pulse text-lg">
            Loading projects...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id || project.Title}
                className="group glass-strong hover-lift rounded-2xl p-8 border relative overflow-hidden cursor-pointer border-primary/30 hover:border-primary/60"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => {
                  if (project.Title === "My Projects") setShowPasswordModal(true);
                  else if (project.Live_link && project.Live_link !== "#")
                    window.open(project.Live_link, "_blank");
                }}
              >
                {/* Icon */}
                <div
                  className={`absolute top-4 right-4 p-3 rounded-full bg-gradient-to-br ${
                    index % 2 === 0
                      ? "from-cyan-500 to-blue-500"
                      : "from-purple-500 to-pink-500"
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  {project.Title === "My Projects" ? (
                    <Lock className="w-6 h-6 text-background" />
                  ) : index % 3 === 0 ? (
                    <Rocket className="w-6 h-6 text-background" />
                  ) : index % 3 === 1 ? (
                    <Calendar className="w-6 h-6 text-background" />
                  ) : (
                    <Sparkles className="w-6 h-6 text-background" />
                  )}
                </div>

                {/* Text */}
                <div className="relative z-10 mt-4">
                  <h3 className="text-3xl font-semibold mb-4 font-playfair text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.Title}
                  </h3>
                  <p className="text-muted-foreground mb-6 font-inter font-light leading-relaxed min-h-[100px]">
                    {project.Description}
                  </p>

                  {project.Live_link && project.Live_link !== "#" && (
                    <a
                      href={project.Live_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:underline font-medium"
                    >
                      Visit <ExternalLink className="w-4 h-4 ml-1" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center glass-strong rounded-2xl p-8 border border-primary/20">
          <p className="text-lg md:text-xl text-muted-foreground font-inter font-light italic">
            <span className="text-primary font-medium">The portfolio evolves</span> — 
            more experiments, more innovations, more breakthroughs on the horizon.
          </p>
        </div>
      </div>

      {/* 🔐 Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="glass-strong p-8 rounded-2xl border border-primary/30 w-[90%] max-w-md text-center animate-fade-in">
            <h2 className="text-3xl font-playfair mb-4 text-foreground">
              Enter Admin Password
            </h2>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg bg-background/60 border border-primary/30 focus:ring-2 focus:ring-primary outline-none mb-4"
            />
            <div className="flex gap-4 justify-center">
              <button
                onClick={handlePasswordSubmit}
                className="px-6 py-2 rounded-lg bg-primary text-background font-medium hover:opacity-90 transition"
              >
                Continue
              </button>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="px-6 py-2 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

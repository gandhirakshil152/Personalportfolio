import { Github, Linkedin, Twitter, Terminal } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 border-t border-primary/20 bg-gradient-tech relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-bg opacity-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="flex items-center gap-3">
            <div className="glass p-3 rounded-full border border-primary/30">
              <Terminal className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-foreground font-inter font-medium text-lg">Rakshil</p>
              <p className="text-muted-foreground font-inter font-light text-sm">
                Building tomorrow, today
              </p>
            </div>
          </div>
          
          {/* Social links */}
          <div className="flex gap-4">
            {[
              { icon: Github, label: "GitHub", href: "#" },
              { icon: Linkedin, label: "LinkedIn", href: "#" },
              { icon: Twitter, label: "Twitter", href: "#" },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="glass p-3 rounded-full border border-primary/20 hover:border-primary/50 hover:scale-110 transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              );
            })}
          </div>
        </div>
        
        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8" />
        
        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-muted-foreground font-inter font-light">
            © {currentYear} Rakshil. <span className="text-primary">Learning. Building. Growing.</span>
          </p>
          
          <p className="text-muted-foreground font-inter font-light italic">
            Crafted with <span className="text-primary">code</span>, <span className="text-accent">creativity</span>, and <span className="text-primary">curiosity</span>
          </p>
        </div>
      </div>
      
      {/* Ambient glow effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-24 bg-primary/10 blur-3xl" />
    </footer>
  );
};

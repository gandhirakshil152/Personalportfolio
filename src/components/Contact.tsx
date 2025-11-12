import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, Zap } from "lucide-react";

export const Contact = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl">
          <div className="absolute inset-0 bg-gradient-glow opacity-20 blur-3xl animate-glow-pulse" />
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-glow-pulse" />
              <div className="relative glass-strong p-6 rounded-full border border-primary/30">
                <Zap className="w-12 h-12 text-primary" />
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <span className="text-primary text-sm tracking-widest uppercase font-inter font-medium border border-primary/30 px-4 py-2 rounded-full glass">
              Get In Touch
            </span>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-bold mb-8 font-playfair text-glow">
            Let's Build Together
          </h2>
          
          <div className="glass-strong rounded-3xl p-12 border border-primary/30 mb-12">
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed font-inter font-light">
                I'm currently in my <span className="text-primary font-medium">learning and exploration phase</span>—
                not taking on client work, but always open to meaningful conversations.
              </p>
              
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center py-6">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  <span className="text-muted-foreground font-inter">Tech Discussions</span>
                </div>
                <div className="hidden md:block w-px h-6 bg-border" />
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-accent" />
                  <span className="text-muted-foreground font-inter">Idea Exchange</span>
                </div>
                <div className="hidden md:block w-px h-6 bg-border" />
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-primary" />
                  <span className="text-muted-foreground font-inter">Collaboration</span>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground font-inter font-light italic">
                Coffee chats, brainstorming sessions, community building—that's where I thrive.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <Button 
              size="lg" 
              className="text-lg px-12 py-7 shadow-neon hover:shadow-purple transition-all duration-500 bg-gradient-to-r from-primary to-accent hover:scale-105 border border-primary/30 rounded-full group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Mail className="mr-2 w-5 h-5 relative z-10" />
              <span className="relative z-10">Initiate Contact</span>
            </Button>
            
            <p className="text-sm text-muted-foreground font-inter">
              Drop a message at{" "}
              <a 
                href="mailto:hello@rakshil.dev" 
                className="text-primary hover:text-accent transition-colors font-medium underline underline-offset-4"
              >
                hello@rakshil.dev
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

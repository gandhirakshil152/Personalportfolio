import { ArrowDown, Sparkles } from "lucide-react";
import heroBackground from "@/assets/hero-tech-background.jpg";

export const Hero = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background/95" />
      
      {/* Floating particles effect */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="glass-strong px-6 py-2 rounded-full border border-primary/30 animate-glow-pulse">
              <p className="text-primary text-sm tracking-widest uppercase font-inter font-medium flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Creative Technologist
              </p>
            </div>
          </div>
          
          <h1 className="text-8xl md:text-9xl font-bold mb-8 text-glow font-playfair bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Rakshil
          </h1>
          
          <p className="text-xl md:text-3xl text-foreground/80 max-w-4xl mx-auto leading-relaxed font-inter font-light mb-12">
            Architecting the future through code, community, and creativity.
            <br />
            <span className="text-primary text-2xl md:text-4xl font-medium block mt-4">
              Where technology meets imagination.
            </span>
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            {['Final Year BCA', 'Event Organizer', 'Tech Builder'].map((tag, idx) => (
              <span 
                key={tag}
                className="glass px-6 py-3 rounded-full text-sm border-glow hover-glow hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${idx * 0.55}s` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-float">
          {/* <div className="glass-strong p-3 rounded-full border border-primary/20">
            <ArrowDown className="w-6 h-6 text-primary" />
          </div> */}
        </div>
      </div>
    </section>
  );
};

import { Brain, Lightbulb, Users } from "lucide-react";

export const About = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Ambient background effect */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="animate-fade-in">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm tracking-widest uppercase font-inter font-medium border border-primary/30 px-4 py-2 rounded-full glass">
                The Story
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-bold mb-8 font-playfair text-glow-purple">
              The Journey
            </h2>
          </div>
          
          <div className="glass-strong rounded-3xl p-12 border border-primary/20 mb-12">
            <div className="space-y-8 text-lg md:text-xl leading-relaxed text-foreground/90 font-inter font-light">
              <p className="text-2xl md:text-3xl font-playfair italic text-primary/90 text-center mb-8">
                "In the intersection of code and creativity, we find innovation."
              </p>
              
              <p>
                I'm in my final year of BCA, standing at the edge of endless possibilities. 
                Every algorithm I master, every event I orchestrate, every project I breathe life into—
                it's all part of understanding how <span className="text-primary font-medium">technology shapes tomorrow</span>.
              </p>
              
              <p>
                As a <span className="text-accent font-medium">creative technologist</span>, I don't 
                just write code—I architect experiences. I think about the stories behind every interaction, 
                the human moments that make technology meaningful, and the communities that thrive when 
                innovation meets intention.
              </p>
            </div>
          </div>

          {/* Three pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "Learning",
                description: "Constantly evolving, always curious about what's next",
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: Lightbulb,
                title: "Building",
                description: "Transforming ideas into tangible digital experiences",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: Users,
                title: "Organizing",
                description: "Bringing communities together through tech and creativity",
                color: "from-green-500 to-emerald-500",
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={pillar.title}
                  className="glass rounded-2xl p-8 border border-primary/20 hover:border-primary/50 hover-lift text-center group"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${pillar.color} mb-4 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-8 h-8 text-background" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 font-playfair text-primary">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground font-inter font-light">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <p className="text-xl md:text-2xl text-muted-foreground font-inter font-light italic">
              This is my <span className="text-primary font-medium">season of becoming</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

import { Code2, Palette, Server, Smartphone, Cpu, Monitor, FileCode2, Braces } from "lucide-react";

const skills = [
  {
    name: "React",
    description: "Building dynamic, reactive interfaces",
    icon: Code2,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    name: "Tailwind CSS",
    description: "Crafting beautiful, responsive designs",
    icon: Palette,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Node.js",
    description: "Server-side architecture & APIs",
    icon: Server,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    name: "Flutter",
    description: "Cross-platform mobile experiences",
    icon: Smartphone,
    gradient: "from-sky-500 to-blue-500",
  },
  {
    name: "C",
    description: "System fundamentals & core logic",
    icon: Cpu,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "JavaScript",
    description: "Dynamic, interactive experiences on websites and web applications",
    icon: Monitor,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    name: "HTML",
    description: "Structuring the web’s semantic foundation",
    icon: FileCode2,
    gradient: "from-orange-500 to-red-500",
  },
  {
    name: "Java",
    description: "Robust, object-oriented programming for scalable applications",
    icon: Braces,
    gradient: "from-red-500 to-amber-500",
  },
];

export const Skills = () => {
  return (
    <section className="py-32 px-6 bg-gradient-tech relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm tracking-widest uppercase font-inter font-medium border border-primary/30 px-4 py-2 rounded-full glass">
              Tech Stack
            </span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold mb-6 font-playfair text-glow">
            My Arsenal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-inter font-light">
            Tools and technologies I wield to build the future
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="group glass-strong hover-lift cursor-pointer rounded-2xl p-8 border border-primary/20 hover:border-primary/50 transition-all duration-500 relative overflow-hidden"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Animated border glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-glow-pulse" 
                     style={{ boxShadow: '0 0 30px hsl(189 100% 56% / 0.3) inset' }} 
                />
                
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${skill.gradient} mb-4 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-8 h-8 text-background" />
                  </div>
                  
                  <h3 className="text-3xl font-semibold mb-3 font-playfair text-foreground group-hover:text-primary transition-colors duration-300">
                    {skill.name}
                  </h3>
                  <p className="text-muted-foreground font-inter font-light leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

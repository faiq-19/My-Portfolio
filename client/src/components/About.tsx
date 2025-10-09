import { Card } from "@/components/ui/card";
import { Code2, Lightbulb, Rocket, Gamepad2 } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Developer",
      description: "Building scalable web applications with modern frameworks"
    },
    {
      icon: Gamepad2,
      title: "Game Developer",
      description: "Teaching Unity & C# game development with hands-on projects"
    },
    {
      icon: Lightbulb,
      title: "AI Integration",
      description: "Creating intelligent solutions with OpenAI and automation"
    },
    {
      icon: Rocket,
      title: "Agile Mindset",
      description: "Delivering production-ready features in collaborative teams"
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">
            About Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-foreground">
                I'm Muhammad Faiq, an Associate Software Engineer at NextKodes and a recent Computer Science 
                graduate from FAST NUCES, Pakistan. I specialize in building AI-powered applications and 
                automating complex workflows using modern web technologies.
              </p>
              <p className="text-lg text-muted-foreground">
                At NextKodes, I've developed AI-powered chatbot APIs using OpenAI LLMs, built automated 
                customer feedback systems with Next.js and Twilio, and worked in Agile environments to 
                deliver production-ready features. I'm passionate about full-stack development, AI integration, 
                and creating impactful solutions.
              </p>
              <p className="text-lg text-muted-foreground">
                Beyond my role as a software engineer, I also teach Visual Programming and Unity Game 
                Development at Algorithmics, helping students develop problem-solving skills and build 
                interactive projects.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 via-purple-500/10 to-primary/5 p-8 relative overflow-hidden border-2 border-primary/20">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-500 to-primary"></div>
                
                <div className="space-y-6 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                      <Code2 className="h-6 w-6 text-primary" />
                      Profile Stats
                    </h3>
                    <div className="h-0.5 w-12 bg-primary rounded-full"></div>
                  </div>

                  <div className="space-y-4 flex-1 flex flex-col justify-center">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Experience</span>
                      <span className="font-bold text-primary">2+ Years</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-primary to-purple-500 rounded-full"></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Projects Completed</span>
                      <span className="font-bold text-primary">5+</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-gradient-to-r from-primary to-purple-500 rounded-full"></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Technologies</span>
                      <span className="font-bold text-primary">15+</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[95%] bg-gradient-to-r from-primary to-purple-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/20">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">B.Sc.</div>
                      <div className="text-xs text-muted-foreground">Computer Science</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">FAST</div>
                      <div className="text-xs text-muted-foreground">NUCES</div>
                    </div>
                  </div>
                </div>

                <Gamepad2 className="h-16 w-16 text-primary/5 absolute -bottom-2 -right-2" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="p-6 hover-elevate transition-all duration-300 hover:scale-105" data-testid={`card-highlight-${index}`}>
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <highlight.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground text-sm">{highlight.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

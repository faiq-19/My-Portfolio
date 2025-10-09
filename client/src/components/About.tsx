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
                I'm Muhammad Faiq, an Associate Software Engineer at Nextcodes and a recent Computer Science 
                graduate from FAST NUCES, Pakistan. I specialize in building AI-powered applications and 
                automating complex workflows using modern web technologies.
              </p>
              <p className="text-lg text-muted-foreground">
                At Nextcodes, I've developed AI-powered chatbot APIs using OpenAI LLMs, built automated 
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
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 via-purple-500/10 to-primary/5 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Gamepad2 className="h-24 w-24 text-primary/30 absolute top-8 left-8 rotate-12" />
                  <Code2 className="h-32 w-32 text-primary z-10" />
                  <Lightbulb className="h-20 w-20 text-primary/30 absolute bottom-8 right-8 -rotate-12" />
                </div>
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

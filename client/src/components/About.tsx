import { Card } from "@/components/ui/card";
import { Code2, Lightbulb, Rocket } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and well-documented code"
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Analytical approach to complex technical challenges"
    },
    {
      icon: Rocket,
      title: "Fast Learner",
      description: "Constantly exploring new technologies and best practices"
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
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Code2 className="h-32 w-32 text-primary" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="p-6 hover-elevate" data-testid={`card-highlight-${index}`}>
                <highlight.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

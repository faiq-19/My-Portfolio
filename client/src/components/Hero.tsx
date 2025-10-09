import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Gamepad2, Code2, Sparkles } from "lucide-react";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <ParticleBackground />
      
      <div className="absolute top-20 left-10 opacity-10 animate-pulse">
        <Gamepad2 className="h-32 w-32 text-primary" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-10 animate-pulse delay-1000">
        <Code2 className="h-32 w-32 text-primary" />
      </div>
      <div className="absolute top-1/3 right-1/4 opacity-10">
        <Sparkles className="h-24 w-24 text-primary animate-spin" style={{ animationDuration: '8s' }} />
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tight">
              Muhammad Faiq
            </h1>
            <p className="text-2xl lg:text-3xl text-muted-foreground">
              Associate Software Engineer at <span className="text-primary font-semibold">NextKodes</span>
            </p>
          </div>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Computer Science graduate skilled in Full-Stack Development, AI integration, and workflow automation.
            Passionate about building impactful applications using modern web technologies and cloud-based solutions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('projects')}
              data-testid="button-view-projects"
            >
              View Projects
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('contact')}
              data-testid="button-contact"
            >
              Get in Touch
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 pt-8">
            <Button 
              size="icon" 
              variant="ghost"
              asChild
              data-testid="link-github"
            >
              <a href="https://github.com/faiq-19" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button 
              size="icon" 
              variant="ghost"
              asChild
              data-testid="link-linkedin"
            >
              <a href="https://linkedin.com/in/muhammad-faiq-2461a9247" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button 
              size="icon" 
              variant="ghost"
              asChild
              data-testid="link-email"
            >
              <a href="mailto:muhammad.faiq.3.2004@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="pt-12">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scrollToSection('about')}
              className="animate-bounce"
              data-testid="button-scroll-down"
            >
              <ArrowDown className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

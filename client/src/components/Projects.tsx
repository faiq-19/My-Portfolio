import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

//todo: remove mock functionality
const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with product management, cart functionality, and secure checkout process.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates, team collaboration, and progress tracking.",
    technologies: ["TypeScript", "Express", "WebSocket", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Portfolio Generator",
    description: "Dynamic portfolio website generator with customizable themes and responsive design templates.",
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather tracking application with location-based forecasts and interactive visualizations.",
    technologies: ["React", "Chart.js", "OpenWeather API"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Blog CMS",
    description: "Content management system for blogging with markdown support, SEO optimization, and analytics.",
    technologies: ["React", "Firebase", "Markdown"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Chat Application",
    description: "Real-time messaging platform with group chats, file sharing, and end-to-end encryption.",
    technologies: ["Socket.io", "Node.js", "Redis"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card key={index} className="flex flex-col hover-elevate" data-testid={`card-project-${index}`}>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="font-mono text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-2 flex-wrap">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    asChild
                    data-testid={`button-live-${index}`}
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    asChild
                    data-testid={`button-github-${index}`}
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

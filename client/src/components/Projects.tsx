import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Wordless Spy",
    description: "Multiplayer spy game with real-time rooms and OpenAI-powered word generation. Game logic entirely automated via n8n workflows.",
    technologies: ["Ruby on Rails", "OpenAI API", "n8n"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "HR Management System",
    description: "Final year project for Sindh Emergency Rescue Service (1122) managing payroll, attendance, and employee data with AI-powered chatbot and resume parsing.",
    technologies: ["ASP.NET", "ReactJS", "SQL"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Automation Testing Framework",
    description: "Selenium-based automation testing framework to validate website features efficiently with comprehensive test coverage.",
    technologies: ["Selenium", "C#"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Voice Recognition System",
    description: "Voice-activated task execution system built with machine learning for natural language processing and command recognition.",
    technologies: ["Python", "TensorFlow"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Portfolio Management System",
    description: "Database-driven application to manage and track user portfolios with comprehensive data analysis and reporting.",
    technologies: ["MySQL", "Django"],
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
              <Card key={index} className="flex flex-col hover-elevate transition-all duration-300 hover:scale-105 hover:shadow-lg" data-testid={`card-project-${index}`}>
                <CardHeader>
                  <div className="h-2 w-16 bg-gradient-to-r from-primary to-purple-500 rounded-full mb-4"></div>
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

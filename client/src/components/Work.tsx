import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

//todo: remove mock functionality
const experiences = [
  {
    company: "NextKodes",
    role: "Associate Software Engineer",
    period: "2023 - Present",
    description: "Contributing to the development of enterprise-level web applications and microservices architecture.",
    achievements: [
      "Developed and maintained full-stack features using React and Node.js",
      "Collaborated with cross-functional teams to deliver high-quality software",
      "Participated in code reviews and improved team coding standards",
      "Optimized application performance, reducing load times by 40%"
    ],
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS"]
  }
];

export default function Work() {
  return (
    <section id="work" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">
            Work Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-experience-${index}`}>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-2">
                      <CardTitle className="text-2xl flex items-center gap-2">
                        <Briefcase className="h-6 w-6 text-primary" />
                        {experience.role}
                      </CardTitle>
                      <CardDescription className="text-lg font-semibold text-foreground">
                        {experience.company}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {experience.period}
                    </Badge>
                  </div>
                  <CardDescription className="text-base pt-2">
                    {experience.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex gap-2 text-muted-foreground">
                          <span className="text-primary mt-1.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="font-mono">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

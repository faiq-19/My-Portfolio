import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "NextKodes",
    role: "Associate Software Engineer",
    period: "Jun 2025 - Present",
    description: "Building AI-powered applications and automated workflows in an Agile environment.",
    achievements: [
      "Built AI-powered chatbot API (Carity) using OpenAI LLMs with query decomposition, tool calls, multi-modal outputs, and confidence-based filtering",
      "Developed CXB Auto with Next.js, Twilio, and Vapi; automated customer feedback calls via AI and generated quarterly dealer reports",
      "Automated complex workflows using n8n for seamless integration and process optimization",
      "Collaborated with product managers and team members to deliver production-ready features"
    ],
    technologies: ["Next.js", "OpenAI API", "Twilio", "Vapi", "n8n", "ReactJS"]
  },
  {
    company: "Algorithmics",
    role: "Programming & Unity Instructor",
    period: "Mar 2024 - Present",
    description: "Teaching Visual Programming and Unity Game Development with emphasis on problem-solving and interactive learning.",
    achievements: [
      "Taught C# programming and Unity game development fundamentals",
      "Designed interactive project-based curriculum emphasizing game mechanics",
      "Mentored students in problem-solving and software development best practices",
      "Created engaging learning experiences for students of various skill levels"
    ],
    technologies: ["C#", "Unity", "Visual Programming"]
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
              <Card key={index} className="hover-elevate transition-all duration-300 hover:shadow-xl border-l-4 border-l-primary" data-testid={`card-experience-${index}`}>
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

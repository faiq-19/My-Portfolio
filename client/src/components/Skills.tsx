import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Wrench, Cloud } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["C", "C++", "C#", "Python", "JavaScript", "Java", "Ruby"]
  },
  {
    title: "Frameworks & Web",
    icon: Database,
    skills: ["ASP.NET", "ReactJS", "Next.js", "Django", "Ruby on Rails"]
  },
  {
    title: "AI & Automation",
    icon: Wrench,
    skills: ["OpenAI API", "Twilio", "Vapi", "n8n Workflows", "Selenium", "TensorFlow"]
  },
  {
    title: "Database & Tools",
    icon: Cloud,
    skills: ["MySQL", "SQL Server", "LaTeX", "Photoshop", "Illustrator"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-skill-category-${index}`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <category.icon className="h-5 w-5 text-primary" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary"
                        className="font-mono text-xs"
                        data-testid={`badge-skill-${index}-${skillIndex}`}
                      >
                        {skill}
                      </Badge>
                    ))}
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

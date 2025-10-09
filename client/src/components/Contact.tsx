import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, MessageSquare } from "lucide-react";

export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "muhammad.faiq.3.2004@gmail.com",
      href: "mailto:muhammad.faiq.3.2004@gmail.com"
    },
    {
      icon: Github,
      title: "GitHub",
      value: "github.com/faiq-19",
      href: "https://github.com/faiq-19"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/muhammad-faiq-2461a9247",
      href: "https://linkedin.com/in/muhammad-faiq-2461a9247"
    }
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300 hover:scale-105" data-testid={`card-contact-${index}`}>
                <CardHeader>
                  <method.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">{method.title}</CardTitle>
                  <CardDescription className="break-all">
                    {method.value}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    asChild
                    data-testid={`button-contact-${index}`}
                  >
                    <a href={method.href} target="_blank" rel="noopener noreferrer">
                      Connect
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="hover-elevate transition-all duration-300 hover:shadow-xl bg-gradient-to-br from-card to-primary/5">
            <CardHeader className="text-center">
              <div className="rounded-full bg-primary/10 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-10 w-10 text-primary" />
              </div>
              <CardTitle>Let's Collaborate</CardTitle>
              <CardDescription>
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button 
                size="lg"
                asChild
                data-testid="button-send-email"
              >
                <a href="mailto:muhammad.faiq.3.2004@gmail.com">
                  <Mail className="h-5 w-5 mr-2" />
                  Send Email
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

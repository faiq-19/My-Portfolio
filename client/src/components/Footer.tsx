import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm text-muted-foreground">
                © {currentYear} Muhammad Faiq. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                size="icon" 
                variant="ghost"
                asChild
                data-testid="footer-link-github"
              >
                <a href="https://github.com/faiq-19" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                asChild
                data-testid="footer-link-linkedin"
              >
                <a href="https://linkedin.com/in/muhammad-faiq-2461a9247" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                asChild
                data-testid="footer-link-email"
              >
                <a href="mailto:muhammad.faiq.3.2004@gmail.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

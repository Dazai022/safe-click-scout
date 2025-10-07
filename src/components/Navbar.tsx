import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-gradient-hero p-2">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">PhishGuard</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("analyzer")}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Scanner
            </button>
            <button
              onClick={() => scrollToSection("report")}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Report
            </button>
            <Button 
              size="sm"
              className="bg-gradient-hero"
              onClick={() => scrollToSection("analyzer")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

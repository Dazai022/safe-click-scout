import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-hero opacity-5" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary animate-fade-in">
            <Shield className="h-4 w-4" />
            Advanced Threat Detection
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl animate-fade-in">
            Protect Yourself from{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Phishing Attacks
            </span>
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground md:text-xl animate-fade-in">
            Analyze URLs and emails in real-time. Detect suspicious patterns. Report threats.
            Stay safe online with our advanced phishing detection tool.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-gradient-hero shadow-glow transition-all hover:shadow-xl hover:scale-105"
            >
              Start Scanning
            </Button>
            <Link to="/learn-more">
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/20 hover:bg-primary/5"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

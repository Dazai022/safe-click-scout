import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PhishingAnalyzer } from "@/components/PhishingAnalyzer";
import { StatsSection } from "@/components/StatsSection";
import { SecurityTips } from "@/components/SecurityTips";
import { ReportForm } from "@/components/ReportForm";

const Index = () => {
  const scrollToAnalyzer = () => {
    const element = document.getElementById("analyzer");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero onGetStarted={scrollToAnalyzer} />
      <PhishingAnalyzer />
      <StatsSection />
      <SecurityTips />
      <ReportForm />
      
      <footer className="border-t border-border bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 PhishGuard. Protecting users from phishing threats.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

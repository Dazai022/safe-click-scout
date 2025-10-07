import { useState } from "react";
import { AlertCircle, CheckCircle, ShieldAlert, Mail, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type ThreatLevel = "safe" | "suspicious" | "dangerous";

interface AnalysisResult {
  level: ThreatLevel;
  score: number;
  indicators: string[];
  recommendation: string;
}

export const PhishingAnalyzer = () => {
  const [urlInput, setUrlInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState("url");

  const analyzeInput = (text: string, type: "url" | "email"): AnalysisResult => {
    const indicators: string[] = [];
    let score = 0;

    // Common phishing patterns
    const suspiciousPatterns = {
      url: [
        { pattern: /http:\/\//i, message: "Uses unsecure HTTP protocol", weight: 30 },
        { pattern: /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/i, message: "Contains IP address instead of domain", weight: 40 },
        { pattern: /-.*(paypal|amazon|apple|microsoft|google|facebook)/i, message: "Suspicious domain name mimicking known brand", weight: 50 },
        { pattern: /@/i, message: "Contains @ symbol (URL obfuscation)", weight: 35 },
        { pattern: /\.(tk|ml|ga|cf|gq)$/i, message: "Uses suspicious top-level domain", weight: 40 },
        { pattern: /[0-9]{5,}/i, message: "Contains suspicious number sequences", weight: 25 },
      ],
      email: [
        { pattern: /urgent|verify|suspended|action required|confirm/i, message: "Uses urgent/pressure language", weight: 30 },
        { pattern: /click here|download|verify account/i, message: "Contains suspicious call-to-action", weight: 35 },
        { pattern: /prize|winner|congratulations/i, message: "Contains too-good-to-be-true language", weight: 40 },
        { pattern: /password|banking|credit card/i, message: "Requests sensitive information", weight: 45 },
        { pattern: /from:.*@(?!.*\.(com|org|net|gov|edu))/i, message: "Sender uses suspicious email domain", weight: 35 },
      ],
    };

    const patterns = type === "url" ? suspiciousPatterns.url : suspiciousPatterns.email;

    patterns.forEach(({ pattern, message, weight }) => {
      if (pattern.test(text)) {
        indicators.push(message);
        score += weight;
      }
    });

    // Determine threat level
    let level: ThreatLevel = "safe";
    let recommendation = "No immediate threats detected. Always stay vigilant online.";

    if (score >= 80) {
      level = "dangerous";
      recommendation = "High risk detected! Do NOT interact with this content. Report immediately.";
    } else if (score >= 40) {
      level = "suspicious";
      recommendation = "Suspicious indicators found. Proceed with extreme caution and verify authenticity.";
    }

    return { level, score: Math.min(score, 100), indicators, recommendation };
  };

  const handleAnalyze = () => {
    const currentInput = activeTab === "url" ? urlInput : emailInput;
    if (!currentInput.trim()) {
      toast.error("Please enter a URL or email content to analyze");
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis delay
    setTimeout(() => {
      const result = analyzeInput(currentInput, activeTab as "url" | "email");
      setResult(result);
      setIsAnalyzing(false);
      
      if (result.level === "dangerous") {
        toast.error("Dangerous threat detected!");
      } else if (result.level === "suspicious") {
        toast.warning("Suspicious content detected");
      } else {
        toast.success("Analysis complete");
      }
    }, 1500);
  };

  const getThreatColor = (level: ThreatLevel): "default" | "destructive" | "outline" | "secondary" => {
    switch (level) {
      case "safe": return "secondary";
      case "suspicious": return "outline";
      case "dangerous": return "destructive";
    }
  };

  const getThreatIcon = (level: ThreatLevel) => {
    switch (level) {
      case "safe": return <CheckCircle className="h-8 w-8" />;
      case "suspicious": return <AlertCircle className="h-8 w-8" />;
      case "dangerous": return <ShieldAlert className="h-8 w-8" />;
    }
  };

  return (
    <section id="analyzer" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Phishing Detection Scanner
            </h2>
            <p className="text-muted-foreground">
              Analyze URLs and email content for potential phishing threats
            </p>
          </div>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Content Analysis</CardTitle>
              <CardDescription>
                Enter a URL or paste email content below for real-time threat analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="url" className="gap-2">
                    <LinkIcon className="h-4 w-4" />
                    URL
                  </TabsTrigger>
                  <TabsTrigger value="email" className="gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="url" className="mt-4">
                  <Textarea
                    placeholder="Enter URL to analyze (e.g., https://example.com/login)"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="min-h-[100px]"
                  />
                </TabsContent>
                <TabsContent value="email" className="mt-4">
                  <Textarea
                    placeholder="Paste email content here..."
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="min-h-[200px]"
                  />
                </TabsContent>
              </Tabs>

              <Button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing}
                className="w-full bg-gradient-hero"
              >
                {isAnalyzing ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze for Threats"
                )}
              </Button>

              {isAnalyzing && (
                <div className="mt-6 overflow-hidden rounded-lg bg-muted/50">
                  <div className="h-1 bg-gradient-scan animate-scan" />
                </div>
              )}

              {result && !isAnalyzing && (
                <div className="mt-6 animate-fade-in space-y-4">
                  <div className={`flex items-center gap-4 rounded-lg border-2 p-4 ${
                    result.level === "safe" ? "border-success bg-success/5" :
                    result.level === "suspicious" ? "border-warning bg-warning/5" :
                    "border-destructive bg-destructive/5"
                  }`}>
                    <div className={`${
                      result.level === "safe" ? "text-success" :
                      result.level === "suspicious" ? "text-warning" :
                      "text-destructive"
                    }`}>
                      {getThreatIcon(result.level)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg capitalize">
                          {result.level} Content
                        </h3>
                        <Badge variant={getThreatColor(result.level)}>
                          Risk Score: {result.score}%
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {result.recommendation}
                      </p>
                    </div>
                  </div>

                  {result.indicators.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Detected Indicators</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {result.indicators.map((indicator, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <AlertCircle className="h-4 w-4 mt-0.5 text-destructive flex-shrink-0" />
                              <span>{indicator}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

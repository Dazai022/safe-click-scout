import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, AlertTriangle, Lock, Eye, Mail, Link as LinkIcon, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const LearnMore = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <Link to="/">
          <Button variant="outline" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="mx-auto max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Shield className="h-16 w-16 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Understanding Phishing Attacks
            </h1>
            <p className="text-xl text-muted-foreground">
              Learn how to protect yourself from one of the most common cyber threats
            </p>
          </div>

          {/* What is Phishing */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-warning" />
                What is Phishing?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Phishing is a type of cyber attack where criminals impersonate legitimate organizations 
                or individuals to trick you into revealing sensitive information such as passwords, 
                credit card numbers, or personal data.
              </p>
              <p className="text-muted-foreground">
                These attacks commonly occur through email, text messages, phone calls, or fake websites 
                that look almost identical to real ones.
              </p>
            </CardContent>
          </Card>

          {/* How Harmful is Phishing */}
          <Card className="shadow-card border-destructive/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-destructive" />
                How Harmful is Phishing?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground font-semibold">
                Phishing attacks can have devastating consequences:
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">•</span>
                  <span><strong>Financial Loss:</strong> Stolen credit card information can lead to unauthorized purchases and drained bank accounts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">•</span>
                  <span><strong>Identity Theft:</strong> Personal information can be used to open fraudulent accounts in your name</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">•</span>
                  <span><strong>Data Breaches:</strong> Corporate phishing attacks can compromise entire organizations and thousands of customers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">•</span>
                  <span><strong>Malware Infection:</strong> Phishing links can install harmful software on your devices</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">•</span>
                  <span><strong>Reputation Damage:</strong> Compromised accounts can be used to spread scams to your contacts</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Common Phishing Techniques */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-6 w-6 text-primary" />
                Common Phishing Techniques
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">Email Phishing</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Fake emails pretending to be from banks, government agencies, or popular services asking you to click links or provide information.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <LinkIcon className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">Spear Phishing</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Targeted attacks using personal information to make the scam more convincing and trustworthy.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">Clone Phishing</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Legitimate emails are copied and resent with malicious links replacing the original ones.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">Website Spoofing</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Fake websites designed to look identical to legitimate sites to steal login credentials.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Warning Signs */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Warning Signs of Phishing</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <span>Urgent language pressuring you to act immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <span>Suspicious sender email addresses with misspellings or odd domains</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <span>Requests for personal information or login credentials</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <span>Links that don't match the claimed destination (hover to check)</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <span>Poor grammar, spelling mistakes, or unprofessional formatting</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <span>Too-good-to-be-true offers or prizes</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Protection Tips */}
          <Card className="shadow-card border-success/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-6 w-6 text-success" />
                How to Protect Yourself
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Always verify the sender before clicking links or downloading attachments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Look for HTTPS and the padlock icon in the browser address bar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Use strong, unique passwords for each account and enable two-factor authentication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Keep your software and operating system updated</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Never provide sensitive information through email or suspicious websites</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Use our phishing detection tool to scan suspicious URLs and emails</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center space-y-4 pt-8">
            <h2 className="text-2xl font-bold text-foreground">
              Stay Protected with PhishGuard
            </h2>
            <p className="text-muted-foreground">
              Use our free scanning tool to detect phishing attempts before they harm you
            </p>
            <Link to="/#analyzer">
              <Button size="lg" className="bg-gradient-hero shadow-glow">
                Start Scanning Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnMore;

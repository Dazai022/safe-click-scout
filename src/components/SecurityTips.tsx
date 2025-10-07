import { Lock, Eye, ShieldCheck, Link as LinkIcon, Mail, UserCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tips = [
  {
    icon: LinkIcon,
    title: "Verify URLs Carefully",
    description: "Always check the URL before clicking. Look for misspellings, extra characters, or unusual domains.",
  },
  {
    icon: Lock,
    title: "Look for HTTPS",
    description: "Legitimate websites use HTTPS (the lock icon). Never enter sensitive information on HTTP sites.",
  },
  {
    icon: Mail,
    title: "Be Skeptical of Emails",
    description: "Verify sender addresses. Phishers often use emails that look similar to legitimate ones.",
  },
  {
    icon: Eye,
    title: "Check for Urgency",
    description: "Phishing attempts often create false urgency. Take time to verify before acting.",
  },
  {
    icon: UserCheck,
    title: "Enable 2FA",
    description: "Two-factor authentication adds an extra layer of security to your accounts.",
  },
  {
    icon: ShieldCheck,
    title: "Keep Software Updated",
    description: "Regular updates patch security vulnerabilities that phishers might exploit.",
  },
];

export const SecurityTips = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Stay Safe Online
          </h2>
          <p className="text-muted-foreground">
            Essential security tips to protect yourself from phishing attacks
          </p>
        </div>

        <div className="mx-auto max-w-6xl grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip) => (
            <Card key={tip.title} className="shadow-card transition-all hover:shadow-glow">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 w-fit">
                  <tip.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{tip.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{tip.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

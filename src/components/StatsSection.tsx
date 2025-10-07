import { Shield, TrendingDown, Users, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    icon: Shield,
    label: "Scans Performed",
    value: "1.2M+",
    description: "Total threat analyses",
  },
  {
    icon: AlertTriangle,
    label: "Threats Detected",
    value: "47K+",
    description: "Phishing attempts blocked",
  },
  {
    icon: Users,
    label: "Protected Users",
    value: "250K+",
    description: "Community members",
  },
  {
    icon: TrendingDown,
    label: "Success Rate",
    value: "98.7%",
    description: "Detection accuracy",
  },
];

export const StatsSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Trusted by Thousands
          </h2>
          <p className="text-muted-foreground">
            Real-time statistics from our phishing detection platform
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="shadow-card transition-all hover:shadow-glow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-3">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="mb-1 text-3xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="mb-2 font-semibold text-foreground">
                    {stat.label}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

import { Search, UserCheck, MessageSquare, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      step: "1",
      title: "Search & Browse",
      description: "Find agents by location, specialty, or community rating"
    },
    {
      icon: UserCheck,
      step: "2",
      title: "Verify & Compare",
      description: "Check URA licenses, read reviews, and compare options"
    },
    {
      icon: MessageSquare,
      step: "3",
      title: "Request Quote",
      description: "Contact agents directly via phone, WhatsApp, or form"
    },
    {
      icon: Truck,
      step: "4",
      title: "Ship with Confidence",
      description: "Work with vetted professionals you can trust"
    }
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3 text-foreground">How It Works</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Find and connect with trusted clearing agents in 4 simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="relative border-ura-blue/10 bg-card shadow-sm hover:shadow-lg transition-all group"
              >
                <CardContent className="p-6 text-center">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-ura-gold text-ura-navy font-bold flex items-center justify-center text-sm shadow-md">
                    {item.step}
                  </div>

                  <div className="inline-flex items-center justify-center w-14 h-14 mb-4 mt-2 rounded-xl bg-ura-blue/10 group-hover:bg-ura-blue/20 transition-colors">
                    <Icon className="w-7 h-7 text-ura-blue" />
                  </div>

                  <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

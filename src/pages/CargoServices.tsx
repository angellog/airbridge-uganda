import { Package, Clock, Shield, TrendingDown, Plane, Globe, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CargoServices = () => {
  const features = [
    {
      icon: TrendingDown,
      title: "Competitive Pricing",
      description: "Best rates in the market with transparent pricing structure",
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Standard 14-day delivery, express 7-day options available",
    },
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Your cargo is insured and handled with professional care",
    },
    {
      icon: Package,
      title: "Any Package Size",
      description: "From small parcels to large shipments up to 500kg",
    },
    {
      icon: Plane,
      title: "Direct Flights",
      description: "Regular scheduled flights to Uganda via major carriers",
    },
    {
      icon: Globe,
      title: "Tracking Service",
      description: "Real-time tracking from pickup to delivery",
    },
  ];

  const processSteps = [
    { step: "1", title: "Book Online", description: "Submit your shipping request with details" },
    { step: "2", title: "Get Quote", description: "Receive a detailed quote within 24 hours" },
    { step: "3", title: "Pickup", description: "We collect your package from your location" },
    { step: "4", title: "Ship", description: "Your cargo flies to Uganda on scheduled flights" },
    { step: "5", title: "Deliver", description: "Door-to-door delivery in Uganda" },
  ];

  const faqs = [
    {
      question: "What is the maximum weight I can ship?",
      answer: "We handle shipments up to 500kg. For larger shipments, please contact us for special arrangements."
    },
    {
      question: "How long does delivery take?",
      answer: "Standard delivery takes 14 days, and express delivery takes 7 days from pickup to delivery in Uganda."
    },
    {
      question: "Is my cargo insured?",
      answer: "Yes, all shipments include full insurance coverage for peace of mind."
    },
    {
      question: "Do you provide tracking?",
      answer: "Absolutely! You'll receive real-time tracking updates throughout the shipping process."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-accent/20 backdrop-blur-sm">
            <Package className="w-10 h-10 text-accent" />
          </div>
          <h1 className="text-5xl font-bold mb-6 md:text-6xl">AirBridge Cargo</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Professional freight forwarding with years of experience serving Uganda
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow"
            asChild
          >
            <Link to="/contact">Get a Quote</Link>
          </Button>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Why Choose Our Service</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive air freight solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-lift hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-secondary/10">
                    <feature.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">
              Clear rates based on weight and delivery speed
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-lift border-border">
                <CardHeader>
                  <CardTitle className="text-2xl">Standard Cargo</CardTitle>
                  <CardDescription className="text-base">
                    14-day delivery via scheduled flights
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <p className="text-5xl font-bold text-primary mb-2">$15-17/kg</p>
                    <p className="text-sm text-muted-foreground">Volume discounts available</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Door-to-door service</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Full insurance coverage</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Real-time tracking included</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Professional handling</span>
                    </div>
                  </div>
                  <Button className="w-full mt-6" asChild>
                    <Link to="/contact">Select Standard</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border border-2 border-accent relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Express Cargo</CardTitle>
                  <CardDescription className="text-base">
                    7-day priority delivery service
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <p className="text-5xl font-bold text-primary mb-2">$20-25/kg</p>
                    <p className="text-sm text-muted-foreground">Fast-track processing</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Priority handling</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Premium insurance</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Real-time updates</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Dedicated support</span>
                    </div>
                  </div>
                  <Button className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                    <Link to="/contact">Select Express</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> Final pricing depends on package dimensions, exact destination in Uganda, and current availability.
                  Contact us for a detailed quote tailored to your needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Simple, transparent shipping process
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-5 gap-4">
              {processSteps.map((item, index) => (
                <Card key={index} className="border-border shadow-lift text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">
                      {item.step}
                    </div>
                    <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-border shadow-lift">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Ship?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Get a personalized quote and start shipping with confidence today
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow"
            asChild
          >
            <Link to="/contact">Request Your Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default CargoServices;

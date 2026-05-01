import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, Award, Clock, Target, Heart, Lightbulb } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Clock, value: "5+", label: "Years Experience" },
    { icon: Award, value: "99%", label: "On-Time Delivery" },
    { icon: Shield, value: "100%", label: "Insured Shipments" },
  ];

  const values = [
    {
      icon: Target,
      title: "Reliability",
      description: "We deliver on our promises with consistent, dependable service that you can trust."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction drives everything we do, from pricing to delivery."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Creating new solutions like our Kg Marketplace to better serve our community."
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Transparent pricing, honest communication, and ethical business practices."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 md:text-6xl">About AirBridge Uganda</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Bridging Uganda to the world through premium air freight
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="border-border shadow-lift text-center hover:-translate-y-2 transition-transform">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-primary/10">
                    <stat.icon className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-4xl font-bold text-foreground mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-lift border-border">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-foreground">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    AirBridge Uganda was founded with a mission to bridge Uganda to the world through reliable,
                    affordable air freight services. With over 5 years of experience in the logistics industry,
                    we understand the unique challenges of shipping to East Africa.
                  </p>
                  <p>
                    What started as a small freight forwarding operation has grown into a comprehensive logistics
                    platform serving hundreds of clients. Our commitment to transparency, reliability, and customer
                    satisfaction has earned us a reputation as one of the most trusted names in Uganda air cargo.
                  </p>
                  <p>
                    We continuously innovate to meet evolving needs. Our AirBridge KG Exchange, for instance, was
                    created to address high shipping costs while providing value to travelers with unused luggage
                    allowance—a true win-win solution.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Our Services</h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive solutions for diverse needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-lift border-border">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">AirBridge Cargo</h3>
                  <p className="text-muted-foreground">
                    Our core freight shipping service offering reliable forwarding with competitive pricing, full
                    insurance, and professional handling for packages of any size. Standard 14-day and express
                    7-day delivery options available.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-accent/10">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">AirBridge KG Exchange</h3>
                  <p className="text-muted-foreground">
                    Peer-to-peer marketplace connecting travelers with unused luggage allowance to cargo needs.
                    Passengers earn money while cargo customers access affordable shipping—a true win-win solution.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-secondary/10">
                    <Shield className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">AirBridge Logistics Finder</h3>
                  <p className="text-muted-foreground">
                    Free directory of verified, URA-licensed clearing and forwarding agents in Uganda. Browse
                    profiles, read community ratings, and connect directly with professionals you can trust.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">End-to-End Support</h3>
                  <p className="text-muted-foreground">
                    From pickup to delivery, we handle every step of the shipping process. Real-time tracking,
                    24/7 customer support, and door-to-door delivery ensure a seamless experience.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Our Values</h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="shadow-lift border-border">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 flex-shrink-0">
                          <Icon className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2 text-foreground">{value.title}</h3>
                          <p className="text-muted-foreground">{value.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-lift border-border">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-foreground">Why Choose Us?</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Competitive pricing with transparent rates and no hidden fees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Professional handling and full insurance coverage for peace of mind</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Real-time tracking and 24/7 customer support throughout the journey</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Reliable partnerships with major airlines ensuring consistent service</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Door-to-door delivery service in Uganda for ultimate convenience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Flexible solutions for both regular and one-time shipments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span>Innovative services like our KG Exchange and Logistics Finder creating more value</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Shield, Clock, Globe, Handshake, Users, Award, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-cargo.jpg";

const Home = () => {
  const services = [
    {
      icon: Package,
      title: "AirBridge Cargo",
      description: "Core freight shipping with competitive pricing, full insurance, and professional handling",
      link: "/services",
      gradient: "from-primary/10 to-secondary/10"
    },
    {
      icon: Handshake,
      title: "AirBridge KG Exchange",
      description: "Peer-to-peer marketplace for buying and selling unused luggage allowance",
      link: "/marketplace",
      gradient: "from-accent/10 to-accent/5"
    },
    {
      icon: Users,
      title: "AirBridge Logistics Finder",
      description: "Free directory of verified URA-licensed clearing and forwarding professionals",
      link: "/logistics-finder",
      gradient: "from-secondary/10 to-primary/10"
    },
    {
      icon: Calculator,
      title: "Free Shipping Calculator",
      description: "Instantly estimate costs and delivery times for your China-Uganda shipments",
      link: "/calculator",
      gradient: "from-green-500/10 to-accent/5"
    }
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Clock, value: "5+", label: "Years Experience" },
    { icon: Award, value: "99%", label: "On-Time Delivery" },
    { icon: Shield, value: "100%", label: "Insured Shipments" },
  ];

  const features = [
    {
      icon: Shield,
      title: "Secure Handling",
      description: "Professional care for your cargo"
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Express shipping to Uganda"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Connected worldwide"
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(135deg, hsl(345 65% 28% / 0.95), hsl(345 55% 38% / 0.9)), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="container relative z-10 px-4 py-20 mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="flex justify-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="p-6 rounded-full bg-accent/10 backdrop-blur-sm border-2 border-accent/20 shadow-glow">
                <Package className="w-16 h-16 text-accent" />
              </div>
            </div>

            <h1 className="mb-6 text-6xl font-bold tracking-tight text-primary-foreground md:text-7xl lg:text-8xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Premium Air Cargo
              <span className="block mt-3 bg-gradient-gold bg-clip-text text-transparent">
                To Uganda
              </span>
            </h1>

            <p className="max-w-2xl mx-auto mb-10 text-xl text-primary-foreground/90 md:text-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 leading-relaxed">
              Experience world-class air freight services with competitive rates and exceptional care
            </p>

            <div className="flex flex-col gap-4 justify-center items-center sm:flex-row animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Button
                size="lg"
                className="text-lg px-10 py-7 bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow transition-all hover:scale-105 font-semibold"
                asChild
              >
                <Link to="/services">Explore Services</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7 border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105 font-semibold backdrop-blur-sm bg-primary-foreground/5"
                asChild
              >
                <Link to="/contact">Request Quote</Link>
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="backdrop-blur-md bg-card/80 border-accent/20 shadow-elegant hover:shadow-lift transition-all duration-500 hover:-translate-y-2 hover:border-accent/40"
                  style={{
                    animationDelay: `${600 + index * 100}ms`
                  }}
                >
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex p-4 rounded-full bg-accent/10 mb-4">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions for all your air freight needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-lift transition-all duration-500 hover:-translate-y-2 border-border overflow-hidden"
                >
                  <div className={`h-2 bg-gradient-to-r ${service.gradient}`} />
                  <CardHeader>
                    <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                      <Icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                      asChild
                    >
                      <Link to={service.link}>
                        Learn More →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Trusted by Hundreds</h2>
            <p className="text-xl text-muted-foreground">
              Numbers that speak for our excellence
            </p>
          </div>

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

      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Ship Your Cargo?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Get a personalized quote today and experience professional air freight services
          </p>
          <Button
            size="lg"
            className="text-lg px-10 py-7 bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow transition-all hover:scale-105 font-semibold"
            asChild
          >
            <Link to="/contact">Get Your Quote Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;

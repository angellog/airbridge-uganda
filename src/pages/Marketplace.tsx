import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Handshake, TrendingUp, Package, Shield } from "lucide-react";
import SellKgsForm from "@/components/SellKgsForm";
import AvailableOffers from "@/components/AvailableOffers";

const Marketplace = () => {
  const howItWorksSteps = [
    {
      icon: Users,
      title: "List Kg Allowance",
      description: "Passengers offer unused luggage allowance with flight details",
      details: "Flying to Uganda? You typically have 20-30kg allowance. Offer what you won't use."
    },
    {
      icon: Handshake,
      title: "We Purchase",
      description: "We buy your allowance at agreed competitive rates",
      details: "Get paid $5-10 per kg through secure, quick payment processing."
    },
    {
      icon: TrendingUp,
      title: "Ship Cargo",
      description: "We use purchased allowance to ship customer cargo",
      details: "Your allowance helps others ship packages affordably while you earn extra income."
    },
    {
      icon: DollarSign,
      title: "Everyone Wins",
      description: "Lower costs for shippers, extra income for travelers",
      details: "A marketplace that creates value for passengers and cargo customers alike."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-accent/20 backdrop-blur-sm">
            <Handshake className="w-10 h-10 text-accent" />
          </div>
          <h1 className="text-5xl font-bold mb-6 md:text-6xl">AirBridge KG Exchange</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Buy & sell extra luggage allowance on the <strong>Guangzhou (CAN) → Entebbe (EBB)</strong> route.
            Travelers earn cash, shippers get affordable rates.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">How the Marketplace Works</h2>
            <p className="text-xl text-muted-foreground">
              A simple process that benefits everyone
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={index} className="border-border shadow-lift hover:-translate-y-2 transition-transform">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-secondary/10">
                      <Icon className="w-7 h-7 text-secondary" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold mx-auto mb-3">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold mb-2 text-foreground text-lg">{step.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                    <p className="text-xs text-muted-foreground/80 italic">{step.details}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-lift border-border">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-accent/10">
                    <Users className="w-7 h-7 text-accent" />
                  </div>
                  <CardTitle className="text-2xl">For Passengers</CardTitle>
                  <CardDescription>Turn unused allowance into cash</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <DollarSign className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-foreground">Earn $5-10 per kg</strong>
                        <p className="text-sm text-muted-foreground">Competitive rates for unused allowance</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-foreground">Quick & Secure Payment</strong>
                        <p className="text-sm text-muted-foreground">Fast processing with secure transactions</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Package className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-foreground">Simple Process</strong>
                        <p className="text-sm text-muted-foreground">Easy submission, we handle all logistics</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-primary/10">
                    <Package className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">For Cargo Needs</CardTitle>
                  <CardDescription>Access affordable shipping options</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-foreground">Competitive Rates</strong>
                        <p className="text-sm text-muted-foreground">Access to lower-cost kg allowances</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-foreground">Same Quality Service</strong>
                        <p className="text-sm text-muted-foreground">Professional handling and full insurance</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Handshake className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="text-foreground">Flexible Options</strong>
                        <p className="text-sm text-muted-foreground">Cost-effective alternative to standard cargo</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="max-w-5xl mx-auto">
            <Tabs defaultValue="sell" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="sell" className="text-base">Sell Your Kg Allowance</TabsTrigger>
                <TabsTrigger value="browse" className="text-base">Available Offers</TabsTrigger>
              </TabsList>

              <TabsContent value="sell">
                <Card className="shadow-lift border-border">
                  <CardHeader>
                    <CardTitle>List Your Unused Allowance</CardTitle>
                    <CardDescription>
                      Flying to Uganda? Turn your unused luggage allowance into cash. Submit your offer below.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SellKgsForm />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="browse">
                <AvailableOffers />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container px-4 mx-auto">
          <Card className="max-w-4xl mx-auto border-primary/20 bg-primary/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Important Information</h3>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong>For Passengers:</strong> You will not be handling any cargo. We purchase your allowance and handle all shipping logistics separately.
                </p>
                <p>
                  <strong>Payment Terms:</strong> Payment is processed upon confirmation of your flight details and allowance availability.
                </p>
                <p>
                  <strong>Legal & Safe:</strong> This marketplace operates within airline regulations and international shipping laws.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Marketplace;

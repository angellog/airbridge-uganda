import ContactForm from "@/components/ContactForm";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CustomerQuotes } from "@/components/admin/CustomerQuotes";

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Uganda Office",
      details: "+256702671084",
      description: "WhatsApp available"
    },
    {
      icon: Phone,
      title: "China Office",
      details: "+8613611218054",
      description: "WeChat: U652909"
    },
    {
      icon: MapPin,
      title: "Kampala Location",
      details: "New Pioneer Mall",
      description: "Shop PH-100"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon-Fri: 8am-6pm",
      description: "Sat: 9am-2pm"
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-accent/20 backdrop-blur-sm">
            <MessageCircle className="w-10 h-10 text-accent" />
          </div>
          <h1 className="text-5xl font-bold mb-6 md:text-6xl">Get A Quote</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Ready to ship? Contact us for a personalized quote tailored to your needs
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Card key={index} className="border-border shadow-lift hover:-translate-y-1 transition-transform text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 mb-3 rounded-full bg-primary/10">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1 text-foreground">{method.title}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{method.details}</p>
                    <p className="text-xs text-muted-foreground/80">{method.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="border-border shadow-lift">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2 text-foreground flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Guangzhou Office
                </h3>
                <p className="text-muted-foreground">
                  广州市越秀区广园西路132号唐旗外贸服装一楼1F301
                </p>
              </CardContent>
            </Card>
            <Card className="border-border shadow-lift">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2 text-foreground flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Kampala Office
                </h3>
                <p className="text-muted-foreground">
                  New Pioneer Mall, Shop PH-100
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <ContactForm />
        <div className="container px-4 mx-auto mt-8">
          <CustomerQuotes />
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-lift border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-foreground">What Happens Next?</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <strong className="text-foreground">Quote Review:</strong>
                      <p className="text-muted-foreground">
                        We'll review your shipping requirements and prepare a detailed quote within 24 hours
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <strong className="text-foreground">Personalized Consultation:</strong>
                      <p className="text-muted-foreground">
                        Our team will contact you to discuss options and answer any questions you may have
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <strong className="text-foreground">Booking & Pickup:</strong>
                      <p className="text-muted-foreground">
                        Once approved, we'll schedule a pickup and begin the shipping process
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6 shadow-lift bg-gradient-hero text-primary-foreground border-0">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3 text-xl">Why Choose Us?</h3>
                <ul className="space-y-2 text-primary-foreground/90">
                  <li>✓ 5+ years of reliable service</li>
                  <li>✓ Competitive pricing guaranteed</li>
                  <li>✓ Track your shipment 24/7</li>
                  <li>✓ Professional handling & insurance</li>
                  <li>✓ Door-to-door delivery in Uganda</li>
                  <li>✓ Transparent, no hidden fees</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

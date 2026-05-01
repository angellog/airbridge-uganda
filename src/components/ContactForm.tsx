import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    weight: "",
    origin: "Guangzhou, China",
    destination: "Kampala, Uganda",
    cargoType: "General Goods",
    serviceType: "standard",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("quote_requests").insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        weight_kg: formData.weight ? parseFloat(formData.weight) : null,
        origin: formData.origin || null,
        destination: formData.destination || null,
        cargo_type: formData.cargoType || null,
        service_type: formData.serviceType,
        message: formData.message,
      });

      if (error) throw error;

      toast.success("Quote Request Received! We'll get back to you within 24 hours with a detailed quote.");

      setFormData({ name: "", email: "", phone: "", weight: "", origin: "Guangzhou, China", destination: "Kampala, Uganda", cargoType: "General Goods", serviceType: "standard", message: "" });
    } catch {
      toast.error("Failed to submit quote request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Get A Quote</h2>
            <p className="text-xl text-muted-foreground">
              Ready to ship? Contact us for a personalized quote
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="shadow-lift border-border">
              <CardHeader>
                <CardTitle>Send Us Your Details</CardTitle>
                <CardDescription>
                  We'll respond with a custom shipping quote
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Full Name *</Label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email *</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-phone">Phone</Label>
                      <Input
                        id="contact-phone"
                        type="tel"
                        placeholder="+256 XXX XXX XXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="origin">Origin</Label>
                      <Input id="origin" value={formData.origin} onChange={(e) => setFormData({ ...formData, origin: e.target.value })} maxLength={120} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="destination">Destination</Label>
                      <Input id="destination" value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} maxLength={120} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="weight">Estimated Weight (kg)</Label>
                      <Input id="weight" type="number" placeholder="e.g. 25" min="1" value={formData.weight} onChange={(e) => setFormData({ ...formData, weight: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Cargo Type</Label>
                      <Select value={formData.cargoType} onValueChange={(value) => setFormData({ ...formData, cargoType: value })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="General Goods">General Goods</SelectItem>
                          <SelectItem value="Electronics">Electronics</SelectItem>
                          <SelectItem value="Textiles & Clothing">Textiles & Clothing</SelectItem>
                          <SelectItem value="Machinery & Equipment">Machinery & Equipment</SelectItem>
                          <SelectItem value="Personal Effects">Personal Effects</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Select value={formData.serviceType} onValueChange={(value) => setFormData({ ...formData, serviceType: value })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard Air Cargo</SelectItem>
                        <SelectItem value="express">Express Cargo</SelectItem>
                        <SelectItem value="consolidation">Consolidation</SelectItem>
                        <SelectItem value="door-to-door">Door-to-door</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message *</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us about your shipping needs..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={submitting}>
                    {submitting ? "Submitting..." : "Request Quote"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="shadow-lift border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-foreground">Uganda Office</h3>
                      <p className="text-muted-foreground">+256702671084</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <MessageCircle className="w-3 h-3" /> WhatsApp available
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-secondary/10">
                      <Phone className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-foreground">China Office</h3>
                      <p className="text-muted-foreground">+8613611218054</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <MessageCircle className="w-3 h-3" /> WeChat: U652909
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lift border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-accent/10">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">Office Locations</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div>
                          <p className="font-medium text-foreground">Guangzhou:</p>
                          <p>广州市越秀区广园西路132号唐旗外贸服装一楼1F301</p>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Kampala:</p>
                          <p>New Pioneer Mall, Shop PH-100</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lift bg-gradient-hero text-primary-foreground border-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2 text-xl">Why Choose Us?</h3>
                  <ul className="space-y-2 text-primary-foreground/90">
                    <li>✓ 5+ years of reliable service</li>
                    <li>✓ Competitive pricing guaranteed</li>
                    <li>✓ Track your shipment 24/7</li>
                    <li>✓ Professional handling & insurance</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

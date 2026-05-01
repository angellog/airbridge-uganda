import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Send, Package, MapPin, Scale } from "lucide-react";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(20),
  cargo_type: z.string().optional(),
  weight_kg: z.number().positive().optional().nullable(),
  origin: z.string().max(100).optional(),
  destination: z.string().max(100).optional(),
  message: z.string().trim().max(1000).optional(),
});

interface AgentInquiryFormProps {
  agentId: string;
  agentName: string;
  companyName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AgentInquiryForm = ({
  agentId,
  agentName,
  companyName,
  open,
  onOpenChange,
}: AgentInquiryFormProps) => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cargo_type: "",
    weight_kg: "",
    origin: "",
    destination: "",
    message: "",
  });

  const cargoTypes = [
    "General Goods",
    "Electronics",
    "Vehicles & Auto Parts",
    "Textiles & Clothing",
    "Machinery & Equipment",
    "Food & Beverages",
    "Pharmaceuticals",
    "Construction Materials",
    "Personal Effects",
    "Other",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validatedData = inquirySchema.parse({
        ...formData,
        weight_kg: formData.weight_kg ? parseFloat(formData.weight_kg) : null,
      });

      const { error } = await supabase.from("agent_inquiries").insert({
        agent_id: agentId,
        user_id: user?.id || null,
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        cargo_type: validatedData.cargo_type || null,
        weight_kg: validatedData.weight_kg || null,
        origin: validatedData.origin || null,
        destination: validatedData.destination || null,
        message: validatedData.message || null,
      });

      if (error) throw error;

      toast.success(`Inquiry Sent! Your inquiry has been sent to ${companyName}. They will contact you soon.`);

      onOpenChange(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        cargo_type: "",
        weight_kg: "",
        origin: "",
        destination: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        toast.error("Failed to send inquiry. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="w-5 h-5 text-[hsl(var(--ura-blue))]" />
            Request Quote from {agentName}
          </DialogTitle>
          <DialogDescription>
            Fill in your cargo details and the agent will contact you with a quote.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                required
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+256 700 123456"
                required
                maxLength={20}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@example.com"
              required
              maxLength={255}
            />
          </div>

          <div className="pt-2 border-t border-border">
            <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Package className="w-4 h-4 text-[hsl(var(--ura-blue))]" />
              Cargo Details (Optional)
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cargo_type">Cargo Type</Label>
                <Select
                  value={formData.cargo_type}
                  onValueChange={(value) => setFormData({ ...formData, cargo_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {cargoTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight_kg" className="flex items-center gap-1">
                  <Scale className="w-3 h-3" />
                  Weight (kg)
                </Label>
                <Input
                  id="weight_kg"
                  type="number"
                  min="0"
                  step="0.1"
                  value={formData.weight_kg}
                  onChange={(e) => setFormData({ ...formData, weight_kg: e.target.value })}
                  placeholder="100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="origin" className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Origin
                </Label>
                <Input
                  id="origin"
                  value={formData.origin}
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                  placeholder="e.g., Guangzhou, China"
                  maxLength={100}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination" className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Destination
                </Label>
                <Input
                  id="destination"
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  placeholder="e.g., Kampala, Uganda"
                  maxLength={100}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Additional Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Any specific requirements or questions..."
              rows={3}
              maxLength={1000}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[hsl(var(--ura-blue))] hover:bg-[hsl(var(--ura-blue))]/90"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Send Inquiry
                </span>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

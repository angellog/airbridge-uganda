import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";

const agentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  company_name: z.string().min(2, "Company name must be at least 2 characters").max(100),
  ura_license_number: z.string().min(3, "URA License number is required").max(50),
  phone: z.string().min(10, "Valid phone number required").max(20),
  email: z.string().email("Valid email required").max(100),
  whatsapp: z.string().max(20).optional(),
  location: z.string().min(1, "Location is required"),
  years_experience: z.number().min(0).max(50),
  bio: z.string().max(500).optional(),
  services_description: z.string().max(1000).optional(),
  company_profile: z.string().max(1000).optional(),
  pricing_info: z.string().max(500).optional(),
  operating_hours: z.string().max(100).optional(),
  website: z.string().url().optional().or(z.literal("")),
  specialties: z.array(z.string()).min(1, "Select at least one specialty"),
});

type AgentFormData = z.infer<typeof agentSchema>;

interface AgentSubmissionFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LOCATIONS = [
  "Kampala",
  "Entebbe",
  "Jinja",
  "Mbarara",
  "Gulu",
  "Malaba",
  "Busia",
  "Katuna",
  "Mutukula",
  "Other",
];

const SPECIALTIES = [
  "Air Freight",
  "Sea Freight",
  "Land Transport",
  "Customs Clearance",
  "Import/Export",
  "Warehousing",
  "Documentation",
  "Personal Effects",
  "Commercial Goods",
  "Vehicles",
  "Perishables",
  "Dangerous Goods",
];

export const AgentSubmissionForm = ({ open, onOpenChange }: AgentSubmissionFormProps) => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AgentFormData>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      specialties: [],
      years_experience: 1,
    },
  });

  const handleSpecialtyToggle = (specialty: string) => {
    const updated = selectedSpecialties.includes(specialty)
      ? selectedSpecialties.filter((s) => s !== specialty)
      : [...selectedSpecialties, specialty];
    setSelectedSpecialties(updated);
    setValue("specialties", updated);
  };

  const onSubmit = async (data: AgentFormData) => {
    if (!user) {
      toast.error("You must be logged in to submit an agent profile");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("clearing_agents").insert({
        name: data.name,
        company_name: data.company_name,
        ura_license_number: data.ura_license_number,
        phone: data.phone,
        email: data.email,
        whatsapp: data.whatsapp || null,
        location: data.location,
        years_experience: data.years_experience,
        bio: data.bio || null,
        services_description: data.services_description || null,
        company_profile: data.company_profile || null,
        pricing_info: data.pricing_info || null,
        operating_hours: data.operating_hours || null,
        website: data.website || null,
        specialties: data.specialties,
        is_verified: false,
        user_id: user.id,
      });

      if (error) throw error;

      setIsSuccess(true);
      reset();
      setSelectedSpecialties([]);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to submit profile. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    reset();
    setSelectedSpecialties([]);
    onOpenChange(false);
  };

  if (!user && open) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
            <DialogTitle className="text-2xl mb-2">Authentication Required</DialogTitle>
            <DialogDescription className="text-base">
              You must be logged in to submit an agent profile. Please sign in or create an account first.
            </DialogDescription>
            <Button onClick={handleClose} className="mt-6">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="text-2xl mb-2">Submission Received!</DialogTitle>
            <DialogDescription className="text-base">
              Thank you for submitting your profile. Our team will review your information 
              and verify your URA license. You'll be listed in the directory once approved.
            </DialogDescription>
            <Button onClick={handleClose} className="mt-6 bg-[hsl(var(--ura-blue))] hover:bg-[hsl(var(--ura-navy))]">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[hsl(var(--ura-blue))]">
            Submit Your Agent Profile
          </DialogTitle>
          <DialogDescription>
            Fill in your details below. All submissions are reviewed and verified before being listed.
            <span className="block mt-1 text-xs text-muted-foreground">
              Logged in as: {user?.email}
            </span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" {...register("name")} placeholder="John Doe" />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="company_name">Company Name *</Label>
                <Input id="company_name" {...register("company_name")} placeholder="ABC Clearing Ltd" />
                {errors.company_name && <p className="text-sm text-destructive">{errors.company_name.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ura_license_number">URA License Number *</Label>
                <Input id="ura_license_number" {...register("ura_license_number")} placeholder="URA/CF/12345" />
                {errors.ura_license_number && <p className="text-sm text-destructive">{errors.ura_license_number.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="years_experience">Years of Experience *</Label>
                <Input
                  id="years_experience"
                  type="number"
                  min="0"
                  max="50"
                  {...register("years_experience", { valueAsNumber: true })}
                />
                {errors.years_experience && <p className="text-sm text-destructive">{errors.years_experience.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Select onValueChange={(value) => setValue("location", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your location" />
                </SelectTrigger>
                <SelectContent>
                  {LOCATIONS.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" {...register("phone")} placeholder="+256 700 123456" />
                {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp (optional)</Label>
                <Input id="whatsapp" type="tel" {...register("whatsapp")} placeholder="+256 700 123456" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" {...register("email")} placeholder="agent@company.com" />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website (optional)</Label>
                <Input id="website" type="url" {...register("website")} placeholder="https://yourcompany.com" />
                {errors.website && <p className="text-sm text-destructive">{errors.website.message}</p>}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Specialties *</h3>
            <p className="text-sm text-muted-foreground">Select all services you offer</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SPECIALTIES.map((specialty) => (
                <div key={specialty} className="flex items-center space-x-2">
                  <Checkbox
                    id={specialty}
                    checked={selectedSpecialties.includes(specialty)}
                    onCheckedChange={() => handleSpecialtyToggle(specialty)}
                  />
                  <Label htmlFor={specialty} className="text-sm cursor-pointer">
                    {specialty}
                  </Label>
                </div>
              ))}
            </div>
            {errors.specialties && <p className="text-sm text-destructive">{errors.specialties.message}</p>}
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Additional Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="bio">Short Bio (optional)</Label>
              <Textarea
                id="bio"
                {...register("bio")}
                placeholder="Brief description about yourself and your experience..."
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="services_description">Services Description (optional)</Label>
              <Textarea
                id="services_description"
                {...register("services_description")}
                placeholder="Detailed description of the services you offer..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company_profile">Company Profile (optional)</Label>
              <Textarea
                id="company_profile"
                {...register("company_profile")}
                placeholder="Background and history of your company..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pricing_info">Pricing Information (optional)</Label>
                <Textarea
                  id="pricing_info"
                  {...register("pricing_info")}
                  placeholder="General pricing structure..."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="operating_hours">Operating Hours (optional)</Label>
                <Input
                  id="operating_hours"
                  {...register("operating_hours")}
                  placeholder="Mon-Fri 8am-5pm"
                />
              </div>
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              By submitting, you confirm that all information is accurate and that you hold a valid URA license.
              Your profile will be reviewed before being published.
            </p>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[hsl(var(--ura-blue))] hover:bg-[hsl(var(--ura-navy))]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit for Review"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

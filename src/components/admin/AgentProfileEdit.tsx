import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, Save, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface AgentData {
  id: string;
  name: string;
  company_name: string;
  ura_license_number: string;
  phone: string;
  email: string;
  whatsapp: string | null;
  location: string;
  specialties: string[];
  years_experience: number;
  bio: string | null;
  services_description: string | null;
  company_profile: string | null;
  pricing_info: string | null;
  operating_hours: string | null;
  website: string | null;
}

interface AgentProfileEditProps {
  agent: AgentData;
  onCancel: () => void;
  onSave: () => void;
}

export const AgentProfileEdit = ({ agent, onCancel, onSave }: AgentProfileEditProps) => {
  const [form, setForm] = useState<AgentData>({ ...agent });
  const [saving, setSaving] = useState(false);
  const qc = useQueryClient();

  const handleChange = (field: keyof AgentData, value: string | number | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSpecialtiesChange = (value: string) => {
    const specialties = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setForm((prev) => ({ ...prev, specialties }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { error } = await supabase
        .from("clearing_agents")
        .update({
          name: form.name,
          company_name: form.company_name,
          phone: form.phone,
          email: form.email,
          whatsapp: form.whatsapp,
          location: form.location,
          specialties: form.specialties as unknown as import("@/integrations/supabase/types").Json,
          years_experience: form.years_experience,
          bio: form.bio,
          services_description: form.services_description,
          company_profile: form.company_profile,
          pricing_info: form.pricing_info,
          operating_hours: form.operating_hours,
          website: form.website,
        })
        .eq("id", agent.id);

      if (error) throw error;

      toast.success("Profile updated — pending re-verification");
      qc.invalidateQueries({ queryKey: ["agent-profile"] });
      onSave();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="rounded-md bg-yellow-500/10 border border-yellow-500/30 p-3 flex items-start gap-2">
        <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 shrink-0" />
        <p className="text-sm text-yellow-200">
          Editing your profile will set it as unverified until an admin re-approves it.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Name</label>
          <Input
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Company Name</label>
          <Input
            value={form.company_name}
            onChange={(e) => handleChange("company_name", e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Phone</label>
          <Input
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">WhatsApp</label>
          <Input
            value={form.whatsapp || ""}
            onChange={(e) => handleChange("whatsapp", e.target.value)}
            placeholder="Optional"
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Location</label>
          <Input
            value={form.location}
            onChange={(e) => handleChange("location", e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Years Experience</label>
          <Input
            type="number"
            value={form.years_experience}
            onChange={(e) => handleChange("years_experience", parseInt(e.target.value) || 0)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Specialties (comma-separated)</label>
          <Input
            value={form.specialties.join(", ")}
            onChange={(e) => handleSpecialtiesChange(e.target.value)}
            placeholder="Commercial Goods, Vehicles, Electronics"
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Website</label>
          <Input
            value={form.website || ""}
            onChange={(e) => handleChange("website", e.target.value)}
            placeholder="https://"
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Operating Hours</label>
          <Input
            value={form.operating_hours || ""}
            onChange={(e) => handleChange("operating_hours", e.target.value)}
            placeholder="Mon-Fri: 8am-6pm"
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Bio</label>
        <Textarea
          value={form.bio || ""}
          onChange={(e) => handleChange("bio", e.target.value)}
          rows={3}
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Services Description</label>
        <Textarea
          value={form.services_description || ""}
          onChange={(e) => handleChange("services_description", e.target.value)}
          rows={3}
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Company Profile</label>
        <Textarea
          value={form.company_profile || ""}
          onChange={(e) => handleChange("company_profile", e.target.value)}
          rows={3}
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Pricing Info</label>
        <Textarea
          value={form.pricing_info || ""}
          onChange={(e) => handleChange("pricing_info", e.target.value)}
          rows={2}
          className="mt-1"
        />
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={saving}>
          <Save className="h-4 w-4 mr-1" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-1" />
          Cancel
        </Button>
      </div>
    </form>
  );
};

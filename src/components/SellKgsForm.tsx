import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

interface Package {
  weight: string;
  price: string;
}

const SellKgsForm = () => {
  const today = new Date().toISOString().split("T")[0];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    flightNumber: "",
    flightDate: "",
  });

  const [packages, setPackages] = useState<Package[]>([
    { weight: "", price: "" }
  ]);

  const addPackage = () => {
    if (packages.length < 5) {
      setPackages([...packages, { weight: "", price: "" }]);
    }
  };

  const removePackage = (index: number) => {
    if (packages.length > 1) {
      setPackages(packages.filter((_, i) => i !== index));
    }
  };

  const updatePackage = (index: number, field: keyof Package, value: string) => {
    const updatedPackages = [...packages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    setPackages(updatedPackages);
  };

  const calculateTotals = () => {
    const totalPackages = packages.length;
    const totalPrice = packages.reduce((sum, pkg) => sum + (parseFloat(pkg.price) || 0), 0);
    return { totalPackages, totalPrice };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.flightNumber || !formData.flightDate) {
      toast.error("Please fill in all personal and flight details");
      return;
    }

    if (formData.flightDate < today) {
      toast.error("Please choose an upcoming Guangzhou (CAN) to Entebbe (EBB) flight.");
      return;
    }

    const hasEmptyPackages = packages.some(pkg => !pkg.weight || !pkg.price);
    if (hasEmptyPackages) {
      toast.error("Please fill in weight and price for all packages");
      return;
    }

    const { totalPackages, totalPrice } = calculateTotals();

    try {
      const { error } = await supabase
        .from('package_offers')
        .insert([{
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          flight_number: formData.flightNumber,
          flight_date: formData.flightDate,
          packages: packages as unknown as Json,
          total_packages: totalPackages,
          total_price: totalPrice,
        }]);

      if (error) throw error;

      toast.success(`Offer Submitted! Your CAN → EBB allowance offer worth $${totalPrice.toFixed(0)} is pending review. We'll contact you within 24 hours.`);

      setFormData({
        name: "",
        email: "",
        phone: "",
        flightNumber: "",
        flightDate: "",
      });
      setPackages([{ weight: "", price: "" }]);
    } catch (error) {
      toast.error("There was an error submitting your offer. Please try again.");
      console.error('Error submitting package offer:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="rounded-lg border border-accent/20 bg-accent/10 p-4 text-sm">
        <p className="font-semibold text-foreground">Route focus: Guangzhou CAN → Entebbe EBB</p>
        <p className="text-muted-foreground mt-1">Submit only upcoming flights on this route so AirBridge can match allowance with verified cargo demand.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+256 XXX XXX XXX"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="flightNumber">Flight Number *</Label>
          <Input
            id="flightNumber"
            placeholder="EK 730"
            value={formData.flightNumber}
            onChange={(e) => setFormData({ ...formData, flightNumber: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="flightDate">Flight Date *</Label>
          <Input
            id="flightDate"
            type="date"
              min={today}
            value={formData.flightDate}
            onChange={(e) => setFormData({ ...formData, flightDate: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Your Packages *</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addPackage}
            disabled={packages.length >= 5}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Package
          </Button>
        </div>

        {packages.map((pkg, index) => (
          <div key={index} className="flex gap-3 items-start p-4 border border-border rounded-lg bg-muted/30">
            <div className="flex-1 grid md:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor={`weight-${index}`}>Weight (kg)</Label>
                <Select
                  value={pkg.weight}
                  onValueChange={(value) => updatePackage(index, "weight", value)}
                  required
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select weight" />
                  </SelectTrigger>
                  <SelectContent className="bg-background z-50">
                    <SelectItem value="15">15 kg</SelectItem>
                    <SelectItem value="20">20 kg</SelectItem>
                    <SelectItem value="23">23 kg</SelectItem>
                    <SelectItem value="25">25 kg</SelectItem>
                    <SelectItem value="30">30 kg</SelectItem>
                    <SelectItem value="32">32 kg</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor={`price-${index}`}>Price ($)</Label>
                <Input
                  id={`price-${index}`}
                  type="number"
                  placeholder="50"
                  min="50"
                  step="5"
                  value={pkg.price}
                  onChange={(e) => updatePackage(index, "price", e.target.value)}
                  required
                />
              </div>
            </div>
            {packages.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removePackage(index)}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}

        {packages.length > 0 && packages.every(pkg => pkg.weight && pkg.price) && (
          <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium">Total Packages:</span>
              <span className="font-bold">{calculateTotals().totalPackages}</span>
            </div>
            <div className="flex justify-between items-center text-sm mt-2">
              <span className="font-medium">Total Price:</span>
              <span className="font-bold text-lg text-primary">${calculateTotals().totalPrice.toFixed(0)}</span>
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground">Add up to 5 packages with different weights and individual prices</p>
      </div>

      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
        Submit Your Offer
      </Button>
    </form>
  );
};

export default SellKgsForm;

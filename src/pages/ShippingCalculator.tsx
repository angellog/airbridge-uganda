import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calculator, CalendarIcon, Package, Plane, Clock, DollarSign, Truck, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { format, addDays } from "date-fns";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const PRICING = {
  standard: { min: 15, max: 17 },
  express: { min: 20, max: 25 },
};

const VOLUME_DISCOUNTS = [
  { minKg: 200, discount: 0.15, label: "15% off" },
  { minKg: 100, discount: 0.10, label: "10% off" },
  { minKg: 50, discount: 0.05, label: "5% off" },
];

const TRANSIT_TIMES = {
  standard: { min: 12, max: 14 },
  express: { min: 6, max: 7 },
};

const getTimeline = (serviceType: "standard" | "express", pickupDate: Date) => {
  const isExpress = serviceType === "express";
  return [
    { 
      label: "Pickup in Guangzhou", 
      days: isExpress ? "Day 1" : "Day 1-2",
      date: format(pickupDate, "MMM d"),
      completed: false 
    },
    { 
      label: "Export Processing", 
      days: isExpress ? "Day 1-2" : "Day 2-4",
      date: format(addDays(pickupDate, isExpress ? 1 : 3), "MMM d"),
      completed: false 
    },
    { 
      label: "Air Transit via Hub", 
      days: isExpress ? "Day 2-4" : "Day 4-8",
      date: format(addDays(pickupDate, isExpress ? 3 : 6), "MMM d"),
      completed: false 
    },
    { 
      label: "Arrival Entebbe Airport", 
      days: isExpress ? "Day 4-5" : "Day 8-10",
      date: format(addDays(pickupDate, isExpress ? 4 : 9), "MMM d"),
      completed: false 
    },
    { 
      label: "Uganda Customs Clearance", 
      days: isExpress ? "Day 5-6" : "Day 10-12",
      date: format(addDays(pickupDate, isExpress ? 5 : 11), "MMM d"),
      completed: false 
    },
    { 
      label: "Final Delivery", 
      days: isExpress ? "Day 6-7" : "Day 12-14",
      date: format(addDays(pickupDate, isExpress ? 6 : 13), "MMM d"),
      completed: false 
    },
  ];
};

const ShippingCalculator = () => {
  const [weight, setWeight] = useState<string>("");
  const [length, setLength] = useState<string>("");
  const [width, setWidth] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [serviceType, setServiceType] = useState<"standard" | "express">("standard");
  const [pickupDate, setPickupDate] = useState<Date>(new Date());
  const [showResults, setShowResults] = useState(false);

  const calculateVolumetricWeight = () => {
    if (length && width && height) {
      return (parseFloat(length) * parseFloat(width) * parseFloat(height)) / 6000;
    }
    return 0;
  };

  const getChargeableWeight = () => {
    const actualWeight = parseFloat(weight) || 0;
    const volumetricWeight = calculateVolumetricWeight();
    return Math.max(actualWeight, volumetricWeight);
  };

  const getVolumeDiscount = (kg: number) => {
    for (const tier of VOLUME_DISCOUNTS) {
      if (kg >= tier.minKg) {
        return tier;
      }
    }
    return null;
  };

  const calculatePrice = () => {
    const chargeableWeight = getChargeableWeight();
    const pricing = PRICING[serviceType];
    const discount = getVolumeDiscount(chargeableWeight);
    const discountMultiplier = discount ? (1 - discount.discount) : 1;
    
    return {
      min: Math.round(chargeableWeight * pricing.min * discountMultiplier),
      max: Math.round(chargeableWeight * pricing.max * discountMultiplier),
      discount,
    };
  };

  const getDeliveryDateRange = () => {
    const transit = TRANSIT_TIMES[serviceType];
    return {
      earliest: addDays(pickupDate, transit.min),
      latest: addDays(pickupDate, transit.max),
    };
  };

  const handleCalculate = () => {
    if (weight && parseFloat(weight) > 0) {
      setShowResults(true);
    }
  };

  const chargeableWeight = getChargeableWeight();
  const volumetricWeight = calculateVolumetricWeight();
  const priceEstimate = calculatePrice();
  const deliveryRange = getDeliveryDateRange();
  const timeline = getTimeline(serviceType, pickupDate);

  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="bg-gradient-hero py-16">
        <div className="container px-4 mx-auto text-center">
          <div className="inline-flex p-4 rounded-full bg-accent/10 mb-6">
            <Calculator className="w-10 h-10 text-accent" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Free Shipping Calculator
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Estimate costs and delivery times for China-Uganda air freight instantly
          </p>
          <p className="text-sm text-primary-foreground/70 mt-2">Powered by AirBridge Cargo</p>
        </div>
      </section>

      <section className="py-12 -mt-8">
        <div className="container px-4 mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="shadow-lift border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" />
                  Shipment Details
                </CardTitle>
                <CardDescription>
                  Enter your cargo details to get an instant estimate
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="weight">Cargo Weight (kg) *</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="e.g., 50"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    min="1"
                    max="5000"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    Package Dimensions (cm)
                    <span className="text-xs text-muted-foreground">Optional</span>
                  </Label>
                  <div className="grid grid-cols-3 gap-3">
                    <Input
                      type="number"
                      placeholder="Length"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Width"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Height"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      min="1"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    Volumetric weight = (L × W × H) / 6000
                  </p>
                </div>

                <div className="space-y-3">
                  <Label>Service Type</Label>
                  <RadioGroup
                    value={serviceType}
                    onValueChange={(v) => setServiceType(v as "standard" | "express")}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem
                        value="standard"
                        id="standard"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="standard"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/5 hover:border-accent/50 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <Truck className="mb-2 h-6 w-6" />
                        <span className="font-semibold">Standard</span>
                        <span className="text-sm text-muted-foreground">12-14 days</span>
                        <span className="text-sm font-medium text-primary">$15-17/kg</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem
                        value="express"
                        id="express"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="express"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/5 hover:border-accent/50 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <Plane className="mb-2 h-6 w-6" />
                        <span className="font-semibold">Express</span>
                        <span className="text-sm text-muted-foreground">6-7 days</span>
                        <span className="text-sm font-medium text-accent">$20-25/kg</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Expected Pickup Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !pickupDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {pickupDate ? format(pickupDate, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={pickupDate}
                        onSelect={(date) => date && setPickupDate(date)}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <Button 
                  onClick={handleCalculate} 
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={!weight || parseFloat(weight) <= 0}
                >
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculate Estimate
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {showResults && parseFloat(weight) > 0 ? (
                <>
                  <Card className="shadow-lift border-accent/20 bg-gradient-to-br from-accent/5 to-transparent">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-accent" />
                        Cost Estimate
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-6 bg-background rounded-lg border">
                        <p className="text-sm text-muted-foreground mb-2">Estimated Total</p>
                        <p className="text-4xl font-bold text-foreground">
                          ${priceEstimate.min} - ${priceEstimate.max}
                        </p>
                        {priceEstimate.discount && (
                          <span className="inline-block mt-2 px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-sm font-medium">
                            {priceEstimate.discount.label} volume discount applied!
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-muted-foreground">Actual Weight</p>
                          <p className="font-semibold text-foreground">{weight} kg</p>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-muted-foreground">Volumetric Weight</p>
                          <p className="font-semibold text-foreground">
                            {volumetricWeight > 0 ? `${volumetricWeight.toFixed(1)} kg` : "N/A"}
                          </p>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg col-span-2">
                          <p className="text-muted-foreground">Chargeable Weight</p>
                          <p className="font-semibold text-foreground">{chargeableWeight.toFixed(1)} kg</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            (Higher of actual or volumetric)
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        Final pricing depends on exact weight, dimensions, and customs duties. Get an exact quote for accurate pricing.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-lift border-primary/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-primary" />
                        Delivery Timeline
                      </CardTitle>
                      <CardDescription>
                        Estimated delivery: {format(deliveryRange.earliest, "MMM d")} - {format(deliveryRange.latest, "MMM d, yyyy")}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="relative space-y-0">
                        {timeline.map((step, index) => (
                          <div key={index} className="flex gap-4 pb-6 last:pb-0">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <CheckCircle2 className="w-4 h-4 text-primary" />
                              </div>
                              {index < timeline.length - 1 && (
                                <div className="w-0.5 flex-1 bg-border mt-2" />
                              )}
                            </div>
                            <div className="flex-1 pb-2">
                              <p className="font-medium text-foreground">{step.label}</p>
                              <p className="text-sm text-muted-foreground">
                                {step.days} • ~{step.date}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="shadow-lift h-full flex items-center justify-center min-h-[400px]">
                  <CardContent className="text-center py-12">
                    <Calculator className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">
                      Enter your shipment details to see cost and delivery estimates
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Volume Discounts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {VOLUME_DISCOUNTS.map((tier, i) => (
                  <div key={i} className="flex justify-between items-center p-2 bg-muted/50 rounded">
                    <span className="text-sm">{tier.minKg}+ kg</span>
                    <span className="font-semibold text-green-600">{tier.label}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What's Included</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {["Full cargo insurance", "Real-time tracking", "Door-to-door delivery", "Customs documentation", "24/7 customer support"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Air Routes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-primary" />
                  Guangzhou → Dubai → Entebbe
                </p>
                <p className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-primary" />
                  Guangzhou → Doha → Entebbe
                </p>
                <p className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-primary" />
                  Guangzhou → Addis Ababa → Entebbe
                </p>
                <p className="text-xs text-muted-foreground mt-3">
                  Routes may vary based on availability
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Need an exact quote? Our team will provide detailed pricing for your shipment.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <Link to="/contact">Get Exact Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShippingCalculator;

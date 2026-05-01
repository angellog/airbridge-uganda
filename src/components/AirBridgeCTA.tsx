import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, ArrowRight, Package } from "lucide-react";
import { Link } from "react-router-dom";

interface AirBridgeCTAProps {
  variant?: "banner" | "inline" | "card";
}

export const AirBridgeCTA = ({ variant = "banner" }: AirBridgeCTAProps) => {
  if (variant === "inline") {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-[hsl(var(--ura-blue))]/10 to-[hsl(var(--ura-gold))]/10 border border-[hsl(var(--ura-blue))]/20">
        <div className="p-2 rounded-full bg-[hsl(var(--ura-blue))]/10">
          <Plane className="w-4 h-4 text-[hsl(var(--ura-blue))]" />
        </div>
        <p className="flex-1 text-sm text-muted-foreground">
          Need cargo shipped from China first?
        </p>
        <Button asChild size="sm" variant="outline" className="border-[hsl(var(--ura-blue))] text-[hsl(var(--ura-blue))]">
          <Link to="/services">
            Get Cargo Quote
            <ArrowRight className="w-3 h-3 ml-1" />
          </Link>
        </Button>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <Card className="border-[hsl(var(--ura-blue))]/30 bg-gradient-to-br from-[hsl(var(--ura-blue))]/5 to-[hsl(var(--ura-gold))]/5 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-[hsl(var(--ura-blue))]/10 flex-shrink-0">
              <Package className="w-6 h-6 text-[hsl(var(--ura-blue))]" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">
                Ship with AirBridge Cargo
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get your cargo from China to Uganda with our reliable air freight service.
                Then connect with any agent from our directory for clearing.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-[hsl(var(--ura-blue))] hover:bg-[hsl(var(--ura-blue))]/90">
                  <Link to="/services">
                    <Plane className="w-4 h-4 mr-2" />
                    View Cargo Services
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/calculator">
                    Get Shipping Quote
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[hsl(var(--ura-navy))] to-[hsl(var(--ura-blue))] text-white p-6 mb-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[hsl(var(--ura-gold))]" />
        <div className="absolute -left-5 -bottom-5 w-24 h-24 rounded-full bg-white" />
      </div>

      <div className="relative flex flex-col md:flex-row items-center gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20">
            <Plane className="w-8 h-8 text-[hsl(var(--ura-gold))]" />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-bold mb-2">
            Complete Solution: Ship & Clear
          </h3>
          <p className="text-white/80 text-sm max-w-xl">
            AirBridge Cargo handles your shipment from China to Uganda, then use our
            Logistics Finder to connect with verified clearing agents. One platform for everything.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            asChild
            size="lg"
            className="bg-[hsl(var(--ura-gold))] hover:bg-[hsl(var(--ura-gold))]/90 text-[hsl(var(--ura-navy))] font-semibold"
          >
            <Link to="/services">
              <Plane className="w-4 h-4 mr-2" />
              Ship Cargo
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10"
          >
            <Link to="/calculator">
              Get Quote
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

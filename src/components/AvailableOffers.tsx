import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plane, Calendar, Package, Phone, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface PackageData {
  weight: string;
  price: string;
}

interface PackageOffer {
  id: string;
  name: string;
  email: string;
  phone: string;
  flight_number: string;
  flight_date: string;
  packages: PackageData[];
  total_packages: number;
  total_price: number;
  status: string | null;
  created_at: string | null;
}

const AvailableOffers = () => {
  const [offers, setOffers] = useState<PackageOffer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const { data, error } = await supabase
        .from('package_offers')
        .select('*')
        .eq('status', 'pending')
        .order('flight_date', { ascending: true });

      if (error) throw error;

      const transformedData: PackageOffer[] = (data || []).map((item) => ({
        ...item,
        packages: (item.packages as unknown as PackageData[]) || [],
      }));

      setOffers(transformedData);
    } catch (error) {
      console.error('Error fetching offers:', error);
      toast.error("Error loading offers. Please try refreshing the page.");
    } finally {
      setLoading(false);
    }
  };

  const handleContactClick = (offer: PackageOffer) => {
    const message = encodeURIComponent(
      `Hello, I'm interested in purchasing your ${offer.total_packages} package(s) worth $${offer.total_price} on flight ${offer.flight_number} (${new Date(offer.flight_date).toLocaleDateString()}). Please let me know if it's still available.`
    );

    window.open(`https://wa.me/256702671084?text=${message}`, '_blank');

    toast("Contacting AirBridge — we'll facilitate your purchase. Opening WhatsApp...");
  };

  const getPackageSummary = (packages: Array<{ weight: string; price: string }>) => {
    if (!packages || packages.length === 0) return "Package details unavailable";

    if (packages.length === 1) {
      return `${packages[0].weight}kg package`;
    }

    const weights = packages.map(p => `${p.weight}kg`).join(' + ');
    return `${packages.length}x packages (${weights})`;
  };

  if (loading) {
    return (
      <Card className="border-border shadow-lift">
        <CardContent className="py-12 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground">Loading available offers...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="border-border shadow-lift">
        <CardHeader>
          <CardTitle>Available Package Deals</CardTitle>
          <CardDescription>
            Wholesale package pricing for luggage allowance from passengers flying to Uganda
          </CardDescription>
        </CardHeader>
        <CardContent>
          {offers.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No offers available at the moment</p>
              <p className="text-sm text-muted-foreground mt-2">Check back soon for new listings</p>
            </div>
          ) : (
            <div className="space-y-4">
              {offers.map((offer) => (
                <Card key={offer.id} className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Plane className="w-5 h-5 text-primary" />
                          <span className="font-semibold text-foreground">Flight {offer.flight_number}</span>
                          <Badge variant="secondary">Available</Badge>
                          {offer.total_packages > 1 && (
                            <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent">
                              {offer.total_packages}x
                            </Badge>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(offer.flight_date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            <span>{getPackageSummary(offer.packages)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col md:items-end gap-3">
                        <div className="text-left md:text-right">
                          <p className="text-3xl font-bold text-primary">${offer.total_price}</p>
                        </div>
                        <Button
                          onClick={() => handleContactClick(offer)}
                          className="bg-secondary hover:bg-secondary/90 w-full md:w-auto gap-2"
                        >
                          <Phone className="w-4 h-4" />
                          Contact to Purchase
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border bg-muted/50">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-2 text-foreground">How to Purchase Package Deals</h4>
          <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
            <li>Browse available package deals above and select the one that fits your cargo needs</li>
            <li>Click "Contact to Purchase" and we'll connect you with the arrangement</li>
            <li>We facilitate the transaction at wholesale pricing and coordinate cargo handling</li>
            <li>Your cargo travels using the purchased package allowance on the selected flight</li>
          </ol>
          <p className="text-xs text-muted-foreground mt-4 italic">
            All package transactions are facilitated through AirBridge for security and reliability.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AvailableOffers;

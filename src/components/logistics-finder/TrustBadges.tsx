import { Shield, Award, Users, UserPlus, LogIn, BadgeCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "@supabase/supabase-js";

interface TrustBadgesProps {
  user?: User | null;
  onListServicesClick?: () => void;
}

const TrustBadges = ({ user, onListServicesClick }: TrustBadgesProps) => {
  const trustPillars = [
    {
      icon: Shield,
      title: "URA Licensed",
      description: "Verified by Uganda Revenue Authority"
    },
    {
      icon: Award,
      title: "Community Ranked",
      description: "Real ratings from actual customers"
    },
    {
      icon: Users,
      title: "Network Verified",
      description: "Years of clearing expertise"
    }
  ];

  return (
    <section className="py-10 bg-muted/30">
      <div className="container px-4 mx-auto max-w-4xl">
        <Card className="border-ura-blue/20 overflow-hidden">
          <CardContent className="p-0">
            <div className="px-6 pt-6 pb-4 text-center">
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Why Trust This Directory
              </h3>
              <p className="text-sm text-muted-foreground">
                Vote for agents you've worked with to help others decide
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 px-6 pb-5">
              {trustPillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 mb-2 rounded-full bg-ura-blue/10">
                      <Icon className="w-5 h-5 text-ura-blue" />
                    </div>
                    <h4 className="font-medium text-sm text-foreground">{pillar.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{pillar.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mx-6 mb-5 flex items-center justify-center gap-3 py-3 px-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <BadgeCheck className="w-5 h-5 text-green-600 shrink-0" />
              <span className="text-sm font-medium text-green-700">
                100% Free — No fees to browse or contact agents
              </span>
            </div>

            {onListServicesClick && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 bg-muted/50 border-t border-border">
                <div className="text-center sm:text-left">
                  <span className="font-medium text-foreground">Are you a clearing agent?</span>
                  <span className="text-sm text-muted-foreground ml-2">List for free</span>
                </div>
                <Button
                  onClick={onListServicesClick}
                  size="sm"
                  className="bg-ura-gold hover:bg-ura-gold/90 text-ura-navy font-semibold"
                >
                  {user ? (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      List Your Services
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In to List
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TrustBadges;

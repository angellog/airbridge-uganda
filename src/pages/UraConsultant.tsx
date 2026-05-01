import { Helmet } from "react-helmet-async";
import { Bot, Shield, FileText, Calculator, Clock, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import UraConsultantChat from "@/components/UraConsultantChat";

const capabilities = [
  { icon: Calculator, label: "Duty Calculations", desc: "Get instant estimates for import duties and taxes" },
  { icon: FileText, label: "Document Guidance", desc: "Know exactly which forms and certificates you need" },
  { icon: Shield, label: "Compliance Help", desc: "Understand restricted items and regulations" },
  { icon: Clock, label: "Process Timelines", desc: "Learn how long clearing takes at each step" },
];

const UraConsultant = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>AI Customs Consultant | URA Clearing Guide | AirBridge</title>
        <meta
          name="description"
          content="Get instant answers about Uganda customs procedures, duty calculations, required documents, and clearing timelines from our AI-powered URA consultant."
        />
      </Helmet>

      <div className="min-h-screen pt-16">
        <div className="container px-4 mx-auto max-w-6xl py-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/logistics-finder")}
            className="mb-4 text-muted-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Agents
          </Button>

          <div className="grid lg:grid-cols-[300px_1fr] gap-6">
            <aside className="space-y-6 hidden lg:block">
              <div className="text-center p-6 rounded-xl bg-gradient-to-b from-ura-gold/10 to-background border border-ura-gold/20">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ura-gold to-ura-gold/60 flex items-center justify-center mx-auto mb-3">
                  <Bot className="w-8 h-8 text-white" />
                </div>
                <h2 className="font-bold text-lg text-foreground">AirBridge AI</h2>
                <p className="text-sm text-muted-foreground">Customs Consultant</p>
                <div className="flex items-center justify-center gap-1 mt-2 text-xs text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Online — Always Available
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-sm text-foreground">Capabilities</h3>
                {capabilities.map((cap) => (
                  <div key={cap.label} className="flex items-start gap-3 text-sm">
                    <cap.icon className="w-4 h-4 text-ura-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">{cap.label}</p>
                      <p className="text-xs text-muted-foreground">{cap.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-muted/50 p-4 text-xs text-muted-foreground">
                <p className="font-medium text-foreground mb-1">⚠️ Disclaimer</p>
                <p>
                  This AI provides estimates and general guidance. Always verify
                  with URA or a licensed clearing agent for official rates and
                  procedures.
                </p>
              </div>
            </aside>

            <div className="border border-border rounded-xl overflow-hidden bg-background flex flex-col" style={{ height: "calc(100vh - 160px)" }}>
              <div className="bg-gradient-to-r from-ura-gold/10 to-background px-4 py-3 border-b border-border flex items-center gap-3 lg:hidden">
                <div className="w-8 h-8 rounded-full bg-ura-gold/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-ura-gold" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm text-foreground">AirBridge AI Consultant</h2>
                  <p className="text-xs text-green-600">Online</p>
                </div>
              </div>
              <UraConsultantChat />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UraConsultant;

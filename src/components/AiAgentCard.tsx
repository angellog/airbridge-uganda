import { useNavigate } from "react-router-dom";
import { Bot, Sparkles, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const AiAgentCard = () => {
  const navigate = useNavigate();

  return (
    <div className="relative rounded-xl border-2 border-ura-gold/30 bg-gradient-to-r from-ura-gold/5 via-background to-ura-gold/5 p-4 mb-4 overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-ura-gold/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

      <div className="flex items-center gap-4 relative z-10">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-ura-gold to-ura-gold/60 flex items-center justify-center flex-shrink-0 shadow-lg">
          <Bot className="w-7 h-7 text-white" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-foreground text-lg">AirBridge AI Consultant</h3>
            <Badge className="bg-ura-gold/10 text-ura-gold border-ura-gold/30 text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            URA customs procedures • Duty calculations • Document guidance
          </p>
          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1 text-green-600">
              <Clock className="w-3 h-3" /> Available 24/7
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" /> Instant responses
            </span>
          </div>
        </div>

        <Button
          onClick={() => navigate("/ura-consultant")}
          className="bg-ura-gold hover:bg-ura-gold/90 text-white flex-shrink-0"
        >
          Consult Now
        </Button>
      </div>
    </div>
  );
};

export default AiAgentCard;

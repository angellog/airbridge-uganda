import { MessageCircle, Phone, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyCtaBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-ura-navy via-ura-blue to-ura-navy border-t border-ura-gold/30 shadow-2xl backdrop-blur-sm">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between py-3 gap-4">
          <div className="hidden md:flex items-center gap-2 text-white">
            <HelpCircle className="w-5 h-5 text-ura-gold" />
            <span className="text-sm">
              Can't find what you need? <span className="text-ura-gold font-medium">Our team can help!</span>
            </span>
          </div>

          <div className="md:hidden text-white text-sm">
            <span className="text-ura-gold font-medium">Need help?</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-white/10 hidden sm:flex"
              asChild
            >
              <a href="tel:+256702671084">
                <Phone className="w-4 h-4 mr-2" />
                Call Us
              </a>
            </Button>

            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white"
              asChild
            >
              <a
                href="https://wa.me/256702671084?text=Hi%2C%20I%20need%20help%20finding%20a%20clearing%20agent"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp AirBridge
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyCtaBar;

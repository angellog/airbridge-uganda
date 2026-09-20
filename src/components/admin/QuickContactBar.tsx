import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Mail } from "lucide-react";

interface QuickContactBarProps {
  phone: string | null;
  email: string | null;
  whatsapp?: string | null;
}

export const QuickContactBar = ({ phone, email, whatsapp }: QuickContactBarProps) => {
  const waNumber = whatsapp || phone;

  return (
    <div className="flex gap-2">
      {phone && (
        <Button variant="outline" size="sm" asChild>
          <a href={`tel:${phone}`}>
            <Phone className="h-3.5 w-3.5 mr-1" />
            Call
          </a>
        </Button>
      )}
      {waNumber && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={`https://wa.me/${waNumber.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-3.5 w-3.5 mr-1" />
            WhatsApp
          </a>
        </Button>
      )}
      {email && (
        <Button variant="outline" size="sm" asChild>
          <a href={`mailto:${email}`}>
            <Mail className="h-3.5 w-3.5 mr-1" />
            Email
          </a>
        </Button>
      )}
    </div>
  );
};

import { Plane, Phone, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Plane className="w-6 h-6" />
              <span className="text-xl font-bold">AirBridge Uganda</span>
            </div>
            <p className="text-primary-foreground/80">
              Bridging Uganda to the world through premium air freight solutions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="/services" className="hover:text-primary-foreground transition-colors">AirBridge Cargo</a></li>
              <li><a href="/marketplace" className="hover:text-primary-foreground transition-colors">KG Exchange</a></li>
              <li><a href="/logistics-finder" className="hover:text-primary-foreground transition-colors">Logistics Finder</a></li>
              <li><a href="/calculator" className="hover:text-primary-foreground transition-colors">Shipping Calculator</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Uganda: +256 702 671 084</span>
                <MessageCircle className="w-4 h-4 text-green-400" />
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>China: +86 135 1121 8054</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>WeChat: U652909</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8 text-primary-foreground/80 text-sm">
          <div>
            <h4 className="font-semibold mb-2 text-primary-foreground">Guangzhou Office</h4>
            <p>广州市越秀区广园西路132号唐旗外贸服装一楼1F301</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-primary-foreground">Kampala Office</h4>
            <p>New Pioneer Mall, Shop PH-100</p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} AirBridge Uganda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

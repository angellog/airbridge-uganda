import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plane, Menu, X, LogOut, User, Shield, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { AuthModal } from "./auth/AuthModal";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, signOut } = useAuth();
  const { data: role } = useUserRole();
  const location = useLocation();

  const isAdmin = role === "admin";
  const isModerator = role === "moderator";
  const showDashboard = isAdmin || isModerator;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "AirBridge Cargo", path: "/services" },
    { name: "KG Exchange", path: "/marketplace" },
    { name: "Find Agents", path: "/logistics-finder", highlight: true },
    { name: "Calculator", path: "/calculator" },
    { name: "About", path: "/about" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary backdrop-blur-sm border-b border-primary/20 shadow-sm">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <Plane className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold text-primary-foreground">AirBridge Uganda</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-primary-foreground hover:text-accent transition-colors font-medium",
                  isActive(link.path) && "text-accent",
                  link.highlight && "bg-ura-gold/20 px-3 py-1 rounded-full text-ura-gold border border-ura-gold/30"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
              <Link to="/contact">Get Quote</Link>
            </Button>

            {user ? (
              <div className="flex items-center gap-2">
                {showDashboard && (
                  <Button variant="ghost" size="sm" asChild
                    className="gap-2 text-[hsl(var(--ura-gold))] hover:text-[hsl(var(--ura-gold))] hover:bg-primary/20">
                    <Link to="/admin">
                      {isAdmin ? <Shield className="h-4 w-4" /> : <LayoutDashboard className="h-4 w-4" />}
                      <span className="hidden lg:inline">{isAdmin ? "Admin" : "Dashboard"}</span>
                    </Link>
                  </Button>
                )}
                <Button variant="ghost" size="sm" className="gap-2 text-primary-foreground hover:text-accent hover:bg-primary/20">
                  <User className="h-4 w-4" />
                  <span className="hidden lg:inline">{user.email}</span>
                </Button>
                <Button variant="ghost" size="sm"
                  onClick={() => signOut()}
                  className="text-primary-foreground hover:text-accent hover:bg-primary/20">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button variant="outline" size="sm"
                onClick={() => setShowAuthModal(true)}
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Sign In
              </Button>
            )}
          </div>

          <button className="md:hidden text-primary-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-primary/20">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)}
                className={cn(
                  "block w-full text-left px-4 py-2 text-primary-foreground hover:bg-primary/20 rounded",
                  isActive(link.path) && "text-accent bg-primary/10"
                )}>
                {link.name}
              </Link>
            ))}
            <div className="px-4">
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link to="/contact" onClick={() => setIsOpen(false)}>Get Quote</Link>
              </Button>
              {user ? (
                <div className="mt-3 space-y-2">
                  <div className="px-2 py-2 text-sm text-primary-foreground/80">{user.email}</div>
                  {showDashboard && (
                    <Button variant="outline" className="w-full border-[hsl(var(--ura-gold))] text-[hsl(var(--ura-gold))] hover:bg-[hsl(var(--ura-gold))] hover:text-primary-foreground" asChild>
                      <Link to="/admin" onClick={() => setIsOpen(false)}>
                        {isAdmin ? <Shield className="h-4 w-4 mr-2" /> : <LayoutDashboard className="h-4 w-4 mr-2" />}
                        {isAdmin ? "Admin Panel" : "Dashboard"}
                      </Link>
                    </Button>
                  )}
                  <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                    onClick={() => signOut()}>
                    <LogOut className="h-4 h-4 mr-2" />Sign Out
                  </Button>
                </div>
              ) : (
                <Button variant="outline" className="w-full mt-3 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setShowAuthModal(true)}>
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </nav>
  );
};

export default Navigation;

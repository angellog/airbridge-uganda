import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/contexts/AuthContext";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import CargoServices from "./pages/CargoServices";
import Marketplace from "./pages/Marketplace";
import LogisticsFinder from "./pages/LogisticsFinder";
import AgentProfile from "./pages/AgentProfile";
import ShippingCalculator from "./pages/ShippingCalculator";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import UraConsultant from "./pages/UraConsultant";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<CargoServices />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/logistics-finder" element={<LogisticsFinder />} />
                <Route path="/clearing-agents" element={<Navigate to="/logistics-finder" replace />} />
                <Route path="/logistics-finder/agent/:slug" element={<AgentProfile />} />
                <Route path="/calculator" element={<ShippingCalculator />} />
                <Route path="/ura-consultant" element={<UraConsultant />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </MainLayout>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;

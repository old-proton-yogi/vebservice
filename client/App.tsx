import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Pricing from "./pages/Pricing";
import Portfolio from "./pages/Portfolio";
import Order from "./pages/Order";
import Contact from "./pages/Contact";
import JobbKarjar from "./pages/services/JobbKarjar";
import TextCopywriting from "./pages/services/TextCopywriting";
import DesignPresentation from "./pages/services/DesignPresentation";
import AIContent from "./pages/services/AIContent";
import Dokument from "./pages/services/Dokument";
import Smaforetag from "./pages/services/Smaforetag";
import CVSkrivning from "./pages/services/CVSkrivning";
import LinkedInOptimering from "./pages/services/LinkedInOptimering";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/jobb-karriar" element={<JobbKarjar />} />
          <Route path="/services/texter-copywriting" element={<TextCopywriting />} />
          <Route path="/services/design-presentation" element={<DesignPresentation />} />
          <Route path="/services/ai-content" element={<AIContent />} />
          <Route path="/services/dokument" element={<Dokument />} />
          <Route path="/services/smaforetag" element={<Smaforetag />} />
          <Route path="/services/cv-skrivning" element={<CVSkrivning />} />
          <Route path="/services/linkedin-optimering" element={<LinkedInOptimering />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/order" element={<Order />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import Lenis from "lenis";

import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Portfolio from "@/pages/Portfolio";
import Contact from "@/pages/Contact";
import WebDevelopment from "@/pages/services/WebDevelopment";
import CRMSolutions from "@/pages/services/CRMSolutions";
import ERPIntegration from "@/pages/services/ERPIntegration";
import LogoDesign from "@/pages/services/LogoDesign";
import GraphicDesign from "@/pages/services/GraphicDesign";
import VideoEditing from "@/pages/services/VideoEditing";
import SEOOptimization from "@/pages/services/SEOOptimization";
import Branding from "@/pages/services/Branding";
import SocialMediaManagement from "@/pages/services/SocialMediaManagement";
import CloudMigration from "@/pages/services/CloudMigration";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/services/web-development" component={WebDevelopment} />
          <Route path="/services/crm" component={CRMSolutions} />
          <Route path="/services/erp" component={ERPIntegration} />
          <Route path="/services/logo-design" component={LogoDesign} />
          <Route path="/services/graphic-design" component={GraphicDesign} />
          <Route path="/services/video-editing" component={VideoEditing} />
          <Route path="/services/seo" component={SEOOptimization} />
          <Route path="/services/branding" component={Branding} />
          <Route path="/services/social-media" component={SocialMediaManagement} />
          <Route path="/services/cloud-migration" component={CloudMigration} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Initialize Smooth Scrolling (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

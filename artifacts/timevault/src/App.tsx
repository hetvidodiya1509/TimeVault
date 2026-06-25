import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import Home from "@/pages/home";
import Explore from "@/pages/explore";
import Compare from "@/pages/compare";
import CivilizationDetail from "@/pages/civilization";
import Legends from "@/pages/legends";
import Innovations from "@/pages/innovations";
import Quiz from "@/pages/quiz";
import NotFound from "@/pages/not-found";
import { ScrollToTop } from "@/components/ScrollToTop";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/explore" component={Explore} />
          <Route path="/compare" component={Compare} />
          <Route path="/civilization/:name" component={CivilizationDetail} />
          <Route path="/legends" component={Legends} />
          <Route path="/innovations" component={Innovations} />
          <Route path="/quiz" component={Quiz} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  useEffect(() => {
    const SCRIPT_ID = "noupe-chatbot";
    if (document.getElementById(SCRIPT_ID)) return;
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = "https://www.noupe.com/embed/019efe2d6b2570629c96faa302295afce53a.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      const el = document.getElementById(SCRIPT_ID);
      if (el) el.remove();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

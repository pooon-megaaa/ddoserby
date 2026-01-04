import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Stresser from "@/pages/Stresser";
import VpnManager from "@/pages/VpnManager";
import WifiUltra from "@/pages/WifiUltra";
import SystemLogs from "@/pages/SystemLogs";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Stresser} />
      <Route path="/vpn" component={VpnManager} />
      <Route path="/wifi" component={WifiUltra} />
      <Route path="/logs" component={SystemLogs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

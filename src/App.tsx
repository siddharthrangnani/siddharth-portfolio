import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/react"
import NotFound from "@/pages/not-found";
import Portfolio from "./pages/portfolio";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <>
      <Toaster />
      <Router />
      <Analytics />
    </>
  );
}

export default App;

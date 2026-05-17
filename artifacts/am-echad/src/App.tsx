import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import TorasEretzYisrael from "@/pages/TorasEretzYisrael";
import Chavrusa from "@/pages/Chavrusa";
import Chayalim from "@/pages/Chayalim";
import ChayalimResources from "@/pages/ChayalimResources";
import LoneSoldiers from "@/pages/LoneSoldiers";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/toras-eretz-yisrael" component={TorasEretzYisrael} />
      <Route path="/chavrusa" component={Chavrusa} />
      <Route path="/chavrusa/chayalim" component={Chayalim} />
      <Route path="/chayalim-resources" component={ChayalimResources} />
      <Route path="/lone-soldiers" component={LoneSoldiers} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout>
            <Router />
          </Layout>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

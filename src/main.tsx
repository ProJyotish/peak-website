import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { hydrate, QueryClient, QueryClientProvider, type DehydratedState } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";
import { scheduleTracking } from "./lib/tracking";
import { captureLandingAttribution, installAttributionLinks } from "./lib/utm";

scheduleTracking();
captureLandingAttribution();
installAttributionLinks();

if (typeof window !== "undefined") {
  const { pathname, search, hash } = window.location;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    window.history.replaceState(null, "", `${pathname.slice(0, -1)}${search}${hash}`);
  }
}

declare global {
  interface Window {
    __REACT_QUERY_STATE__?: DehydratedState;
  }
}

const queryClient = new QueryClient();
// Prerendered pages embed the build-time data they were rendered with; it is older than
// staleTime, so queries still refetch on mount and pick up Shopify edits since the build.
if (window.__REACT_QUERY_STATE__) hydrate(queryClient, window.__REACT_QUERY_STATE__);

const app = (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </HelmetProvider>
);

const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { dehydrate, QueryClient, QueryClientProvider, type DehydratedState } from "@tanstack/react-query";
import { StaticRouter } from "react-router-dom/server";
import { seedPoojaQueries, type PoojaCatalog } from "@/lib/pooja";
import { AppShell, type AppPages } from "./AppShell";
import Index from "./pages/Index.tsx";
import Terms from "./pages/Terms.tsx";
import Privacy from "./pages/Privacy.tsx";
import AccountDeletion from "./pages/AccountDeletion.tsx";
import TermsEmbed from "./pages/TermsEmbed.tsx";
import PrivacyEmbed from "./pages/PrivacyEmbed.tsx";
import Contact from "./pages/Contact.tsx";
import PoojaRequest from "./pages/PoojaRequest.tsx";
import Checkout from "./pages/Checkout.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import CmsPage from "./pages/CmsPage.tsx";
import Astrocartography from "./pages/Astrocartography.tsx";
import ProductIndex from "./pages/ProductIndex.tsx";
import ProductPage from "./pages/ProductPage.tsx";
import StoreIndex from "./pages/store/StoreIndex.tsx";
import LegacyPoojaRedirect from "./pages/store/LegacyPoojaRedirect.tsx";
import PoojaDetail from "./pages/pooja/PoojaDetail.tsx";
import PoojaConfirmed from "./pages/pooja/PoojaConfirmed.tsx";
import PoojaDetailsForm from "./pages/pooja/PoojaDetailsForm.tsx";
import PoojaContinue from "./pages/pooja/PoojaContinue.tsx";
import PoojaTask from "./pages/pooja/PoojaTask.tsx";
import PoojaJoin from "./pages/pooja/PoojaJoin.tsx";

export { collectPrerenderRoutes } from "@/lib/prerender-routes";

const ssrPages: AppPages = {
  Index,
  Terms,
  Privacy,
  AccountDeletion,
  TermsEmbed,
  PrivacyEmbed,
  Contact,
  PoojaRequest,
  Checkout,
  Blog,
  BlogPost,
  CmsPage,
  Astrocartography,
  ProductIndex,
  ProductPage,
  StoreIndex,
  LegacyPoojaRedirect,
  PoojaDetail,
  PoojaConfirmed,
  PoojaDetailsForm,
  PoojaContinue,
  PoojaTask,
  PoojaJoin,
};

type HelmetContext = { helmet?: HelmetServerState };

export type RenderData = {
  /** Build-time Shopify catalog snapshot; seeds the store grids and `/store/pooja/:slug`. */
  poojaCatalog?: PoojaCatalog;
};

export type RenderResult = {
  html: string;
  head: string;
  /** Seeded query cache to embed in the page (null when nothing was seeded). */
  state: DehydratedState | null;
};

export function render(url: string, data: RenderData = {}): RenderResult {
  const helmetContext: HelmetContext = {};
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, refetchOnWindowFocus: false },
    },
  });
  if (data.poojaCatalog) seedPoojaQueries(queryClient, data.poojaCatalog, url);

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <AppShell pages={ssrPages} />
        </StaticRouter>
      </QueryClientProvider>
    </HelmetProvider>,
  );

  const helmet = helmetContext.helmet;
  const head = helmet
    ? [
        helmet.title.toString(),
        helmet.priority.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter((chunk) => chunk.trim().length > 0)
        .join("\n    ")
    : "";

  const dehydrated = dehydrate(queryClient);
  queryClient.clear();
  return { html, head, state: dehydrated.queries.length ? dehydrated : null };
}

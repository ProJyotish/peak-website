import { Suspense, lazy } from "react";
import { AppShell, type AppPages } from "./AppShell";
import Index from "./pages/Index.tsx";

// Index stays eager so `/` hydrates with zero Suspense delay; all secondary
// routes split into on-demand chunks so heavy libs (framer-motion, markdown,
// astrocartography maps, etc.) never download on the homepage.
const clientPages: AppPages = {
  Index,
  Terms: lazy(() => import("./pages/Terms.tsx")),
  Privacy: lazy(() => import("./pages/Privacy.tsx")),
  AccountDeletion: lazy(() => import("./pages/AccountDeletion.tsx")),
  TermsEmbed: lazy(() => import("./pages/TermsEmbed.tsx")),
  PrivacyEmbed: lazy(() => import("./pages/PrivacyEmbed.tsx")),
  Contact: lazy(() => import("./pages/Contact.tsx")),
  PoojaRequest: lazy(() => import("./pages/PoojaRequest.tsx")),
  Checkout: lazy(() => import("./pages/Checkout.tsx")),
  Blog: lazy(() => import("./pages/Blog.tsx")),
  BlogPost: lazy(() => import("./pages/BlogPost.tsx")),
  CmsPage: lazy(() => import("./pages/CmsPage.tsx")),
  Astrocartography: lazy(() => import("./pages/Astrocartography.tsx")),
  ProductIndex: lazy(() => import("./pages/ProductIndex.tsx")),
  ProductPage: lazy(() => import("./pages/ProductPage.tsx")),
  StoreIndex: lazy(() => import("./pages/store/StoreIndex.tsx")),
  LegacyPoojaRedirect: lazy(() => import("./pages/store/LegacyPoojaRedirect.tsx")),
  PoojaDetail: lazy(() => import("./pages/pooja/PoojaDetail.tsx")),
  PoojaConfirmed: lazy(() => import("./pages/pooja/PoojaConfirmed.tsx")),
  PoojaDetailsForm: lazy(() => import("./pages/pooja/PoojaDetailsForm.tsx")),
  PoojaContinue: lazy(() => import("./pages/pooja/PoojaContinue.tsx")),
  PoojaTask: lazy(() => import("./pages/pooja/PoojaTask.tsx")),
  PoojaJoin: lazy(() => import("./pages/pooja/PoojaJoin.tsx")),
};

const App = () => (
  <Suspense fallback={null}>
    <AppShell pages={clientPages} />
  </Suspense>
);

export default App;

import { Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";
import { POOJA_ENABLED, ROUTES } from "@/lib/routes";
import { AppBridge } from "@/components/site/AppBridge";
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

const App = () => (
  <>
    <Toaster />
    <Sonner />
    <GoogleAnalytics />
    <AppBridge />
    <Routes>
      <Route path={ROUTES.home} element={<Index />} />
      <Route path={ROUTES.blog} element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path={ROUTES.product} element={<ProductIndex />} />
      <Route path="/product/:slug" element={<ProductPage />} />
      <Route path={ROUTES.terms} element={<Terms />} />
      <Route path={ROUTES.termsEmbed} element={<TermsEmbed />} />
      <Route path={ROUTES.privacy} element={<Privacy />} />
      <Route path={ROUTES.accountDeletion} element={<AccountDeletion />} />
      <Route path={ROUTES.privacyEmbed} element={<PrivacyEmbed />} />
      <Route path={ROUTES.contact} element={<Contact />} />
      <Route path={ROUTES.poojaRequest} element={<PoojaRequest />} />
      <Route path={ROUTES.checkout} element={<Checkout />} />
      <Route path={ROUTES.astrocartography} element={<Astrocartography />} />
      <Route path={ROUTES.store} element={<StoreIndex />} />
      <Route path="/store/pooja/details/:token" element={<PoojaDetailsForm />} />
      <Route path="/store/pooja/continue/:orderId" element={<PoojaContinue />} />
      <Route path={ROUTES.poojaConfirmed} element={<PoojaConfirmed />} />
      <Route path="/store/pooja/:slug" element={<PoojaDetail />} />
      <Route path="/store/:category" element={<StoreIndex />} />
      <Route path={ROUTES.legacyPooja} element={<LegacyPoojaRedirect />} />
      {POOJA_ENABLED && (
        <>
          <Route path="/pooja/details/:token" element={<PoojaDetailsForm />} />
          <Route path="/pooja/task/:token" element={<PoojaTask />} />
          <Route path="/pooja/join/:token" element={<PoojaJoin />} />
          <Route path="/pooja/:slug" element={<PoojaDetail />} />
        </>
      )}
      {!POOJA_ENABLED && (
        <>
          <Route path="/pooja/details/:token" element={<PoojaDetailsForm />} />
          <Route path="/pooja/task/:token" element={<PoojaTask />} />
          <Route path="/pooja/join/:token" element={<PoojaJoin />} />
          <Route path="/pooja/:slug" element={<LegacyPoojaRedirect />} />
        </>
      )}
      <Route path="*" element={<CmsPage />} />
    </Routes>
  </>
);

export default App;

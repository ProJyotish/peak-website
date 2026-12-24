import type { ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";
import { AppBridge } from "@/components/site/AppBridge";
import { POOJA_ENABLED, ROUTES } from "@/lib/routes";

export type AppPages = {
  Index: ComponentType;
  Terms: ComponentType;
  Privacy: ComponentType;
  AccountDeletion: ComponentType;
  TermsEmbed: ComponentType;
  PrivacyEmbed: ComponentType;
  Contact: ComponentType;
  PoojaRequest: ComponentType;
  Checkout: ComponentType;
  Blog: ComponentType;
  BlogPost: ComponentType;
  CmsPage: ComponentType;
  Astrocartography: ComponentType;
  ProductIndex: ComponentType;
  ProductPage: ComponentType;
  StoreIndex: ComponentType;
  LegacyPoojaRedirect: ComponentType;
  PoojaDetail: ComponentType;
  PoojaConfirmed: ComponentType;
  PoojaDetailsForm: ComponentType;
  PoojaContinue: ComponentType;
  PoojaTask: ComponentType;
  PoojaJoin: ComponentType;
};

export function AppShell({ pages }: { pages: AppPages }) {
  const {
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
  } = pages;

  return (
    <>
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
}

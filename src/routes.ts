// import { createBrowserRouter } from "react-router";
// import AppLayout from "./components/AppLayout";
// import HomePage from "./pages/HomePage";
// import AgencyPage from "./pages/AgencyPage";
// import OfferPage from "./pages/OfferPage";
// import OffersListPage from "./pages/OffersListPage";
// import DomainPage from "./pages/DomainPage";
// import CaseStudiesPage from "./pages/CaseStudiesPage";
// import CaseStudyDetailPage from "./pages/CaseStudyDetailPage";
// import BlogPage from "./pages/BlogPage";
// import ArticlePage from "./pages/ArticlePage";
// import LexiquePage from "./pages/LexiquePage";
// import CareersPage from "./pages/CareersPage";
// import ContactPage from "./pages/ContactPage";
// import LegalPage from "./pages/LegalPage";
// import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
// import CGVPage from "./pages/CGVPage";
// import CookiesPage from "./pages/CookiesPage";
// import { AdminDashboard } from "./pages/admin/AdminDashboard";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: AppLayout,
//     children: [
//       { index: true, Component: HomePage },
//       { path: "agence", Component: AgencyPage },
//       { path: "offres", Component: OffersListPage },
//       { path: "offre", Component: OfferPage },
//       { path: "domaine/:id", Component: DomainPage },
//       { path: "cas-clients", Component: CaseStudiesPage },
//       { path: "cas-clients/:slug", Component: CaseStudyDetailPage },
//       { path: "blog", Component: BlogPage },
//       { path: "blog/:slug", Component: ArticlePage },
//       { path: "lexique", Component: LexiquePage },
//       { path: "rejoindre", Component: CareersPage },
//       { path: "contact", Component: ContactPage },
//       { path: "mentions-legales", Component: LegalPage },
//       { path: "politique-confidentialite", Component: PrivacyPolicyPage },
//       { path: "cgv", Component: CGVPage },
//       { path: "cookies", Component: CookiesPage },
//       { path: "admin-dashboard", Component: AdminDashboard },
//     ],
//   },
// ]);
import { createHashRouter } from "react-router";
import AppLayout from "./components/AppLayout";
import HomePage from "./pages/HomePage";
import AgencyPage from "./pages/AgencyPage";
import OfferPage from "./pages/OfferPage";
import OffersListPage from "./pages/OffersListPage";
import DomainPage from "./pages/DomainPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import CaseStudyDetailPage from "./pages/CaseStudyDetailPage";
import BlogPage from "./pages/BlogPage";
import ArticlePage from "./pages/ArticlePage";
import LexiquePage from "./pages/LexiquePage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import LegalPage from "./pages/LegalPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import CGVPage from "./pages/CGVPage";
import CookiesPage from "./pages/CookiesPage";
import { AdminDashboard } from "./pages/admin/AdminDashboard";

export const router = createHashRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "agence", Component: AgencyPage },
      { path: "offres", Component: OffersListPage },
      { path: "offre", Component: OfferPage },
      { path: "domaine/:id", Component: DomainPage },
      { path: "cas-clients", Component: CaseStudiesPage },
      { path: "cas-clients/:slug", Component: CaseStudyDetailPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: ArticlePage },
      { path: "lexique", Component: LexiquePage },
      { path: "rejoindre", Component: CareersPage },
      { path: "contact", Component: ContactPage },
      { path: "mentions-legales", Component: LegalPage },
      { path: "politique-confidentialite", Component: PrivacyPolicyPage },
      { path: "cgv", Component: CGVPage },
      { path: "cookies", Component: CookiesPage },
      { path: "admin-dashboard", Component: AdminDashboard },
    ],
  },
]);
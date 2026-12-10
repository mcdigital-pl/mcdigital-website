import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/home/page";
import ServicesPage from "@/pages/uslugi/page";
import PortfolioPage from "@/pages/portfolio/page";
import ProjectDetailPage from "@/pages/portfolio/detail/page";
import AboutPage from "@/pages/o-mnie/page";
import ContactPage from "@/pages/kontakt/page";
import PrivacyPage from "@/pages/polityka-prywatnosci/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/uslugi",
    element: <ServicesPage />,
  },
  {
    path: "/portfolio",
    element: <PortfolioPage />,
  },
  {
    path: "/portfolio/:slug",
    element: <ProjectDetailPage />,
  },
  {
    path: "/o-mnie",
    element: <AboutPage />,
  },
  {
    path: "/kontakt",
    element: <ContactPage />,
  },
  {
    path: "/polityka-prywatnosci",
    element: <PrivacyPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
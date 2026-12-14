import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo } from "@/seo/config";
import { applySeoToDocument } from "@/seo/head";

export default function useDocumentMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeoToDocument(getSeo(pathname));
  }, [pathname]);
}

import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { AppRoutes } from "@/router";
import { getSeo, renderSeoHead } from "@/seo";

export { getPublicRoutes } from "@/seo";

export type RenderResult = {
  html: string;
  head: string;
};

export function render(url: string): RenderResult {
  const html = renderToString(
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </I18nextProvider>
    </StrictMode>,
  );

  return { html, head: renderSeoHead(getSeo(url)) };
}

import { useEffect } from "react";

type Meta = {
  title: string;
  description: string;
  path?: string;
};

const setMeta = (selector: string, attribute: string, content: string) => {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    const [attrName, attrValue] = selector
      .replace("meta[", "")
      .replace("]", "")
      .split("=");
    element.setAttribute(attrName, attrValue.replace(/"/g, ""));
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, content);
};

export default function useDocumentMeta({ title, description, path }: Meta) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);

    const canonical = document.head.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (canonical && path) {
      canonical.setAttribute("href", `https://mcdigital.pl${path}`);
    }
  }, [title, description, path]);
}
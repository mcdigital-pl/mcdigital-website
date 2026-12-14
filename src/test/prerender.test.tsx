import { act, StrictMode } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { render as renderServer, getPublicRoutes } from "@/entry-server";

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
  root = null;
  rootMargin = "";
  thresholds = [];
}

const routes = getPublicRoutes();

describe("client hydration of prerendered routes", () => {
  let container: HTMLDivElement;
  let root: Root | null;
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
    window.scrollTo = vi.fn();
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }) as unknown as typeof window.matchMedia;

    container = document.createElement("div");
    document.body.appendChild(container);
    root = null;
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(async () => {
    if (root) {
      await act(async () => {
        root?.unmount();
      });
      root = null;
    }
    container.remove();
    errorSpy.mockRestore();
    vi.unstubAllGlobals();
    window.history.replaceState({}, "", "/");
  });

  it.each(routes)("hydrates %s without mismatch", async (route) => {
    window.history.replaceState({}, "", route);
    const { html } = renderServer(route);

    expect(html.length).toBeGreaterThan(1500);
    container.innerHTML = html;

    await act(async () => {
      root = hydrateRoot(
        container,
        <StrictMode>
          <App />
        </StrictMode>,
      );
      await Promise.resolve();
    });

    const hydrationErrors = errorSpy.mock.calls.filter((call) =>
      String(call[0]).match(/hydrat|did not match|server rendered/i),
    );
    expect(hydrationErrors).toEqual([]);
    expect(container.querySelectorAll("h1").length).toBe(1);
  });
});

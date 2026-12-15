import { Outlet, ScrollRestoration } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import IntroOverlay from "./IntroOverlay";
import RouteMetadata from "./RouteMetadata";

function dismissIntro() {
  try {
    sessionStorage.setItem("gh_intro_seen", "1");
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event("gh-dismiss-intro"));
}

export default function ShellFrame() {
  return (
    <div className="relative min-h-screen bg-ink text-white flex flex-col">
      <a href="#content" className="skip-link" onClick={dismissIntro}>
        Skip to content
      </a>
      <IntroOverlay />
      <RouteMetadata />
      <SiteHeader />
      <main id="content" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  );
}

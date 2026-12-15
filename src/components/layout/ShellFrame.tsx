import { Outlet, ScrollRestoration } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import RouteMetadata from "./RouteMetadata";

export default function ShellFrame() {
  return (
    <div className="gh-page relative min-h-screen flex flex-col">
      <RouteMetadata />
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  );
}

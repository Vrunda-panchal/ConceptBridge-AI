import { createFileRoute, Outlet } from "@tanstack/react-router";

// Kept as a route group for compatibility with the original project.
// Progress is stored in this browser.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  component: () => <Outlet />,
});

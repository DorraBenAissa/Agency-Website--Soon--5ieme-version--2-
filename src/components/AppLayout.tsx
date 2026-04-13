import { Outlet, ScrollRestoration } from "react-router";
import { Toaster } from "sonner@2.0.3";

export default function AppLayout() {
  return (
    <>
      <Toaster position="bottom-right" richColors />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

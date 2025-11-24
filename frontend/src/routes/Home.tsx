import { Home } from "@/components/Home";
import { DefaultLayout } from "@/layouts/default";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/Home")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <DefaultLayout showSidebar={false}>
      <div className="w-full p-6">
        <Home />
      </div>
    </DefaultLayout>
  );
}

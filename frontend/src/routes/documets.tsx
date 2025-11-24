import { DocumentCardList } from "@/components/documents/DocumentCardList";
import { DefaultLayout } from "@/layouts/default";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/documets")({
  component: () => (
    <DefaultLayout showSidebar={false}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dökümanlar</h1>

        <RouteComponent />
      </div>
    </DefaultLayout>
  ),
});

function RouteComponent() {
  return (
    <div>
      <DocumentCardList />
    </div>
  );
}

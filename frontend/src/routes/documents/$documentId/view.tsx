import { createFileRoute } from "@tanstack/react-router";
import { ViewRevisionCard } from "@/components/revisions/ViewRevisionCard";
import { DefaultLayout } from "@/layouts/default";

export const Route = createFileRoute("/documents/$documentId/view")({
  component: () => (
    <DefaultLayout showSidebar={false}>
      <div className="p-6">
        <RouteComponent />
      </div>
    </DefaultLayout>
  ),
  validateSearch: (search: Record<string, unknown>) => ({
    revisionId: search.revisionId as number | undefined,
  }),
});

function RouteComponent() {
  const { documentId } = Route.useParams();
  const { revisionId } = Route.useSearch();

  console.log("Route - documentId:", documentId);
  console.log("Route - revisionId:", revisionId);

  return (
    <div>
      <span className="text-left  ">
        <a href="/documents" className="text-blue-600 hover:text-blue-800 font-medium">
          &larr; Dökümanlar
        </a>
      </span>

      <h1 className="text-2xl font-bold mb-6">Revizyon Görüntüle</h1>
      <ViewRevisionCard documentId={Number(documentId)} revisionId={revisionId ? Number(revisionId) : undefined} />
    </div>
  );
}

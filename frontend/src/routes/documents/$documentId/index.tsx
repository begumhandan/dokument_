import { createFileRoute } from "@tanstack/react-router";
import { RevisionList } from "@/components/revisions/RevisionList";
import { DocumentRevisionsLayout } from "@/layouts/documentRevisionsLayout";
import { AddRevisionDialog } from "@/components/ui/add-rev-button";

export const Route = createFileRoute("/documents/$documentId/")({
  component: RevisionsPage,
});

function RevisionsPage() {
  const { documentId } = Route.useParams();
  const numericDocumentId = parseInt(documentId);

  return (
    <DocumentRevisionsLayout
      selectedDocumentId={numericDocumentId}
      revisionList={
        <section className="bg-[#f8f8f8] basis-1/2 overflow-hidden rounded-lg flex flex-col">
          <div className=" p-4 border-b bg-white rounded-t-lg">
            <h2 className="text-xl font-bold">Revizyonlar</h2>
          </div>
          <div className="flex-1 overflow-hidden">
            <RevisionList documentId={numericDocumentId} />
          </div>
        </section>
      }
    />
  );
}

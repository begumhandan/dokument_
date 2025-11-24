import { createFileRoute } from "@tanstack/react-router";
import { DocumentCardList } from "@/components/documents/DocumentCardList";
import { RevisionList } from "@/components/revisions/RevisionList";
import { Footer } from "@/components/layout/footer";
import { NavMenu } from "@/components/layout/nav-menu/NavMenu";

export const Route = createFileRoute("/documents/$documentId/revisions")({
  component: RevisionsPage,
});

function RevisionsPage() {
  const { documentId } = Route.useParams();
  const numericDocumentId = parseInt(documentId, 10);

  return (
    <div className="h-dvh w-full bg-[#383838] flex flex-col p-5 gap-5">
      <NavMenu />

      <main className="bg-[#504e4e] flex p-4 rounded-2xl grow overflow-hidden gap-4">
        {/*  Dökümanlar */}
        <section className="bg-[#e3e3e3] basis-1/2 overflow-hidden rounded-lg flex flex-col">
          <div className="p-4 border-b bg-white rounded-t-lg">
            <h2 className="text-xl font-bold">Dökümanlar</h2>
          </div>
          <div className="flex-1 overflow-hidden p-4">
            <DocumentCardList />
          </div>
        </section>

        {/* Revizyonlar */}
        <section className="bg-[#f8f8f8] basis-1/2 overflow-hidden rounded-lg flex flex-col">
          <div className="p-4 border-b bg-white rounded-t-lg">
            <h2 className="text-xl font-bold">Revizyonlar</h2>
          </div>
          <div className="flex-1 overflow-hidden">
            <RevisionList documentId={numericDocumentId} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

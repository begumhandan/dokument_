import { createFileRoute } from "@tanstack/react-router";
import { DocumentCardList } from "@/components/documents/DocumentCardList";
import { DefaultLayout } from "@/layouts/default";
import { useDocuments } from "@/components/hooks/docHooks/useDocument";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AddDocumentDialog } from "@/components/ui/add-doc-button";

export const Route = createFileRoute("/documents/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { status, data: documents } = useDocuments();

  return (
    <DefaultLayout showSidebar={false}>
      <div className="p-6">
        <section className="text-left ">
          <a href="/Home" className="text-blue-600 hover:text-blue-800 font-medium">
            &larr; Döküman Hazırlama Prosedürü
          </a>
        </section>
        <ScrollArea className="h-[calc(100dvh-14rem)] rounded-md border bg-[#e3e3e3] p-4 overflow-y-auto   ">
          <h1 className="text-2xl font-bold mb-6">
            Dökümanlar
            <div
              style={{
                float: "right",
                textAlign: "right",
              }}
            >
              <AddDocumentDialog buttonText="Döküman ekle" />
            </div>
          </h1>

          {status === "pending" && <p>Loading...</p>}
          {status === "error" && <p>Error loading documents</p>}
          {status === "success" && <DocumentCardList documents={documents} />}
        </ScrollArea>
      </div>
    </DefaultLayout>
  );
}

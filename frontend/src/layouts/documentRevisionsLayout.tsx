import { Footer } from "@/components/layout/footer";
import { NavMenu } from "@/components/layout/nav-menu/NavMenu";
import { DocumentCardList } from "@/components/documents/DocumentCardList";
import { RevisionList } from "@/components/revisions/RevisionList";
import type { FC } from "react";
import { AddRevisionDialog } from "@/components/ui/add-rev-button";
import { useDocumentsForRevision } from "@/components/hooks/docHooks/useAvaiableAddedRevisionsDocument";
import { ScrollArea } from "@/components/ui/scroll-area";

interface DocumentRevisionsLayoutProps {
  selectedDocumentId: number;
}

export const DocumentRevisionsLayout: FC<DocumentRevisionsLayoutProps> = ({ selectedDocumentId }) => {
  const { documentsLoading, isAddable } = useDocumentsForRevision(selectedDocumentId);

  return (
    <div className="h-dvh w-full bg-[#383838] flex flex-col p-5 gap-5">
      <NavMenu />

      <main className="bg-[#504e4e] flex p-4 rounded-2xl grow overflow-hidden">
        {/* dökümanlar sol kısım */}
        <ScrollArea className="bg-[#e3e3e3] basis-1/3 overflow-hidden rounded-l-lg">
          <section className="bg-[#e3e3e3] basis-1/3 overflow-hidden rounded-l-lg">
            <div className="h-full flex flex-col">
              <div className="p-4 border-b">
                <h2 className="text-xl font-bold">Dökümanlar</h2>
              </div>
              <div className="flex-1 overflow-hidden">
                <DocumentCardList />
              </div>
            </div>
          </section>
        </ScrollArea>

        {/* revizyonlar sağ kısım */}
        <ScrollArea className="bg-[#e3e3e3] basis-2/3 overflow-hidden rounded-r-lg">
          <section className=" bg-[#f8f8f8] basis-2/3 overflow-hidden rounded-r-lg">
            <div className="h-full flex flex-col">
              <div className="p-4 border-b">
                <span className="text-xl font-bold">
                  Revizyonlar
                  <div
                    style={{
                      float: "right",
                      textAlign: "right",
                    }}
                  >
                    {!documentsLoading && isAddable && <AddRevisionDialog documentId={selectedDocumentId} />}
                  </div>
                </span>
              </div>
              <div className="flex-1 overflow-hidden">
                <RevisionList documentId={selectedDocumentId} />
              </div>
            </div>
          </section>
        </ScrollArea>
      </main>

      <Footer />
    </div>
  );
};

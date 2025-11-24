import { fetchDocumentsForRevision } from "@/api/documents";
import { useQuery } from "@tanstack/react-query";
import type { Document } from "@/types";

export function useDocumentsForRevision(selectedDocumentId?: number) {
  const { data: availableDocuments, isLoading: documentsLoading } = useQuery<Document[], Error>({
    queryKey: ["documents-for-revision"],
    queryFn: fetchDocumentsForRevision,
  });
  const isAddable = selectedDocumentId ? availableDocuments?.some((doc) => doc.id === selectedDocumentId) : false;

  return { availableDocuments, documentsLoading, isAddable };
}

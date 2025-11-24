import { useQuery } from "@tanstack/react-query";
import { fetchRevisionsByDocumentId } from "@/api/revisions";

export function useRevisions(documentId: number) {
  return useQuery({
    queryKey: ["revisions", documentId],
    queryFn: () => fetchRevisionsByDocumentId(documentId),
  });
}

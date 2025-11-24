import { fetchDocumenCard } from "@/api/documents";
import { useQuery } from "@tanstack/react-query";
import type { Document } from "@/types";

export function useDocumentCardList() {
  return useQuery<Document[]>({
    queryKey: ["documents"],
    queryFn: () => fetchDocumenCard(),
  });
}

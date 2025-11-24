import { fetchDocuments } from "@/api/documents";
import { useQuery } from "@tanstack/react-query";
import type { Document } from "@/types";

export function useDocuments() {
  return useQuery<Document[], Error>({
    queryKey: ["documents"],
    queryFn: async () => fetchDocuments(),
  });
}

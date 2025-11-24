import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DocumentRevision } from "@/types";

export function useDeleteRevision(revision: DocumentRevision) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(`http://localhost:5000/document-revisions/${revision.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Silme başarısız");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["revisions", revision.documentId],
      });
    },
  });
}

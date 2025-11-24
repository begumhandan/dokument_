import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DocumentRevision } from "@/types";

export function usePublishRevision(revision: DocumentRevision) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(`http://localhost:5000/document-revisions/${revision.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: true }),
      });
      if (!res.ok) throw new Error("Yayınlama başarısız");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["revisions", revision.documentId] });
      window.location.reload();
    },
  });
}

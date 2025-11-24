import type { DocumentRevision } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useUpdateRevision() {
  return useMutation({
    mutationFn: async (updatedData: Partial<DocumentRevision> & { id: number }) => {
      const res = await fetch(`http://localhost:5000/document-revisions/${updatedData.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Güncelleme başarısız");
      }
      return res.json();
    },
  });
}

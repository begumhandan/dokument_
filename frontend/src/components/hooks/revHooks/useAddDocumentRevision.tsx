import { createDocumentRevision } from "@/api/revisions";
import { useMutation } from "@tanstack/react-query";

export function useAddDocumentRevision() {
  console.log(" Hook - useAddDocumentRevision called");
  return useMutation({
    mutationFn: (newDocumentRevision: {
      documentId: number;
      title: string;
      content: string;
      description: string | null;
      page: string;
      authorId: number;
    }) => {
      console.log(" Hook - mutationFn called with:", newDocumentRevision);
      const { documentId, ...data } = newDocumentRevision;
      return createDocumentRevision(documentId, data);
    },
    onSuccess: (data) => {
      console.log(" Hook - onSuccess called with:", data);
      window.location.reload();
    },
    onError: (error) => {
      console.error(" Hook - onError called with:", error);
    },
    onMutate: (variables) => {
      console.log(" Hook - onMutate called with:", variables);
    },
  });
}

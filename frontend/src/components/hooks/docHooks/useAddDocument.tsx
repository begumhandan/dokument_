import { createDocument } from "@/api/documents";
import { useMutation } from "@tanstack/react-query";

export function useAddDocument() {
  return useMutation({
    mutationFn: (newDocument: { code: string }) => {
      console.log(" Hook - mutationFn called with:", newDocument);
      return createDocument(newDocument);
    },
    onSuccess: (data) => {
      console.log(" Hook - onSuccess called with:", data);
    },
    onError: (error) => {
      console.error(" Hook - onError called with:", error);
    },
    onMutate: (variables) => {
      console.log(" Hook - onMutate called with:", variables);
    },
  });
}

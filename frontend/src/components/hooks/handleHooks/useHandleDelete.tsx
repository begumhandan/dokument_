import type { DocumentRevision } from "@/types";

export const handleRevisionDelete = async (
  revision: DocumentRevision,
  deleteMutation: any,
  queryClient?: any,
  setIsDeleting?: (isDeleting: boolean) => void,
  onSuccess?: () => void,
  onError?: (error: any) => void
) => {
  setIsDeleting?.(true);

  try {
    await deleteMutation.mutateAsync(undefined);

    if (queryClient) {
      queryClient.invalidateQueries({
        queryKey: ["revisions", revision.documentId],
      });
    }

    onSuccess?.();

    return { success: true };
  } catch (error) {
    console.error("Revizyon silinirken hata oluştu:", error);

    if (onError) {
      onError(error);
    } else {
      throw error;
    }
  } finally {
    setIsDeleting?.(false);
  }
};

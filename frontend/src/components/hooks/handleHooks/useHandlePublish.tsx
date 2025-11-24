import type { DocumentRevision } from "@/types";

export const handleRevisionPublish = async (
  revision: DocumentRevision,
  publishMutation: any,
  queryClient?: any,
  setOpenPublishDialog?: unknown,
  onSuccess?: () => void,
  onError?: (error: any) => void
) => {
  try {
    await publishMutation.mutateAsync(undefined);

    if (queryClient) {
      queryClient.invalidateQueries({
        queryKey: ["revisions", revision.documentId],
      });
    }

    onSuccess?.();

    return { success: true };
  } catch (error) {
    console.error("Revizyon yayınlanırken hata oluştu:", error);

    if (onError) {
      onError(error);
    } else {
      throw error;
    }
  }
};

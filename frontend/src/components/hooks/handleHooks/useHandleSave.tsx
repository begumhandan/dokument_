import type { DocumentRevision } from "@/types";

export const handleRevisionSave = async (
  editData: {
    title: string;
    content: string;
    page: string | number;
    description: string;
  },
  revision: DocumentRevision,
  updateMutation: any,
  setOpen: (open: boolean) => void,
  queryClient?: any,
  onClose?: () => void
) => {
  if (!editData.title.trim()) {
    throw new Error("Başlık boş olamaz");
  }

  try {
    await updateMutation.mutateAsync({
      ...editData,
      id: revision.id,
    });

    if (queryClient) {
      queryClient.invalidateQueries({
        queryKey: ["revisions", revision.documentId],
      });
    }

    setOpen(false);

    onClose?.();

    return { success: true };
  } catch (error) {
    console.error("Revizyon güncellenirken hata oluştu:", error);
    throw error;
  }
};

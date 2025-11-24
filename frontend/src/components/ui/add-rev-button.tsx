import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useId, useMemo, useState } from "react";
import { useParams } from "react-router-dom"; // URL'den documentId almak için
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
  DialogHeader,
} from "./dialog";
import { Plus } from "lucide-react";
import { useAddDocumentRevision } from "../hooks/revHooks/useAddDocumentRevision";
import { Button } from "./button";
import { Input } from "./input";
import { toast } from "sonner";

interface AddRevisionDialogProps {
  documentId?: number; // Prop olarak da geçilebilir
  onClose?: () => void;
  buttonText?: string;
  buttonSize?: "sm" | "default" | "lg";
  buttonVariant?: "default" | "outline" | "secondary";
  buttonClassName?: string;
}

export function AddRevisionDialog({
  documentId: propDocumentId,
  onClose,
  buttonText = "Yeni Döküman Revizyonu Ekle",
  buttonSize = "lg",
  buttonVariant = "default",
  buttonClassName = "",
}: AddRevisionDialogProps) {
  const CURRENT_USER_ID = 1;
  const queryClient = useQueryClient();
  const params = useParams();

  const getDocumentId = () => {
    // 1. Prop'tan
    if (propDocumentId) {
      console.log("DocumentId from prop:", propDocumentId);
      return propDocumentId;
    }

    // 2. URL params'tan
    const fromParams = parseInt(params.documentId || params.id || params.docId || "0");
    if (fromParams > 0) {
      console.log("DocumentId from params:", fromParams);
      return fromParams;
    }

    // 3. URL path'inden manuel parse
    const pathParts = location.pathname.split("/");
    for (let i = 0; i < pathParts.length; i++) {
      if (pathParts[i] === "documents" && pathParts[i + 1]) {
        const idFromPath = parseInt(pathParts[i + 1]);
        if (!isNaN(idFromPath)) {
          console.log("DocumentId from path:", idFromPath);
          return idFromPath;
        }
      }
    }

    console.log("DocumentId not found! URL:", location.pathname, "Params:", params);
    return 0;
  };

  const documentId = getDocumentId();

  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    description: null as string | null,
    page: "",
    authorId: CURRENT_USER_ID,
  });

  // Form reset function
  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      description: null,
      page: "",
      authorId: CURRENT_USER_ID,
    });
  };

  useEffect(() => {
    if (!isOpen) {
      resetForm();
      if (onClose) onClose();
    }
  }, [isOpen, onClose]);

  const addMutationRevision = useAddDocumentRevision();
  const createDocumentRevisionIsPending = addMutationRevision.isPending;

  const handleSubmitRev = async (e?: React.FormEvent) => {
    e?.preventDefault();

    // DocumentId kontrolü
    if (!documentId || documentId === 0) {
      toast.error("Döküman ID'si bulunamadı!", {
        position: "bottom-right",
      });
      return;
    }

    // Form validation
    if (!formData.title.trim()) {
      toast.error("Revizyon başlığı gereklidir!", {
        position: "bottom-right",
      });
      return;
    }

    if (!formData.content.trim()) {
      toast.error("Revizyon içeriği gereklidir!", {
        position: "bottom-right",
      });
      return;
    }

    if (!formData.page.trim()) {
      toast.error("Sayfa sayısı gereklidir!", {
        position: "bottom-right",
      });
      return;
    }

    try {
      console.log("Submitting revision with documentId:", documentId);

      await addMutationRevision.mutateAsync({
        documentId: documentId,
        title: formData.title.trim(),
        content: formData.content.trim(),
        description: formData.description || null,
        page: formData.page.trim(),
        authorId: CURRENT_USER_ID,
      });

      // Query invalidation
      await queryClient.invalidateQueries({ queryKey: ["document-revisions"] });
      await queryClient.invalidateQueries({ queryKey: ["documents-for-revision"] });

      // Success - reset form and close dialog
      resetForm();
      setIsOpen(false);

      toast.success("Döküman revizyonu başarıyla eklendi!", {
        position: "bottom-right",
      });
    } catch (error: any) {
      console.error("Submit error:", error);

      if (error.message?.includes("Son revizyon yayınlanmadığı için")) {
        toast.error("Hata: Son revizyon henüz yayınlanmadığı için yeni revizyon oluşturamazsınız.", {
          position: "bottom-right",
        });
      } else {
        toast.error("Beklenmeyen bir hata oluştu: " + (error.message || "Bilinmeyen hata"), {
          position: "bottom-right",
        });
      }
    }
  };

  const isFormValid = () => {
    return documentId && documentId > 0 && formData.title.trim() && formData.content.trim() && formData.page.trim();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant={buttonVariant}
          size={buttonSize}
          className={`group transition-all duration-200 ${buttonClassName}`}
          disabled={!documentId || documentId === 0}
        >
          <Plus className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
          <span className="font-medium">{buttonText}</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-white max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Döküman Revizyonu Ekle</DialogTitle>
          <DialogDescription>
            {documentId
              ? `Döküman ID: ${documentId} için yeni revizyon ekleyebilirsiniz.`
              : "Döküman ID'si bulunamadı. Lütfen sayfayı yenileyin."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmitRev} className="flex flex-col gap-4 flex-1 overflow-y-auto">
          {/* Title */}
          <div>
            <label htmlFor="documentrevision-title" className="text-sm font-medium mb-2 block">
              Revizyon Başlığı: <span className="text-red-500">*</span>
            </label>
            <Input
              id="documentrevision-title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Revizyon başlığını girin"
              disabled={createDocumentRevisionIsPending}
              required
            />
          </div>

          {/* Content */}
          <div>
            <label htmlFor="documentrevision-content" className="text-sm font-medium mb-2 block">
              Revizyon İçeriği: <span className="text-red-500">*</span>
            </label>
            <textarea
              id="documentrevision-content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Revizyon içeriğini girin"
              disabled={createDocumentRevisionIsPending}
              required
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            />
          </div>

          {/* Page */}
          <div>
            <label htmlFor="documentrevision-page" className="text-sm font-medium mb-2 block">
              Sayfa Sayısı: <span className="text-red-500">*</span>
            </label>
            <Input
              id="documentrevision-page"
              type="number"
              value={formData.page}
              onChange={(e) => setFormData({ ...formData, page: e.target.value })}
              placeholder="Sayfa sayısını girin"
              disabled={createDocumentRevisionIsPending}
              required
              min="1"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="documentrevision-description" className="text-sm font-medium mb-2 block">
              Açıklama:
            </label>
            <textarea
              id="documentrevision-description"
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value || null })}
              placeholder="Açıklama girin (isteğe bağlı)"
              disabled={createDocumentRevisionIsPending}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            />
          </div>

          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                disabled={createDocumentRevisionIsPending}
              >
                İptal
              </Button>
            </DialogClose>
            <Button type="submit" disabled={createDocumentRevisionIsPending || !isFormValid()}>
              {createDocumentRevisionIsPending ? "Kaydediliyor..." : "Kaydet"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

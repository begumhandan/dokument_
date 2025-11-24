import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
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
import { useAddDocument } from "../hooks/docHooks/useAddDocument";
import { Button } from "./button";
import { Input } from "./input";
import { toast } from "sonner";

interface AddDocumentDialogProps {
  onClose?: () => void;
  buttonText?: string;
  buttonSize?: "sm" | "default" | "lg";
  buttonVariant?: "default" | "outline" | "secondary";
  buttonClassName?: string;
}

export function AddDocumentDialog({
  onClose,
  buttonText = "Yeni Döküman Ekle",
  buttonSize = "lg",
  buttonVariant = "default",
  buttonClassName = "",
}: AddDocumentDialogProps) {
  const CURRENT_USER_ID = 1;
  const queryClient = useQueryClient();

  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: "",
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        code: "",
      });
      if (onClose) onClose();
    }
  }, [isOpen, onClose]);

  const addMutation = useAddDocument();

  const handleDocumentAdd = async (
    data: { code: string },
    mutation: any,
    setDialogOpen: (open: boolean) => void,
    queryClient: any,
    onClose?: () => void
  ) => {
    try {
      console.log(" Creating document:", data);
      const result = await mutation.mutateAsync(data);
      console.log(" Document created:", result);

      await queryClient.invalidateQueries({ queryKey: ["documents"] });
      await queryClient.invalidateQueries({ queryKey: ["documents-for-revision"] });

      setDialogOpen(false);
      if (onClose) onClose();

      toast.success("Döküman başarıyla eklendi!", {
        position: "bottom-right",
      });
    } catch (error) {
      console.error(" Error adding document:", error);
      toast.error("Döküman eklenirken bir hata oluştu!", {
        position: "bottom-right",
      });
      throw error;
    }
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!formData.code.trim()) {
      console.error(" Döküman kodu boş olamaz");
      toast.error("Lütfen döküman kodunu girin!", {
        position: "bottom-right",
      });
      return;
    }

    try {
      await handleDocumentAdd(formData, addMutation, setIsOpen, queryClient, onClose);
    } catch (error) {
      console.error(" Submit error:", error);
    }
  };

  const createDocumentIsPending = addMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant={buttonVariant}
          size={buttonSize}
          className={`group transition-all duration-200 ${buttonClassName}`}
        >
          <Plus className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
          <span className="font-medium">{buttonText}</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl bg-white max-h-[90vh] flex flex-wrap flex-col">
        <DialogHeader className="flex-wrap flex-shrink-0">
          <DialogTitle>Döküman Ekle</DialogTitle>
          <DialogDescription>Lütfen döküman kodunu yazın.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
          <div className="flex-1 flex-wrap max-w-full">
            <div className="space-y-4 py-4 pr-6 max-w-full overflow-hidden">
              <div className="w-full">
                <label htmlFor="document-code" className="text-sm font-medium mb-2 block">
                  Döküman Kodu: <span className="text-red-500">*</span>
                </label>
                <Input
                  id="document-code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="Döküman kodunu girin (örn: DOC-001)"
                  className="w-full max-w-full"
                  disabled={createDocumentIsPending}
                  required
                />
              </div>
            </div>
          </div>

          <DialogFooter className="flex-shrink-0">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                disabled={createDocumentIsPending}
              >
                İptal
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button type="submit" disabled={createDocumentIsPending || !formData.code.trim()}>
                {createDocumentIsPending ? "Kaydediliyor..." : "Kaydet"}
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

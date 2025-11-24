import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { DocumentRevision } from "@/types";
import { Edit } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { DialogClose } from "@radix-ui/react-dialog";
import { handleRevisionSave } from "../hooks/handleHooks/useHandleSave";
import { useUpdateRevision } from "../hooks/revHooks/useUpdateRevision";

type Props = {
  revision: DocumentRevision;
  onClose?: () => void;
};

export const RevisionEditDialog = ({ revision, onClose }: Props) => {
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState({
    title: revision.title,
    content: revision.content,
    page: revision.page,
    description: revision.description || "",
  });

  useEffect(() => {
    if (!open) {
      setEditData({
        title: revision.title,
        content: revision.content,
        page: revision.page,
        description: revision.description || "",
      });

      if (onClose) onClose();
    }
  }, [open, revision, onClose]);

  const updateMutation = useUpdateRevision();

  const handleSave = async () => {
    try {
      await handleRevisionSave(editData, revision, updateMutation, setOpen, queryClient, onClose);

      console.log("Revizyon başarıyla güncellendi");
    } catch (error) {
      console.error("Hata:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" onClick={() => setOpen(true)}>
          <Edit className="w-4 h-4 mr-1" />
          Düzenle
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-(--background-soft) shadow-lg rounded-lg max-w-2xl max-h-[90vh] flex flex-wrap flex-col">
        <DialogHeader className="flex-wrap flex-shrink-0">
          <DialogTitle>Revizyonu Düzenle</DialogTitle>
          <DialogDescription>Revizyon bilgilerini güncelleyin.</DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex-wrap max-w-full">
          <div className="space-y-4 py-4 pr-6 max-w-full overflow-hidden">
            <div className="w-full">
              <label className="text-sm font-medium mb-2 block">Başlık:</label>
              <Input
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                placeholder="Revizyon başlığı"
                className="w-full max-w-full"
              />
            </div>

            <div className="w-full">
              <label className="text-sm font-medium mb-2 block">İçerik:</label>
              <ScrollArea className="w-full h-50">
                <Textarea
                  value={editData.content}
                  onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                  placeholder="Revizyon içeriği"
                  rows={6}
                  className="w-full max-w-full"
                  style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}
                />
              </ScrollArea>
            </div>

            <div className="w-full">
              <label className="text-sm font-medium mb-2 block">Sayfa Sayısı:</label>
              <Input
                type="number"
                value={editData.page || ""}
                onChange={(e) => setEditData({ ...editData, page: e.target.value })}
                placeholder="Sayfa numarası"
                className="w-full max-w-full"
              />
            </div>
            <div className="w-full">
              <label className="text-sm font-medium mb-2 block">Açıklama:</label>
              <ScrollArea className="w-full h-50">
                <Textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  placeholder="Revizyon açıklaması"
                  rows={6}
                  className="w-full max-w-full"
                  style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}
                />
              </ScrollArea>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-shrink-0">
          <DialogClose asChild>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={updateMutation.isPending}>
              İptal
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={handleSave} disabled={updateMutation.isPending}>
              {updateMutation.isPending ? "Kaydediyor..." : "Kaydet"}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

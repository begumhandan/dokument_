import type { DocumentRevision } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Link } from "@tanstack/react-router";
import { Share, Trash2 } from "lucide-react";
import { RevisionEditDialog } from "./RevisionEditDialog";
import { useState } from "react";
import { usePublishRevision } from "../hooks/revHooks/usePublishRevision";
import { useDeleteRevision } from "../hooks/revHooks/useDeleteRevision";
import { handleRevisionPublish } from "../hooks/handleHooks/useHandlePublish";
import { handleRevisionDelete } from "../hooks/handleHooks/useHandleDelete";

type Props = {
  revision: DocumentRevision;
};

export const RevisionCard = ({ revision }: Props) => {
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);
  const [openPublishDialog, setOpenPublishDialog] = useState(false);

  const publishMutation = usePublishRevision(revision);

  const deleteMutation = useDeleteRevision(revision);

  const handlePublish = async () => {
    try {
      await handleRevisionPublish(
        revision,
        publishMutation,
        queryClient,
        setOpenPublishDialog,
        () => {
          console.log("Revizyon başarıyla yayınlandı");
        },
        function (error) {
          alert("Yayınlama hatası: " + error.message);
        }
      );
    } catch (error) {
      console.error("Publish error:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await handleRevisionDelete(
        revision,
        deleteMutation,
        queryClient,
        setIsDeleting,
        () => {
          console.log("Revizyon başarıyla silindi");
        },
        (error) => {
          alert("Silme hatası: " + error.message);
        }
      );
    } catch (error) {
      console.error("Delete error:", error);
    }
  };
  return (
    <div className="flex flex-col w-full max-w-4xl gap-5 mx-auto  ">
      <Card className="shadow-lg w-full">
        <CardHeader>
          <CardTitle>
            {revision.title} / rev.{revision.revisionNo}
          </CardTitle>
          <CardAction>
            {!revision.isPublished ? (
              <div className="flex items-center gap-2">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      disabled={publishMutation.isPending}
                      className="bg-black text-white h-10 px-3"
                    >
                      <Share className=" flex size-6 items-center justify-center " />
                      {openPublishDialog ? "Yayınlanıyor..." : "Yayınla"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-white">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Yayınlamak istediğinize emin misiniz?</AlertDialogTitle>
                      <AlertDialogDescription>Revizyon yayınlanırsa artık düzenlenemez.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>İptal</AlertDialogCancel>
                      <AlertDialogAction onClick={handlePublish}>Yayınla</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <RevisionEditDialog revision={revision} />

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" disabled={isDeleting} className="h-10 px-3 ">
                      <Trash2 className="w-4 h-4 mr-1" />
                      {isDeleting ? "Siliniyor..." : "Sil"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-white">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Silmek istediğinize emin misiniz?</AlertDialogTitle>
                      <AlertDialogDescription>Silinen veriler geri getirilemez.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>İptal</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete} disabled={isDeleting}>
                        Sil
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ) : (
              <div className="flex gap-2 items-center">
                <Button disabled variant="ghost">
                  Yayınlandı
                </Button>
                <Button asChild variant="outline">
                  <Link
                    to="/documents/$documentId/view"
                    params={{ documentId: revision.documentId.toString() }}
                    search={{ revisionId: revision.id }}
                  >
                    Görüntüle
                  </Link>
                </Button>
              </div>
            )}
          </CardAction>
        </CardHeader>

        <CardContent>
          <p>
            <strong>Sayfa Sayısı:</strong> {revision.page}
          </p>
          <p>
            <strong>Yayınlanma Tarihi:</strong>{" "}
            {revision.publishTime ? new Date(revision.publishTime).toLocaleDateString("tr-TR") : "Henüz yayınlanmamış"}
          </p>
          {revision.description && (
            <p>
              <strong>Açıklama:</strong> {revision.description.split(" ").slice(0, 10).join(" ")}
              {revision.description.split(" ").length > 10 && " ... Devamı için görüntüle butonuna basın!"}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

import type { DocumentRevision } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Eye } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useRevisions } from "../hooks/revHooks/useRevision";

type Props = {
  documentId: number;
  revisionId?: number;
  revision?: DocumentRevision;
};

export const ViewRevisionCard = ({ documentId, revisionId, revision }: Props) => {
  const { status, data: revisions, error } = useRevisions(documentId);

  if (status === "pending") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Revizyonlar Yükleniyor...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <FileText className="h-16 w-16 text-red-400 mb-4" />
        <h2 className="text-xl font-semibold mb-2">Hata: Revizyonlar Yüklenemedi</h2>
        <p className="text-red-600">{error?.message}</p>
      </div>
    );
  }

  let currentRevision: DocumentRevision | null = null;

  if (revisionId && Array.isArray(revisions)) {
    currentRevision = revisions.find((rev) => rev.id === revisionId) || null;
  }

  if (!currentRevision && revision) {
    currentRevision = revision;
  }

  if (!currentRevision && Array.isArray(revisions) && revisions.length > 0) {
    const published = revisions.filter((rev) => rev.isPublished);
    currentRevision =
      published.length > 0
        ? published.sort((a, b) => (b.revisionNo ?? 0) - (a.revisionNo ?? 0))[0]
        : revisions.sort((a, b) => (b.revisionNo ?? 0) - (a.revisionNo ?? 0))[0];
  }

  if (!currentRevision) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <FileText className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold mb-2">Revizyon Bulunamadı</h2>
        <p>Geçerli revizyon bilgisi bulunamadı.</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full w-full rounded-md border">
      <div className="flex flex-col gap-5 p-3">
        <Card className="shadow-lg w-full">
          <CardContent className="p-0">
            <div className="border-b bg-gradient-to-r from-gray-50 to-indigo-50 px-4 py-4">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <div className="flex items-center text-gray-700">
                  <Eye className="h-4 w-4 mr-2 text-var[(--muted)]" />
                  <span className="font-medium">Revizyon No:</span>
                  <span className="ml-1 font-bold text-var[(--muted)]">{currentRevision.revisionNo}</span>
                </div>

                <div className="flex items-center text-gray-700">
                  <FileText className="h-4 w-4 mr-2 text-var[(--muted)]" />
                  <span className="font-medium">Sayfa Sayısı:</span>
                  <span className="ml-1">{currentRevision.page ?? "Belirtilmemiş"}</span>
                </div>

                {currentRevision.publishTime && (
                  <div className="flex items-center text-gray-700">
                    <Calendar className="h-4 w-4 mr-2 text-var[(--muted)]" />
                    <span className="font-medium">Yayınlanma Tarihi:</span>
                    <span className="ml-1">{new Date(currentRevision.publishTime).toLocaleDateString("tr-TR")}</span>
                  </div>
                )}

                <div>
                  {currentRevision.isPublished ? (
                    <Badge className="bg-emerald-100 text-emerald-800 text-xs shadow-none">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1" />
                      Yayınlandı
                    </Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-800 text-xs shadow-none">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mr-1" />
                      Taslak
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="px-4 py-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{currentRevision.title ?? "Başlıksız Belge"}</h2>
              {currentRevision.description && (
                <div className="mb-6 text-gray-700">
                  <h3 className="font-medium mb-1">Açıklama</h3>
                  <p>"{currentRevision.description}"</p>
                </div>
              )}
              <div className="mb-6 text-gray-700">
                <h3 className="font-medium mb-1">İçerik</h3>
                {currentRevision.content ? (
                  <div className="prose max-w-none">
                    {currentRevision.content.split("\n").map((p, i) =>
                      p.trim() ? (
                        <p key={i} className="text-justify break-words hyphens-auto">
                          {p.trim()}
                        </p>
                      ) : null
                    )}
                  </div>
                ) : (
                  <div className="text-center text-gray-400 italic">
                    <FileText className="mx-auto mb-2 h-12 w-12" />
                    <p>Bu revizyonda henüz içerik bulunmuyor</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
};

import type { DocumentRevision } from "@/types";
import { ScrollArea } from "../ui/scroll-area";
import { RevisionCard } from "./RevisionCard";
import { useRevisions } from "../hooks/revHooks/useRevision";

interface Props {
  documentId: number;
}

export function RevisionList({ documentId }: Props) {
  const { status, data: revisions } = useRevisions(documentId);

  if (status === "pending") return <p>Yükleniyor...</p>;
  if (status === "error") return <p>Bir hata oluştu.</p>;

  return (
    <ScrollArea className="size-full bg-var[(--muted)]">
      <div className="flex flex-col gap-5 p-3">
        {revisions.length > 0
          ? revisions.map((revision: DocumentRevision) => <RevisionCard key={revision.id} revision={revision} />)
          : "Revizyon mevcut değil."}
      </div>
    </ScrollArea>
  );
}

import { DocumentCard } from "./DocumentCard";
import { useDocumentCardList } from "../hooks/docHooks/useDocumentCardList";

export const DocumentCardList = () => {
  const { status, data: documents, error } = useDocumentCardList();

  if (status === "pending") return <p>Yükleniyor...</p>;
  if (status === "error") return <p>Hata: {error instanceof Error ? error.message : "Bilinmeyen hata"}</p>;

  return (
    <div className="flex flex-col gap-5 p-3">
      {documents?.map((doc) => (
        <DocumentCard key={doc.id} document={doc} />
      ))}
    </div>
  );
};

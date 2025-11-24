import type { DocumentRevision } from "@/types";

const BASE_URL = "http://localhost:5000";

export async function createDocumentRevision(
  documentId: number,
  data: Partial<DocumentRevision>
): Promise<DocumentRevision> {
  const res = await fetch(`${BASE_URL}/document-revisions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...data,
      documentId,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`revizyon oluşturulamadı: ${errorText}`);
  }
  return res.json();
}

export async function fetchRevisionsByDocumentId(documentId: number) {
  const res = await fetch(`${BASE_URL}/documents/${documentId}/revisions`);
  if (!res.ok) {
    throw new Error("Revizyonlar alınamadı");
  }

  const data = await res.json();

  return data ?? [];
}
export async function updateDocumentRevision(
  revisionId: number,
  data: Partial<DocumentRevision>
): Promise<DocumentRevision> {
  const res = await fetch(`${BASE_URL}/document-revisions/${revisionId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Belge güncellenemedi");
  return res.json();
}

export async function deleteDocumentRevision(revisionId: number): Promise<DocumentRevision> {
  const res = await fetch(`${BASE_URL}/document-revisions/${revisionId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Belge silinemedi");
  }

  return res.json();
}

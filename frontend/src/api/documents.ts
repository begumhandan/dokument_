import type { Document } from "@/types";

const BASE_URL = "http://localhost:5000";

export async function fetchDocumenCard(): Promise<Document[]> {
  const res = await fetch(`${BASE_URL}/documents`);
  if (!res.ok) throw new Error("Doküman alınamadı");
  return res.json();
}

export async function fetchDocuments(): Promise<Document[]> {
  const res = await fetch(`${BASE_URL}/documents`);
  if (!res.ok) throw new Error("Dokümanlar yüklenemedi");
  return res.json();
}

export async function fetchDocumentsForRevision(): Promise<Document[]> {
  const res = await fetch(`${BASE_URL}/documents/available-for-revision`);
  if (!res.ok) throw new Error("Available documents could not be fetched");
  return res.json();
}

export async function fetchDocumentById(documentId: number): Promise<Document> {
  const res = await fetch(`${BASE_URL}/documents/${documentId}`);
  if (!res.ok) throw new Error("Belge alınamadı");
  return res.json();
}

export async function createDocument(data: Partial<Document>): Promise<Document> {
  const res = await fetch(`${BASE_URL}/documents`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Belge oluşturulamadı");
  }
  return res.json();
}

export async function deleteDocument(documentId: number): Promise<Document> {
  const res = await fetch(`${BASE_URL}/documents/${documentId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Belge silinemedi");
  }
  return res.json();
}

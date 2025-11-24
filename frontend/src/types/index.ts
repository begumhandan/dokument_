export type Document = {
  id: number;
  code: string;
};

export type DocumentRevision = {
  updated_at: Date | null;
  created_at: Date;
  id: number;
  title: string;
  description: string | null;
  content: string;
  page: string;
  revisionNo: number | null;
  isPublished: boolean | null;
  publishTime: Date | null;
  documentId: number;
  authorId: number;
  revisionId?: number;
};
export type DocumentRevisionCard = {
  id: number;
  documentId: number;
  title: string;
  content: string;
  page: string;
  description: string | null;
};
export type ViewRevisionCard = {
  documentId: number;
  revision: DocumentRevision;
  title: string;
  content: string;
  page: string;
  description: string | null;
  revisionNo: number | null;
};

import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-zod";

import { documents, documentRevisions } from "@/db/schema";
import { z } from "zod/v4";

export const documentSelectSchema = createSelectSchema(documents);
export const documentInsertSchema = createInsertSchema(documents);
export const documentUpdateSchema = createUpdateSchema(documents);

export type Document = z.infer<typeof documentSelectSchema>;

export const documentRevisionSelectSchema = createSelectSchema(documentRevisions);
export const documentRevisionInsertSchema = createInsertSchema(documentRevisions);
export const documentRevisionUpdateSchema = createUpdateSchema(documentRevisions);

export type DocumentRevision = z.infer<typeof documentRevisionSelectSchema>;

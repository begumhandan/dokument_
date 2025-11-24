import { pgTable, text, integer, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { boolean } from "drizzle-orm/pg-core";

const id = integer().primaryKey().generatedAlwaysAsIdentity();

const timestamps = {
  updated_at: timestamp(),
  created_at: timestamp().defaultNow().notNull(),
};

export const users = pgTable("users", {
  id,
  username: text().notNull(),
  password: text().notNull(),
  ...timestamps,
});

export const documents = pgTable("documents", {
  id,
  code: text().notNull().unique(),
  ...timestamp,
});

export const documentRevisions = pgTable("document_revisions", {
  id,
  title: text().notNull(),
  description: text(),
  content: text().notNull(),
  page: text().notNull(),

  revisionNo: integer().default(0),
  isPublished: boolean().default(false),
  publishTime: timestamp(),

  documentId: integer()
    .references(() => documents.id)
    .notNull(),
  authorId: integer()
    .references(() => users.id)
    .notNull(),

  ...timestamps,
});

export const usersRelations = relations(users, ({ many }) => ({
  documents: many(documents),
}));

export const documentsRelations = relations(documents, ({ many }) => ({
  revisions: many(documentRevisions),
}));

export const documentRevisionsRelations = relations(documentRevisions, ({ one }) => ({
  document: one(documents, {
    fields: [documentRevisions.documentId],
    references: [documents.id],
  }),
  author: one(users, {
    fields: [documentRevisions.authorId],
    references: [users.id],
  }),
}));

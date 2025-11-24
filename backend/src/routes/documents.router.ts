import db from "@/db";
import { Hono } from "hono";
import { documents, documentRevisions } from "@/db/schema";
import { eq, is } from "drizzle-orm";
import { zValidator } from "@hono/zod-validator";
import { documentInsertSchema, documentUpdateSchema } from "@/validators";

const router = new Hono();
//son revizyonları yayınlanmışi dökümanları getirme

// Yeni revizyon eklenebilecek dökümanları getir
router.get("/available-for-revision", async (c) => {
  try {
    // Tüm dökümanları revizyon bilgileri ile beraber getir
    const documentsWithRevisions = await db.query.documents.findMany({
      with: {
        revisions: {
          orderBy: (revisions, { desc }) => [desc(revisions.revisionNo)], // En son revizyonu en üste getir
          limit: 1, // Sadece son revizyonu al
        },
      },
    });
    const availableDocuments = documentsWithRevisions.filter((document) => {
      const lastRevision = document.revisions[0]; // En son revizyon
      if (!lastRevision) {
        console.log(` Document ${document.id} (${document.code}): Hiç revizyon yok`);
        return true;
      }
      if (lastRevision.isPublished === true) {
        console.log(` Document ${document.id} (${document.code}): Son revizyon yayınlanmış`);
        return true;
      }
      console.log(` Document ${document.id} (${document.code}): Son revizyon yayınlanmamış, yeni revizyon eklenemez`);
      return false;
    });

    const result = availableDocuments.map((doc) => ({
      id: doc.id,
      code: doc.code,
    }));

    return c.json(result);
  } catch (error) {
    console.error(" Error fetching available documents:", error);
    return c.json({ error: "Revizyon eklenebilecek dökümanlar getirilemedi" }, 500);
  }
});

// List
router.get("/", async (c) => {
  const documents = await db.query.documents.findMany();

  return c.json(documents);
});

// One
router.get("/:id", async (c) => {
  const { id } = c.req.param();

  const document = await db.query.documents.findFirst({
    where: (documents, { eq }) => eq(documents.id, Number(id)),
  });

  if (!document) return c.json({ error: "Belge bulunamadı" }, 404);

  return c.json(document);
});

// Revisions
router.get("/:id/revisions", async (c) => {
  const { id } = c.req.param();

  const document = await db.query.documents.findFirst({
    where: (documents, { eq }) => eq(documents.id, Number(id)),
    with: {
      revisions: true,
    },
  });

  if (!document) return c.json({ error: "Belge bulunamadı" }, 404);

  return c.json(document.revisions);
});

// New
router.post("/", zValidator("json", documentInsertSchema), async (c) => {
  const newDocumentData = c.req.valid("json");
  console.log(newDocumentData);

  const [newDocument] = await db.insert(documents).values(newDocumentData).returning();

  return c.json(newDocument);
});

// Update
router.patch("/:id", zValidator("json", documentUpdateSchema), async (c) => {
  const { id } = c.req.param();

  const newDocumentData = c.req.valid("json");

  const updatedDocument = await db
    .update(documents)
    .set(newDocumentData)
    .where(eq(documents.id, Number(id)))
    .returning();

  return c.json(updatedDocument);
});

// Delete
router.delete("/:id", async (c) => {
  const { id } = c.req.param();

  const document = await db.query.documents.findFirst({
    where: (documents, { eq }) => eq(documents.id, Number(id)),
    with: {
      revisions: true,
    },
  });

  if (!document) return c.json({ error: "Belge bulunamadı" }, 404);

  if (document.revisions.some((rev) => rev.isPublished === true))
    return c.json({ error: "Doküman yayınlandıkatan sonra silinemez!" }, 400);

  const deletedDocument = await db
    .delete(documents)
    .where(eq(documents.id, Number(id)))
    .returning();

  return c.json(deletedDocument);
});

export default router;

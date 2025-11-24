import db from "@/db";
import { Hono } from "hono";
import { documentRevisions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { zValidator } from "@hono/zod-validator";
import { documentRevisionInsertSchema, documentRevisionUpdateSchema } from "@/validators";

const router = new Hono();

// One
router.get("/:id", async (c) => {
  const { id } = c.req.param();

  const documentRevision = await db.query.documentRevisions.findFirst({
    where: (documentRevisions, { eq }) => eq(documentRevisions.id, Number(id)),
  });

  if (!documentRevision) return c.json({ error: "Revizyon bulunamadı" }, 404);

  return c.json(documentRevision);
});

// New
router.post("/", zValidator("json", documentRevisionInsertSchema), async (c) => {
  const newRevisionData = c.req.valid("json");

  const document = await db.query.documents.findFirst({
    where: (documents, { eq }) => eq(documents.id, Number(newRevisionData.documentId)),
    with: {
      revisions: true,
    },
  });

  if (!document) return c.json({ error: "Belge bulunamadı" }, 404);

  const lastRevision = document.revisions.length
    ? document.revisions.sort((a, b) => Number(b.revisionNo) - Number(a.revisionNo))[0]
    : undefined;

  if (lastRevision && lastRevision.isPublished === false)
    return c.json(
      {
        error: "Son revizyon yayınlanmadığı için yeni revizyon oluşturulamaz.",
      },
      400
    );

  const nextRevisionNo = typeof lastRevision?.revisionNo === "number" ? lastRevision.revisionNo + 1 : 0;

  const [newRevision] = await db
    .insert(documentRevisions)
    .values({ ...newRevisionData, revisionNo: nextRevisionNo })
    .returning();

  return c.json(newRevision);
});

// Update
router.patch("/:id", zValidator("json", documentRevisionUpdateSchema), async (c) => {
  const { id } = c.req.param();

  const newRevisionData = c.req.valid("json");

  const currentRevision = await db.query.documentRevisions.findFirst({
    where: eq(documentRevisions.id, Number(id)),
  });

  if (!currentRevision) return c.json({ error: "Revizyon bulunamadı" }, 404);

  if (currentRevision.isPublished === true)
    return c.json({ error: "Revizyon yayınlanmadan sonra güncellenemez!" }, 400);

  const isRevisionPublising = currentRevision.isPublished === false && newRevisionData.isPublished === true;
  const revisionPublishTime = isRevisionPublising ? new Date() : null;

  const [updatedRevision] = await db
    .update(documentRevisions)
    .set({ ...newRevisionData, isPublished: isRevisionPublising, publishTime: revisionPublishTime })
    .where(eq(documentRevisions.id, Number(id)))
    .returning();

  return c.json(updatedRevision);
});

// Delete
router.delete("/:id", async (c) => {
  const { id } = c.req.param();

  const documentRevision = await db.query.documentRevisions.findFirst({
    where: (documentRevisions, { eq }) => eq(documentRevisions.id, Number(id)),
  });

  if (!documentRevision) return c.json({ error: "Revizyon bulunamadı" }, 404);

  if (documentRevision.isPublished === true) return c.json({ error: "Revizyon yayınlandıkatan sonra silinemez!" }, 400);

  const [deletedRevision] = await db
    .delete(documentRevisions)
    .where(eq(documentRevisions.id, Number(id)))
    .returning();

  return c.json(deletedRevision, 200);
});

export default router;

// Update
// router.patch(
//   "/:id",
//   zValidator("json", documentRevisionUpdateSchema),
//   async (c) => {
//     const { id } = c.req.param();
//     const newDocumentData = c.req.valid("json");

//     const document = await db.query.documents.findFirst({
//       where: eq(documents.id, Number(id)),
//       with: {
//         revisions: true,
//       },
//     });

//     if (!document) return c.json({ error: "Belge bulunamadı" }, 404);

//     //TODO @@@

//     const lastRevision = document.revisions.sort(
//       (a, b) => Number(b.revisionTime) - Number(a.revisionTime)
//     )[0];

//     if (!lastRevision) {
//       //TODO create new rev.0
//     }

//     const isLastRevisionPublished = lastRevision.isPublished;

//     //TODO @@@

//     //last Rev var mı?
//     const lastRevisionVarMı = document.revisions.length > 0;
//     // const lastRevisionNo = lastRevisionVarMı
//     //   ? Math.max(...document.revisions.map((r) => r.revisionNo ?? 0))
//     //   : 0;

//     // const isPublishing =

//     //yayınlanacak mı sorgusu
//     const YayınlanacakMı =
//       !document.isPublished && newDocumentData.isPublished === true;

//     //last rev yoksa YeniRev Taslak oluştur
//     if (!lastRevisionVarMı) {
//       const newRevDraft = await db
//         .insert(documentRevisions)
//         .values({
//           title: newDocumentData.title,
//           content: newDocumentData.content,
//           page: newDocumentData.page,
//           description: newDocumentData.description,
//           authorId: document.authorId,
//           documentId: document.id,
//           revisionNo: 1,
//           revisionTime: new Date().toString(),
//         })
//         .returning();

//       //yayınlanacak ise
//       if (YayınlanacakMı) {
//         const updatedDocument = await db
//           .update(documents)
//           .set({
//             ...newDocumentData,
//             revisionNo: 1,
//             revisionTime: new Date().toString(),
//             publishTime: new Date().toString(),
//             isPublished: true,
//           })
//           .where(eq(documents.id, Number(id)))
//           .returning();

//         return c.json({
//           message: "YeniRev taslak oluştu ve yayınlandı.",
//           newRevDraft,
//           updatedDocument,
//         });
//       }

//       //yayınlanmayacak ise
//       return c.json({ message: "YeniRev Taslak oluşturuldu.", newRevDraft });
//     }

//     // Last Rev varsa
//     if (lastRevisionVarMı) {
//       if (document.isPublished) {
//         // Yayınlanmışsa YeniRev Taslak
//         const [newRevision] = await db
//           .insert(documentRevisions)
//           .set({
//             ...newDocumentData,
//             title: newDocumentData.title,
//             content: newDocumentData.content,
//             page: newDocumentData.page,
//             description: newDocumentData.description,
//             authorId: document.authorId,
//             documentId: document.id,
//             revisionNo: lastRevisionNo + 1,
//             isPublished: false,
//             revisionTime: new Date().toISOString(),
//           })
//           .returning();

//         return c.json({
//           message: "Yayınlanmış belgeye YeniRev Taslak eklendi.",
//           newRevision,
//         });
//       }

//       // Yayınlanmamış ve yayınlanacak
//       if (YayınlanacakMı) {
//         const updatedDoc = await db
//           .update(documents)
//           .set({
//             ...newDocumentData,
//             revisionNo: lastRevisionNo + 1,
//             revisionTime: new Date().toString(),
//             publishTime: new Date().toString(),
//             isPublished: true,
//           })
//           .where(eq(documents.id, Number(id)))
//           .returning();

//         return c.json({ message: "Belge yayına alındı.", updatedDoc });
//       }

//       // Yayınlanmamışsa ve yayınlanmayacaksa Taslak
//       const updatedDraft = await db
//         .update(documents)
//         .set({
//           ...newDocumentData,
//           revisionNo: lastRevisionNo + 1,
//           revisionTime: new Date().toString(),
//         })
//         .where(eq(documents.id, Number(id)))
//         .returning();

//       return c.json({ message: "Taslak kaydedildi.", updatedDraft });
//     }
//   }
// );

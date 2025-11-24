import { describe, expect, it, test } from "vitest";

import { fetchDocuments, fetchDocumentById, createDocument, deleteDocument } from "../src/api/documents";
import { updateDocumentRevision, deleteDocumentRevision, createDocumentRevision } from "../src/api/revisions";
import type { DocumentRevision, Document } from "@/types";

// const mockFetch = vi.fn();
// global.fetch = mockFetch;

// describe("Documents API Tests", () => {
//   describe("Fetch Documents", () => {
//     test("fetchDocuments", async () => {
//       const result = await fetchDocuments();

//       expectTypeOf(result).toBeArray();

//       // expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/documents`);
//       // expect(result).toBeInstanceOf<Document[]>();
//     });
//   });
// });

//   describe("fetchDocumentById", () => {
//     it("ID ile belge getirme", async () => {
//       const mockDocument = { id: 17, code: 1773 };

//       mockFetch.mockResolvedValue({
//         ok: true,
//         json: () => Promise.resolve(mockDocument),
//       });

//       const result = await fetchDocumentById("17");

//       expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/documents/17`);
//       expect(result).toEqual(mockDocument);
//     });

//     it("belge bulunamadı hatası", async () => {
//       mockFetch.mockResolvedValue({
//         ok: false,
//         status: 404, //not found
//       });

//       await expect(fetchDocumentById("999")).rejects.toThrow("Belge alınamadı");
//     });

//     it("geçersiz Id ", async () => {
//       mockFetch.mockResolvedValue({
//         ok: false,
//         status: 400, //kullanıcı hatası
//       });

//       await expect(fetchDocumentById("invalid")).rejects.toThrow("Belge alınamadı");
//     });
//   });

//   describe("createDocument", () => {
//     it("yeni belge başarıyla oluşturma testi", async () => {
//       const newDocumentData = {
//         code: "1773",
//       };

//       const createdDocument = { id: 18, ...newDocumentData };

//       mockFetch.mockResolvedValue({
//         ok: true,
//         json: () => Promise.resolve(createdDocument),
//       });

//       const result = await createDocument(newDocumentData);

//       expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/documents`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(newDocumentData),
//       });
//       expect(result).toEqual(createdDocument);
//     });

//     describe("updateDocument", () => {
//       it("güncelleme testi", async () => {
//         const updateData = {
//           code: "0123567890",
//         };

//         const updatedDocument = { id: 17, ...updateData };

//         mockFetch.mockResolvedValue({
//           ok: true,
//           json: () => Promise.resolve(updatedDocument),
//         });

//         const result = await updateDocument("17", updateData);

//         expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/documents/17`, {
//           method: "PATCH",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(updateData),
//         });
//         expect(result).toEqual(updatedDocument);
//       });
//     });

//     describe("deleteDocument", () => {
//       it("Silme testi", async () => {
//         mockFetch.mockResolvedValue({
//           ok: true,
//           status: 204,
//         });

//         await deleteDocument("17");

//         expect(mockFetch).toHaveBeenCalledWith(`${BASE_URL}/documents/17`, {
//           method: "DELETE",
//         });
//       });

//       it("olmayan belgeyi silmeye çalışıldığında hata fırlatması", async () => {
//         mockFetch.mockResolvedValue({
//           ok: false,
//           status: 404, //not found
//         });

//         await expect(deleteDocument("999")).rejects.toThrow("Belge silinemedi");
//       });
//     });
//   });
// });

// describe("API Tests with Real Database", () => {
//   describe("Documents API", () => {
//     it("Tüm belgeleri listelemeli", async () => {
//       const data = await fetchDocuments();

//       expect(Array.isArray(data)).toBe(true);
//     });

//     it("Belge ID'ye göre belgeyi getirme", async () => {
//       try {
//         const data = await fetchDocumentById("1");

//         expect(data).toHaveProperty("id");
//         expect(data.id).toBe(1);
//         expect(data).toHaveProperty("code");
//       } catch (error) {
//         expect((error as Error).message).toBe("Belge alınamadı");
//       }
//     });

//     it("Geçersiz ID ile hata ", async () => {
//       await expect(fetchDocumentById("999999")).rejects.toThrow("Belge alınamadı");
//     });

//     it("Yeni belge ekleme", async () => {
//       const newDocument = {
//         code: "14638",
//       };

//       try {
//         const result = await createDocument(newDocument);

//         // expect(result).toHaveProperty("id");
//         expect(result).toHaveProperty("code", newDocument.code);
//       } catch (error) {
//         console.error("Belge oluşturulamadı", error);
//         throw error;
//       }
//     });

//     describe("Revisions API", () => {
//       it("Belge ID'ye göre revizyonları almalı", async () => {
//         const res = await fetchRevisionsByDocumentId(1);
//         const data = await res.json();

//         expect(Array.isArray(data)).toBe(true);

//         if (data.length > 0) {
//           expect(data[0]).toHaveProperty("id");
//           expect(data[0]).toHaveProperty("revisions");
//           // expect(data[0].document_id).toBe(1);
//         }
//       });

//       it("Belge güncellemeli", async () => {
//         const updateData = {
//           title: "Test Başlık  ",
//           content: "Test İçerik",
//           describe: "Test Açıklama",
//           page: "Test Sayfa",
//         };

//         try {
//           const result = await updateDocumentRevision("1", 1, updateData);

//           expect(result).toHaveProperty("id");
//           expect(result).toBe(updateData);
//         } catch (error) {
//           expect((error as Error).message).toContain("güncellenemedi");
//         }
//       });

//       it("Belge revizyonu silme", async () => {
//         await expect(deleteDocumentRevision("1", 1)).resolves.toBeUndefined();
//       });
//     });
//   });
// });

//   try {
//     const result = await createDocument(newDocument);
//     console.log("result: ", result);
//     // expect(result).toHaveProperty("id");
//     // expect(result).toHaveProperty("code", newDocument.code);
//   } catch (error) {
//     console.error("Belge oluşturulamadı", error);
//     throw error;
//   }
// });

// it("Geçersiz ID ile hata ", async () => {
//   await expect(fetchDocumentById("999999")).rejects.toThrow("Belge alınamadı");
// });

// describe("Revisions API", () => {
//   it("Belge ID'ye göre revizyonları almalı", async () => {
//     const res = await fetchRevisionsByDocumentId(1);
//     const data = await res.json();

//     expect(Array.isArray(data)).toBe(true);

//     if (data.length > 0) {
//       expect(data[0]).toHaveProperty("id");
//       expect(data[0]).toHaveProperty("revisions");
//       // expect(data[0].document_id).toBe(1);
//     }
//   });

//   it("Belge güncellemeli", async () => {
//     const updateData = {
//       title: "Test Başlık  ",
//       content: "Test İçerik",
//       describe: "Test Açıklama",
//       page: "Test Sayfa",
//     };

//     try {
//       const result = await updateDocumentRevision("1", 1, updateData);

//       expect(result).toHaveProperty("id");
//       expect(result).toBe(updateData);
//     } catch (error) {
//       expect((error as Error).message).toContain("güncellenemedi");
//     }
//   });
//BURADAN ------------------------------------------------------------------------------
// describe("API Tests with Real Database", () => {
//   describe("Documents API", () => {
//     const tempDocumentCode = `${Date.now()}`;
//     let newDocument: Document;
//     let newDocumentRevision: DocumentRevision;

//     test("Yeni belge ekleme", async () => {
//       console.log("test başladı");
//       const newDocument = {
//         code: tempDocumentCode,
//       };
//       try {
//         const result = await createDocument(newDocument);
//         console.log("eklenen döküman :", JSON.stringify(result, null, 2));
//       } catch (error) {
//         console.error("HATA:", error);
//       }
//     });

//     it("Belge ID'ye göre belgeyi getirme", async () => {
//       try {
//         const result = await fetchDocumentById("newDocument.id");
//         expect(result).toHaveProperty("newDocument.id");

//         expect(result).toHaveProperty("newDocument.code");
//         console.log("Idye göre getirilen döküman:", JSON.stringify(result, null, 2));
//       } catch (error) {
//         expect((error as Error).message).toBe("Belge alınamadı");
//       }
//     });
//     test("belge IDye göre yeni revizyon oluşturma", async () => {
//       const newDocumentRevision = {
//         title: "Test Başlık  ",
//         content: "Test İçerik",
//         describe: "Test Açıklama",
//         page: "Test Sayfa",
//       };
//       try {
//         const result = await createDocumentRevision(newDocumentRevision.id, newDocumentRevision);
//         console.log("eklenen revizyon :", JSON.stringify(result, null, 2));
//       } catch (error) {
//         console.error("HATA:", error);
//       }
//     });

//     it("Başarılı bir şekilde belge revizyonunu silmeli", async () => {
//       const result = await deleteDocumentRevision(newDocument.id, newDocumentRevision.id);
//       console.log("Silme sonucu:", result);

//       // const revisions = await fetchRevisionsByDocumentId(3);
//       // const kalanRevizyonIdler = revisions.map((rev: { id: number }) => rev.id);
//       // console.log("Kalan revizyonların idleri:", kalanRevizyonIdler);

//       // expect(kalanRevizyonIdler).not.toContain(81);
//     });
//     it("Yayınlanmış revizyon silinemezse hata vermeli", async () => {
//       await expect(deleteDocumentRevision(newDocument.id, newDocumentRevision.id)).rejects.toThrow("Belge silinemedi");
//     });

//     it("Tüm revizyonları listelemeli", async () => {
//       try {
//         const results = await fetchRevisionsByDocumentId(newDocument.id);

//         expect(Array.isArray(results)).toBe(true);
//         console.log("document Idye göre getirilen revizyonlar:", JSON.stringify(results, null));
//       } catch (error) {
//         const message = (error as Error).message;
//         console.log("HATA:", message);
//       }
//     });
//   });
// });

// BURAYA--------------------------------------------------------------
describe("Document - Revision API Test", () => {
  let newDocument: Document;
  let newDocumentRevision: DocumentRevision;

  it("Yeni döküman oluşturma", async () => {
    const tempDocumentCode = `${Date.now()}`;

    newDocument = await createDocument({ code: tempDocumentCode });
    console.error("oluşan döküman:", newDocument);
    expect(newDocument).toHaveProperty("id");
    expect(newDocument).toHaveProperty("code", tempDocumentCode);
  });

  it("Dökümanı ID ile getirme", async () => {
    const result = await fetchDocumentById(newDocument.id);
    console.error("getirilen döküman:", result);
    expect(result.id).toBe(newDocument.id);
  });

  it("Belge ID'ye göre yeni revizyon oluşturma", async () => {
    const newRevision = {
      title: "Test Başlık",
      content: "Test İçerik",
      description: "Test Açıklama",
      page: "Test Sayfa",
      authorId: 1,
    };

    try {
      newDocumentRevision = await createDocumentRevision(newDocument.id, newRevision);
      console.error("yeni revizyon:", newRevision);
      expect(newDocumentRevision).toHaveProperty("id");
    } catch (error) {
      console.error(error);
      throw error;
    }
  });

  it("Revizyon güncelleme", async () => {
    const newupdatedRevision: Partial<DocumentRevision> = {
      title: "Güncellenmiş Başlık",
      content: "Güncellenmiş İçerik",
      description: "Güncellenmiş Açıklama",
      page: "Güncellenmiş Sayfa",
    };

    const updatedRevision = await updateDocumentRevision(newDocumentRevision.id, newupdatedRevision);

    console.error("Güncellenmiş revizyon:", updatedRevision);

    expect(updatedRevision).toHaveProperty("id");
    expect(updatedRevision.title).toBe(newupdatedRevision.title);
  });

  it("Revizyonu silme", async () => {
    const deletedRevision = await deleteDocumentRevision(newDocumentRevision.id);
    console.error("silinmiş revizyon:", deletedRevision);

    expect(deletedRevision).toHaveProperty("id", newDocumentRevision.id);
  });
});

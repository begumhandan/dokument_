import { ScrollArea } from "@/components/ui/scroll-area";

export const Home = () => {
  return (
    <ScrollArea className="h-[calc(110dvh-30rem)] rounded-md border bg-white p-4 overflow-y-auto w-full ">
      <div className=" h-180 w-fullbg-[oklch(0.985_0_0)]">
        <section className=" max-w-full ">
          <section className=" max-w-full grid grid-cols-2 gap-2 ">
            <span className="text-left  py-2 px-2">
              <a href="/" className="text-blue-600 hover:text-blue-800 font-medium">
                &larr; Anasayfa
              </a>
            </span>
            <span className="text-right py-2 px-2">
              <a href="/documents" className="text-blue-600 hover:text-blue-800 font-medium">
                Dökümanlar →
              </a>
            </span>
          </section>
          <h1 className="text-2xl font-bold mb-6">Döküman Hazırlama Prosedürü</h1>
          <article className="space-y-6 text-base leading-relaxed">
            <section>
              <h2 className=" text-xl  font-semibold">1. AMAÇ</h2>
              <p>
                Bu prosedürün amacı, kurum içinde hazırlanacak her türlü dokümanın (rapor, talimat, kılavuz, prosedür
                vb.) belirli standartlara uygun şekilde oluşturulmasını, kontrol edilmesini, onaylanmasını,
                yayımlanmasını ve arşivlenmesini sağlamaktır.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-semibold">2. KAPSAM</h2>
              <p>
                Bu prosedür, kurum bünyesinde hazırlanan tüm resmi dokümanları kapsar. (İçerik dokümanları, teknik
                dökümanlar, kalite dökümanları vb.)
              </p>
            </section>
            <section>
              <h2 className="text-xl font-semibold">3. Sorumluluklar</h2>
              <table className="w-full border border-gray-300 mt-2">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border px-4 py-2 text-left">Rol</th>
                    <th className="border px-4 py-2 text-left">Sorumlulukları</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-4 py-2">Doküman Hazırlayıcı</td>
                    <td className="border px-4 py-2">
                      {" "}
                      Dokümanı oluşturur, içerik ve format standartlarına uygunluğu sağlar.
                    </td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Kontrol Eden</td>
                    <td className="border px-4 py-2"> Dokümanın içeriğini teknik ve yapısal açıdan kontrol eder.</td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Onaylayan (yetkili)</td>
                    <td className="border px-4 py-2"> Dokümanın son halini inceler ve yayına alınmasına onay verir.</td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Bilgi Teknolojileri</td>
                    <td className="border px-4 py-2">
                      {" "}
                      Dokümanın arşivlenmesi, sürüm takibi ve erişim kontrolünü sağlar.
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
            <section>
              <h2 className="text-xl font-semibold">4. TANIMLAR</h2>
              <ol className="list-disc list-inside">
                <li>
                  <strong>Doküman:</strong> Her türlü yazılı, görsel veya dijital bilgi kaynağı.
                </li>
                <li>
                  <strong>Revizyon:</strong> Yayınlanmış bir dokümanın içerik veya kapsam olarak güncellenmesi.
                </li>
                <li>
                  <strong>Sürüm:</strong> Dokümanın numaralandırılmış hali (v1.0, v1.1 vb.).
                </li>
              </ol>
            </section>
            <section>
              <h2 className="text-xl font-semibold">5. PROSEDÜR ADIMLARI</h2>
              <ol className="list-decimal list-inside font-bold">
                5.1 Dokümanın Hazırlanması
                <li className="font-normal">
                  Doküman, ihtiyaç duyulan bir süreç, ürün veya bilgi için içerik üretici tarafından hazırlanır.
                </li>
                <li className="font-normal">Doküman başlığı, kodu, versiyonu ve hazırlanma tarihi belirtilir.</li>
                <li className="font-normal">Şablon veya format varsa, bu forma uygun şekilde düzenlenir.</li>
                <li className="font-normal">Gerekiyorsa kaynaklar ve ekler belirtilir.</li>
              </ol>
              <ol className="list-decimal list-inside font-bold">
                5.2 İçerik Kontrolü
                <li className="font-normal">
                  Doküman tamamlandığında, ilgili birim sorumlusu veya uzman tarafından kontrol edilir.
                </li>
                <li className="font-normal">Teknik hata, tutarsızlık, yazım hataları gibi durumlar düzeltilir.</li>
                <li className="font-normal">Gerekirse geri bildirimle yazara iade edilir.</li>
              </ol>
              <ol className="list-decimal list-inside font-bold">
                5.3 Onay Süreci
                <li className="font-normal">Kontrolden geçen doküman, ilgili yönetici/yetkili tarafından onaylanır.</li>
                <li className="font-normal">Onay sonrası doküman “yayınlanabilir” statüye gelir.</li>
                <li className="font-normal">Onay tarihi ve onaylayan kişi doküman üzerinde kayıt altına alınır.</li>
              </ol>
              <ol className="list-decimal list-inside font-bold">
                5.4 Yayınlama
                <li className="font-normal">
                  Onaylanan doküman, kurum içi sistemlere (intranet, belge yönetim sistemi vb.) yüklenir.
                </li>
                <li className="font-normal">
                  Herkesin erişimine açık olacak şekilde paylaşılır (gizlilik durumuna göre yetkilendirme yapılır).
                </li>
              </ol>
              <ol className="list-decimal list-inside font-bold">
                5.5 Revizyon ve Güncelleme
                <li className="font-normal">Dokümanlarda değişiklik gerektiğinde, revizyon önerisi hazırlanır.</li>
                <li className="font-normal">Revize edilen doküman yeniden kontrol ve onay süreçlerinden geçer.</li>
                <li className="font-normal">Revizyon tarihi ve revizyon açıklaması dokümana eklenir</li>
              </ol>
              <ol className="list-decimal list-inside font-bold">
                5.6 Arşivleme
                <li className="font-normal">Eski sürümler arşivlenerek silinmez, tarihsel takip sağlanır.</li>
                <li className="font-normal">
                  Dokümanların geçerlilik süresi belirlenebilir (örn. 2 yılda bir gözden geçirilir).
                </li>
              </ol>
            </section>
          </article>
        </section>
      </div>
    </ScrollArea>
  );
};

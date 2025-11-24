import { DefaultLayout } from "@/layouts/default";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => (
    <div>
      <DefaultLayout showSidebar={false}>
        <div className="w-full p-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Hoş Geldiniz
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dökümansyon hazırlama platformuna hoş geldiniz. burada döküman revizyonları oluşturabilir, düzenleyebilir
              ve yayınlayabilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-purple-50 rounded-lg shadow-sm border border-gray-200 p-10 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Hızlı Başlangıç</h3>
              <p className="text-gray-600 mb-4">Döküman Hazırlama Prosedürümüzü okumanızı tavsiye ederiz.</p>
              <a href="/Home" className=" text-purple-700 hover:text-purple-900 font-medium">
                Döküman Hazırlama Prosedürüne Git →
              </a>
            </div>
          </div>
        </div>
      </DefaultLayout>
    </div>
  ),
});

function App() {}

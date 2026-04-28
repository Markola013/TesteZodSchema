'use client';

import { profileSchema, addressSchema } from "@/lib/schemas";
import { CheckCircle2, XCircle, Terminal, ClipboardCheck } from "lucide-react"; // Se não tiver lucide-react, pode remover os ícones

export default function Home() {
  
  // --- LÓGICA DE TESTE ---
  const profileInvalid = profileSchema.safeParse({
    name: "M",
    email: "email-invalido",
    website: "meusite"
  });

  const addressValid = addressSchema.safeParse({
    street: "Avenida Paulista",
    number: "1000",
    city: "São Paulo",
    state: "SP",
    cep: "01310-100"
  });

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Missão Prática: Zod Schemas
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Validação de contratos de dados em tempo real.
          </p>
        </div>

        <div className="grid gap-8">
          
          {/* Card de Status */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-800 px-6 py-4 flex items-center gap-2">
              <Terminal className="text-emerald-400 w-5 h-5" />
              <h2 className="text-white font-semibold">Status dos Schemas</h2>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex items-center gap-3">
                  <XCircle className="text-red-500" />
                  <span className="font-medium text-red-900">Schema de Perfil</span>
                </div>
                <span className="text-xs font-bold uppercase px-2 py-1 bg-red-200 text-red-800 rounded">Erro Esperado</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500" />
                  <span className="font-medium text-emerald-900">Schema de Endereço</span>
                </div>
                <span className="text-xs font-bold uppercase px-2 py-1 bg-emerald-200 text-emerald-800 rounded">Válido</span>
              </div>
            </div>
          </div>

          {/* Card de Logs/Output */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
              <ClipboardCheck className="text-slate-600 w-5 h-5" />
              <h2 className="text-slate-800 font-semibold">Detalhamento dos Erros (Zod)</h2>
            </div>
            
            <div className="p-6">
              {!profileInvalid.success ? (
                <div className="bg-slate-900 rounded-lg p-6 overflow-x-auto">
                  <pre className="text-emerald-400 text-sm leading-relaxed">
                    <code>
                      {JSON.stringify(profileInvalid.error.flatten().fieldErrors, null, 2)}
                    </code>
                  </pre>
                </div>
              ) : (
                <p className="text-slate-500 italic text-center">Nenhum erro encontrado no perfil.</p>
              )}
            </div>
          </div>

        </div>

        {/* Footer Acadêmico */}
        <footer className="mt-12 text-center text-slate-400 text-sm">
          
        </footer>
      </div>
    </main>
  );
}
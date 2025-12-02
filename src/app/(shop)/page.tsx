// src/app/(shop)/page.tsx
export default function HomePage() {
    return (
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[3fr,2fr] items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Camisetas de fútbol, NBA y más,
              <span className="text-emerald-400"> listas para usar</span>.
            </h1>
            <p className="text-sm md:text-base text-slate-300 mb-6 max-w-xl">
              TU Casaca Deportiva es tu tienda para conseguir camisetas
              deportivas seleccionadas, con envíos claros y una experiencia
              simple de compra.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/products"
                className="rounded-full border border-emerald-400 bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-500/20"
              >
                Ver catálogo
              </a>
              <a
                href="/categories/futbol"
                className="rounded-full border border-slate-600 px-5 py-2 text-sm text-slate-200 hover:border-slate-400"
              >
                Fútbol
              </a>
              <a
                href="/categories/nba"
                className="rounded-full border border-slate-600 px-5 py-2 text-sm text-slate-200 hover:border-slate-400"
              >
                NBA
              </a>
            </div>
          </div>
  
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-4 text-xs font-medium text-emerald-300">
              Próximo paso
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>• Definir modelo de datos para camisetas.</li>
              <li>• Conectar catálogo a Firestore/Admin API.</li>
              <li>• Armar panel admin para gestionar productos.</li>
            </ul>
          </div>
        </div>
      </section>
    );
  }
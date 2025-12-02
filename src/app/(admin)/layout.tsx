// src/app/(admin)/layout.tsx
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <aside className="w-60 border-r border-slate-800 bg-slate-900/80 px-4 py-5">
          <div className="mb-6 text-sm font-semibold tracking-tight">
            TU Casaca · Admin
          </div>
          <nav className="space-y-2 text-sm text-slate-300">
            <a href="/admin" className="block hover:text-emerald-400">
              Dashboard
            </a>
            <a href="/admin/products" className="block hover:text-emerald-400">
              Productos
            </a>
            <a href="/admin/orders" className="block hover:text-emerald-400">
              Órdenes
            </a>
            <a href="/admin/clients" className="block hover:text-emerald-400">
              Clientes
            </a>
          </nav>
        </aside>

        <main className="flex-1 px-6 py-5">
          {children}
        </main>
      </div>
    </div>
  );
}
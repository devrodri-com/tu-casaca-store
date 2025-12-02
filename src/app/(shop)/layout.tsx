// src/app/(shop)/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="text-lg font-semibold tracking-tight">
            TU <span className="text-emerald-400">CASACA</span> DEPORTIVA
          </div>
          <nav className="flex gap-4 text-sm text-slate-300">
            <Link href="/" className="hover:text-emerald-400">
              Inicio
            </Link>
            <Link href="/products" className="hover:text-emerald-400">
              Productos
            </Link>
            <Link href="/cart" className="hover:text-emerald-400">
              Carrito
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-800 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} TU Casaca Deportiva</span>
          <span>Desarrollado por Rodri</span>
        </div>
      </footer>
    </div>
  );
}
"use client";

// src/components/TumpukanCetak.js
// Menampilkan beberapa lembar cheat sheet. Pengguna memilih:
// - Hemat kertas: materi menyambung di bawah materi sebelumnya (tidak ada ruang kosong).
// - Satu materi per halaman: tiap materi mulai di halaman baru.

import { useState } from "react";
import Link from "next/link";
import LembarCheatSheet from "@/components/LembarCheatSheet";
import TombolCetak from "@/components/TombolCetak";

export default function TumpukanCetak({ daftar }) {
  const [hemat, setHemat] = useState(true);

  return (
    <div className="mx-auto max-w-3xl animate-rise print:max-w-none print:animate-none">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/cheat-sheet"
          className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:bg-sun/50"
        >
          <span aria-hidden="true">←</span>
          Ubah pilihan
        </Link>
        <TombolCetak />
      </div>

      <div className="mt-4 rounded-2xl border border-brand/10 bg-white p-4 text-sm print:hidden">
        <p className="font-semibold">{daftar.length} materi akan dicetak</p>
        <label className="mt-2 flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={hemat}
            onChange={(e) => setHemat(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-brand"
          />
          <span>
            <span className="font-semibold">Hemat kertas</span>
            <span className="block text-ink/60">
              Materi menyambung di bawah materi sebelumnya. Bila dimatikan, tiap materi mulai di
              halaman baru.
            </span>
          </span>
        </label>
      </div>

      <div className="mt-5 space-y-6 print:mt-0 print:space-y-4">
        {daftar.map((m, i) => (
          <div
            key={m.slug}
            className={i > 0 && !hemat ? "print:break-before-page" : ""}
          >
            <LembarCheatSheet m={m} />
          </div>
        ))}
      </div>
    </div>
  );
}
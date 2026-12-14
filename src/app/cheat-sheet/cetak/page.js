// src/app/cheat-sheet/cetak/page.js
// Beberapa lembar cheat sheet sekaligus. Alamat: /cheat-sheet/cetak?pilih=slug1,slug2

import Link from "next/link";
import { cariMateri } from "@/data/materi";
import TumpukanCetak from "@/components/TumpukanCetak";

export const metadata = { title: "Cetak Cheat Sheet | ProbStat Mudah" };

const MAKS = 30;

export default async function CetakBanyak({ searchParams }) {
  const { pilih } = await searchParams; // di Next.js 16, searchParams harus di-await
  const teks = Array.isArray(pilih) ? pilih.join(",") : pilih ?? "";
  const slugs = [...new Set(teks.split(",").map((s) => s.trim()).filter(Boolean))].slice(0, MAKS);
  const daftar = slugs.map((s) => cariMateri(s)).filter(Boolean);

  if (daftar.length === 0) {
    return (
      <div className="mx-auto mt-4 max-w-md animate-rise">
        <div className="rounded-3xl border border-brand/10 bg-white p-6 shadow-hard sm:p-8">
          <h1 className="text-2xl font-bold">Belum ada materi dipilih</h1>
          <p className="mt-2 text-sm text-ink/70">
            Pilih dulu satu atau beberapa materi di halaman cheat sheet.
          </p>
          <Link
            href="/cheat-sheet"
            className="mt-5 inline-block rounded-full bg-linear-to-r from-brand to-[#8b7ee8] px-6 py-2.5 font-semibold text-white shadow-[0_12px_24px_-10px_rgba(91,94,214,0.7)] transition hover:-translate-y-0.5"
          >
            Pilih materi
          </Link>
        </div>
      </div>
    );
  }

  return <TumpukanCetak daftar={daftar} />;
}
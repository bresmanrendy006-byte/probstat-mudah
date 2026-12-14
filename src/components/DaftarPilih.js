"use client";

// src/components/DaftarPilih.js
// Daftar materi dengan kotak centang, lalu cetak banyak materi sekaligus.

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const warnaTingkat = { SMA: "bg-mint/40", Mahasiswa: "bg-lavender" };

export default function DaftarPilih({ daftar }) {
  const router = useRouter();
  const [dipilih, setDipilih] = useState([]);

  // Urutan cetak mengikuti urutan materi, bukan urutan klik
  const urut = daftar.flatMap((k) => k.materi.map((x) => x.slug)).filter((s) => dipilih.includes(s));

  function balik(slug) {
    setDipilih((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));
  }

  function pilihKategori(slugs) {
    const semua = slugs.every((s) => dipilih.includes(s));
    setDipilih((p) => (semua ? p.filter((s) => !slugs.includes(s)) : [...new Set([...p, ...slugs])]));
  }

  function cetak() {
    router.push(`/cheat-sheet/cetak?pilih=${urut.join(",")}`);
  }

  return (
    <div className={dipilih.length > 0 ? "pb-24" : ""}>
      {daftar.map((k) => {
        const slugs = k.materi.map((x) => x.slug);
        const semua = slugs.every((s) => dipilih.includes(s));
        return (
          <section key={k.kategori} className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">{k.kategori}</h2>
              <button
                type="button"
                onClick={() => pilihKategori(slugs)}
                className="rounded-full border border-brand/20 bg-white px-4 py-1.5 text-sm font-semibold transition hover:bg-sun/50"
              >
                {semua ? "Batal pilih semua" : "Pilih semua"}
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {k.materi.map((x) => {
                const aktif = dipilih.includes(x.slug);
                return (
                  <div
                    key={x.slug}
                    className={`rounded-3xl border bg-white p-5 shadow-hard transition ${
                      aktif ? "border-brand bg-lavender/50 ring-2 ring-brand/30" : "border-brand/10"
                    }`}
                  >
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={aktif}
                        onChange={() => balik(x.slug)}
                        className="mt-1 size-5 shrink-0 accent-brand"
                      />
                      <span className="min-w-0">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${warnaTingkat[x.tingkat] ?? "bg-sun"}`}
                        >
                          {x.tingkat}
                        </span>
                        <span className="mt-3 block font-bold leading-snug">{x.judul}</span>
                        <span className="mt-1 block text-sm text-ink/60">
                          {x.jumlah > 0 ? `${x.jumlah} rumus` : "Ringkasan konsep"}
                        </span>
                      </span>
                    </label>
                    <Link
                      href={`/cheat-sheet/${x.slug}`}
                      className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-2"
                    >
                      Lihat lembar →
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {dipilih.length > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
          <div className="flex flex-wrap items-center gap-3 rounded-full border border-brand/15 bg-white px-5 py-3 shadow-[0_12px_30px_-10px_rgba(43,45,91,0.35)]">
            <span className="text-sm font-bold">{dipilih.length} dipilih</span>
            <button
              type="button"
              onClick={() => setDipilih([])}
              className="rounded-full border border-brand/20 bg-white px-4 py-1.5 text-sm font-semibold transition hover:bg-sun/50"
            >
              Hapus pilihan
            </button>
            <button
              type="button"
              onClick={cetak}
              className="rounded-full bg-linear-to-r from-brand to-[#8b7ee8] px-5 py-2 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(91,94,214,0.7)] transition hover:-translate-y-0.5"
            >
              Cetak yang dipilih
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
// src/app/cheat-sheet/page.js
// Daftar cheat sheet: pilih satu atau banyak materi, lalu cetak.

import { ambilDaftar } from "@/data/daftarBab";
import { cariMateri } from "@/data/materi";
import DaftarPilih from "@/components/DaftarPilih";

export const metadata = { title: "Cheat Sheet | ProbStat Mudah" };

export default function DaftarCheatSheet() {
  // Data dibuat sederhana (hanya teks dan angka) supaya aman dikirim ke komponen klien
  const daftar = ambilDaftar().map((k) => ({
    kategori: k.kategori,
    materi: k.materi
      .filter((x) => x.isi)
      .map((x) => ({
        slug: x.slug,
        judul: x.judul,
        tingkat: x.tingkat,
        jumlah: cariMateri(x.slug)?.rumus?.length ?? 0,
      })),
  }));

  return (
    <div className="mx-auto max-w-5xl animate-rise">
      <h1 className="text-4xl font-bold">Cheat Sheet</h1>
      <p className="mt-2 max-w-2xl text-ink/70">
        Lembar ringkasan rumus per materi. Centang satu atau beberapa materi, lalu cetak sekaligus
        atau simpan sebagai PDF.
      </p>

      <DaftarPilih daftar={daftar} />
    </div>
  );
}
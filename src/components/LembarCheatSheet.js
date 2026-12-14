// src/components/LembarCheatSheet.js
// Satu lembar cheat sheet (dipakai oleh halaman cetak banyak materi).

import Teks from "@/components/Teks";

export default function LembarCheatSheet({ m }) {
  const adaRumus = m.rumus?.length > 0;
  const intisari = adaRumus ? m.pengertian.slice(0, 1) : m.pengertian;

  return (
    <article className="rounded-3xl border border-brand/10 bg-white p-6 shadow-hard sm:p-8 print:rounded-none print:border-0 print:border-t print:border-brand/20 print:p-0 print:pt-4 print:shadow-none">      <p className="text-xs font-bold uppercase tracking-wide text-brand">
        Cheat sheet · {m.kategori} · {m.tingkat}
      </p>
      <h2 className="mt-2 text-3xl font-bold leading-tight break-after-avoid sm:text-4xl">{m.judul}</h2>
      
      <section className="mt-6">
        <h3 className="text-lg font-bold">Intisari</h3>
        <div className="mt-2 space-y-2 leading-relaxed">
          {intisari.map((p, i) => (
            <p key={i}>
              <Teks>{p}</Teks>
            </p>
          ))}
        </div>
      </section>

      {adaRumus && (
        <section className="mt-6">
          <h3 className="text-lg font-bold">Rumus penting</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 print:grid-cols-2">
            {m.rumus.map((r) => (
              <div
                key={r.nama}
                className="rounded-2xl border border-brand/10 bg-paper p-4 print:break-inside-avoid"
              >
                <p className="inline-block rounded-full bg-lavender px-3 py-0.5 text-xs font-bold">
                  {r.nama}
                </p>
                <div className="mt-3 overflow-x-auto overflow-y-hidden py-1 text-lg print:overflow-visible">
                  <Teks besar>{`$${r.tex}$`}</Teks>
                </div>
                {r.ket && (
                  <p className="mt-2 text-sm text-ink/70">
                    <Teks>{r.ket}</Teks>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="mt-8 border-t border-brand/10 pt-3 text-xs text-ink/50">
        ProbStat Mudah · probstat-mudah.vercel.app
      </p>
    </article>
  );
}
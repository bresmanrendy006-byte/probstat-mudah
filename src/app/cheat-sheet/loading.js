// src/app/cheat-sheet/loading.js
// Kerangka halaman Cheat Sheet saat dimuat.

import Skeleton, { KARTU } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl" role="status" aria-label="Memuat cheat sheet">
      <Skeleton className="h-10 w-52" />
      <Skeleton className="mt-3 h-4 w-full max-w-2xl" />
      <Skeleton className="mt-2 h-4 w-2/3 max-w-xl" />

      {[0, 1, 2].map((k) => (
        <section key={k} className="mt-10">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-7 w-44" />
            <Skeleton className="h-8 w-28 rounded-full" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`${KARTU} p-5`}>
                <div className="flex items-start gap-3">
                  <Skeleton className="mt-1 size-5 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <Skeleton className="h-6 w-20 rounded-full" />
                    <Skeleton className="mt-3 h-5 w-3/4" />
                    <Skeleton className="mt-2 h-4 w-1/3" />
                  </div>
                </div>
                <Skeleton className="mt-3 h-4 w-28" />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
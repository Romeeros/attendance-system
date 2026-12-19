import Link from "next/link";
import WorkLocationBadge from "@/components/shared/WorkLocationBadge";

const D = "font-[family-name:var(--font-display)]";

const STATUS = {
  present: {
    label: "Tepat waktu",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  late: {
    label: "Terlambat",
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
  },
  sakit: {
    label: "Sakit",
    badge: "bg-red-50 text-red-700 ring-red-200",
  },
  izin: {
    label: "Izin",
    badge: "bg-violet-50 text-violet-700 ring-violet-200",
  },
} as const;

export interface RecentAttendanceItem {
  id: string;
  status: string | null;
  check_in: string | null;
  created_at: string | null;
  photo_check_in: string | null;
  latitude: number | null;
  longitude: number | null;
  latitude_out: number | null;
  longitude_out: number | null;
  check_out: string | null;
  profiles?: { full_name?: string | null } | null;
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export default function RecentAttendanceHistory({
  items,
}: {
  items: RecentAttendanceItem[];
}) {
  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-6 sm:p-7 lg:col-span-2">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className={`${D} text-xl font-semibold text-slate-900`}>
          Riwayat masuk terbaru
        </h3>

        <Link
          href="/attendance"
          className="shrink-0 rounded-full bg-slate-100 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
        >
          Lihat log lengkap
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
          Belum ada data absensi.
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((item) => {
            const time = item.check_in
              ? new Date(item.check_in).toLocaleTimeString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "--:--";
            const date = item.created_at
              ? new Date(item.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                })
              : "";
            const status = item.status
              ? STATUS[item.status as keyof typeof STATUS]
              : undefined;
            const name = item.profiles?.full_name || "Unknown";

            return (
              <li
                key={item.id}
                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-4">
                  {item.photo_check_in ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.photo_check_in}
                      alt={`Foto absen ${name}`}
                      className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                  ) : (
                    <div
                      className={`${D} flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg font-semibold text-slate-400`}
                    >
                      {name.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-slate-900">
                      {name}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <WorkLocationBadge attendance={item} />
                      <span className="text-xs text-slate-500">
                        {item.status === "sakit" || item.status === "izin"
                          ? `Laporan ${time}`
                          : `Masuk ${time}`}
                        {date && ` — ${date}`}
                      </span>

                      {typeof item.latitude === "number" &&
                        typeof item.longitude === "number" && (
                          <a
                            href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-600 transition hover:bg-sky-100"
                          >
                            <PinIcon />
                            Lokasi masuk
                          </a>
                        )}

                      {typeof item.latitude_out === "number" &&
                        typeof item.longitude_out === "number" && (
                          <a
                            href={`https://www.google.com/maps?q=${item.latitude_out},${item.longitude_out}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-600 transition hover:bg-orange-100"
                          >
                            <PinIcon />
                            Lokasi pulang
                          </a>
                        )}
                    </div>
                  </div>
                </div>

                <span
                  className={`self-start rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset sm:self-auto ${
                    status?.badge ??
                    "bg-slate-50 text-slate-600 ring-slate-200"
                  }`}
                >
                  {status?.label ?? item.status ?? "-"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

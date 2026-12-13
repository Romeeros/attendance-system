export const STATUS = {
  present: {
    label: "Tepat waktu",
    color: "#10B981",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  late: {
    label: "Terlambat",
    color: "#EAB308",
    badge: "bg-yellow-50 text-yellow-700 ring-yellow-200",
  },
  sakit: {
    label: "Sakit",
    color: "#F97316",
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
  },
  izin: {
    label: "Izin",
    color: "#8B5CF6",
    badge: "bg-violet-50 text-violet-700 ring-violet-200",
  },
  absent: {
    label: "Alpa",
    color: "#F43F5E",
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
  },
} as const;

export type StatusKey = keyof typeof STATUS;

export const SERIES: StatusKey[] = ["present", "late", "sakit", "izin"];

export const ICONS = {
  camera:
    "M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  retake:
    "M20 11a8.1 8.1 0 0 0-14.9-4M4 5v4h4M4 13a8.1 8.1 0 0 0 14.9 4M20 19v-4h-4",
  close: "M18 6 6 18M6 6l12 12",
  plus: "M12 5v14M5 12h14",
  check: "m5 12.5 4.5 4.5L19 7.5",
  pin: "M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12ZM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

export function Icon({
  d,
  className = "h-4 w-4",
}: {
  d: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function WeekTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;

  const row = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-lg">
      <p className="mb-1.5 font-semibold text-slate-800">{row.full}</p>
      {SERIES.map((key) => (
        <div
          key={key}
          className="flex items-center justify-between gap-6 py-0.5"
        >
          <span className="flex items-center gap-2 text-slate-500">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: STATUS[key].color }}
            />
            {STATUS[key].label}
          </span>
          <span className="font-semibold text-slate-800">{row[key]}</span>
        </div>
      ))}
    </div>
  );
}

export function ArrivalTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  const row = payload[0].payload;
  const status = STATUS[row.status as StatusKey];

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-lg">
      <p className="font-semibold text-slate-800">{label}</p>
      <p className="mt-1 text-slate-600">Jam masuk {row.waktuAsli}</p>
      {status && <p className="text-slate-500">{status.label}</p>}
    </div>
  );
}

export function ProductivityTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-lg">
      <p className="font-semibold text-slate-800">{label}</p>
      <p className="mt-1 text-slate-600">
        {payload[0].payload.jumlahTugas} pekerjaan
      </p>
    </div>
  );
}

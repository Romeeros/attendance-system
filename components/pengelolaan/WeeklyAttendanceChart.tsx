import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface WeeklyAttendancePoint {
  label: string;
  full: string;
  present: number;
  late: number;
  sakit: number;
  izin: number;
}

const SERIES = [
  {
    key: "present",
    label: "Tepat waktu",
    color: "#10B981",
    gradient: "attendance-on-time",
    surface: "bg-emerald-50",
    text: "text-emerald-700",
  },
  {
    key: "late",
    label: "Terlambat",
    color: "#F97316",
    gradient: "attendance-late",
    surface: "bg-orange-50",
    text: "text-orange-700",
  },
  {
    key: "sakit",
    label: "Sakit",
    color: "#EF4444",
    gradient: "attendance-sick",
    surface: "bg-red-50",
    text: "text-red-700",
  },
  {
    key: "izin",
    label: "Izin",
    color: "#8B5CF6",
    gradient: "attendance-leave",
    surface: "bg-violet-50",
    text: "text-violet-700",
  },
] as const;

type SeriesKey = (typeof SERIES)[number]["key"];

function WeeklyTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload?: WeeklyAttendancePoint }>;
}) {
  const point = payload?.[0]?.payload;

  if (!active || !point) return null;

  return (
    <div className="min-w-44 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-xl shadow-slate-900/10 backdrop-blur">
      <p className="mb-2.5 text-xs font-bold capitalize text-slate-800">
        {point.full}
      </p>
      <div className="space-y-2">
        {SERIES.map((series) => (
          <div
            key={series.key}
            className="flex items-center justify-between gap-5 text-xs"
          >
            <span className="flex items-center gap-2 text-slate-500">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: series.color }}
              />
              {series.label}
            </span>
            <span className="font-bold tabular-nums text-slate-800">
              {point[series.key as SeriesKey]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WeeklyAttendanceChart({
  data,
  title = "Kehadiran 7 hari terakhir",
  description = "Pantau perubahan kehadiran tim setiap hari, termasuk hari ini.",
}: {
  data: WeeklyAttendancePoint[];
  title?: string;
  description?: string;
}) {
  const totals = SERIES.reduce(
    (result, series) => {
      result[series.key] = data.reduce(
        (sum, point) => sum + (point[series.key] || 0),
        0
      );
      return result;
    },
    { present: 0, late: 0, sakit: 0, izin: 0 }
  );
  const totalAttendance = Object.values(totals).reduce(
    (sum, value) => sum + value,
    0
  );

  return (
    <section className="relative isolate overflow-hidden rounded-[26px] border border-slate-200/80 bg-gradient-to-br from-white via-white to-sky-50/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.07)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-teal-200/20 blur-3xl"
      />

      <div className="relative">
        <header className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-teal-700">
                Aktivitas tim
              </p>
              <h3 className="mt-1 truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h3>
              <p className="mt-1 max-w-lg text-xs leading-relaxed text-slate-500 sm:text-sm">
                {description}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm">
            7 hari
          </span>
        </header>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {SERIES.map((series) => (
            <div
              key={series.key}
              className={`rounded-2xl border border-white/80 ${series.surface} px-3.5 py-3 shadow-sm shadow-slate-900/[0.03] sm:px-4`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full ring-4 ring-white/70"
                  style={{ backgroundColor: series.color }}
                />
                <span className={`truncate text-[11px] font-semibold ${series.text}`}>
                  {series.label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight text-slate-900">
                {totals[series.key]}
              </p>
              <p className="text-[10px] text-slate-500">catatan 7 hari</p>
            </div>
          ))}
        </div>

        {totalAttendance > 0 ? (
          <div className="mt-5 h-56 w-full sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
              >
                <defs>
                  {SERIES.map((series) => (
                    <linearGradient
                      key={series.gradient}
                      id={series.gradient}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor={series.color} stopOpacity={0.32} />
                      <stop offset="95%" stopColor={series.color} stopOpacity={0.025} />
                    </linearGradient>
                  ))}
                </defs>

                <CartesianGrid
                  vertical={false}
                  stroke="#E8EEF4"
                  strokeDasharray="4 7"
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#7B8998" }}
                  tickMargin={12}
                  minTickGap={8}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#A0ACB8" }}
                  width={30}
                />
                <Tooltip
                  content={<WeeklyTooltip />}
                  cursor={{ stroke: "#94A3B8", strokeDasharray: "4 5" }}
                />
                {SERIES.map((series, index) => (
                  <Area
                    key={series.key}
                    type="monotone"
                    dataKey={series.key}
                    name={series.label}
                    stroke={series.color}
                    strokeWidth={2.5}
                    fill={`url(#${series.gradient})`}
                    activeDot={{ r: 5, strokeWidth: 2, stroke: "white" }}
                    isAnimationActive
                    animationDuration={700 + index * 120}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="mt-5 flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 text-center sm:h-64">
            <p className="text-sm font-semibold text-slate-700">
              Belum ada data kehadiran
            </p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
              Grafik akan terisi setelah ada catatan absensi dalam 7 hari terakhir.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

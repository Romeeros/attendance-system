import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export interface AttendanceStatusItem {
  name: string;
  value: number;
  color: string;
}

export default function TodayAttendanceStatus({
  data,
  employeeCount,
  centerValue,
  title = "Status hari ini",
  description = "Proporsi seluruh karyawan berdasarkan status.",
}: {
  data: AttendanceStatusItem[];
  employeeCount: number;
  centerValue: number;
  title?: string;
  description?: string;
}) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const chartData =
    total > 0
      ? data
      : [{ name: "Kosong", value: 1, color: "#E8ECF3" }];
  const checkedIn = data
    .filter((item) => item.name !== "Belum absen")
    .reduce((sum, item) => sum + item.value, 0);
  const attendanceRate = employeeCount
    ? Math.round((checkedIn / employeeCount) * 100)
    : 0;

  return (
    <section className="relative isolate overflow-hidden rounded-[26px] border border-slate-200/80 bg-gradient-to-br from-white via-white to-indigo-50/70 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.07)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-indigo-200/25 blur-3xl"
      />

      <div className="relative">
        <header className="flex items-start gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-indigo-700">
              Ringkasan presensi
            </p>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              {description}
            </p>
          </div>
        </header>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(150px,0.9fr)_minmax(0,1.1fr)] sm:gap-3 lg:grid-cols-1 xl:grid-cols-[minmax(160px,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative mx-auto h-44 w-44 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  innerRadius={62}
                  outerRadius={82}
                  paddingAngle={total > 0 ? 4 : 0}
                  cornerRadius={7}
                  dataKey="value"
                  stroke="none"
                  isAnimationActive
                  animationDuration={700}
                >
                  {chartData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                {total > 0 && (
                  <Tooltip
                    formatter={(value) => [`${value} karyawan`, "Jumlah"]}
                    contentStyle={{
                      borderRadius: "14px",
                      border: "1px solid #E2E8F0",
                      fontSize: "12px",
                      boxShadow: "0 12px 30px rgba(15,23,42,0.12)",
                    }}
                  />
                )}
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-900">
                {centerValue}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                data masuk
              </span>
            </div>
          </div>

          <ul className="space-y-3">
            {data.map((item) => {
              const percentage = employeeCount
                ? Math.round((item.value / employeeCount) * 100)
                : 0;
              const barWidth = Math.min(percentage, 100);

              return (
                <li key={item.name}>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="flex min-w-0 items-center gap-2 text-slate-600">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-white"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-slate-800">
                      {item.value}
                      <span className="ml-1.5 text-[10px] font-semibold text-slate-400">
                        {percentage}%
                      </span>
                    </span>
                  </div>
                  <div className="ml-[18px] mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-[width] duration-700"
                      style={{ width: `${barWidth}%`, backgroundColor: item.color }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-indigo-100/80 bg-indigo-50/70 px-4 py-3">
          <span className="text-xs font-medium text-slate-600">
            Karyawan yang sudah tercatat
          </span>
          <span className="shrink-0 text-sm font-bold tabular-nums text-indigo-700">
            {checkedIn} <span className="font-medium text-indigo-400">/</span>{" "}
            {employeeCount}
            <span className="ml-1 text-[10px] font-semibold text-indigo-500">
              ({attendanceRate}%)
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

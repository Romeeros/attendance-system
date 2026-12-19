import {
  classifyWorkLocation,
  type AttendanceLocationData,
} from "@/lib/attendance-location";

const BADGE_STYLES = {
  office: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  wfh: "bg-sky-50 text-sky-700 ring-sky-200",
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  unknown: "bg-slate-100 text-slate-600 ring-slate-200",
} as const;

const BADGE_LABELS = {
  office: "Kantor",
  wfh: "WFH",
  pending: "Menunggu absen pulang",
  unknown: "GPS tidak lengkap",
} as const;

const BADGE_DESCRIPTIONS = {
  office: "Lokasi masuk atau pulang berada dalam radius kantor 200 meter.",
  wfh: "Lokasi masuk dan pulang berada di luar radius kantor 200 meter.",
  pending: "Status WFH dipastikan setelah absen pulang.",
  unknown: "Koordinat masuk atau pulang tidak tersedia untuk menentukan lokasi kerja.",
} as const;

export default function WorkLocationBadge({
  attendance,
}: {
  attendance: AttendanceLocationData;
}) {
  const workLocation = classifyWorkLocation(attendance);

  if (!workLocation) return null;

  return (
    <span
      title={BADGE_DESCRIPTIONS[workLocation]}
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${BADGE_STYLES[workLocation]}`}
    >
      {BADGE_LABELS[workLocation]}
    </span>
  );
}

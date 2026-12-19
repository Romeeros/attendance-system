export const OFFICE_LOCATION = {
  latitude: -6.885694,
  longitude: 107.625245,
  radiusMeters: 200,
} as const;

export interface AttendanceLocationData {
  status?: string | null;
  check_in?: string | null;
  check_out?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  latitude_out?: number | null;
  longitude_out?: number | null;
}

export type WorkLocation = "office" | "wfh" | "pending" | "unknown";

const hasCoordinates = (
  latitude: number | null | undefined,
  longitude: number | null | undefined
) =>
  typeof latitude === "number" &&
  Number.isFinite(latitude) &&
  typeof longitude === "number" &&
  Number.isFinite(longitude);

function distanceFromOffice(latitude: number, longitude: number) {
  const earthRadiusMeters = 6_371_000;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDifference = toRadians(latitude - OFFICE_LOCATION.latitude);
  const longitudeDifference = toRadians(longitude - OFFICE_LOCATION.longitude);
  const officeLatitude = toRadians(OFFICE_LOCATION.latitude);
  const pointLatitude = toRadians(latitude);

  const haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(officeLatitude) *
      Math.cos(pointLatitude) *
      Math.sin(longitudeDifference / 2) ** 2;

  return 2 * earthRadiusMeters * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

export function classifyWorkLocation(
  attendance: AttendanceLocationData
): WorkLocation | null {
  if (attendance.status && !["present", "late"].includes(attendance.status)) {
    return null;
  }

  const hasCheckInCoordinates = hasCoordinates(
    attendance.latitude,
    attendance.longitude
  );
  const hasCheckOutCoordinates = hasCoordinates(
    attendance.latitude_out,
    attendance.longitude_out
  );

  const checkInIsOffice = hasCheckInCoordinates
    ? distanceFromOffice(attendance.latitude!, attendance.longitude!) <=
      OFFICE_LOCATION.radiusMeters
    : false;
  const checkOutIsOffice = hasCheckOutCoordinates
    ? distanceFromOffice(attendance.latitude_out!, attendance.longitude_out!) <=
      OFFICE_LOCATION.radiusMeters
    : false;

  if (checkInIsOffice || checkOutIsOffice) return "office";
  if (!attendance.check_out) return "pending";
  if (!hasCheckInCoordinates || !hasCheckOutCoordinates) return "unknown";

  return "wfh";
}

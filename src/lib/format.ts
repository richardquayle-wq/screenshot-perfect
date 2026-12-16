/** A ceremony's date and time, always shown in the ceremony's own local time zone. */
export function formatCeremonyDateTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    timeZoneName: "short",
  }).format(new Date(iso));
}

export function formatLocalTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date(iso));
}

export function formatLocalDate(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone }).format(new Date(iso));
}

const REGISTRATION_LABELS: Record<string, string> = {
  invited: "Awaiting reply",
  confirmed: "Attending",
  declined: "Not attending",
  deferral_requested: "Deferral requested",
  deferred: "Deferred",
  cancelled: "Cancelled",
};

export function registrationStatusLabel(status: string): string {
  return REGISTRATION_LABELS[status] ?? sentenceCase(status);
}

export function sentenceCase(value: string): string {
  const text = value.replace(/_/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

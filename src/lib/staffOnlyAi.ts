/** Live AI analysis is verified server-side and reserved for signed-in Greyguards staff. */
export const STAFF_ONLY_AI_NOTE =
  "Live AI analysis runs for signed-in Greyguards staff only. Sign in with a staff account to see it for this report.";

/** True when a backend function refused the caller for being signed out or not authorised. */
export const isAccessDenied = (error: unknown): boolean => {
  const status = (error as { context?: { status?: number } } | null)?.context?.status;
  return status === 401 || status === 403;
};

/** Build-time snapshot timestamp for static export (client widgets compute live time after mount). */
export async function getSiteNow(): Promise<Date> {
  return new Date();
}

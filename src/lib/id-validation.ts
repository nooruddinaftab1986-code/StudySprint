const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True for a well-formed UUID, so malformed ids never reach the database. */
export function isValidId(value: string): boolean {
  return UUID_PATTERN.test(value);
}

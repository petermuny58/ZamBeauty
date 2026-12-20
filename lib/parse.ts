import type { ZodType } from "zod";

function recordId(record: unknown, index: number): string {
  if (record && typeof record === "object") {
    const item = record as { id?: unknown; slug?: unknown };
    if (typeof item.id === "string") return item.id;
    if (typeof item.slug === "string") return item.slug;
  }
  return String(index);
}

export function parseRecord<T>(file: string, schema: ZodType<T>, data: unknown): T {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path.join(".") || "(root)";
    throw new Error(`${file} field "${field}": ${issue?.message ?? "Invalid record"}`);
  }
  return parsed.data;
}

export function parseRecords<T>(file: string, schema: ZodType<T>, data: unknown): T[] {
  if (!Array.isArray(data)) {
    throw new Error(`${file}: expected an array of records`);
  }

  return data.map((record, index) => {
    const parsed = schema.safeParse(record);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      const field = issue?.path.join(".") || "(root)";
      throw new Error(
        `${file} record "${recordId(record, index)}" field "${field}": ${issue?.message ?? "Invalid record"}`,
      );
    }
    return parsed.data;
  });
}

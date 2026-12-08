import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import type { CmsActivityRecord } from "@/lib/cms/types";
import { ensureCmsSchema } from "./schema";

export async function recordCmsActivity(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    actorId?: string | null;
    actorName: string;
    action: string;
    entityType: CmsActivityRecord["entityType"];
    entityId: string;
    entityTitle: string;
  }>,
): Promise<void> {
  await ensureCmsSchema(sql);
  await sql
    .query(
      `INSERT INTO public.cms_activity (id, actor_id, actor_name, action, entity_type, entity_id, entity_title)
       VALUES ($1::uuid, $2, $3, $4, $5, $6, $7)`,
      [
        crypto.randomUUID(),
        input.actorId ?? null,
        input.actorName,
        input.action,
        input.entityType,
        input.entityId,
        input.entityTitle.slice(0, 200),
      ],
    )
    .catch(() => {});
}

export async function listCmsActivity(
  sql: NeonQueryFunction<false, false>,
  options?: Readonly<{
    entityType?: string;
    limit?: number;
  }>,
): Promise<CmsActivityRecord[]> {
  await ensureCmsSchema(sql);
  const limit = Math.max(1, Math.min(100, options?.limit ?? 40));
  const filterType = options?.entityType?.trim();

  const rows = filterType && filterType !== "all"
    ? await sql.query(
        `SELECT id::text AS id, actor_name, action, entity_type, entity_id, entity_title, created_at
         FROM public.cms_activity
         WHERE entity_type = $1
         ORDER BY created_at DESC
         LIMIT $2`,
        [filterType, limit],
      )
    : await sql.query(
        `SELECT id::text AS id, actor_name, action, entity_type, entity_id, entity_title, created_at
         FROM public.cms_activity
         ORDER BY created_at DESC
         LIMIT $1`,
        [limit],
      );

  return rows.map((row) => {
    const r = row as Record<string, unknown>;
    return {
      id: String(r.id),
      actorName: String(r.actor_name ?? "Admin"),
      action: String(r.action ?? ""),
      entityType: (String(r.entity_type ?? "system") as CmsActivityRecord["entityType"]),
      entityId: String(r.entity_id ?? ""),
      entityTitle: String(r.entity_title ?? ""),
      createdAt:
        r.created_at instanceof Date
          ? r.created_at.toISOString()
          : String(r.created_at ?? new Date().toISOString()),
    };
  });
}

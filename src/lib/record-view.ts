export function recordPage<T extends { id: string; name: string; status: string; owner: string; tag?: string }>(rows: T[], query: string, status: string, sort: string, page: number, pageSize = 3) {
  const needle = query.trim().toLowerCase();
  const filtered = rows.filter((r) => (!status || r.status === status) &&
    `${r.id} ${r.name} ${r.owner} ${r.tag ?? ""}`.toLowerCase().includes(needle));
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.max(1, Math.min(pages, Math.trunc(page) || 1));
  return { rows: filtered.slice((current - 1) * pageSize, current * pageSize), total: filtered.length, pages, current };
}
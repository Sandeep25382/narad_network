// src/lib/api.ts
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:4000";

export async function uploadMedia(file: File): Promise<{ url: string; type: string }> {
  // (A) If using S3 presigned URLs:
  const name = encodeURIComponent(file.name);
  const mime = file.type;
  const presign = await fetch(`${API_BASE}/v1/uploads/presign?name=${name}&mime=${encodeURIComponent(mime)}`, { cache: "no-store" });
  if (!presign.ok) throw new Error("Failed to get upload URL");
  const { url, fields } = await presign.json();

  const data = new FormData();
  Object.entries(fields).forEach(([k, v]) => data.append(k, String(v)));
  data.append("file", file);
  const up = await fetch(url, { method: "POST", body: data });
  if (!up.ok) throw new Error("Upload failed");

  // server returns final public URL via callback or deterministic key
  const publicUrl = `${fields.cdnBase}/${fields.key}`;
  return { url: publicUrl, type: mime.startsWith("video/") ? "video" : mime.startsWith("image/") ? "image" : "document" };
}

export async function createStory(payload: any) {
  const res = await fetch(`${API_BASE}/v1/stories`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function approveStory(id: string) {
  const res = await fetch(`${API_BASE}/v1/stories/${id}/approve`, { method: "PATCH" });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function rejectStory(id: string) {
  const res = await fetch(`${API_BASE}/v1/stories/${id}/reject`, { method: "PATCH" });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

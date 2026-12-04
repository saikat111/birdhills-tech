const DEFAULT_SUPABASE_URL = "https://nmfpgxrvwuzqrxwadkqn.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_KGyDC6SoLvBwyxISKAETMw_LlsisDJR";
const DEFAULT_SUPABASE_JWKS_URL =
  "https://nmfpgxrvwuzqrxwadkqn.supabase.co/auth/v1/.well-known/jwks.json";
const DEFAULT_BUCKET = "media";

export interface SupabaseConfig {
  url: string;
  publishableKey: string;
  secretKey: string;
  jwksUrl: string;
  bucket: string;
}

function isUsableKey(value: string): boolean {
  return Boolean(
    value &&
      !value.startsWith("<") &&
      !value.includes("YOUR_") &&
      !value.endsWith("...")
  );
}

export function getSupabaseConfig(): SupabaseConfig {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    DEFAULT_SUPABASE_URL
  )
    .trim()
    .replace(/\/+$/, "");

  const envPub = (
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    ""
  ).trim();
  const publishableKey = isUsableKey(envPub) ? envPub : DEFAULT_SUPABASE_PUBLISHABLE_KEY;

  const envSecret = (process.env.SUPABASE_SECRET_KEY || "").trim();
  const secretKey = isUsableKey(envSecret) ? envSecret : "";

  const jwksUrl = (
    process.env.SUPABASE_JWKS_URL ||
    (url ? `${url}/auth/v1/.well-known/jwks.json` : DEFAULT_SUPABASE_JWKS_URL)
  ).trim();

  const bucket = (process.env.SUPABASE_STORAGE_BUCKET || DEFAULT_BUCKET).trim();

  return { url, publishableKey, secretKey, jwksUrl, bucket };
}

export function getStorageAuthKey(): string {
  const { secretKey, publishableKey } = getSupabaseConfig();
  return secretKey || publishableKey;
}

export function isSupabaseStorageConfigured(): boolean {
  const { url } = getSupabaseConfig();
  return Boolean(url && getStorageAuthKey());
}

function authHeaders(apiKey: string, extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: apiKey,
    Authorization: `Bearer ${apiKey}`,
    ...extra,
  };
}

export async function ensureSupabaseBucket(): Promise<void> {
  const { url, secretKey, bucket } = getSupabaseConfig();
  if (!url || !secretKey) {
    return;
  }

  const checkRes = await fetch(`${url}/storage/v1/bucket/${encodeURIComponent(bucket)}`, {
    method: "GET",
    headers: authHeaders(secretKey),
    cache: "no-store",
  });

  if (checkRes.ok) {
    return;
  }

  const createRes = await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers: authHeaders(secretKey, { "Content-Type": "application/json" }),
    body: JSON.stringify({
      id: bucket,
      name: bucket,
      public: true,
      file_size_limit: 52428800,
    }),
  });

  if (!createRes.ok && createRes.status !== 409) {
    const errText = await createRes.text().catch(() => "");
    throw new Error(`Failed to ensure Supabase bucket "${bucket}": ${createRes.status} ${errText}`);
  }
}

export async function uploadToSupabaseStorage(
  objectPath: string,
  buffer: Buffer,
  contentType: string
): Promise<{ publicUrl: string; path: string }> {
  const { url, secretKey, bucket } = getSupabaseConfig();
  const apiKey = getStorageAuthKey();
  if (!url || !apiKey) {
    throw new Error("Supabase Storage is not configured.");
  }

  const cleanPath = objectPath.replace(/^\/+/, "");
  const uploadUrl = `${url}/storage/v1/object/${encodeURIComponent(bucket)}/${cleanPath
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;

  const bodyBytes = new Uint8Array(buffer);
  const uploadHeaders = authHeaders(apiKey, {
    "Content-Type": contentType || "application/octet-stream",
    "cache-control": "31536000",
    ...(secretKey ? { "x-upsert": "true" } : {}),
  });

  let res = await fetch(uploadUrl, {
    method: "POST",
    headers: uploadHeaders,
    body: bodyBytes,
  });

  if ((res.status === 404 || res.status === 400) && secretKey) {
    const text = await res.text().catch(() => "");
    if (text.toLowerCase().includes("bucket")) {
      await ensureSupabaseBucket();
      res = await fetch(uploadUrl, {
        method: "POST",
        headers: uploadHeaders,
        body: bodyBytes,
      });
    } else {
      throw new Error(`Supabase Storage upload failed (${res.status}): ${text}`);
    }
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Supabase Storage upload failed (${res.status}): ${errText}`);
  }

  const publicUrl = `${url}/storage/v1/object/public/${encodeURIComponent(bucket)}/${cleanPath
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;

  return { publicUrl, path: cleanPath };
}

export function extractSupabaseStoragePath(publicUrl: string): string | null {
  const { url, bucket } = getSupabaseConfig();
  if (!url || !publicUrl) return null;

  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;

  return decodeURIComponent(publicUrl.slice(idx + marker.length));
}

export async function deleteFromSupabaseStorage(publicUrlOrPath: string): Promise<boolean> {
  const { url, secretKey, bucket } = getSupabaseConfig();
  if (!url || !secretKey || !publicUrlOrPath) return false;

  const extracted = publicUrlOrPath.startsWith("http")
    ? extractSupabaseStoragePath(publicUrlOrPath)
    : publicUrlOrPath.replace(/^\/+/, "");

  if (!extracted) return false;

  const deleteUrl = `${url}/storage/v1/object/${encodeURIComponent(bucket)}/${extracted
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;

  const res = await fetch(deleteUrl, {
    method: "DELETE",
    headers: authHeaders(secretKey),
  });

  return res.ok || res.status === 404;
}

export async function checkSupabaseStorageHealth(): Promise<{
  configured: boolean;
  connected: boolean;
  bucket: string;
  mode: "secret" | "publishable";
  error?: string;
}> {
  const { url, secretKey, bucket } = getSupabaseConfig();
  const apiKey = getStorageAuthKey();
  const mode = secretKey ? "secret" : "publishable";

  if (!url || !apiKey) {
    return { configured: false, connected: false, bucket, mode, error: "Supabase URL or key missing" };
  }

  try {
    const res = secretKey
      ? await fetch(`${url}/storage/v1/bucket/${encodeURIComponent(bucket)}`, {
          method: "GET",
          headers: authHeaders(secretKey),
          cache: "no-store",
        })
      : await fetch(`${url}/storage/v1/object/list/${encodeURIComponent(bucket)}`, {
          method: "POST",
          headers: authHeaders(apiKey, { "Content-Type": "application/json" }),
          body: JSON.stringify({ prefix: "", limit: 1 }),
          cache: "no-store",
        });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return { configured: true, connected: false, bucket, mode, error: `HTTP ${res.status}: ${text}` };
    }

    return { configured: true, connected: true, bucket, mode };
  } catch (err: any) {
    return {
      configured: true,
      connected: false,
      bucket,
      mode,
      error: err?.message || String(err),
    };
  }
}

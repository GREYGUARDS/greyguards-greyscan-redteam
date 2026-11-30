import { supabase } from "@/integrations/supabase/client";

type PrivateBucket = "exercise-videos" | "exercise-photos";
const cache = new Map<string, Promise<string>>();

/**
 * Loads a private exercise file with the signed-in user's own session and returns a
 * page-local address for it. No shareable link is created, so access stops as soon
 * as the user's rights are removed.
 */
export function loadPrivateMedia(bucket: PrivateBucket, path: string): Promise<string> {
  const key = `${bucket}/${path}`;
  let pending = cache.get(key);
  if (!pending) {
    pending = supabase.storage.from(bucket).download(path).then(({ data, error }) => {
      if (error || !data) {
        cache.delete(key);
        throw error ?? new Error("Media could not be loaded.");
      }
      return URL.createObjectURL(data);
    });
    cache.set(key, pending);
  }
  return pending;
}

/** Adds a playable videoUrl to a hosted video job that carries a storage path. */
export async function withVideoUrl<T extends { storagePath?: string | null; videoUrl?: string | null }>(job: T | null | undefined): Promise<T | null | undefined> {
  if (!job) return job;
  job.videoUrl = job.storagePath ? await loadPrivateMedia("exercise-videos", job.storagePath).catch(() => null) : null;
  return job;
}

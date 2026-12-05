/** Reject failed/HTML fetches rather than downloading an error page as audio. */
export function radioDownloadType(type: string, url: string): { type: string; extension: string } {
  const mime = type.split(';')[0].trim().toLowerCase();
  const extension = new URL(url, 'https://local.invalid').pathname.split('.').pop()?.toLowerCase();
  const types: Record<string, string> = { mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', aac: 'audio/aac', webm: 'audio/webm' };
  if (mime.startsWith('audio/')) {
    return { type: mime, extension: Object.keys(types).find(key => types[key] === mime) ?? (mime === 'audio/x-wav' ? 'wav' : extension ?? 'mp3') };
  }
  if (mime === 'application/octet-stream' && extension && types[extension]) return { type: types[extension], extension };
  throw new Error('Recording unavailable');
}
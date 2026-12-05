import { useEffect, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { radioDownloadType } from '@/lib/radioDownload';

export default function RadioDownload({ url, title }: { url: string; title: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setFile(null); setError(false);
    async function prepare() {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error('Recording unavailable');
      const blob = await response.blob();
      if (!blob.size) throw new Error('Empty recording');
      const format = radioDownloadType(blob.type, url);
      const name = title.replace(/[^a-z0-9-]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'radio-phone-in';
      if (!controller.signal.aborted) setFile(new File([blob], `${name}.${format.extension}`, { type: format.type }));
    }
    void prepare().catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [url, title, attempt]);

  async function download() {
    if (!file) return;
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], title: file.name }); return; }
      catch (failure) { if (failure instanceof DOMException && failure.name === 'AbortError') return; }
    }
    const address = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = address; anchor.download = file.name;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(address), 30_000);
  }
  return <div className="space-y-1">
    <Button size="sm" variant="outline" disabled={!file && !error} onClick={() => error ? setAttempt(value => value + 1) : void download()}>
      {!file && !error ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Download className="mr-1 h-3 w-3" />}
      {error ? 'Retry radio download' : file ? 'Download radio' : 'Preparing radio download…'}
    </Button>
    {error && <p role="alert" className="text-xs text-destructive">Recording could not be prepared. Please retry.</p>}
  </div>;
}
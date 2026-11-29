import type { CharacterIntro } from '@/lib/characterIntros';
import InjectVideoPlayer from './InjectVideoPlayer';
import SandboxVideoDownload from './SandboxVideoDownload';

export default function CharacterIntroPreview({ intro }: { intro: CharacterIntro }) {
  return <section className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h4 className="text-sm font-semibold">{intro.title ?? 'Introduction'} · {intro.name}</h4>
      <span className="text-xs text-muted-foreground">Fictional · AI generated</span>
    </div>
    <div className="mx-auto w-full max-w-[375px]">
      <InjectVideoPlayer src={intro.url} label={`${intro.name} ${intro.title ?? 'introduction'}`} frameClassName="mx-auto h-[440px] w-full sm:h-[480px]" />
    </div>
    <p className="text-sm leading-relaxed">{intro.summary}</p>
    <SandboxVideoDownload url={intro.url} filename={`${intro.characterId}-${intro.variant ?? 'introduction'}.mp4`} />
  </section>;
}
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { Platform, VideoMaterial } from "@/types/publishing";

interface VideoMediaProps {
  material: VideoMaterial;
  platform: Platform;
  title: string;
  pendingLabel: string;
}

/** The best material available: moving preview, still poster, or a quiet notice. */
export function VideoMedia({
  material: { cover, video },
  platform,
  title,
  pendingLabel,
}: VideoMediaProps) {
  if (cover && video) {
    return <LoopVideo src={video} poster={cover} label={title} />;
  }
  if (cover) {
    return (
      <Image
        src={cover}
        alt=""
        fill
        sizes="(min-width: 64rem) 16vw, 60vw"
        className="object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
      />
    );
  }
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-subtle">
      <Icon name={platform} className="size-8" />
      <span className="font-display text-xs">{pendingLabel}</span>
    </span>
  );
}

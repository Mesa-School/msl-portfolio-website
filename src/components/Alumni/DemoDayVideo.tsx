'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Play } from 'lucide-react';

/** Cover image that turns into the YouTube player on click, so the page doesn't load YouTube up front. */
export const DemoDayVideo = ({ videoId, cover, title }: { videoId: string; cover: string; title: string }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 grid place-items-center"
        >
          <Image src={cover} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-400 text-[#04140d] shadow-[0_0_40px_rgba(52,211,153,0.55)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
          </span>
        </button>
      )}
    </div>
  );
};

'use client';

import { useEffect, useRef, useState } from 'react';
import { Headphones, Volume2, VolumeX, Play } from 'lucide-react';
import { Howl } from 'howler';
import { useMusicStore } from '@/store/music-store';

export default function StudioMusic() {
  const playlistId = 'PLUtoEI1_5Qn8';
  const soundRef = useRef<Howl | null>(null);
  const { isPlaying, toggle } = useMusicStore();
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    soundRef.current = new Howl({
      src: ['/audio/rain-drive.mp3'],
      loop: true,
      volume: 0.25,
      html5: true,
      onloaderror: () => {},
    });

    return () => {
      soundRef.current?.unload();
    };
  }, []);

  useEffect(() => {
    if (!soundRef.current) return;
    if (isPlaying) {
      soundRef.current.play();
    } else {
      soundRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <section id="studio-sound" className="py-12 md:py-16 px-4 sm:px-8 md:px-12 max-w-[1440px] mx-auto border-t border-white/[0.08]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.25em] text-blue-400 uppercase">
            <span>05 // STUDIO SOUNDSCAPE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            WHAT KEEPS ME
            <br />
            <span className="text-zinc-500">CODING AT 2AM.</span>
          </h2>

          <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
            Late-night Bandung frequency. A curated rotation of alternative rock, emo, and pop punk anthems accompanying technical deep work.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={toggle}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
            >
              {isPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>AMBIENT ENGINE: ACTIVE</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-zinc-500" />
                  <span>START AMBIENT SOUND (25%)</span>
                </>
              )}
            </button>

            <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
              <Headphones className="w-3.5 h-3.5 text-zinc-600" />
              OPTIONAL MUSIC PLAYER
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="p-4 sm:p-6 rounded-2xl border border-white/[0.1] bg-[#0c0c10] shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4 pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white font-semibold">ALTERNATIVE ROCK & POP PUNK</span>
              </div>
              <span className="text-[10px] text-zinc-500 tracking-wider">YOUTUBE MUSIC PLAYLIST</span>
            </div>

            {!showEmbed ? (
              <div className="flex flex-col items-center justify-center rounded-xl bg-black/40 border border-white/10 min-h-[280px] sm:min-h-[360px] text-center px-6 py-10">
                <p className="text-sm text-zinc-300 mb-2 font-medium">Pemutar musik dimuat setelah Anda memilih.</p>
                <p className="text-xs text-zinc-500 mb-6 max-w-md">Menekan tombol di bawah akan memuat pemutar YouTube (tidak dimuat saat halaman dibuka pertama kali).</p>
                <button
                  type="button"
                  onClick={() => setShowEmbed(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E50914] text-white text-sm font-semibold hover:bg-[#b8070f] transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Tampilkan pemutar
                </button>
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden bg-black/40">
                <iframe
                  title="Alternative Rock & Pop Punk - YouTube Music Playlist"
                  data-testid="embed-iframe"
                  style={{ borderRadius: '12px' }}
                  src={`https://www.youtube.com/embed/videoseries?list=${playlistId}`}
                  width="100%"
                  height="440"
                  frameBorder={0}
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

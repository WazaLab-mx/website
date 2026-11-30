"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { VideoProject } from "./types";

interface ProjectHeroSlideProps {
  project: VideoProject;
  isActive: boolean;
  direction: "next" | "prev" | null;
  onProgress: (percent: number) => void;
  onEnded: () => void;
}

export function ProjectHeroSlide({
  project,
  isActive,
  direction,
  onProgress,
  onEnded,
}: ProjectHeroSlideProps) {
  const t = useTranslations("projects.ui");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActive) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isActive]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !isActive || !video.duration) return;
    onProgress((video.currentTime / video.duration) * 100);
  };

  return (
    <div
      className={`absolute inset-0 transition-all duration-1000 ease-out ${
        isActive
          ? "opacity-100 z-10"
          : direction === "next"
          ? "opacity-0 z-0 translate-x-8"
          : "opacity-0 z-0 -translate-x-8"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/5" />

      <div className="relative z-20 h-full flex items-center">
        <div className="container px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
            <div
              className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-200 ${
                isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/10 text-white/80 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[0.95]">
                {project.title}
              </h2>

              <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-lg">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-black hover:bg-zinc-200 font-semibold px-6 group"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    {t("explore")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </div>

            <div
              className={`lg:col-span-3 relative transition-all duration-1000 delay-300 ${
                isActive ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-8 scale-95"
              }`}
            >
              <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-zinc-800 bg-zinc-950">
                <video
                  ref={videoRef}
                  src={project.video}
                  poster={project.poster}
                  muted
                  playsInline
                  controls
                  preload={isActive ? "auto" : "metadata"}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={onEnded}
                  className="w-full aspect-video object-cover"
                />
              </div>
              <div className="absolute -z-10 -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-3xl opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { GlareHover } from '@/components/ui/GlareHover';
import { ExternalLinkIcon } from '@/components/icons';
import type { ProjectShowcaseItem } from '@/data/agencyShowcase';

interface ProjectCardProps {
  project: ProjectShowcaseItem;
}

/**
 * Minimal architectural project card with a live scaled preview window
 * falling back cleanly to the monochrome domain frame if offline or blocked.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full focus:outline-none"
    >
      <GlareHover
        color="#FFFFFF"
        opacity={0.07}
        className="h-full rounded-2xl border border-white/10 bg-[#060606] hover:border-white/35 transition-colors flex flex-col justify-between"
      >
        {/* Live 16:10 Website Preview */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a] border-b border-white/[0.08]">
          {/* Fallback Monochrome Surface */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-4 text-center">
            <span className="text-[11px] font-medium text-zinc-500 tabular-nums">
              {project.index}
            </span>
            <span className="text-xs text-zinc-400 truncate max-w-full">
              {project.domain}
            </span>
          </div>

          {/* Live Scaled Site Viewport */}
          <div className="absolute inset-0 overflow-hidden opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-[1.02]">
            <iframe
              src={project.liveUrl}
              title={project.name}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              sandbox="allow-scripts allow-same-origin"
              className="w-[400%] h-[400%] origin-top-left scale-[0.25] border-0 pointer-events-none bg-black"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-transparent opacity-80" />
        </div>

        {/* Clean Card Footer */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] text-zinc-500 tabular-nums shrink-0">
                {project.index}
              </span>
              <h3 className="text-base font-semibold text-white truncate group-hover:text-zinc-200 transition-colors">
                {project.name}
              </h3>
            </div>
            <p className="text-xs text-zinc-400 mt-1 truncate">
              {project.domain}
            </p>
          </div>

          <div className="w-8 h-8 rounded-full border border-white/15 bg-black group-hover:bg-white group-hover:text-black group-hover:border-white text-white flex items-center justify-center transition-colors shrink-0">
            <ExternalLinkIcon
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>
      </GlareHover>
    </a>
  );
}


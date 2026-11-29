import React from 'react';
import { Code2, Eye, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { GitFrameLoader } from '../ui/GitFrameLoader';
import type { GitHubFetchStatus } from '../../types/github';

interface PreviewToolbarProps {
  zoom: number;
  viewMode: 'preview' | 'config';
  githubStatus: GitHubFetchStatus;
  onViewModeChange: (mode: 'preview' | 'config') => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

export const PreviewToolbar: React.FC<PreviewToolbarProps> = ({
  zoom,
  viewMode,
  githubStatus,
  onViewModeChange,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#151821] border border-white/10 rounded-2xl">
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center p-1 rounded-full bg-[#0E1015] border border-white/10"
          role="tablist"
          aria-label="Canvas View Mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'preview'}
            onClick={() => onViewModeChange('preview')}
            className={`inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full text-xs font-semibold transition-colors focus-ring cursor-pointer ${
              viewMode === 'preview'
                ? 'bg-[#0044FF] text-white'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Frame</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'config'}
            onClick={() => onViewModeChange('config')}
            className={`inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full text-xs font-semibold transition-colors focus-ring cursor-pointer ${
              viewMode === 'config'
                ? 'bg-[#0044FF] text-white'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>config.json</span>
          </button>
        </div>

        {githubStatus === 'loading' ? (
          <GitFrameLoader variant="compact" label="Syncing GitHub..." className="text-[#38BDF8]" />
        ) : (
          <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-white/75">
            <span
              className={`w-2 h-2 rounded-full ${
                githubStatus === 'success'
                  ? 'bg-[#10B981]'
                  : githubStatus === 'error'
                  ? 'bg-rose-400'
                  : 'bg-[#38BDF8]'
              }`}
              aria-hidden="true"
            />
            <span>
              {githubStatus === 'success'
                ? 'GitHub Telemetry Synced'
                : githubStatus === 'error'
                ? 'Sync Error'
                : 'Studio Preview'}
            </span>
          </div>
        )}
      </div>

      {viewMode === 'preview' && (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onZoomOut}
            aria-label="Zoom Out"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-ring cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="font-mono text-xs text-white px-2 min-w-[48px] text-center select-none tabular-nums">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={onZoomIn}
            aria-label="Zoom In"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-ring cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <div className="w-px h-4 bg-white/15 mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={onResetZoom}
            aria-label="Reset Zoom"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-ring cursor-pointer"
            title="Reset Zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

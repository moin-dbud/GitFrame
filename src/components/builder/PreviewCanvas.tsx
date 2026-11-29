import React, { useMemo, useState } from 'react';
import { PreviewToolbar } from './PreviewToolbar';
import { ProfilePreview } from './ProfilePreview';
import type { GitFrameProfile } from '../../types/builder';

interface PreviewCanvasProps {
  profile: GitFrameProfile;
}

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ profile }) => {
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'preview' | 'config'>('preview');

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 1.3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.7));
  const handleResetZoom = () => setZoom(1);

  const liveConfigJson = useMemo(() => {
    const cleanHandle = (v: string) => v.trim().replace(/^@+/, '');
    const websiteTrimmed = profile.websiteUrl.trim();
    const websiteFormatted = websiteTrimmed
      ? /^https?:\/\//i.test(websiteTrimmed)
        ? websiteTrimmed
        : `https://${websiteTrimmed}`
      : 'https://yourwebsite.com';

    let websiteLabel = 'yourwebsite.com';
    try {
      websiteLabel = new URL(websiteFormatted).hostname.replace(/^www\./i, '').toLowerCase();
    } catch {
      // Keep fallback label while typing
    }

    return JSON.stringify(
      {
        github_login: cleanHandle(profile.githubUsername) || 'github-username',
        display_name: profile.fullName.trim() || 'Your Name',
        tagline: 'tagline',
        tags: ['Developer', 'Problem Solver', 'Lifelong Learner'],
        photo_url: profile.imageUrl.trim() || 'https://example.com/avatar.jpg',
        photo_path: 'assets/photo.webp',
        links: {
          twitter: {
            handle: cleanHandle(profile.twitterUsername) || 'x-username',
            url: `https://x.com/${cleanHandle(profile.twitterUsername) || 'x-username'}`,
          },
          linkedin: {
            handle: cleanHandle(profile.linkedinUsername).replace(/^in\//i, '') || 'linkedin-username',
            url: `https://linkedin.com/in/${cleanHandle(profile.linkedinUsername).replace(/^in\//i, '') || 'linkedin-username'}`,
          },
          website: {
            label: websiteLabel,
            url: websiteFormatted,
          },
        },
        output_svg_path: 'bento.svg',
        readme_path: 'README.md',
      },
      null,
      2
    );
  }, [profile]);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#0E1015] relative rounded-2xl">
      <div className="studio-dot-grid absolute inset-0 opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="p-3 sm:p-4 pb-2 relative z-20">
        <PreviewToolbar
          zoom={zoom}
          viewMode={viewMode}
          githubStatus={profile.githubFetchStatus}
          onViewModeChange={setViewMode}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetZoom={handleResetZoom}
        />
      </div>

      <div className="flex-1 overflow-auto p-3 sm:p-6 flex items-start justify-center relative z-10 thin-scrollbar">
        {viewMode === 'preview' ? (
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top center',
              transition: 'transform 0.15s ease-out',
            }}
            className="w-full max-w-[840px] pb-6"
          >
            <ProfilePreview profile={profile} />
          </div>
        ) : (
          <div className="w-full max-w-[820px] rounded-2xl border border-white/10 bg-[#151821] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 font-mono text-xs">
              <span className="text-[#38BDF8]">config.json // LIVE SERIALIZATION</span>
              <span className="text-white/60">UTF-8</span>
            </div>
            <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-[#E2E8F0] overflow-x-auto thin-scrollbar">
              <code>{liveConfigJson}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

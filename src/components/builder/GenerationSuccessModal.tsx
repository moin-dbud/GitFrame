import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Check, Download, Sparkles, FolderArchive } from 'lucide-react';
import { CelebrationAnimation } from './CelebrationAnimation';
import { GitFrameLoader } from '../ui/GitFrameLoader';
import { generateGitFrameZip, getMissingProfileFields } from '../../utils/generateGitFrameZip';
import type { GitFrameProfile } from '../../types/builder';

interface GenerationSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: GitFrameProfile;
}

export const GenerationSuccessModal: React.FC<GenerationSuccessModalProps> = ({
  isOpen,
  onClose,
  profile,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (prevFocusRef.current) {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if (e.key === 'Tab' && isOpen && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownload = async () => {
    const missingFields = getMissingProfileFields(profile);
    if (missingFields.length > 0) {
      setDownloadError(`Please complete the required information: ${missingFields.join(', ')}`);
      return;
    }

    setIsDownloading(true);
    setDownloadError(null);
    try {
      await generateGitFrameZip(profile);
      setDownloadSuccess(true);
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3500);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate ZIP archive.';
      setDownloadError(message);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E1015]/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <CelebrationAnimation />

          <motion.div
            ref={modalRef}
            initial={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 0.96,
              y: shouldReduceMotion ? 0 : 12,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 0.96,
              y: shouldReduceMotion ? 0 : 12,
            }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[540px] bg-white border border-[#0E1015]/15 rounded-3xl p-6 sm:p-8 shadow-[0_32px_90px_rgba(14,16,21,0.3)] z-[105] overflow-hidden"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close Modal"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#F4F3EE] border border-[#0E1015]/10 flex items-center justify-center text-[#474C59] hover:text-[#0E1015] hover:bg-[#EAE8E0] transition-colors focus-ring cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#0044FF] text-white flex items-center justify-center mb-5 shadow-[0_12px_28px_rgba(0,68,255,0.28)]">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>

            <h2
              id="success-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0E1015] tracking-tight leading-snug mb-5 pr-10"
            >
              Your GitFrame bundle is ready
            </h2>

            <div className="flex flex-col gap-3 mb-7 bg-[#F4F3EE] border border-[#0E1015]/10 rounded-2xl p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#059669]/15 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-[#0E1015] leading-relaxed">
                  <code className="font-mono text-xs font-semibold text-[#0044FF]">config.json</code> has been compiled from your profile settings.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#059669]/15 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-[#0E1015] leading-relaxed">
                  Includes Python scripts (<code className="font-mono text-xs text-[#474C59]">fetch_stats.py</code>, <code className="font-mono text-xs text-[#474C59]">render_svg.py</code>) and GitHub Actions workflow.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#059669]/15 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-[#0E1015] leading-relaxed">
                  Extract the ZIP into your <code className="font-mono text-xs text-[#474C59]">&lt;username&gt;/&lt;username&gt;</code> repo and enable workflow write permissions.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                aria-busy={isDownloading}
                className="w-full min-h-[52px] py-3.5 px-6 rounded-full bg-[#0044FF] text-white font-bold text-sm sm:text-base shadow-[0_14px_34px_rgba(0,68,255,0.3)] hover:bg-[#0036CC] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 focus-ring disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
              >
                {isDownloading ? (
                  <GitFrameLoader variant="compact" label="Packaging ZIP..." className="text-white" />
                ) : downloadSuccess ? (
                  <>
                    <Check className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                    <span>Downloaded gitframe-profile.zip ✓</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                    <span>Download gitframe-profile.zip</span>
                  </>
                )}
              </button>

              {downloadError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#E11D48]/30 bg-[#E11D48]/10 px-3.5 py-2.5 text-xs text-[#E11D48] font-medium"
                >
                  {downloadError}
                </div>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#474C59] text-center pt-1">
                <FolderArchive className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Client-side JSZip archive • Zero data sent to external servers</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

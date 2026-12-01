import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, Download, RotateCcw } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PreviewCanvas } from '../components/builder/PreviewCanvas';
import { GenerationSuccessModal } from '../components/builder/GenerationSuccessModal';
import { GitFrameLoader } from '../components/ui/GitFrameLoader';
import { fetchGitHubMetrics } from '../services/github/githubService';
import { getMissingProfileFields } from '../utils/generateGitFrameZip';
import type { BuilderStepId, StepConfig, GitFrameProfile } from '../types/builder';

interface BuilderPageProps {
  onNavigateHome: () => void;
  onNavigate?: (route: 'home' | 'builder' | 'docs') => void;
}

const fields: StepConfig[] = [
  {
    id: 'fullName',
    stepNumber: 1,
    question: "What's your full name?",
    subtitle: 'Displayed as the primary headline on your greeting tile.',
    placeholder: 'e.g. Moin Sheikh',
  },
  {
    id: 'githubUsername',
    stepNumber: 2,
    question: "What's your GitHub username?",
    subtitle: 'Fetches public stars, repos, PRs, commits, and contribution heatmap.',
    placeholder: 'e.g. moin-dbud',
    inputPrefix: '@',
    helpText: 'Fetched directly from public GitHub endpoints. No token required.',
  },
  {
    id: 'twitterUsername',
    stepNumber: 3,
    question: "What's your X username?",
    subtitle: 'Handle shown on your X social tile.',
    placeholder: 'e.g. Moin_Sheikh09',
    inputPrefix: '@',
  },
  {
    id: 'linkedinUsername',
    stepNumber: 4,
    question: "What's your LinkedIn username?",
    subtitle: 'Personal LinkedIn slug.',
    placeholder: 'e.g. moin-sheikh',
    inputPrefix: 'in/',
  },
  {
    id: 'websiteUrl',
    stepNumber: 5,
    question: "What's your website?",
    subtitle: 'Personal portfolio, blog, or project URL.',
    placeholder: 'https://moinsheikh.in',
    inputType: 'url',
  },
  {
    id: 'imageUrl',
    stepNumber: 6,
    question: 'Profile image URL',
    subtitle: 'Direct public image URL (JPEG/PNG/WebP) for your portrait tile.',
    placeholder: 'https://example.com/avatar.jpg',
    inputType: 'url',
    helpText: 'Actions embeds this as base64 at build time, with assets/photo.webp fallback.',
  },
];

const INITIAL_PROFILE: GitFrameProfile = {
  fullName: '',
  githubUsername: '',
  twitterUsername: '',
  linkedinUsername: '',
  websiteUrl: '',
  imageUrl: '',
  githubMetrics: null,
  githubFetchStatus: 'idle',
  githubFetchError: null,
};

export const Builder: React.FC<BuilderPageProps> = ({ onNavigate }) => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<BuilderStepId, string>>>({});
  const [profile, setProfile] = useState<GitFrameProfile>(INITIAL_PROFILE);
  const githubLookupTimerRef = useRef<number | null>(null);
  const githubRequestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      if (githubLookupTimerRef.current !== null) {
        window.clearTimeout(githubLookupTimerRef.current);
      }
      githubRequestRef.current?.abort();
    };
  }, []);

  const completedFields = useMemo(
    () =>
      fields.reduce<Record<string, boolean>>((acc, field) => {
        const value = profile[field.id as keyof GitFrameProfile];
        acc[field.id] = typeof value === 'string' ? value.trim().length > 0 : Boolean(value);
        return acc;
      }, {}),
    [profile]
  );

  const completedCount = Object.values(completedFields).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / fields.length) * 100);

  const validateField = (fieldId: BuilderStepId, value: string) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setFieldErrors((prev) => ({ ...prev, [fieldId]: undefined }));
      return true;
    }

    if (fieldId === 'websiteUrl') {
      try {
        const url = new URL(
          trimmed.startsWith('http://') || trimmed.startsWith('https://')
            ? trimmed
            : `https://${trimmed}`
        );
        if (!url.protocol.startsWith('http')) {
          throw new Error('Invalid protocol');
        }
      } catch {
        setFieldErrors((prev) => ({ ...prev, [fieldId]: 'Please enter a valid website URL.' }));
        return false;
      }
    }

    if (fieldId === 'imageUrl') {
      try {
        const url = new URL(trimmed);
        if (!url.protocol.startsWith('http')) {
          throw new Error('Invalid protocol');
        }
      } catch {
        setFieldErrors((prev) => ({ ...prev, [fieldId]: 'Please enter a valid image URL.' }));
        return false;
      }
    }

    setFieldErrors((prev) => ({ ...prev, [fieldId]: undefined }));
    return true;
  };

  const handleFieldChange = async (fieldId: BuilderStepId, rawValue: string) => {
    const value = fieldId === 'githubUsername' ? rawValue.trim().replace(/^@+/, '') : rawValue;

    if (fieldId !== 'githubUsername') {
      setProfile((prev) => ({ ...prev, [fieldId]: value }));
      validateField(fieldId, value);
      return;
    }

    if (!value) {
      if (githubLookupTimerRef.current !== null) {
        window.clearTimeout(githubLookupTimerRef.current);
        githubLookupTimerRef.current = null;
      }
      githubRequestRef.current?.abort();
      githubRequestRef.current = null;
      setProfile((prev) => ({
        ...prev,
        githubUsername: '',
        githubMetrics: null,
        githubFetchStatus: 'idle',
        githubFetchError: null,
      }));
      setFieldErrors((prev) => ({ ...prev, githubUsername: undefined }));
      return;
    }

    setProfile((prev) => ({
      ...prev,
      githubUsername: value,
      githubFetchStatus: 'idle',
      githubFetchError: null,
    }));

    if (githubLookupTimerRef.current !== null) {
      window.clearTimeout(githubLookupTimerRef.current);
    }

    githubLookupTimerRef.current = window.setTimeout(() => {
      githubLookupTimerRef.current = null;
      void fetchGithubMetrics(value);
    }, 500);
  };

  const fetchGithubMetrics = async (value: string) => {
    githubRequestRef.current?.abort();
    const controller = new AbortController();
    githubRequestRef.current = controller;

    setProfile((prev) => ({
      ...prev,
      githubUsername: value,
      githubFetchStatus: 'loading',
      githubFetchError: null,
    }));

    try {
      const metrics = await fetchGitHubMetrics(value, controller.signal);
      if (controller.signal.aborted) return;
      setProfile((prev) => ({
        ...prev,
        githubMetrics: metrics,
        githubFetchStatus: 'success',
        githubFetchError: null,
      }));
      setFieldErrors((prev) => ({ ...prev, githubUsername: undefined }));
    } catch (error: unknown) {
      if (controller.signal.aborted) return;
      const message =
        error instanceof Error ? error.message : 'Could not fetch GitHub profile data.';
      setProfile((prev) => ({
        ...prev,
        githubFetchStatus: 'error',
        githubFetchError: message,
      }));
      setFieldErrors((prev) => ({ ...prev, githubUsername: message }));
    } finally {
      if (githubRequestRef.current === controller) {
        githubRequestRef.current = null;
      }
    }
  };

  const handleReset = () => {
    setProfile(INITIAL_PROFILE);
    setFieldErrors({});
  };

  const handleGenerate = () => {
    const missingFields = getMissingProfileFields(profile);
    if (missingFields.length > 0) {
      const fieldLabelToId: Partial<Record<string, BuilderStepId>> = {
        'Full name': 'fullName',
        'GitHub username': 'githubUsername',
        'X username': 'twitterUsername',
        'LinkedIn username': 'linkedinUsername',
        Website: 'websiteUrl',
        'Profile image URL': 'imageUrl',
      };

      const nextErrors: Partial<Record<BuilderStepId, string>> = {};
      for (const fieldLabel of missingFields) {
        const fieldId = fieldLabelToId[fieldLabel];
        if (fieldId) {
          nextErrors[fieldId] = `${fieldLabel} is required.`;
        }
      }

      setFieldErrors((prev) => ({ ...prev, ...nextErrors }));
      return;
    }

    setIsSuccessModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EE] text-[#0E1015] relative overflow-x-hidden">
      <Navbar currentRoute="builder" onNavigate={onNavigate} />

      <main id="main-content" className="flex-1 relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
        <div className="swiss-grid-lines absolute inset-y-0 inset-x-4 sm:inset-x-8 pointer-events-none" aria-hidden="true" />

        {/* Studio Header — 4-col Swiss Editorial Pattern */}
        <header className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-8 items-end pb-8 border-b border-[#0E1015]/12">
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0044FF] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" aria-hidden="true" />
              <span>GitFrame Studio // Builder</span>
            </div>
            <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.4rem,6vw,5.25rem)] text-[#0E1015]">
              Configure your{' '}
              <span className="text-[#0044FF]">GitFrame.</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#474C59] max-w-2xl">
              Enter your profile details to preview live GitHub telemetry and export your self-hosted bundle.
            </p>
          </div>

          <div className="lg:col-span-1 flex flex-col justify-end gap-3 lg:pl-6 lg:border-l lg:border-[#0E1015]/10">
            <div className="flex items-center justify-between gap-3">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1015] tabular-nums">
                {completedCount}/{fields.length}
              </div>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border border-[#0E1015]/15 bg-white text-xs font-mono font-semibold text-[#474C59] hover:text-[#0E1015] hover:border-[#0E1015]/35 transition-colors focus-ring cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#474C59]">
              Fields Completed ({progressPercent}%)
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#EAE8E0] overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-[#0044FF] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </header>

        {/* Configuration Workbench */}
        <section
          aria-label="Profile Configuration Fields"
          className="rounded-3xl border border-[#0E1015]/12 bg-white p-5 sm:p-8 shadow-[0_20px_50px_rgba(14,16,21,0.06)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {fields.map((field) => {
              const isComplete = Boolean(completedFields[field.id]);
              const error = fieldErrors[field.id as BuilderStepId];
              const isGitHubField = field.id === 'githubUsername';
              const inputId = `builder-input-${field.id}`;
              const errorId = `builder-error-${field.id}`;

              return (
                <div key={field.id} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={inputId}
                      className="text-sm font-bold text-[#0E1015] flex items-center gap-2"
                    >
                      <span className="font-mono text-[11px] text-[#0044FF]">
                        0{field.stepNumber}
                      </span>
                      <span>{field.question}</span>
                    </label>

                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold ${
                        isComplete
                          ? 'border-[#059669]/40 bg-[#059669]/15 text-[#059669]'
                          : 'border-[#0E1015]/15 bg-[#F4F3EE] text-[#545966]'
                      }`}
                      aria-hidden="true"
                    >
                      {isComplete ? '✓' : '·'}
                    </span>
                  </div>

                  <p className="text-xs text-[#474C59]">{field.subtitle}</p>

                  <div className="relative mt-1">
                    {field.inputPrefix && (
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#474C59]">
                        {field.inputPrefix}
                      </span>
                    )}

                    <input
                      id={inputId}
                      type={field.inputType === 'url' ? 'url' : 'text'}
                      value={profile[field.id as keyof GitFrameProfile] as string}
                      onChange={(e) => {
                        void handleFieldChange(field.id, e.target.value);
                      }}
                      placeholder={field.placeholder}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? errorId : undefined}
                      className={`w-full min-h-[44px] rounded-xl border bg-[#F4F3EE] px-3.5 py-2.5 text-sm text-[#0E1015] placeholder:text-[#545966] transition-colors focus-ring ${
                        field.inputPrefix ? 'pl-9' : ''
                      } ${
                        error
                          ? 'border-[#E11D48] bg-rose-50/50'
                          : 'border-[#0E1015]/15 hover:border-[#0E1015]/30 focus:bg-white focus:border-[#0044FF]'
                      }`}
                    />
                  </div>

                  {error && (
                    <div
                      id={errorId}
                      role="alert"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#E11D48] mt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  {isGitHubField && (
                    <div className="mt-1">
                      {profile.githubFetchStatus === 'loading' && (
                        <div className="rounded-xl border border-[#0044FF]/25 bg-[#0044FF]/[0.06] px-3 py-2 text-[#0044FF]">
                          <GitFrameLoader variant="compact" label="Fetching GitHub telemetry..." />
                        </div>
                      )}

                      {profile.githubFetchStatus === 'success' && (
                        <div className="flex items-center gap-2 rounded-xl border border-[#059669]/30 bg-[#059669]/10 px-3 py-2 text-[11px] font-mono text-[#059669] font-semibold">
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            Loaded {profile.githubMetrics?.publicRepos ?? 0} repos •{' '}
                            {profile.githubMetrics?.totalStars ?? 0} stars
                          </span>
                        </div>
                      )}
                      {profile.githubFetchStatus === 'error' && profile.githubUsername && (
                        <button
                          type="button"
                          onClick={() => void fetchGithubMetrics(profile.githubUsername)}
                          className="mt-2 min-h-[38px] px-3.5 rounded-full border border-[#E11D48]/30 bg-[#E11D48]/[0.06] text-xs font-semibold text-[#E11D48] hover:bg-[#E11D48]/10 transition-colors focus-ring cursor-pointer"
                        >
                          Retry GitHub lookup
                        </button>
                      )}
                    </div>
                  )}

                  {field.helpText && !error && profile.githubFetchStatus !== 'loading' && (
                    <p className="text-[11px] text-[#474C59]">{field.helpText}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Obsidian Studio Preview */}
        <section
          aria-label="Live Profile Preview"
          className="rounded-3xl border border-[#0E1015]/15 bg-[#0E1015] p-3 sm:p-5 shadow-[0_28px_80px_rgba(14,16,21,0.18)]"
        >
          <PreviewCanvas profile={profile} />
        </section>

        {/* Primary Export Action */}
        <div className="flex flex-col items-center gap-3 pt-2 pb-6">
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-9 py-4 rounded-full bg-[#0044FF] text-white font-bold text-sm sm:text-base shadow-[0_14px_36px_rgba(0,68,255,0.3)] hover:bg-[#0036CC] hover:-translate-y-0.5 transition-all focus-ring cursor-pointer"
          >
            <Download className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>Generate GitFrame</span>
          </button>
          <p className="font-mono text-[11px] text-[#474C59]">
            EXPORTS GITFRAME-PROFILE.ZIP WITH PYTHON + ACTIONS WORKFLOW
          </p>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />

      <GenerationSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        profile={profile}
      />
    </div>
  );
};

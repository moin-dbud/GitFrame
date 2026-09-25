import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, Loader2, Sparkles } from 'lucide-react';
import { PreviewCanvas } from '../components/builder/PreviewCanvas';
import { GenerationSuccessModal } from '../components/builder/GenerationSuccessModal';
import { fetchGitHubMetrics } from '../services/github/githubService';
import { getMissingProfileFields } from '../utils/generateGitFrameZip';
import type { BuilderStepId, StepConfig, GitFrameProfile } from '../types/builder';
import { Footer } from '../components/Footer';

interface BuilderPageProps {
  onNavigateHome: () => void;
}

const fields: StepConfig[] = [
  {
    id: 'fullName',
    stepNumber: 1,
    question: "What's your full name?",
    subtitle: 'This will be displayed as the main headline on your greeting card.',
    placeholder: 'Enter your full name (e.g. Moin Sheikh)',
  },
  {
    id: 'githubUsername',
    stepNumber: 2,
    question: "What's your GitHub username?",
    subtitle: "We'll automatically fetch your stars, repositories, commits, and contribution heatmap.",
    placeholder: 'Enter your GitHub handle (e.g. moin-dbud)',
    inputPrefix: '@',
    helpText: 'Metrics are safely retrieved using official public endpoints. No token required.',
  },
  {
    id: 'twitterUsername',
    stepNumber: 3,
    question: "What's your X username?",
    subtitle: 'Enter your handle/username on X (formerly Twitter).',
    placeholder: 'e.g. Moin_Sheikh09',
    inputPrefix: '@',
  },
  {
    id: 'linkedinUsername',
    stepNumber: 4,
    question: "What's your LinkedIn username?",
    subtitle: 'Enter your personal LinkedIn handle or slug.',
    placeholder: 'e.g. moin-sheikh',
    inputPrefix: 'in/',
  },
  {
    id: 'websiteUrl',
    stepNumber: 5,
    question: "What's your website?",
    subtitle: 'Enter your personal portfolio, blog, or project website URL.',
    placeholder: 'https://moinsheikh.in',
    inputType: 'url',
  },
  {
    id: 'imageUrl',
    stepNumber: 6,
    question: 'Profile image URL',
    subtitle: 'Provide a direct public image URL (JPEG/PNG/WebP) for your portrait photo card.',
    placeholder: 'https://example.com/avatar.jpg',
    inputType: 'url',
    helpText: 'Leave empty or paste an image link. Preview animates smoothly when loaded.',
  },
];

export const Builder: React.FC<BuilderPageProps> = (_props) => {
  const shouldReduceMotion = useReducedMotion();
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<BuilderStepId, string>>>({});

  const [profile, setProfile] = useState<GitFrameProfile>({
    fullName: '',
    githubUsername: '',
    twitterUsername: '',
    linkedinUsername: '',
    websiteUrl: '',
    imageUrl: '',
    githubMetrics: null,
    githubFetchStatus: 'idle',
    githubFetchError: null,
  });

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

  const validateField = (fieldId: BuilderStepId, value: string) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setFieldErrors((prev) => ({ ...prev, [fieldId]: undefined }));
      return true;
    }

    if (fieldId === 'websiteUrl') {
      try {
        const url = new URL(trimmed.startsWith('http://') || trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`);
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

    if (fieldId !== 'githubUsername' && fieldId !== 'fullName') {
      setProfile((prev) => ({ ...prev, [fieldId]: value }));
      validateField(fieldId, value);
      return;
    }

    if (fieldId === 'fullName') {
      setProfile((prev) => ({ ...prev, fullName: value }));
      validateField(fieldId, value);
      return;
    }

    if (!value) {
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
      githubFetchStatus: 'loading',
      githubFetchError: null,
    }));

    try {
      const metrics = await fetchGitHubMetrics(value);
      setProfile((prev) => ({
        ...prev,
        githubMetrics: metrics,
        githubFetchStatus: 'success',
        githubFetchError: null,
      }));
      setFieldErrors((prev) => ({ ...prev, githubUsername: undefined }));
    } catch (error: any) {
      setProfile((prev) => ({
        ...prev,
        githubFetchStatus: 'error',
        githubFetchError: error?.message || 'Could not fetch GitHub profile data.',
      }));
      setFieldErrors((prev) => ({ ...prev, githubUsername: error?.message || 'Could not fetch GitHub profile data.' }));
    }
  };

  const handleGenerateBento = () => {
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

  const handleCloseModal = () => {
    setIsSuccessModalOpen(false);
  };

  return (
    <>
      <motion.main
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen bg-[#060709] text-[#EDEFF5] selection:bg-[#CCFF00] selection:text-black"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
          <div className="grid-bg opacity-60" aria-hidden="true" />

          <div className="relative z-10 space-y-8 sm:space-y-10">
            <header className="space-y-4">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#CCFF00]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#CCFF00] shadow-[0_0_12px_rgba(204,255,0,0.8)]" />
                <span>GitFrame Builder</span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-[#EDEFF5]">
                    Configure your GitFrame
                  </h1>
                  <p className="mt-2 text-sm sm:text-base text-[#8E95A5]">
                    Tell us about yourself. We&apos;ll handle the rest.
                  </p>
                </div>

                <div className="inline-flex items-center justify-center rounded-full border border-white/10 bg-[#0D0E12] px-3 py-1.5 text-[11px] font-mono text-[#EDEFF5]">
                  <span>{completedCount} / {fields.length} completed</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[#8E95A5]">
                {fields.map((field) => {
                  const isComplete = Boolean(completedFields[field.id]);
                  return (
                    <span
                      key={field.id}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${
                        isComplete
                          ? 'border-[#CCFF00]/25 bg-[#CCFF00]/5 text-[#CCFF00]'
                          : 'border-white/10 bg-[#0D0E12] text-[#8E95A5]'
                      }`}
                    >
                      <span>{isComplete ? '✓' : '○'}</span>
                      <span>{field.question.replace(/\?$/, '').replace(/What.s your /i, '')}</span>
                    </span>
                  );
                })}
              </div>
            </header>

            <section className="rounded-[28px] border border-white/10 bg-[#0D0E12]/40 p-4 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {fields.map((field) => {
                  const isComplete = Boolean(completedFields[field.id]);
                  const error = fieldErrors[field.id as BuilderStepId];
                  const shouldShowGitHubStatus = field.id === 'githubUsername';
                  const isGitHubLoading = shouldShowGitHubStatus && profile.githubFetchStatus === 'loading';
                  const isGitHubSuccess = shouldShowGitHubStatus && profile.githubFetchStatus === 'success';
                  const isGitHubError = shouldShowGitHubStatus && profile.githubFetchStatus === 'error';

                  return (
                    <motion.div
                      key={field.id}
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0.01 : 0.22, delay: 0.04 }}
                      className="relative flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <label className="block text-sm sm:text-base font-medium text-[#EDEFF5]">
                          {field.question}
                        </label>

                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold ${
                            isComplete
                              ? 'border-[#CCFF00]/30 bg-[#CCFF00]/10 text-[#CCFF00]'
                              : 'border-white/10 bg-[#0B0D12] text-[#8E95A5]'
                          }`}
                          aria-label={isComplete ? 'Completed' : 'Not complete'}
                        >
                          {isComplete ? '✓' : '○'}
                        </span>
                      </div>

                      <div className="relative">
                        {field.inputPrefix && (
                          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-[#8E95A5]">
                            {field.inputPrefix}
                          </span>
                        )}

                        <input
                          type={field.inputType === 'url' ? 'url' : 'text'}
                          value={profile[field.id as keyof GitFrameProfile] as string}
                          onChange={(event) => {
                            void handleFieldChange(field.id, event.target.value);
                          }}
                          placeholder={field.placeholder}
                          className={`w-full rounded-xl border bg-[#11151C]/80 px-4 py-3.5 text-sm sm:text-base text-[#EDEFF5] placeholder:text-[#575E6E] outline-none transition-all duration-200 ${
                            field.inputPrefix ? 'pl-10' : ''
                          } ${
                            error
                              ? 'border-rose-500/50 focus:border-rose-500'
                              : 'border-white/10 focus:border-[#CCFF00] focus:ring-2 focus:ring-[#CCFF00]/25'
                          }`}
                        />
                      </div>

                      {error && (
                        <div className="flex items-center gap-1.5 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{error}</span>
                        </div>
                      )}

                      {shouldShowGitHubStatus && (
                        <div className="space-y-2">
                          {isGitHubLoading && (
                            <div className="flex items-center gap-2 rounded-xl border border-[#CCFF00]/25 bg-[#CCFF00]/5 px-3 py-2 text-[11px] font-mono text-[#CCFF00]">
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              <span>Fetching GitHub profile data...</span>
                            </div>
                          )}

                          {isGitHubSuccess && (
                            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-3 py-2 text-[11px] font-mono text-emerald-300">
                              <Check className="h-3.5 w-3.5" />
                              <span>
                                GitHub profile loaded ({profile.githubMetrics?.publicRepos ?? 0} repos, {profile.githubMetrics?.totalStars ?? 0} stars)
                              </span>
                            </div>
                          )}

                          {isGitHubError && (
                            <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 px-3 py-2 text-[11px] font-mono text-rose-300">
                              <span>{profile.githubFetchError || 'Failed to fetch GitHub profile data.'}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {field.helpText && !error && (
                        <p className="text-[11px] text-[#8E95A5]">{field.helpText}</p>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-white/10 bg-[#0B0D12] px-4 py-3 text-[11px] text-[#8E95A5]">
                <span>More customization options coming soon.</span>
                <Sparkles className="h-3.5 w-3.5 text-[#CCFF00]" />
              </div>
            </section>

            <section className="rounded-[28px] border border-white/10 bg-[#0D0E12]/80 p-4 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#CCFF00]">
                    Live Preview
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-[#EDEFF5]">
                    Your profile will look like this.
                  </h2>
                </div>

                <div className="rounded-full border border-white/10 bg-[#0B0D12] px-2.5 py-1 text-[11px] font-mono text-[#8E95A5]">
                  {profile.githubFetchStatus === 'loading' ? 'Syncing GitHub...' : 'Live'}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#060709] p-2 sm:p-3">
                <PreviewCanvas profile={profile} />
              </div>
            </section>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={handleGenerateBento}
                className="inline-flex items-center justify-center rounded-full bg-[#CCFF00] px-8 py-4 text-sm font-bold text-[#060709] shadow-[0_0_25px_rgba(204,255,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d8ff33] focus:outline-none focus:ring-2 focus:ring-[#CCFF00] focus:ring-offset-2 focus:ring-offset-[#060709]"
              >
                Generate Bento
              </button>
            </div>
          </div>
          <div className=" pt-12">
          <Footer />
          </div>
        </div>
      </motion.main>

      <GenerationSuccessModal isOpen={isSuccessModalOpen} onClose={handleCloseModal} profile={profile} />
    </>
  );
};

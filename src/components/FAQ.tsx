import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'What is GitFrame?',
    answer:
      'GitFrame is a browser-based studio for designing a GitHub profile SVG. It previews public GitHub data and exports a Python and GitHub Actions bundle that you can host in your own profile repository.',
  },
  {
    question: 'How does GitFrame work?',
    answer:
      'You enter your profile details in the Builder, review the live preview, and download gitframe-profile.zip. The exported bundle collects GitHub telemetry, renders bento.svg, and updates the marked section of your README.',
  },
  {
    question: 'How do I generate my GitHub README?',
    answer:
      'Open the Builder, complete all six fields, and select Generate GitFrame. Download and extract gitframe-profile.zip into the root of your <username>/<username> GitHub profile repository.',
  },
  {
    question: 'How do I customize my profile?',
    answer:
      'Edit the Builder fields for your name, GitHub username, social handles, website, and portrait URL. After export, you can also edit the generated config.json, tagline, tags, and local portrait fallback.',
  },
  {
    question: 'How do I update my generated README?',
    answer:
      'The generated GitHub Actions workflow runs daily and on relevant repository changes. It replaces only the content between <!--BENTO:START--> and <!--BENTO:END--> while preserving the rest of README.md.',
  },
  {
    question: 'Is GitFrame free and open source?',
    answer:
      'The GitFrame web studio and export workflow are free to use. Public source code is available on GitHub; review the repository for the license and contribution policy before reuse or redistribution.',
  },
  {
    question: 'What happens if GitHub API requests fail?',
    answer:
      'Browser preview lookups show an inline error and can be retried by changing or re-entering the username. GitHub unauthenticated requests may also be rate limited; the generated Actions workflow uses a repository token for scheduled updates.',
  },
  {
    question: 'How can I contribute?',
    answer:
      'Fork the GitFrame repository, create a focused feature or fix branch, and validate changes with npm run lint and npm run build before opening a pull request.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="bg-[#F4F3EE] border-b border-[#0E1015]/12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <header className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0044FF] mb-4">
              05 // Questions
            </p>
            <h2
              id="faq-heading"
              className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.3rem,5vw,4.5rem)] text-[#0E1015]"
            >
              FAQ
            </h2>
          </header>

          <div className="lg:col-span-8 border-t border-[#0E1015]/15">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <div key={item.question} className="border-b border-[#0E1015]/15">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full min-h-[64px] py-4 flex items-center justify-between gap-4 text-left text-base sm:text-lg font-bold text-[#0E1015] hover:text-[#0044FF] transition-colors focus-ring cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#474C59] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-10 text-sm sm:text-base leading-relaxed text-[#474C59]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
